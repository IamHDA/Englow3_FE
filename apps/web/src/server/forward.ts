import "server-only";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import { beforeAbort } from "@/lib/network/deadline";

const TIMEOUT_MS = 60_000;

/**
 * The signed-in user's token as an `Authorization` header, or nothing for a
 * guest. Reading the session refreshes an expired access token and writes the
 * renewed cookies, so a tab left open for hours keeps working.
 */
async function authorization(): Promise<Record<string, string>> {
  const supabase = await createSupabaseServerClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();
  return session ? { authorization: `Bearer ${session.access_token}` } : {};
}

export type Forward = {
  method: string;
  body?: BodyInit | null;
  contentType?: string | null;
  timeoutMs?: number;
  signal?: AbortSignal;
  /** What to answer when the upstream cannot be reached at all. */
  unreachable: () => Response;
};

/**
 * Sends a request on to Spring as the signed-in user and hands the answer back
 * unchanged. The token is added here, on the server; the browser that asked
 * never holds it.
 */
export async function forwardAsUser(
  url: string,
  {
    method,
    body,
    contentType,
    timeoutMs = TIMEOUT_MS,
    signal,
    unreachable,
  }: Forward,
): Promise<Response> {
  const start = performance.now();
  const requestId = crypto.randomUUID();
  // The same deadline covers session refresh and the upstream request. Starting
  // it after getSession() leaves a slow Auth server outside every timeout.
  const deadline = signal
    ? AbortSignal.any([signal, AbortSignal.timeout(timeoutMs)])
    : AbortSignal.timeout(timeoutMs);
  let upstream: Response;
  let authMs = 0;
  let upstreamMs = 0;
  try {
    deadline.throwIfAborted();
    const auth = await beforeAbort(authorization, deadline);
    authMs = performance.now() - start;
    deadline.throwIfAborted();
    const upstreamStart = performance.now();
    upstream = await fetch(url, {
      method,
      headers: {
        "x-request-id": requestId,
        ...(contentType ? { "content-type": contentType } : {}),
        ...auth,
      },
      body: body ?? undefined,
      // A request body that is a stream must say it will not be replayed.
      ...(body && typeof body !== "string" ? { duplex: "half" } : {}),
      signal: deadline,
      cache: "no-store",
    } as RequestInit);
    upstreamMs = performance.now() - upstreamStart;
  } catch {
    return unreachable();
  }

  return new Response(upstream.body, {
    status: upstream.status,
    headers: {
      "content-type":
        upstream.headers.get("content-type") ?? "application/json",
      ...passedOn(upstream.headers),
      "cache-control": "no-store",
      "x-request-id": upstream.headers.get("x-request-id") ?? requestId,
      "server-timing": `auth;dur=${authMs.toFixed(1)}, upstream;dur=${upstreamMs.toFixed(1)}, proxy;dur=${(performance.now() - start).toFixed(1)}`,
    },
  });
}

/**
 * The few answer headers a client acts on beyond the body: how to save a
 * download (`content-disposition`) and when a refused request may be made
 * again (`retry-after`). Nothing else of the upstream's is let through.
 */
const PASSED_ON = ["content-disposition", "retry-after"] as const;

function passedOn(upstream: Headers): Record<string, string> {
  const headers: Record<string, string> = {};
  for (const name of PASSED_ON) {
    const value = upstream.get(name);
    if (value) headers[name] = value;
  }
  return headers;
}
