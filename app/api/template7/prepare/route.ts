import { after } from "next/server";
import { EARLY_ACCOUNT_HEADER, handleClassicTemplate7Prepare } from "../../../../lib/template7/preparation.cjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 45;

/** Rollout is explicit. Both issuers must share the existing preparation key.
 * Turning this flag off preserves the legacy path for cached/new public assets. */
export async function POST(request: Request): Promise<Response> {
  if (process.env.TEMPLATE7_CLASSIC_TWO_PHASE_ENABLED !== "1") {
    const { POST: start } = await import("../start/route");
    const response = await start(request);
    response.headers.set("X-Entry-Protocol", "classic-start");
    return response;
  }
  const response = await handleClassicTemplate7Prepare(request, process.env, Date.now(), (token: string, proof: string) => {
    after(async () => {
      try {
        await fetch("https://mkt.panelbotadmin.com/api/template7/preparations/account", {
          method: "POST",
          cache: "no-store",
          redirect: "error",
          headers: { "Content-Type": "application/json", [EARLY_ACCOUNT_HEADER]: proof },
          body: JSON.stringify({ token }),
          signal: AbortSignal.timeout(40_000),
        });
      } catch { /* The gateway still completes the valid preparation. */ }
    });
  });
  response.headers.set("X-Entry-Protocol", "opaque-prepare");
  return response;
}
