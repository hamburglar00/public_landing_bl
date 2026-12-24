import { metaVisit, visitCookie } from "../tracking/metaVisit";
import { gatewayEntryWait, type GatewayEntryWait } from "../landing/gatewayEntry";
import { entryRequestTrace } from "../landing/entryFunnel.server";
import { timedServerStage, logServerFlowTotal, template7ServerTiming, type Template7StageTimings } from "./performance.server";
import { confirmTemplate8Destination } from "../atrio/template7Destination.server";
import { template8Provider, template8SkinCode } from "../landing/template8";
import { resolveEffectiveLandingConfig } from "../landing/effectiveLandingConfig";
import { createHmac } from "node:crypto";
import { isIP } from "node:net";
import { createClient } from "@supabase/supabase-js";
import type {
  Api2ResolveAccountRequest,
  AssignedAdvisor,
  HandoffResult,
  LinkedProviderAccount,
  MultiSkinCode,
  PlayerResolveRequest,
  ResolvedPlayer,
  StartRequest,
  TargetAccount,
  TargetProvider,
} from "./contracts";
import { isDeviceId } from "./deviceId";
import {
  api2Readiness,
  createProviderHandoff,
  gatewayReadiness,
  linkInternalChatProviderAccount,
  resolveInternalChatPlayer,
  resolveTargetAccount,
  TargetIntegrationError,
} from "./integrations.server";
import { normalizeArgentinaWhatsapp } from "../landing/argentinaWhatsapp";
import { assignedExperiment } from "../template7/preparation.cjs";
import { validExperimentCohort, validateEntryFunnelContext, type EntryFunnelContext } from "../landing/entryFunnel";
import { recordConfirmedAccountRegistration, type ConfirmedAccountRegistration } from "./registrationStats.server";

type LandingRow = { id: string; name: string; user_id: string; workspace_currency: string; config: unknown; landing_config: unknown };
type AssignmentRow = { landing_id: string; atrio_client_id: string; user_id: string };
type AdvisorRow = { id: string; user_id: string; workspace_currency: string; slug: string; atrio_id: string };
type ContextStatus = "ok" | "landing_not_found" | "integration_pending" | "landing_unavailable" | "rate_limited" | "advisor_not_assigned";
type ResolvedContext = { status: ContextStatus; landing?: LandingRow; provider?: TargetProvider; advisor?: AdvisorRow };

export type StartDb = {
  landing(id: string): Promise<LandingRow | null>;
  assignment(landingId: string, atrioClientId: string): Promise<AssignmentRow | null>;
  advisor(atrioClientId: string): Promise<AdvisorRow | null>;
  blocked(userId: string): Promise<boolean>;
  context?(request: Request, payload: StartRequest): Promise<ResolvedContext>;
};

export type StartDependencies = {
  recordAccountCreated?(input: ConfirmedAccountRegistration): void;
  db: StartDb;
  api2Status(): "api2_not_configured" | "integration_pending" | null;
  gatewayStatus?(provider: TargetProvider): "integration_pending" | null;
  resolvePlayer(input: PlayerResolveRequest): Promise<ResolvedPlayer>;
  resolveAccount(request: Api2ResolveAccountRequest): Promise<TargetAccount>;
  linkProviderAccount?(advisor: AssignedAdvisor, player: ResolvedPlayer, account: TargetAccount): Promise<LinkedProviderAccount>;
  createHandoff(provider: TargetProvider, advisor: AssignedAdvisor, deviceId: string, player: ResolvedPlayer, account: TargetAccount, skinCode: MultiSkinCode | null, promoCode?: string, entryFunnel?: EntryFunnelContext, entryWait?: GatewayEntryWait, safariTap?: boolean): Promise<HandoffResult>;
};

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const SLUG_PATTERN = /^[a-z0-9][a-z0-9_-]{0,159}$/i;
const ADVISOR_SLUG_PATTERN = /^[a-z0-9][a-z0-9_-]{0,80}$/i;
const ATTRIBUTION_KEYS = ["landing", "landing_resolution", "facebook", "portofolio", "cp", "campana", "conjunto", "anuncio", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbp", "fbc", "referrer", "card_index", "target_provider", "skin_code"] as const;

function json(body: Record<string, unknown>, status: number): Response {
  return new Response(JSON.stringify(body), { status, headers: {
    "Content-Type": "application/json", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff",
  } });
}

export function parsePayload(value: unknown): StartRequest | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const data = value as Record<string, unknown>;
  const funnel = validateEntryFunnelContext(data.entry_funnel);
  if (data.card_index !== undefined && (!Number.isInteger(data.card_index) || Number(data.card_index) < 1 || Number(data.card_index) > 6)) return null;
  const name = typeof data.name === "string" ? data.name.trim().replace(/\s+/g, " ") : "";
  if (!UUID_PATTERN.test(String(data.landing_id ?? "")) || !SLUG_PATTERN.test(String(data.landing_slug ?? "")) ||
      !UUID_PATTERN.test(String(data.atrio_client_id ?? "")) || !UUID_PATTERN.test(String(data.advisor_id ?? "")) ||
      !isDeviceId(data.device_id) || !ADVISOR_SLUG_PATTERN.test(String(data.advisor_slug ?? "")) ||
      !name || name.length > 80 || /[\x00-\x1f\x7f]/.test(name)) return null;
  const promo = typeof data.promo_code === "string" ? data.promo_code.trim() : "";
  if (!promo || promo.length > 128 || /[\x00-\x1f\x7f]/.test(promo)) return null;
  if (data.phone !== undefined && (typeof data.phone !== "string" || data.phone.length > 32)) return null;
  const phone = typeof data.phone === "string" ? normalizeArgentinaWhatsapp(data.phone) : "";
  const playerPassword = data.player_password;
  if (playerPassword !== undefined && (typeof playerPassword !== "string" || !/^[A-Za-z0-9]{6,12}$/.test(playerPassword))) return null;
  if (data.attribution !== undefined && (!data.attribution || typeof data.attribution !== "object" || Array.isArray(data.attribution))) return null;
  const attribution: Record<string, string> = {};
  for (const key of ATTRIBUTION_KEYS) {
    const field = (data.attribution as Record<string, unknown> | undefined)?.[key];
    if (key === "fbc" || key === "fbp") {
      const cookie = visitCookie(key, field);
      if (cookie) attribution[key] = cookie;
      continue;
    }
    if (field !== undefined && (typeof field !== "string" || field.length > 500 || /[\x00-\x1f\x7f]/.test(field))) return null;
    if (key === "landing_resolution" && field && !["url_parameter", "path", "automatic"].includes(String(field))) return null;
    if (field) attribution[key] = field;
  }
  return {
    metaVisit: metaVisit(data.attribution, data.metaVisit),
    ...(validExperimentCohort(data.experiment_cohort) ? { experiment_cohort: data.experiment_cohort } : {}),
    ...(funnel && funnel.landing_id === data.landing_id ? { entry_funnel: funnel } : {}),
    ...(data.card_index !== undefined ? { card_index: Number(data.card_index) } : {}),
    landing_id: String(data.landing_id), landing_slug: String(data.landing_slug), name,
    device_id: String(data.device_id), atrio_client_id: String(data.atrio_client_id),
    advisor_id: String(data.advisor_id), advisor_slug: String(data.advisor_slug), promo_code: promo,
    ...(phone ? { phone } : {}), ...(playerPassword !== undefined ? { player_password: playerPassword } : {}), attribution,
  };
}

function rawConfig(landing: LandingRow) {
  return resolveEffectiveLandingConfig(landing.config, landing.landing_config);
}

export function isTemplate7Landing(landing: LandingRow): boolean {
  const raw = rawConfig(landing);
  const published = landing.landing_config && typeof landing.landing_config === "object" ? landing.landing_config as Record<string, unknown> : {};
  const layout = published.layout && typeof published.layout === "object" ? published.layout as Record<string, unknown> : {};
  return (raw.template === "template7" || raw.template === "template8" || raw.template === "template9" || layout.template === 7 || layout.template === 9) && raw.ctaDestination === "atrio";
}

export function configuredProvider(landing: LandingRow): TargetProvider | null {
  const provider = rawConfig(landing).targetProvider;
  if (provider === undefined || provider === null) return "rey_de_ases";
  return provider === "rey_de_ases" || provider === "multi_skin" || provider === "ases_del_norte" || provider === "ganamos_net" ? provider : null;
}

function configuredSkin(landing: LandingRow, provider: TargetProvider, cardIndex?: unknown): MultiSkinCode | null {
  if (provider !== "multi_skin") return null;
  const raw = rawConfig(landing);
  if (raw.template === "template8") return template8SkinCode(raw, cardIndex);
  const skin = raw.multiSkinCode;
  return skin === undefined ? "ganamos_plus" : isMultiSkinCode(skin) ? skin : null;
}

async function bounded<T>(promise: Promise<T>): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([promise, new Promise<never>((_, reject) => { timer = setTimeout(() => reject(new Error("timeout")), 7000); })]);
  } finally { if (timer) clearTimeout(timer); }
}

export async function handleTemplate7Start(request: Request, deps: StartDependencies): Promise<Response> {
  if (request.method !== "POST") return json({ error: "method_not_allowed" }, 405);
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get("content-type") || "")) return json({ error: "invalid_request" }, 415);
  if (request.headers.get("origin") && request.headers.get("origin") !== new URL(request.url).origin) return json({ error: "invalid_request" }, 403);
  if (Number(request.headers.get("content-length") || 0) > 4096) return json({ error: "invalid_request" }, 413);
  let payload: StartRequest | null = null;
  try {
    const raw = await request.text();
    if (new TextEncoder().encode(raw).length > 4096) return json({ error: "invalid_request" }, 413);
    payload = parsePayload(JSON.parse(raw));
  } catch { return json({ error: "invalid_request" }, 400); }
  if (!payload) return json({ error: "invalid_request" }, 400);

  const flowStartedAt = performance.now();
  const trace = entryRequestTrace(request, payload.entry_funnel);
  const stageTimings: Template7StageTimings = {};
  try {
    let landing: LandingRow;
    let provider: TargetProvider;
    let advisor: AdvisorRow;
    if (deps.db.context) {
      const context = await timedServerStage("template7_start", "context_transaction", () => bounded(deps.db.context!(request, payload!)), undefined, trace);
      if (context.status !== "ok" || !context.landing || !context.provider || !context.advisor) {
        const status = context.status === "landing_not_found" ? 404
          : context.status === "landing_unavailable" || context.status === "advisor_not_assigned" ? 403
            : context.status === "rate_limited" ? 429 : 503;
        const response = json({ error: context.status }, status);
        if (status === 429) response.headers.set("Retry-After", "10");
        return response;
      }
      landing = context.landing;
      provider = context.provider;
      advisor = context.advisor;
    } else {
      const candidate = await bounded(deps.db.landing(payload.landing_id));
      if (!candidate || candidate.name !== payload.landing_slug || !isTemplate7Landing(candidate)) return json({ error: "landing_not_found" }, 404);
      const config = rawConfig(candidate);
      const selectedProvider = config.template === "template8" ? template8Provider(config, payload.card_index) : configuredProvider(candidate);
      if (!selectedProvider) return json({ error: "integration_pending" }, 503);
      landing = candidate;
      provider = selectedProvider;
      if (await bounded(deps.db.blocked(landing.user_id))) return json({ error: "landing_unavailable" }, 403);
      const assignment = await bounded(deps.db.assignment(landing.id, payload.atrio_client_id));
      const selectedAdvisor = assignment ? await bounded(deps.db.advisor(assignment.atrio_client_id)) : null;
      if (!assignment || !selectedAdvisor || assignment.user_id !== landing.user_id || selectedAdvisor.user_id !== landing.user_id ||
          selectedAdvisor.workspace_currency !== landing.workspace_currency || selectedAdvisor.id !== payload.atrio_client_id ||
          selectedAdvisor.atrio_id !== payload.advisor_id || selectedAdvisor.slug !== payload.advisor_slug) {
        return json({ error: "advisor_not_assigned" }, 403);
      }
      advisor = selectedAdvisor;
    }

    stageTimings.context = Math.round(performance.now() - flowStartedAt);
    const effectiveConfig = rawConfig(landing);
    const effectiveProvider = effectiveConfig.template === "template8" ? template8Provider(effectiveConfig, payload.card_index) : configuredProvider(landing);
    if (effectiveProvider !== provider) return json({ error: "integration_pending" }, 503);
    const skinCode = configuredSkin(landing, provider, payload.card_index);
    if (provider === "multi_skin" && !skinCode) return json({ error: "integration_pending" }, 503);
    if (deps.gatewayStatus?.(provider)) return json({ error: "integration_pending" }, 503);
    const assigned: AssignedAdvisor = { atrioClientId: advisor.id, advisorId: advisor.atrio_id, advisorSlug: advisor.slug };
    const pending = deps.api2Status();
    if (pending) return json({ error: pending }, 503);
    const effectiveDeviceId = payload.device_id;
    const playerInput: PlayerResolveRequest = {
      advisor: assigned, deviceId: effectiveDeviceId, name: payload.name, ...(payload.phone ? { phone: payload.phone } : {}),
      landingId: landing.id, landingSlug: landing.name, promoCode: payload.promo_code, targetProvider: provider,
    };
    const identityStartedAt = performance.now();
    const player = await timedServerStage("template7_start", "internal_chat_resolve", () => deps.resolvePlayer(playerInput), undefined, trace);
    stageTimings.identity = Math.round(performance.now() - identityStartedAt);
    if (player.target_provider !== provider || player.device_id !== effectiveDeviceId) throw new TargetIntegrationError("upstream_unavailable");
    const accountStartedAt = performance.now();
    const account = await timedServerStage("template7_start", "account_resolve", () => deps.resolveAccount({
      external_user_id: player.player_id, ...("request_id" in trace ? { request_id: String(trace.request_id) } : {}),
          manager_id: player.manager_id, agency_id:player.agency_id, name: payload.name, advisor_id: assigned.advisorId,
      advisor_slug: assigned.advisorSlug, target_provider: provider, ...(skinCode ? { skin_code: skinCode } : {}),
      ...(process.env.TEMPLATE9_PLAYER_PASSWORD_ENABLED === "true" &&
          effectiveConfig.template === "template9" && effectiveConfig.template9PlayerPasswordEnabled === true
        ? { playerPassword: { value: payload.player_password } } : {}),
    }), undefined, trace);
    const accountMs = Math.round(performance.now() - accountStartedAt);
    if (account.created && account.platform === provider && account.username && account.password) {
      try {
        deps.recordAccountCreated?.({ userId: landing.user_id, landingId: landing.id,
          promoCode: payload.promo_code, providerAccountId: player.player_provider_account_id, agencyId: player.agency_id,
          meta: { request, landing, ...payload.metaVisit, fbc: payload.attribution?.fbc, fbp: payload.attribution?.fbp } });
      } catch { /* Statistics must not change the account's normal handoff. */ }
    }
    const funnel = payload.entry_funnel ? { ...payload.entry_funnel, account_kind: account.created ? "new" as const : "existing" as const } : undefined;
    const finalizeStartedAt = performance.now();
    async function timed<T>(stage: "link" | "handoff", task: () => Promise<T>): Promise<T> {
      const startedAt = performance.now();
      try { return await timedServerStage("template7_start", stage === "link" ? "internal_chat_account_link" : "gateway_handoff", task, undefined, trace); } finally { stageTimings[stage] = Math.round(performance.now() - startedAt); }
    }
    const savedWait = gatewayEntryWait(effectiveConfig.gatewayEntry, account.created && effectiveConfig.template === "template9");
    // Manual continuation is offered when credentials are issued for the first time.
    const entryWait = !account.created && savedWait?.continueButtonEnabled && !savedWait.enabled
      ? { ...savedWait, continueButtonEnabled: false }
      : savedWait;
    const safariTap = effectiveConfig.template === "template9" && assignedExperiment(landing.landing_config, payload.experiment_cohort)?.safari_tap === true;
    const [, handoff] = await Promise.all([
      timed("link", async () => deps.linkProviderAccount?.(assigned, player, account)),
      timed("handoff", () => deps.createHandoff(provider, assigned, effectiveDeviceId, player, account, skinCode, payload.promo_code, funnel, entryWait, safariTap)),
    ]);
    stageTimings.finalize = Math.round(performance.now() - finalizeStartedAt);
    stageTimings.total = Math.round(performance.now() - flowStartedAt);
    const response = json({ handoff_url: handoff.handoff_url }, 200);
    response.headers.set("Server-Timing", template7ServerTiming(accountMs, account.created, stageTimings, account.provisionTiming));
    return response;
  } catch (error) {
    if (error instanceof TargetIntegrationError) {
      const response = json({ error: error.code, retryable: error.retryable }, error.code === "player_password_required" ? 422 : 503);
      if (error.provisionTiming) response.headers.set("Server-Timing", error.provisionTiming);
      return response;
    }
    return json({ error: "service_unavailable" }, 503);
  } finally { logServerFlowTotal("template7_start", flowStartedAt, trace); }
}

export const handleReyStart = handleTemplate7Start;

function clientIp(request: Request) {
  for (const header of ["x-vercel-forwarded-for", "cf-connecting-ip", "x-real-ip", "x-forwarded-for"]) {
    const first = request.headers.get(header)?.split(",")[0]?.trim() ?? "";
    if (isIP(first)) return first;
  }
  return "unknown";
}

function productionDb(): StartDb {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("server database unavailable");
  const supabase = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
  const bucket = (value: string) => createHmac("sha256", process.env.TEMPLATE7_RATE_LIMIT_HMAC_KEY || key).update(value).digest("hex");
  return {
    async landing(id) { const { data, error } = await supabase.from("landings").select("id,name,user_id,workspace_currency,config,landing_config").eq("id", id).maybeSingle(); if (error) throw error; return data as LandingRow | null; },
    async assignment(landingId, atrioClientId) { const { data, error } = await supabase.from("landings_atrio_clients").select("landing_id,atrio_client_id,user_id").eq("landing_id", landingId).eq("atrio_client_id", atrioClientId).maybeSingle(); if (error) throw error; return data as AssignmentRow | null; },
    async advisor(atrioClientId) { const { data, error } = await supabase.from("atrio_clients").select("id,user_id,workspace_currency,slug,atrio_id").eq("id", atrioClientId).maybeSingle(); if (error) throw error; return data as AdvisorRow | null; },
    async blocked(userId) { const { data, error } = await supabase.rpc("is_client_access_blocked", { p_user_id: userId }); if (error) throw error; return data === true; },
    async context(request, payload) {
      const ip = clientIp(request);
      const { data, error } = await supabase.rpc(payload.card_index ? "resolve_template8_start_context" : "resolve_template7_entry_context", {
      ...(payload.card_index ? { p_card_index: payload.card_index } : {}),
        p_landing_id: payload.landing_id, p_landing_slug: payload.landing_slug,
        p_atrio_client_id: payload.atrio_client_id, p_advisor_id: payload.advisor_id, p_advisor_slug: payload.advisor_slug,
        p_global_bucket_key: bucket(`global-ip:${ip}`), p_start_bucket_key: bucket(`start:${payload.landing_id}:${payload.device_id}`),
        p_unbound_bucket_key: null,
      });
      if (error || !Array.isArray(data) || data.length !== 1) throw error || new Error("invalid start context");
      const row = data[0] as Record<string, unknown>;
      const status = String(row.status) as ContextStatus;
      if (status !== "ok") return { status };
    if (payload.card_index && !(await confirmTemplate8Destination(String(row.landing_id), String(row.target_provider), payload.device_id, payload.advisor_id))) return { status: "advisor_not_assigned" };
      const selectedProvider = row.target_provider;
      if (selectedProvider !== "rey_de_ases" && selectedProvider !== "multi_skin" && selectedProvider !== "ases_del_norte" && selectedProvider !== "ganamos_net") throw new Error("invalid provider");
      return {
        status: "ok" as const, provider: selectedProvider,
        landing: { id: String(row.landing_id), name: String(row.landing_name), user_id: String(row.owner_user_id), workspace_currency: String(row.workspace_currency), config: row.landing_config_raw, landing_config: row.landing_config_published },
        advisor: { id: String(row.atrio_client_id), user_id: String(row.owner_user_id), workspace_currency: String(row.workspace_currency), slug: String(row.advisor_slug), atrio_id: String(row.advisor_id) },
      };
    },
  };
}

export function productionDependencies(): StartDependencies {
  return {
    recordAccountCreated: recordConfirmedAccountRegistration,
    db: productionDb(), api2Status: api2Readiness, gatewayStatus: gatewayReadiness,
    resolvePlayer: resolveInternalChatPlayer, resolveAccount: resolveTargetAccount,
    linkProviderAccount: linkInternalChatProviderAccount, createHandoff: createProviderHandoff,
  };
}
import { isMultiSkinCode } from "../multi-skin-catalog";
