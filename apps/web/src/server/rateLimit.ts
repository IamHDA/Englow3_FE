/**
 * A fixed-window ceiling per caller, kept in memory.
 *
 * Best effort and deliberately simple: each server instance counts for itself
 * and a cold start resets it. Spring sees only this app's servers, not the
 * people behind them, so the per-person ceiling is applied here, where the real
 * address is known.
 */
export function createRateLimiter({
  windowMs,
  max,
}: {
  windowMs: number;
  max: number;
}) {
  const windows = new Map<string, { resetAt: number; count: number }>();

  return function allow(key: string, now = Date.now()): boolean {
    // Keeps the map from growing with every address ever seen.
    if (windows.size > 5000) {
      for (const [k, w] of windows) if (w.resetAt <= now) windows.delete(k);
    }
    const current = windows.get(key);
    if (!current || current.resetAt <= now) {
      windows.set(key, { resetAt: now + windowMs, count: 1 });
      return true;
    }
    current.count += 1;
    return current.count <= max;
  };
}

/** The ceiling for an ordinary proxied route, set per deployment by the env. */
export const generalLimit = {
  windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS) || 60_000,
  max: Number(process.env.RATE_LIMIT_MAX) || 300,
};

/**
 * The caller's address. On Vercel `x-vercel-forwarded-for` is set by the
 * platform and cannot be supplied by the caller; elsewhere the first hop of
 * `x-forwarded-for` is the best that is available.
 */
export function clientAddress(headers: Headers): string | undefined {
  return (
    headers.get("x-vercel-forwarded-for") ??
    headers.get("x-forwarded-for")?.split(",")[0].trim()
  );
}

export function clientKey(request: Request): string {
  return clientAddress(request.headers) ?? "local";
}

export function tooManyRequests(): Response {
  return Response.json(
    { code: "TOO_MANY_REQUESTS" },
    { status: 429, headers: { "retry-after": "60" } },
  );
}
