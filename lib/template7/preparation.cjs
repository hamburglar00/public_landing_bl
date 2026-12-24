// GENERATED SERVER-ONLY issuer from landing-builder. Run scripts/build-classic-preparation.mjs --write there. No environment values are embedded.
"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// lib/reyDeAses/classic-preparation-issue.server.ts
var classic_preparation_issue_server_exports = {};
__export(classic_preparation_issue_server_exports, {
  EARLY_ACCOUNT_HEADER: () => EARLY_ACCOUNT_HEADER,
  assignedExperiment: () => assignedExperiment,
  handleClassicTemplate7Prepare: () => handleClassicTemplate7Prepare
});
module.exports = __toCommonJS(classic_preparation_issue_server_exports);

// lib/reyDeAses/clientIdentity.server.ts
var CLIENT_ID_COOKIE_NAME = "lb_cid";
var CLIENT_ID_MAX_AGE_SECONDS = 63072e3;
var UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function isDeviceId(value) {
  return typeof value === "string" && UUID_PATTERN.test(value);
}
function getOrCreateClientIdentity(request) {
  const matches = (request.headers.get("cookie") || "").split(";").map((part) => part.trim()).filter((part) => part.startsWith(`${CLIENT_ID_COOKIE_NAME}=`)).map((part) => part.slice(CLIENT_ID_COOKIE_NAME.length + 1));
  if (matches.length === 1 && isDeviceId(matches[0])) {
    return { deviceId: matches[0], needsCookie: false };
  }
  return { deviceId: crypto.randomUUID(), needsCookie: true };
}
function withClientIdentityCookie(response, identity, production = process.env.NODE_ENV === "production") {
  response.headers.set("Cache-Control", "no-store");
  if (identity.needsCookie) {
    const secure = production ? "; Secure" : "";
    response.headers.append(
      "Set-Cookie",
      `${CLIENT_ID_COOKIE_NAME}=${identity.deviceId}; Max-Age=${CLIENT_ID_MAX_AGE_SECONDS}; Path=/; HttpOnly; SameSite=Lax${secure}; Priority=High`
    );
  }
  return response;
}

// lib/reyDeAses/preparation-issue.server.ts
var import_node_crypto = require("node:crypto");
var import_node_net = require("node:net");

// lib/multi-skin-origins.ts
var MULTI_SKIN_SUBDOMAINS = {
  ganamos_plus: "ganamosplus",
  jugamos: "jugamos",
  casino_zeus: "casinozeus",
  bet30: "bet30",
  gana_en_casa: "ganaencasa",
  celu_apuestas: "celuapuestas",
  casino_zeta: "casinozeta",
  oro_puro: "oropuro",
  fortu_bet: "fortubet",
  gran_poseidon: "granposeidon",
  kona_bet: "konabet",
  mega_faraon: "megafaraon",
  camel_bet: "camelbet",
  rhino_play: "rhinoplay"
};
function multiSkinBaseDomain(value) {
  if (!value?.trim()) return null;
  const domain = value.trim().toLowerCase();
  if (domain.length > 230 || !/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{1,62}$/.test(domain))
    throw new Error("MULTI_SKIN_GATEWAY_BASE_DOMAIN debe ser un dominio sin protocolo ni ruta.");
  return domain;
}
function multiSkinGatewayOrigin(skin, domain) {
  const base = multiSkinBaseDomain(domain);
  return base && typeof skin === "string" && Object.hasOwn(MULTI_SKIN_SUBDOMAINS, skin) ? `https://${MULTI_SKIN_SUBDOMAINS[skin]}.${base}` : null;
}

// lib/reyDeAses/gatewayOrigins.ts
function gatewayOriginFor(provider, skinCode, env = process.env) {
  if (provider === "multi_skin") {
    const origin = multiSkinGatewayOrigin(skinCode, env.MULTI_SKIN_GATEWAY_BASE_DOMAIN);
    if (origin) return origin;
    return skinCode === "ganamos_plus" && env.GANAMOS_PLUS_GATEWAY_ORIGIN ? env.GANAMOS_PLUS_GATEWAY_ORIGIN : env.MULTI_SKIN_GATEWAY_ORIGIN;
  }
  if (provider === "ases_del_norte") return env.ASES_DEL_NORTE_GATEWAY_ORIGIN;
  if (provider === "ganamos_net") return env.GANAMOS_NET_GATEWAY_ORIGIN;
  return env.REY_GATEWAY_ORIGIN;
}

// ../supabase/functions/conversions/meta_cookies.ts
var CLOCK_SKEW_MS = 5 * 60 * 1e3;
var FBC_MAX_AGE_MS = 90 * 24 * 60 * 60 * 1e3;
function cookieParts(raw, kind, nowMs) {
  if (typeof raw !== "string") return null;
  const value = raw.trim();
  const match = /^fb\.(\d+)\.(\d{10}|\d{13})\.([A-Za-z0-9_-]+)(\.[A-Za-z0-9_-]+)?$/.exec(value);
  if (!match || kind === "fbp" && !/^\d+$/.test(match[3])) return null;
  const captured = Number(match[2]) * (match[2].length === 10 ? 1e3 : 1);
  if (captured <= 0 || captured > nowMs + CLOCK_SKEW_MS) return null;
  if (kind === "fbc" && nowMs - captured > FBC_MAX_AGE_MS) return null;
  return { match, captured };
}
function normalizeMetaFbp(raw, nowMs = Date.now()) {
  const parts = cookieParts(raw, "fbp", nowMs);
  if (!parts) return "";
  const { match, captured } = parts;
  return `fb.${match[1]}.${captured}.${match[3]}${match[4] ?? ""}`;
}
function normalizeMetaFbc(raw, nowMs = Date.now()) {
  const parts = cookieParts(raw, "fbc", nowMs);
  if (!parts) return "";
  const { match, captured } = parts;
  return `fb.${match[1]}.${captured}.${match[3]}${match[4] ?? ""}`;
}

// lib/tracking/metaVisit.ts
var visitor = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i;
function metaVisitorId(value) {
  return typeof value === "string" && visitor.test(value) ? value : "";
}
function metaVisit(value, prepared) {
  const raw = value && typeof value === "object" ? value : {};
  const prior = prepared && typeof prepared === "object" ? prepared : {};
  const normalized = !("landing_attribution" in raw || "external_id" in raw);
  const item = normalized ? prior.provenance : raw.landing_attribution;
  const p = item && typeof item === "object" ? item : {};
  const text = (field) => typeof field === "string" && field.length <= 80 ? field : "";
  return {
    externalId: metaVisitorId(normalized ? prior.externalId : raw.external_id),
    provenance: {
      version: p.version === 2 ? 2 : 0,
      landing_id: text(p.landing_id),
      workspace_currency: text(p.workspace_currency),
      pixel_id: text(p.pixel_id),
      captured_at: typeof p.captured_at === "number" ? p.captured_at : 0,
      entry_source: text(p.entry_source),
      fbc_source: text(p.fbc_source)
    }
  };
}
function visitCookie(name, raw) {
  if (typeof raw !== "string" || raw.length > 500) return "";
  return name === "fbc" ? normalizeMetaFbc(raw) : normalizeMetaFbp(raw);
}

// lib/landing/entryFunnel.ts
var ENTRY_FUNNEL_ORIGINS = ["https://landing.panelbotadmin.com", "https://mkt.panelbotadmin.com", "https://constructor.panelbotadmin.com", "https://nexobet.fun"];
var ENTRY_FUNNEL_GATEWAY_PATH = /^\/l\/(?:nexobet\/)?[A-Za-z0-9][A-Za-z0-9_-]{0,79}\/_api\/entry-funnel$/;
var uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function validExperimentCohort(value) {
  if (typeof value !== "string") return false;
  const parts = /^v1-([1-7])-([0-7])$/.exec(value);
  return !!parts && (Number(parts[1]) & Number(parts[2])) === Number(parts[2]);
}
var record = (value) => !!value && typeof value === "object" && !Array.isArray(value);
function entryFunnelProvenance(value) {
  if (value.engine !== void 0 && (typeof value.engine !== "string" || !["classic", "constructor", "nexobet", "gateway"].includes(value.engine)) || value.release !== void 0 && (typeof value.release !== "string" || !/^[0-9a-f]{7,40}$/.test(value.release)) || value.environment !== void 0 && (typeof value.environment !== "string" || !["production", "preview", "development", "unknown"].includes(value.environment)) || value.source !== void 0 && (typeof value.source !== "string" || !["synthetic", "unknown"].includes(value.source)) || value.entry_strategy !== void 0 && (typeof value.entry_strategy !== "string" || !["sequential", "combined_login"].includes(value.entry_strategy))) return null;
  return {
    ...value.engine !== void 0 ? { engine: value.engine } : {},
    ...value.release !== void 0 ? { release: value.release } : {},
    ...value.environment !== void 0 ? { environment: value.environment } : {},
    ...value.source !== void 0 ? { source: value.source } : {},
    ...value.entry_strategy !== void 0 ? { entry_strategy: value.entry_strategy } : {}
  };
}
function validAttempt(value) {
  return (value.attempt_id === void 0 && value.attempt_number === void 0 || typeof value.attempt_id === "string" && uuid.test(value.attempt_id) && Number.isInteger(value.attempt_number) && Number(value.attempt_number) >= 1 && Number(value.attempt_number) <= 1e3) && (value.account_kind === void 0 || value.account_kind === "new" || value.account_kind === "existing");
}
function validateEntryFunnelContext(value, now = Date.now(), trustedGatewayOrigins = []) {
  if (!record(value) || !uuid.test(String(value.landing_id)) || !uuid.test(String(value.flow_id)) || ![1, 2, 3, 4, 5, 6, 7, 8, 9, 10].includes(Number(value.template)) || typeof value.template !== "number" || (value.engine === "gateway" ? typeof value.telemetry_path !== "string" || !ENTRY_FUNNEL_GATEWAY_PATH.test(value.telemetry_path) || !trustedGatewayOrigins.includes(String(value.telemetry_origin)) : value.telemetry_path !== void 0 || !ENTRY_FUNNEL_ORIGINS.includes(String(value.telemetry_origin))) || typeof value.started_at !== "number" || !Number.isSafeInteger(value.started_at) || value.started_at > now + 6e4 || value.started_at < now - 864e5 || !validAttempt(value) || !entryFunnelProvenance(value) || value.navigation_id !== void 0 && (typeof value.navigation_id !== "string" || !uuid.test(value.navigation_id))) return null;
  return {
    ...entryFunnelProvenance(value),
    landing_id: String(value.landing_id),
    flow_id: String(value.flow_id),
    template: value.template,
    telemetry_origin: String(value.telemetry_origin),
    started_at: value.started_at,
    ...value.engine === "gateway" ? { telemetry_path: String(value.telemetry_path) } : {},
    ...value.attempt_id ? { attempt_id: String(value.attempt_id), attempt_number: Number(value.attempt_number) } : {},
    ...value.account_kind ? { account_kind: value.account_kind } : {},
    ...value.navigation_id ? { navigation_id: String(value.navigation_id) } : {}
  };
}

// lib/landing/entryFunnel.origins.server.ts
function entryFunnelGatewayOrigins(env = process.env) {
  const values = [
    ...["rey_de_ases", "ases_del_norte", "ganamos_net"].map((provider) => gatewayOriginFor(provider, void 0, env)),
    ...Object.keys(MULTI_SKIN_SUBDOMAINS).map((skin) => gatewayOriginFor("multi_skin", skin, env))
  ];
  return [...new Set(values.filter((value) => {
    if (!value) return false;
    try {
      const url = new URL(value);
      return url.protocol === "https:" && url.origin === value;
    } catch {
      return false;
    }
  }))];
}

// lib/landing/argentinaWhatsapp.ts
function normalizeArgentinaWhatsapp(rawValue) {
  let digits = String(rawValue ?? "").replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("00")) digits = digits.slice(2);
  digits = digits.replace(/^0+/, "");
  let national = digits;
  if (digits.startsWith("54")) national = digits.slice(2);
  else if (digits.startsWith("9") && digits.length === 11) national = digits.slice(1);
  national = national.replace(/^0+/, "");
  if (national.startsWith("9") && national.length === 11) national = national.slice(1);
  if (national.length === 12) {
    for (const areaLength of [2, 3, 4]) {
      if (national.slice(areaLength, areaLength + 2) !== "15") continue;
      const withoutMobilePrefix = `${national.slice(0, areaLength)}${national.slice(areaLength + 2)}`;
      if (withoutMobilePrefix.length === 10) {
        national = withoutMobilePrefix;
        break;
      }
    }
  }
  return /^[1-9]\d{9}$/.test(national) ? `549${national}` : "";
}

// lib/reyDeAses/start-payload.server.ts
var UUID_PATTERN2 = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
var SLUG_PATTERN = /^[a-z0-9][a-z0-9_-]{0,159}$/i;
var ADVISOR_SLUG_PATTERN = /^[a-z0-9][a-z0-9_-]{0,80}$/i;
var ATTRIBUTION_KEYS = ["landing", "landing_resolution", "facebook", "portofolio", "cp", "campana", "conjunto", "anuncio", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbp", "fbc", "referrer", "target_provider", "skin_code", "card_index"];
function parseTemplate7StartPayload(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const data = value;
  const funnel = validateEntryFunnelContext(data.entry_funnel, Date.now(), entryFunnelGatewayOrigins());
  if (data.card_index !== void 0 && (!Number.isInteger(data.card_index) || Number(data.card_index) < 1 || Number(data.card_index) > 6)) return null;
  const name = typeof data.name === "string" ? data.name.trim().replace(/\s+/g, " ") : "";
  if (!UUID_PATTERN2.test(String(data.landing_id ?? "")) || !SLUG_PATTERN.test(String(data.landing_slug ?? "")) || !UUID_PATTERN2.test(String(data.atrio_client_id ?? "")) || !UUID_PATTERN2.test(String(data.advisor_id ?? "")) || !ADVISOR_SLUG_PATTERN.test(String(data.advisor_slug ?? "")) || !name || name.length > 80 || /[\x00-\x1f\x7f]/.test(name)) return null;
  const promo = typeof data.promo_code === "string" ? data.promo_code.trim() : "";
  if (!promo || promo.length > 128 || /[\x00-\x1f\x7f]/.test(promo)) return null;
  if (data.phone !== void 0 && (typeof data.phone !== "string" || data.phone.length > 32)) return null;
  const phone = typeof data.phone === "string" ? normalizeArgentinaWhatsapp(data.phone) : "";
  const playerPassword = data.player_password;
  if (playerPassword !== void 0 && (typeof playerPassword !== "string" || !/^[A-Za-z0-9]{6,12}$/.test(playerPassword))) return null;
  const rawAttribution = data.attribution;
  if (rawAttribution !== void 0 && (!rawAttribution || typeof rawAttribution !== "object" || Array.isArray(rawAttribution))) return null;
  const attribution = {};
  for (const key of ATTRIBUTION_KEYS) {
    const field = rawAttribution?.[key];
    if (key === "fbc" || key === "fbp") {
      const cookie = visitCookie(key, field);
      if (cookie) attribution[key] = cookie;
      continue;
    }
    if (field !== void 0 && (typeof field !== "string" || field.length > 500 || /[\x00-\x1f\x7f]/.test(field))) return null;
    if (key === "landing_resolution" && field && !["url_parameter", "path", "automatic"].includes(String(field))) return null;
    if (field) attribution[key] = field;
  }
  return {
    metaVisit: metaVisit(data.attribution, data.metaVisit),
    ...validExperimentCohort(data.experiment_cohort) ? { experiment_cohort: data.experiment_cohort } : {},
    ...funnel && funnel.landing_id === data.landing_id ? { entry_funnel: funnel } : {},
    ...data.card_index !== void 0 ? { card_index: Number(data.card_index) } : {},
    landing_id: String(data.landing_id),
    landing_slug: String(data.landing_slug),
    name,
    atrio_client_id: String(data.atrio_client_id),
    advisor_id: String(data.advisor_id),
    advisor_slug: String(data.advisor_slug),
    promo_code: promo,
    ...phone ? { phone } : {},
    ...playerPassword !== void 0 ? { player_password: playerPassword } : {},
    attribution
  };
}

// lib/multi-skin-catalog.ts
var MULTI_SKIN_CATALOG = {
  ganamos_plus: { name: "Ganamos+", origin: "https://ganamosbet.plus" },
  jugamos: { name: "Jugamos", origin: "https://jugamos1.lat" },
  casino_zeus: { name: "Casino Zeus", origin: "https://casinozeus1.plus" },
  bet30: { name: "Bet30", origin: "https://bet30e.lat" },
  gana_en_casa: { name: "Gana En Casa", origin: "https://ganaencasabet.lat" },
  celu_apuestas: { name: "CeluApuestas", origin: "https://celuapuestas1.lat" },
  casino_zeta: { name: "CasinoZeta", origin: "https://casinozeta1.lat" },
  oro_puro: { name: "OroPuro", origin: "https://oropuro.bet" },
  fortu_bet: { name: "FortuBet", origin: "https://fortubet.cc" },
  gran_poseidon: { name: "Gran Poseidon", origin: "https://granposeidon.plus" },
  kona_bet: { name: "Konabet", origin: "https://konabet.plus" },
  mega_faraon: { name: "MegaFaraon", origin: "https://megafaraon.plus" },
  camel_bet: { name: "CamelBet", origin: "https://camelbet.icu" },
  rhino_play: { name: "RhinoPlay", origin: "https://rhinoplay.xyz" }
};
var MULTI_SKIN_CODES = Object.keys(MULTI_SKIN_CATALOG);
function isMultiSkinCode(value) {
  return typeof value === "string" && Object.hasOwn(MULTI_SKIN_CATALOG, value);
}

// lib/reyDeAses/preparation-issue.server.ts
var TOKEN_VERSION = "p1";
var TOKEN_AAD = "landing-builder:template7-preparation:v1";
var TOKEN_TTL_SECONDS = 5 * 60;
var MAX_REQUEST_BYTES = 4096;
var EARLY_ACCOUNT_HEADER = "x-template9-early-account";
function json(body, status) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer"
    }
  });
}
function validJsonRequest(request) {
  if (request.method !== "POST") return json({ error: "method_not_allowed" }, 405);
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get("content-type") || "")) {
    return json({ error: "invalid_request" }, 415);
  }
  if (request.headers.get("origin") && request.headers.get("origin") !== new URL(request.url).origin) {
    return json({ error: "invalid_request" }, 403);
  }
  const contentLength = Number(request.headers.get("content-length") || 0);
  return contentLength > MAX_REQUEST_BYTES ? json({ error: "invalid_request" }, 413) : null;
}
async function readJson(request, maxBytes = MAX_REQUEST_BYTES) {
  const raw = await request.text();
  if (new TextEncoder().encode(raw).length > maxBytes) throw new Error("request_too_large");
  return JSON.parse(raw);
}
function requireSecret(name, env) {
  const value = env[name] || "";
  if (Buffer.byteLength(value) < 32) throw new Error(`${name} unavailable`);
  return value;
}
function encryptionKey(env) {
  return (0, import_node_crypto.createHash)("sha256").update(requireSecret("TEMPLATE7_PREPARATION_TOKEN_KEY", env), "utf8").digest();
}
function earlyAccountProof(token, env) {
  return (0, import_node_crypto.createHmac)("sha256", encryptionKey(env)).update("template9:early-account\n").update(token).digest("hex");
}
function clientIp(request) {
  for (const header of ["x-vercel-forwarded-for", "cf-connecting-ip", "x-real-ip", "x-forwarded-for"]) {
    const first = (request.headers.get(header) || "").split(",")[0]?.trim() || "";
    if ((0, import_node_net.isIP)(first)) return first;
  }
  return null;
}
function encryptClaims(claims, env) {
  const iv = (0, import_node_crypto.randomBytes)(12);
  const cipher = (0, import_node_crypto.createCipheriv)("aes-256-gcm", encryptionKey(env), iv);
  cipher.setAAD(Buffer.from(TOKEN_AAD));
  const ciphertext = Buffer.concat([
    cipher.update(JSON.stringify(claims), "utf8"),
    cipher.final()
  ]);
  return [TOKEN_VERSION, iv.toString("base64url"), ciphertext.toString("base64url"), cipher.getAuthTag().toString("base64url")].join(".");
}
function isPublicLandingOrigin(value) {
  return value === "https://mkt.panelbotadmin.com" || value === "https://landing.panelbotadmin.com";
}
function isClientUserAgent(value) {
  return typeof value === "string" && /^[\x20-\x7e\x80-\xff]{1,1000}$/.test(value);
}
function gatewayOrigin(payload, env) {
  const raw = gatewayOriginFor(payload.attribution?.target_provider, payload.attribution?.skin_code, env) || "";
  const url = new URL(raw);
  const local = url.protocol === "http:" && ["localhost", "127.0.0.1"].includes(url.hostname);
  if (!local && url.protocol !== "https:" || url.pathname !== "/" || url.search || url.hash || url.username || url.password) {
    throw new Error("gateway unavailable");
  }
  return url.origin;
}
function passwordReturnLanding(request, slug, classic) {
  const url = new URL(classic ? "/" + slug : "/l/" + slug, request.url);
  const rawReferer = request.headers.get("referer") || "";
  const referer = URL.canParse(rawReferer) ? new URL(rawReferer) : null;
  if (referer?.origin === url.origin) {
    for (const key of [
      "fbclid",
      "facebook",
      "portofolio",
      "cp",
      "campana",
      "conjunto",
      "anuncio",
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_content",
      "utm_term"
    ]) {
      const value = referer.searchParams.get(key);
      if (value && value.length <= 250) url.searchParams.set(key, value);
    }
  }
  return url.href.length <= 1200 ? url.href : url.origin + url.pathname;
}
async function handleTemplate7Prepare(request, env = process.env, now = Date.now(), queueEarlyAccount, classic = false, verifiedLandingSource) {
  const invalid = validJsonRequest(request);
  if (invalid) return invalid;
  const identity = getOrCreateClientIdentity(request);
  try {
    const body = await readJson(request);
    const payload = parseTemplate7StartPayload(body);
    if (!payload) return withClientIdentityCookie(json({ error: "invalid_request" }, 400), identity);
    const candidate = body && typeof body === "object" ? Reflect.get(body, "early_account_attempt") : void 0;
    const earlyAttempt = queueEarlyAccount && env.TEMPLATE9_EARLY_ACCOUNT_ENABLED === "1" && !identity.needsCookie && !payload.card_index && isDeviceId(candidate) ? candidate : void 0;
    const passwordReturnUrl = !payload.player_password && !payload.card_index ? passwordReturnLanding(request, payload.landing_slug, classic) : void 0;
    const landingOrigin = new URL(request.url).origin;
    const verifiedGateway = !classic && landingOrigin.startsWith("https://") && verifiedLandingSource === landingOrigin + "/l/" + payload.landing_slug;
    const userAgent = request.headers.get("user-agent")?.slice(0, 1e3);
    const issuedAt = Math.floor(now / 1e3);
    const token = encryptClaims({
      version: 1,
      issued_at: issuedAt,
      expires_at: issuedAt + TOKEN_TTL_SECONDS,
      payload,
      identity,
      client_ip: clientIp(request),
      ...verifiedGateway ? { gateway_landing_origin: landingOrigin } : isPublicLandingOrigin(landingOrigin) ? { landing_origin: landingOrigin } : {},
      ...(verifiedGateway || isPublicLandingOrigin(landingOrigin)) && isClientUserAgent(userAgent) ? { client_user_agent: userAgent } : {},
      ...earlyAttempt ? { early_account_attempt: earlyAttempt } : {},
      ...passwordReturnUrl ? { password_return_url: passwordReturnUrl } : {}
    }, env);
    const destination = new URL("/prepare", gatewayOrigin(payload, env));
    destination.searchParams.set("t", token);
    const skin = payload.attribution?.skin_code;
    if (payload.attribution?.target_provider === "multi_skin" && isMultiSkinCode(skin) && skin !== "ganamos_plus")
      destination.searchParams.set("skin", skin);
    if (earlyAttempt) {
      try {
        queueEarlyAccount(token, earlyAccountProof(token, env));
      } catch {
      }
    }
    return withClientIdentityCookie(json({ handoff_url: destination.toString() }, 200), identity);
  } catch {
    return withClientIdentityCookie(json({ error: "service_unavailable" }, 503), identity);
  }
}

// lib/landing/entryExperiments.ts
function assignedExperiment(config, cohort) {
  if (!config || typeof config !== "object" || !validExperimentCohort(cohort)) return;
  const row = config;
  const [, enabledMask, selectedMask] = cohort.split("-");
  const enabled = Number(enabledMask), selected = Number(selectedMask);
  if (row.layout?.template !== 9 || row.entryExperimentMask !== enabled) return;
  return { cohort, early_bank: !!(selected & 2), safari_tap: !!(selected & 4) };
}

// lib/reyDeAses/classic-preparation-issue.server.ts
async function handleClassicTemplate7Prepare(request, env = process.env, now = Date.now(), queueEarlyAccount) {
  const invalid = validJsonRequest(request);
  if (invalid) return invalid;
  let body;
  try {
    body = await readJson(request);
  } catch {
    return json({ error: "invalid_request" }, 400);
  }
  const deviceId = body && typeof body === "object" && !Array.isArray(body) ? Reflect.get(body, "device_id") : null;
  if (!isDeviceId(deviceId)) return json({ error: "invalid_request" }, 400);
  const headers = new Headers(request.headers);
  headers.delete("content-length");
  headers.set("cookie", `${CLIENT_ID_COOKIE_NAME}=${deviceId}`);
  return handleTemplate7Prepare(new Request(request.url, {
    method: "POST",
    headers,
    body: JSON.stringify(body)
  }), env, now, queueEarlyAccount, true);
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  EARLY_ACCOUNT_HEADER,
  assignedExperiment,
  handleClassicTemplate7Prepare
});
