import { z } from "zod";
import { NextResponse } from "next/server";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  isHttps,
  OAUTH_RETURN_COOKIE,
  OAUTH_RETURN_MAX_AGE,
} from "@/lib/supabase/cookies";
import { authFailure, readAuthRequest } from "@/server/authRoute";
import { requestOrigin } from "@/server/csrf";
import { safeNext } from "@/features/auth/safeNext";

export const dynamic = "force-dynamic";

const body = z.object({
  provider: z.enum(["google", "facebook"]),
  next: z.string().max(4096).optional(),
});

/**
 * Starts a social sign-in. The PKCE verifier Supabase generates is kept in an
 * HttpOnly cookie, and the page is only handed the provider's address to go to;
 * /auth/callback finishes the exchange on the server.
 */
export async function POST(request: Request) {
  const read = await readAuthRequest(request, body);
  if (!read.ok) return read.response;

  const supabase = await createSupabaseServerClient();
  const callback = new URL("/auth/callback", requestOrigin(request));
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: read.value.provider,
    options: {
      redirectTo: callback.toString(),
      skipBrowserRedirect: true,
    },
  });
  if (error || !data.url) return authFailure(error);

  const response = NextResponse.json(
    { url: data.url },
    { headers: { "cache-control": "no-store" } },
  );
  // Supabase matches the query string too: ?next=... does not match an exact
  // /auth/callback allowlist entry. Keep the return path on this origin instead.
  response.cookies.set(OAUTH_RETURN_COOKIE, safeNext(read.value.next ?? null), {
    httpOnly: true,
    sameSite: "lax",
    secure: isHttps(request.headers, new URL(request.url).protocol),
    path: "/",
    maxAge: read.value.next ? OAUTH_RETURN_MAX_AGE : 0,
  });
  return response;
}
