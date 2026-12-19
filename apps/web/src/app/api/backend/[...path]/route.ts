import {
  createSupabaseServerClient,
  rememberSessionPreference,
} from "@/lib/supabase/server";
import { backendBaseUrl } from "@/server/backend";
import { refuseCrossSite } from "@/server/csrf";
import { forwardAsUser } from "@/server/forward";
import {
  clientKey,
  createRateLimiter,
  generalLimit,
  tooManyRequests,
} from "@/server/rateLimit";
import { bodyLimit, guardBody, requestTooLarge } from "@/server/requestSize";

export const dynamic = "force-dynamic";
// Uploads, exports and the tutor stream are the slow ones; everything else
// ends long before this.
export const maxDuration = 60;

/**
 * The browser's one way to the Spring backend. The session cookie belongs to
 * this origin and Spring lives on another, so a page cannot send it there -
 * and must not hold the token itself. This route reads the cookie on the
 * server, adds the token, and passes the request on unchanged: method, query,
 * body (an upload is streamed, not buffered) and the answer, status and
 * content type included.
 *
 * It owns what is tied to this origin's cookie: the cross-site check, a
 * per-caller ceiling, how big a body it will carry (`requestSize`), and
 * clearing the cookie once an account is erased. Which endpoints exist, what
 * their input may be and who may call them is Spring's to decide.
 *
 * The caller's address is not passed on: Spring does not read the proxy
 * headers, and applies its own limits per user.
 */

/** Spring's own routes all live under this, and nothing here reaches past it. */
const API_ROOT = "api";

/** Under the function's `maxDuration`, so a hung backend answers 502, not a platform timeout. */
const TIMEOUT_MS = 58_000;

/** Plain path segments only: nothing that could climb out of Spring's `/api`. */
const SEGMENT = /^[A-Za-z0-9_-]+$/;

const allow = createRateLimiter(generalLimit);

const ERASE_PATH = "api/user/me/erase";

/** Erasing is done once; a handful of tries a minute covers a mistyped email and stops a script. */
const allowErase = createRateLimiter({ windowMs: 60_000, max: 5 });

type Context = { params: Promise<{ path: string[] }> };

async function handle(request: Request, { params }: Context) {
  const segments = (await params).path;
  if (
    segments.length < 2 ||
    segments[0] !== API_ROOT ||
    !segments.every((segment) => SEGMENT.test(segment))
  ) {
    return Response.json({ code: "NOT_FOUND" }, { status: 404 });
  }

  const refused = refuseCrossSite(request);
  if (refused) return refused;
  const key = clientKey(request);
  if (!allow(key)) return tooManyRequests();
  const path = segments.join("/");
  if (path === ERASE_PATH && !allowErase(key)) return tooManyRequests();

  const hasBody = request.method !== "GET" && request.method !== "HEAD";
  // The body is held to its limit before any of it goes on: a length that is
  // over is refused unread, and one that is not declared is counted as it
  // streams through.
  const guarded = hasBody
    ? guardBody(
        request,
        bodyLimit(request.method, path, request.headers.get("content-type")),
      )
    : null;
  if (guarded?.refusal) return guarded.refusal;
  const answer = await forwardAsUser(
    `${backendBaseUrl}/${path}${new URL(request.url).search}`,
    {
      method: request.method,
      body: guarded?.body,
      contentType: request.headers.get("content-type"),
      timeoutMs: TIMEOUT_MS,
      // A read (the tutor stream above all) stops when the browser leaves; a
      // write does not, so an accepted upload is not abandoned halfway
      // because a tab closed.
      signal: hasBody ? undefined : request.signal,
      // A send cut short by the size guard is the caller's doing, not Spring's.
      unreachable: () =>
        guarded?.exceeded()
          ? requestTooLarge()
          : Response.json({ code: "BACKEND_UNAVAILABLE" }, { status: 502 }),
    },
  );

  // Spring deletes the sign-in itself, so the cookie left behind names someone
  // who no longer exists; clearing it stops the next page load from treating
  // this browser as a user. Any success counts: Spring answers 204, its
  // published description says 200, and both mean the account is gone.
  if (path === ERASE_PATH && answer.ok) {
    const supabase = await createSupabaseServerClient();
    await supabase.auth.signOut({ scope: "local" }).catch(() => undefined);
    await rememberSessionPreference(false);
  }
  return answer;
}

export const GET = handle;
export const POST = handle;
export const PUT = handle;
export const DELETE = handle;
