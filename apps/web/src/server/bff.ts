import "server-only";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import { beforeAbort } from "@/lib/network/deadline";

/**
 * Where the BFF is, as the server sees it. `BFF_GRAPHQL_URL` is server-only;
 * the public variable is the fallback so a deployment configured before the
 * browser stopped calling the BFF keeps working without a change.
 */
export const bffGraphqlUrl =
  process.env.BFF_GRAPHQL_URL ??
  process.env.NEXT_PUBLIC_BFF_GRAPHQL_URL ??
  "http://localhost:4000/graphql";

/** The BFF's origin, which `/graphql`, `/rest` and `/system` hang off. */
export const bffBaseUrl = bffGraphqlUrl.replace(/\/graphql\/?$/, "");

export const bffRestUrl = `${bffBaseUrl}/rest`;

const TIMEOUT_MS = 60_000;

/**
 * Names the person a request is made for. The BFF counts its per-address
 * ceiling by the address a request connects from, which for everything sent
 * from here is this server's - one allowance shared by every user it serves.
 * With the shared secret the BFF counts the person's own address instead.
 * Header names match apps/bff/src/config/middleware.ts.
 */
export function callerHeaders(
  clientIp: string | undefined,
): Record<string, string> {
  const secret = process.env.BFF_PROXY_SECRET;
  return secret && clientIp
    ? { "x-englow-proxy-secret": secret, "x-englow-client-ip": clientIp }
    : {};
}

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

type Forward = {
  method: string;
  body?: BodyInit | null;
  contentType?: string | null;
  timeoutMs?: number;
  signal?: AbortSignal;
  /** Public service probes must not depend on refreshing an account session. */
  authenticated?: boolean;
  /** The browser's address, so the BFF's ceiling is per person. */
  clientIp?: string;
  /** What to answer when the BFF cannot be reached at all. */
  unreachable: () => Response;
};

/**
 * Sends a request on to the BFF as the signed-in user and hands the answer
 * back unchanged. The token is added here, on the server; the browser that
 * asked never holds it.
 */
export async function forwardToBff(
  url: string,
  {
    method,
    body,
    contentType,
    timeoutMs = TIMEOUT_MS,
    signal,
    authenticated = true,
    clientIp,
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
    const auth = authenticated
      ? await beforeAbort(authorization, deadline)
      : {};
    authMs = performance.now() - start;
    deadline.throwIfAborted();
    const upstreamStart = performance.now();
    upstream = await fetch(url, {
      method,
      headers: {
        "x-request-id": requestId,
        ...(contentType ? { "content-type": contentType } : {}),
        ...callerHeaders(clientIp),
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
      "cache-control": "no-store",
      "x-request-id": upstream.headers.get("x-request-id") ?? requestId,
      "server-timing": `auth;dur=${authMs.toFixed(1)}, upstream;dur=${upstreamMs.toFixed(1)}, bff;dur=${(performance.now() - start).toFixed(1)}`,
    },
  });
}
