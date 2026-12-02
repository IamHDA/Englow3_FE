import { refuseCrossSite } from "@/server/csrf";
import {
  clientKey,
  createRateLimiter,
  tooManyRequests,
} from "@/server/rateLimit";
import { performanceMetric } from "@/shared/performance/metrics";
import { beforeAbort } from "@/lib/network/deadline";

const allow = createRateLimiter({ windowMs: 60000, max: 60 });
export async function POST(request: Request) {
  const refused = refuseCrossSite(request);
  if (refused) return refused;
  if (!allow(clientKey(request))) return tooManyRequests();
  const reader = request.body?.getReader();
  if (!reader) return new Response(null, { status: 400 });
  const chunks: Uint8Array[] = [];
  let length = 0;
  const deadline = AbortSignal.timeout(2000);
  try {
    while (true) {
      const { done, value } = await beforeAbort(() => reader.read(), deadline);
      if (done) break;
      length += value.byteLength;
      if (length > 1024) {
        await reader.cancel();
        return new Response(null, { status: 413 });
      }
      chunks.push(value);
    }
    const bytes = new Uint8Array(length);
    let offset = 0;
    for (const c of chunks) {
      bytes.set(c, offset);
      offset += c.length;
    }
    const metric = performanceMetric(
      JSON.parse(new TextDecoder().decode(bytes)),
    );
    if (!metric) return new Response(null, { status: 400 });
    console.info(JSON.stringify({ event: "web_vital", ...metric }));
    return new Response(null, {
      status: 204,
      headers: { "cache-control": "no-store" },
    });
  } catch {
    await reader.cancel().catch(() => undefined);
    return new Response(null, { status: 400 });
  } finally {
    reader.releaseLock();
  }
}
