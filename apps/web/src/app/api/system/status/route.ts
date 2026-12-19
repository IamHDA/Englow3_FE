import {
  clientKey,
  createRateLimiter,
  tooManyRequests,
} from "@/server/rateLimit";
import { probeServices } from "@/server/serviceStatus";

export const dynamic = "force-dynamic";

// A health check carries no cookie worth defending, so it skips the cross-site
// check and stays callable while the session or the backend is down - that is
// when it is asked. The ceiling is only to keep it from being a way to make
// this server probe the backend without limit.
const allow = createRateLimiter({ windowMs: 60_000, max: 60 });

/** Whether the backend and the AI service are ready: `{ backend, ai }`. */
export async function GET(request: Request) {
  if (!allow(clientKey(request))) return tooManyRequests();
  return Response.json(await probeServices(), {
    headers: { "cache-control": "no-store" },
  });
}
