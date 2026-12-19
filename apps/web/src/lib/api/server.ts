import "server-only";

import { createApiClient } from "@englow3/api";
import { cache } from "react";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import { backendBaseUrl } from "@/server/backend";

/** How long a Server Component waits for Spring before giving up. */
const TIMEOUT_MS = 12_000;

/**
 * The signed-in user's access token, read once per render. Reading the session
 * can refresh an expired token, which a Server Component cannot write back to
 * the cookie, so asking again for every call would refresh again for each.
 */
const accessToken = cache(async () => {
  const supabase = await createSupabaseServerClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();
  return session?.access_token ?? null;
});

/**
 * The typed client for Server Components: calls Spring directly, with the
 * token from the Supabase cookie, not through `/api/backend`. Nothing is
 * cached across requests - a user's data never leaves their render.
 */
export const api = createApiClient({
  baseUrl: backendBaseUrl,
  getToken: accessToken,
  fetch: (request) =>
    fetch(request, {
      cache: "no-store",
      signal: AbortSignal.any([
        request.signal,
        AbortSignal.timeout(TIMEOUT_MS),
      ]),
    }),
});
