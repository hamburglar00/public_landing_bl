import assert from "node:assert/strict";
import test from "node:test";
import { getLandingConfig } from "../lib/landing/getLandingConfig";
import { getOrCreateDeviceId, DEVICE_ID_COOKIE, DEVICE_ID_STORAGE_KEY } from "../lib/reyDeAses/deviceId";
import { handleReyStart, type StartDependencies } from "../lib/reyDeAses/start.server";
import { createProviderHandoff, createReyHandoff, resolveInternalChatPlayer } from "../lib/reyDeAses/integrations.server";

const landingId = "11111111-1111-4111-8111-111111111111";
const clientId = "22222222-2222-4222-8222-222222222222";
const advisorId = "33333333-3333-4333-8333-333333333333";
const deviceId = "44444444-4444-4444-8444-444444444444";
const playerId = "55555555-5555-4555-8555-555555555555";
const ownerId = "66666666-6666-4666-8666-666666666666";
const providerAccountId = "77777777-7777-4777-8777-777777777777";

test("classic fallback correlates server phases without logging player or account data", async (t) => {
  const logs: Record<string, unknown>[] = [];
  t.mock.method(console, "info", (line: string) => { logs.push(JSON.parse(line)); });
  const requestId = "88888888-8888-4888-8888-888888888888";
  const { deps } = dependencies(null, requestId);
  const result = await handleReyStart(request(validPayload, { "x-entry-request-id": requestId, "x-entry-flow-id": "invalid-private-input" }), deps);
  assert.equal(result.status, 200);
  assert.deepEqual(logs.map(row => row.stage).sort(), ["internal_chat_resolve", "account_resolve", "internal_chat_account_link", "gateway_handoff", "total"].sort());
  for (const row of logs) { assert.equal(row.request_id, requestId); assert.equal(row.flow_id, undefined); }
  assert.doesNotMatch(JSON.stringify(logs), /secret-user|secret-pass|gera|invalid-private-input/);
});

test("classic fallback retains correlation on a provider failure without exposing its error", async (t) => {
  const logs: Record<string, unknown>[] = [];
  t.mock.method(console, "info", (line: string) => { logs.push(JSON.parse(line)); });
  const { deps } = dependencies();
  deps.resolveAccount = async () => { throw Error("private-provider-response"); };
  const requestId = "99999999-9999-4999-8999-999999999999";
  assert.equal((await handleReyStart(request(validPayload, { "x-entry-request-id": requestId }), deps)).status, 503);
  assert.ok(logs.some(row => row.stage === "account_resolve" && row.result === "failure" && row.request_id === requestId));
  assert.equal(logs.at(-1)?.stage, "total");
  assert.doesNotMatch(JSON.stringify(logs), /private-provider-response/);
});

test("classic entry records confirmed new accounts internally and never recovered accounts", async () => {
  for (const created of [true, false]) {
    const { deps } = dependencies();
    const original = deps.resolveAccount;
    deps.resolveAccount = async input => ({ ...await original(input), created });
    const outcomes: Parameters<NonNullable<StartDependencies["recordAccountCreated"]>>[0][] = [];
    deps.recordAccountCreated = outcome => { outcomes.push(outcome); };
    const start = request(validPayload);
    const result = await handleReyStart(start, deps);
    assert.equal(result.status, 200);
    assert.equal(outcomes.length, created ? 1 : 0);
    if (created) {
      const {meta, ...outcome} = outcomes[0];
      assert.deepEqual(outcome, { userId: ownerId, landingId, promoCode: "LP-a1b2", providerAccountId, agencyId: 272 });
      assert.equal(meta?.request, start);
      assert.equal(meta?.fbc, undefined);
      assert.equal(meta?.fbp, validPayload.attribution.fbp);
      assert.equal(meta?.landing.id, landingId);
      assert.equal(meta?.landing.user_id, ownerId);
      assert.deepEqual(meta?.landing.landing_config, { layout: { template: 7 } });
    }
  }
});

test("invalid tracking cookies are dropped without blocking a Classic account", async () => {
  const { deps } = dependencies();
  const original = deps.resolveAccount;
  deps.resolveAccount = async input => ({ ...await original(input), created: true });
  const events: Parameters<NonNullable<StartDependencies["recordAccountCreated"]>>[0][] = [];
  deps.recordAccountCreated = input => { events.push(input); };
  const result = await handleReyStart(request({ ...validPayload, attribution: {
    fbp: "fb.1.123.abc", fbc: "x".repeat(600), external_id: "invalid@example.org",
  } }), deps);
  assert.equal(result.status, 200);
  assert.equal(events.length, 1);
  assert.equal(events[0].meta?.fbp, undefined);
  assert.equal(events[0].meta?.fbc, undefined);
  assert.equal(events[0].meta?.externalId, "");
});

test("classic entry keeps working when internal statistics cannot be scheduled", async () => {
  const { deps } = dependencies();
  deps.recordAccountCreated = () => { throw new Error("statistics unavailable"); };
  assert.equal((await handleReyStart(request(validPayload), deps)).status, 200);
});

const validPayload = {
  landing_id: landingId, landing_slug: "landing-7", name: "Martín", device_id: deviceId,
  atrio_client_id: clientId, advisor_id: advisorId, advisor_slug: "gera", promo_code: "LP-a1b2",
  attribution: { utm_campaign: "campana", fbp: `fb.1.${Date.now()}.123456.sdk` },
};

function request(payload: unknown, headers: Record<string, string> = {}): Request {
  return new Request("https://example.com/api/rey-de-ases/start", {
    method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: JSON.stringify(payload),
  });
}

function dependencies(status: ReturnType<StartDependencies["api2Status"]> = null, requestId?: string) {
  const calls: string[] = [];
  const deps: StartDependencies = {
    db: {
      async landing(id) { calls.push("landing"); return id === landingId ? {
        id: landingId, name: "landing-7", user_id: ownerId, workspace_currency: "ARS",
        config: { template: "template7", ctaDestination: "atrio" }, landing_config: { layout: { template: 7 } },
      } : null; },
      async blocked() { calls.push("plan"); return false; },
      async assignment(id, selectedClient) { calls.push("assignment"); return id === landingId && selectedClient === clientId
        ? { landing_id: landingId, atrio_client_id: clientId, user_id: ownerId } : null; },
      async advisor(id) { calls.push("advisor"); return id === clientId
        ? { id: clientId, user_id: ownerId, workspace_currency: "ARS", slug: "gera", atrio_id: advisorId } : null; },
    },
    api2Status() { calls.push("api2-readiness"); return status; },
    async resolvePlayer(input) {
      calls.push("internal-chat");
      assert.equal(input.advisor.advisorId, advisorId);
      assert.equal(input.deviceId, deviceId);
      assert.equal(input.name, "Martín");
      assert.equal(input.landingId, landingId);
      assert.equal(input.landingSlug, "landing-7");
      assert.equal(input.promoCode, "LP-a1b2");
      assert.equal(input.targetProvider, "rey_de_ases");
      return {
        manager_id:1035, agency_id:272, advisor_id: advisorId, advisor_slug: "gera", player_id: playerId, created: true,
        device_id: deviceId, player_provider_account_id: providerAccountId,
        target_provider: "rey_de_ases" as const, provider_account_created: true,
      };
    },
    async resolveAccount(accountRequest) {
      calls.push("api2");
      assert.deepEqual(accountRequest, {
        ...(requestId ? { request_id: requestId } : {}),
        manager_id:1035, agency_id:272, external_user_id: playerId, name: "Martín", advisor_id: advisorId,
        advisor_slug: "gera", target_provider: "rey_de_ases",
      });
      return { username: "secret-user", password: "secret-pass", platform: "rey_de_ases", created: true };
    },
    async createHandoff(provider, advisor, incomingDeviceId, player, account) {
      calls.push("gateway");
      assert.equal(provider, "rey_de_ases");
      assert.equal(advisor.advisorSlug, "gera");
      assert.equal(incomingDeviceId, deviceId);
      assert.equal(player.player_id, playerId);
      assert.equal(account.password, "secret-pass");
      return { handoff_url: "https://gateway.example.com/start?t=token", expires_at: "2026-10-08T12:00:00Z", binding_created: true };
    },
  };
  return { deps, calls };
}

test("classic Template 8 binds the saved Bet30 card through preparation and handoff, ignoring client skin hints", async () => {
  for (const skin of ["bet30", "foreign-domain"] as const) {
    const {deps} = dependencies();
    const read = deps.db.landing;
    deps.db.landing = async id => ({ ...(await read(id))!, config:{ template:"template8",ctaDestination:"atrio",gatewayEntry:{mode:"credentials",seconds:4},multiSkinCode:"ganamos_plus",template8Cover:{cardCount:2,cards:[{targetProvider:"multi_skin"},{targetProvider:"multi_skin",multiSkinCode:skin}]} } });
    const observed: unknown[] = [];
    deps.resolvePlayer = async input => {
      assert.equal(input.targetProvider,"multi_skin");
      return {manager_id:1035,agency_id:272,advisor_id:advisorId,advisor_slug:"gera",player_id:playerId,device_id:deviceId,player_provider_account_id:providerAccountId,target_provider:"multi_skin",created:false,provider_account_created:false};
    };
    deps.resolveAccount = async input => { observed.push(input.skin_code); return {username:"fixtureuser",password:"fixture-password",platform:"multi_skin",created:true}; };
    deps.createHandoff = async (...args) => {
      observed.push(args[5]);
      assert.deepEqual(args[8], { enabled: true, seconds: 4, continueButtonEnabled: true });
      return {handoff_url:"https://gateway.example.com/start?t=fixture",expires_at:"2026-10-30T00:00:00Z",binding_created:false};
    };
    const response = await handleReyStart(request({...validPayload,card_index:2,attribution:{skin_code:"jugamos"}}),deps);
    assert.equal(response.status,skin === "bet30" ? 200 : 503);
    assert.deepEqual(observed,skin === "bet30" ? ["bet30","bet30"] : []);
  }
});

test("device_id se reutiliza entre clics y al recuperar la cookie", () => {
  const storage = new Map<string, string>();
  let cookie = "";
  const previousWindow = Object.getOwnPropertyDescriptor(globalThis, "window");
  const previousDocument = Object.getOwnPropertyDescriptor(globalThis, "document");
  Object.defineProperty(globalThis, "window", { configurable: true, value: {
    localStorage: { getItem: (key: string) => storage.get(key) || null, setItem: (key: string, value: string) => storage.set(key, value) },
    location: { protocol: "https:" },
  } });
  Object.defineProperty(globalThis, "document", { configurable: true, value: {
    get cookie() { return cookie; }, set cookie(value: string) { cookie = value; },
  } });
  try {
    const first = getOrCreateDeviceId();
    assert.equal(getOrCreateDeviceId(), first);
    assert.equal(storage.get(DEVICE_ID_STORAGE_KEY), first);
    assert.match(cookie, new RegExp(`^${DEVICE_ID_COOKIE}=${first};.*Max-Age=31536000; SameSite=Lax; Secure$`));
    storage.delete(DEVICE_ID_STORAGE_KEY);
    assert.equal(getOrCreateDeviceId(), first);
  } finally {
    if (previousWindow) Object.defineProperty(globalThis, "window", previousWindow); else Reflect.deleteProperty(globalThis, "window");
    if (previousDocument) Object.defineProperty(globalThis, "document", previousDocument); else Reflect.deleteProperty(globalThis, "document");
  }
});

test("start rechaza formato, tipo y tamaño inválidos antes de consultar la base", async () => {
  const { deps, calls } = dependencies();
  for (const payload of [{ ...validPayload, name: " " }, { ...validPayload, device_id: "invalid" }, { ...validPayload, advisor_id: "invalid" }]) {
    const result = await handleReyStart(request(payload), deps);
    assert.equal(result.status, 400);
  }
  assert.equal((await handleReyStart(request(validPayload, { "Content-Type": "text/plain" }), deps)).status, 415);
  assert.equal((await handleReyStart(request(validPayload, { Origin: "https://evil.example" }), deps)).status, 403);
  assert.equal((await handleReyStart(request({ ...validPayload, promo_code: "x".repeat(5000) }), deps)).status, 413);
  assert.deepEqual(calls, []);
});

test("start verifica en servidor landing, plan y asignación exacta del asesor", async () => {
  const { deps, calls } = dependencies();
  const result = await handleReyStart(request({ ...validPayload, advisor_id: deviceId }), deps);
  assert.equal(result.status, 403);
  assert.deepEqual(calls, ["landing", "plan", "assignment", "advisor"]);
  assert.deepEqual(await result.json(), { error: "advisor_not_assigned" });
  const unassigned = dependencies();
  const unassignedResult = await handleReyStart(request({ ...validPayload, atrio_client_id: deviceId }), unassigned.deps);
  assert.equal(unassignedResult.status, 403);
  assert.deepEqual(unassigned.calls, ["landing", "plan", "assignment"]);
});

test("sin API2 devuelve error controlado, no llama al gateway y no expone secretos", async () => {
  const { deps, calls } = dependencies("api2_not_configured");
  const result = await handleReyStart(request(validPayload), deps);
  assert.equal(result.status, 503);
  assert.equal(result.headers.get("Cache-Control"), "no-store");
  assert.deepEqual(await result.json(), { error: "api2_not_configured" });
  assert.ok(!calls.includes("gateway"));
  assert.ok(!calls.includes("internal-chat"));
});

test("con toda la cadena disponible el navegador recibe solo handoff_url", async () => {
  const { deps, calls } = dependencies();
  const result = await handleReyStart(request(validPayload), deps);
  assert.equal(result.status, 200);
  const body = await result.text();
  assert.deepEqual(JSON.parse(body), { handoff_url: "https://gateway.example.com/start?t=token" });
  assert.deepEqual(calls, ["landing", "plan", "assignment", "advisor", "api2-readiness", "internal-chat", "api2", "gateway"]);
  assert.doesNotMatch(body, /secret-user|secret-pass|api_key/i);
});

test("adaptadores usan contrato servidor-servidor y no exponen credenciales", async () => {
  const originalFetch = globalThis.fetch;
  const oldChatOrigin = process.env.INTERNAL_CHAT_ORIGIN;
  const oldChatKey = process.env.INTERNAL_CHAT_GATEWAY_API_KEY;
  const oldGatewayOrigin = process.env.REY_GATEWAY_ORIGIN;
  const oldGatewayKey = process.env.REY_GATEWAY_HANDOFF_API_KEY;
  process.env.INTERNAL_CHAT_ORIGIN = "https://chat.example.com";
  process.env.INTERNAL_CHAT_GATEWAY_API_KEY = "test-chat-key";
  process.env.REY_GATEWAY_ORIGIN = "https://gateway.example.com";
  process.env.REY_GATEWAY_HANDOFF_API_KEY = "test-gateway-key";
  const advisor = { atrioClientId: clientId, advisorId, advisorSlug: "gera" };
  try {
    globalThis.fetch = async (input, init) => {
      assert.equal(String(input), "https://chat.example.com/api/gateway/players/resolve");
      assert.equal(new Headers(init?.headers).get("Authorization"), "Bearer test-chat-key");
      assert.deepEqual(JSON.parse(String(init?.body)), {
        advisor_id: advisorId, advisor_slug: "gera", device_id: deviceId, name: "Martín",
        landing_id: landingId, landing_slug: "landing-7", atrio_client_id: clientId,
        promo_code: "LP-a1b2", target_provider: "rey_de_ases", source: "landing_builder",
      });
      return Response.json({
        advisor_id: advisorId, advisor_slug: "gera", player_id: playerId, created: true,
        device_id: deviceId, player_provider_account_id: providerAccountId,
        target_provider: "rey_de_ases", provider_account_created: true,
      });
    };
    const player = await resolveInternalChatPlayer({
      advisor, deviceId, name: "Martín", landingId, landingSlug: "landing-7", promoCode: "LP-a1b2",
      targetProvider: "rey_de_ases",
    });
    globalThis.fetch = async (input, init) => {
      assert.equal(String(input), "https://gateway.example.com/api/handoffs");
      assert.equal(new Headers(init?.headers).get("Authorization"), "Bearer test-gateway-key");
      assert.deepEqual(JSON.parse(String(init?.body)), {
        advisor_id: advisorId, advisor_slug: "gera", device_id: deviceId,
        external_user_id: playerId, player_provider_account_id: providerAccountId,
        target_provider: "rey_de_ases", platform: "rey_de_ases",
        username: "test-user", password: "test-pass", target_path: "/casino/list/home",
      });
      return Response.json({ handoff_url: "https://gateway.example.com/start?t=token", expires_at: "2026-10-08T12:00:00Z", binding_created: true });
    };
    const handoff = await createReyHandoff(advisor, deviceId, player, { username: "test-user", password: "test-pass", platform: "rey_de_ases", created: true });
    assert.equal(handoff.handoff_url, "https://gateway.example.com/start?t=token");
  } finally {
    globalThis.fetch = originalFetch;
    if (oldChatOrigin === undefined) delete process.env.INTERNAL_CHAT_ORIGIN; else process.env.INTERNAL_CHAT_ORIGIN = oldChatOrigin;
    if (oldChatKey === undefined) delete process.env.INTERNAL_CHAT_GATEWAY_API_KEY; else process.env.INTERNAL_CHAT_GATEWAY_API_KEY = oldChatKey;
    if (oldGatewayOrigin === undefined) delete process.env.REY_GATEWAY_ORIGIN; else process.env.REY_GATEWAY_ORIGIN = oldGatewayOrigin;
    if (oldGatewayKey === undefined) delete process.env.REY_GATEWAY_HANDOFF_API_KEY; else process.env.REY_GATEWAY_HANDOFF_API_KEY = oldGatewayKey;
  }
});

test("Template 9 classic preserves the existing T7 identity, account and handoff", async () => {
  const { deps, calls } = dependencies();
  const read = deps.db.landing;
  deps.db.landing = async id => {
    const row = (await read(id))!;
    return { ...row, config: { template: "template9", ctaDestination: "atrio" }, landing_config: { layout: { template: 9 } } };
  };
  const response = await handleReyStart(request(validPayload), deps);
  assert.equal(response.status, 200);
  const body = await response.text();
  assert.match(body, /handoff_url/);
  assert.doesNotMatch(body, /secret-user|secret-pass/);
  assert.equal(calls.filter(call => call === "api2").length, 1);
});

test("classic fallback propagates only the published Safari cohort for new and returning T9 accounts", async () => {
  for (const created of [true, false]) {
    for (const [template, cohort, expected] of [
      [9, "v1-6-6", true], [9, "v1-6-2", false], [9, "v1-4-4", false],
      [9, "v1-6-7", false], [7, "v1-6-6", false], [9, undefined, false],
    ] as const) {
      const { deps } = dependencies();
      const read = deps.db.landing, resolve = deps.resolveAccount, handoff = deps.createHandoff;
      deps.db.landing = async id => {
        const row = (await read(id))!;
        return { ...row, config: { ...(row.config as object), template: "template" + template },
          landing_config: { layout: { template }, entryExperimentMask: 6 } };
      };
      deps.resolveAccount = async input => ({ ...(await resolve(input)), created });
      const values: unknown[] = [];
      deps.createHandoff = async (...args) => { values.push(args[9]); return handoff(...args); };
      assert.equal((await handleReyStart(request({ ...validPayload, experiment_cohort: cohort }), deps)).status, 200);
      assert.deepEqual(values, [expected]);
    }
  }
});

test("classic entry uses saved per-landing policy without changing legacy behavior", async () => {
  for (const policy of [undefined, { mode: "direct", seconds: 4 }, { mode: "credentials", seconds: 9 }, { mode: "credentials_manual", seconds: 2 }, { mode: "credentials_manual", seconds: 4 }]) {
    const { deps } = dependencies(), read = deps.db.landing, create = deps.createHandoff;
    deps.db.landing = async id => {
      const row = (await read(id))!;
      return { ...row, config: { ...(row.config as object), ...(policy ? { gatewayEntry: policy } : {}) } };
    };
    const seen: unknown[] = [];
    deps.createHandoff = async (...args) => { seen.push(args[8]); return create(...args); };
    const response = await handleReyStart(request(validPayload), deps);
    assert.equal(response.status, 200);
    assert.deepEqual(seen, [policy ? { enabled: policy.mode === "credentials", seconds: policy.seconds,
      continueButtonEnabled: policy.mode !== "direct" } : undefined]);
  }
});

test("a returning player skips the new-account manual Continue prompt", async () => {
  const { deps } = dependencies();
  const read = deps.db.landing, resolve = deps.resolveAccount, handoff = deps.createHandoff;
  deps.db.landing = async id => {
    const row = (await read(id))!;
    return { ...row, config: { ...(row.config as object), template: "template9", gatewayEntry: { mode: "credentials_manual", seconds: 2 } },
      landing_config: { layout: { template: 9 } } };
  };
  deps.resolveAccount = async input => ({ ...(await resolve(input)), created: false });
  const policies: unknown[] = [];
  deps.createHandoff = async (...args) => { policies.push(args[8]); return handoff(...args); };
  assert.equal((await handleReyStart(request(validPayload), deps)).status, 200);
  assert.deepEqual(policies, [{ enabled: false, seconds: 2, continueButtonEnabled: false }]);
});

test("classic Template 9 marks new accounts only when the saved mode shows credentials", async () => {
  for (const mode of ["direct", "credentials", "credentials_manual"] as const) {
    const { deps } = dependencies();
    const read = deps.db.landing, handoff = deps.createHandoff;
    deps.db.landing = async id => {
      const row = (await read(id))!;
      return { ...row, config: { ...(row.config as object), template: "template9", gatewayEntry: { mode, seconds: 4 } },
        landing_config: { layout: { template: 9 } } };
    };
    const policies: unknown[] = [];
    deps.createHandoff = async (...args) => { policies.push(args[8]); return handoff(...args); };
    assert.equal((await handleReyStart(request(validPayload), deps)).status, 200);
    assert.deepEqual(policies, [{
      enabled: mode === "credentials", seconds: 4, continueButtonEnabled: mode !== "direct",
      ...(mode !== "direct" ? { template9Created: true } : {}),
    }]);
  }
});

test("Classic enforces the T9 rollout on cached config and direct account creation", async t => {
  const saved = { TEMPLATE9_PLAYER_PASSWORD_ENABLED: process.env.TEMPLATE9_PLAYER_PASSWORD_ENABLED,
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY };
  const previous = globalThis.fetch;
  t.after(() => {
    globalThis.fetch = previous;
    for (const [key, value] of Object.entries(saved)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  });
  process.env.NEXT_PUBLIC_SUPABASE_URL = "https://example.invalid";
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "fixture";
  globalThis.fetch = async () => Response.json({ name: "fixture", template7Capture: { whatsapp: true, playerPassword: true } });
  for (const enabled of [false, true]) {
    if (enabled) process.env.TEMPLATE9_PLAYER_PASSWORD_ENABLED = "true";
    else delete process.env.TEMPLATE9_PLAYER_PASSWORD_ENABLED;
    const config = await getLandingConfig("fixture");
    assert.equal(config?.template7Capture?.whatsapp, true);
    assert.equal(config?.template7Capture?.playerPassword, enabled ? true : undefined);
    const { deps } = dependencies();
    const landing = (await deps.db.landing(landingId))!;
    deps.db.landing = async () => ({ ...landing, config: { template: "template9", ctaDestination: "atrio", template9PlayerPasswordEnabled: true },
      landing_config: { layout: { template: 9 } } });
    const submitted: unknown[] = [];
    deps.resolveAccount = async input => {
      submitted.push(input.playerPassword);
      return { username: "secret-user", password: "secret-pass", platform: "rey_de_ases", created: true };
    };
    const response = await handleReyStart(request({ ...validPayload, player_password: "Fixture78" }), deps);
    assert.equal(response.status, 200);
    assert.deepEqual(submitted, [enabled ? { value: "Fixture78" } : undefined]);
  }
});
