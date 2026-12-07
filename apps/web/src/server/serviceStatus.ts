import { backendBaseUrl } from "./backend";

export type ServiceState = "ready" | "unavailable" | "unconfigured";
export type ServiceStatus = { backend: ServiceState; ai: ServiceState };

const PROBE_TIMEOUT_MS = 3000;
/** How long one answer is reused for everyone who asks meanwhile. */
const SHARE_MS = 2000;

/**
 * Asks a service whether it is ready. No identity is sent, and no inference
 * endpoint is called: a probe is a plain `GET` of a health URL that the
 * server's own configuration names.
 *
 * A 200 alone is not readiness, since a host that is still starting can answer
 * with a loading page; the body has to say `UP`.
 */
export async function probeService(
  url: string | undefined,
): Promise<ServiceState> {
  if (!url) return "unconfigured";
  try {
    const response = await fetch(url, {
      signal: AbortSignal.timeout(PROBE_TIMEOUT_MS),
      cache: "no-store",
      redirect: "error",
    });
    if (!response.ok) return "unavailable";
    const body = (await response.json()) as { status?: string };
    return body.status === "UP" || body.status === "up"
      ? "ready"
      : "unavailable";
  } catch {
    return "unavailable";
  }
}

let pending: Promise<ServiceStatus> | undefined;
let completedAt = 0;

/**
 * Whether Spring and the AI service are ready, probed side by side. Best
 * effort coalescing per instance, never a global or distributed lock: callers
 * that arrive while a probe runs, or within two seconds of one, share it.
 */
export function probeServices(): Promise<ServiceStatus> {
  if (!pending || Date.now() - completedAt > SHARE_MS) {
    completedAt = Infinity;
    pending = Promise.all([
      probeService(`${backendBaseUrl}/actuator/health/readiness`),
      probeService(process.env.AI_HEALTH_URL),
    ]).then(([backend, ai]) => {
      completedAt = Date.now();
      return { backend, ai };
    });
  }
  return pending;
}
