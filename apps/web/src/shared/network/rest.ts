import { CSRF_HEADER, CSRF_VALUE } from "@/lib/security/csrf";
import { beginRequest, endRequest } from "./pendingRequests";
import { backendUnavailable } from "./serviceAvailability";
export class RestError extends Error {
  constructor(
    readonly code: string,
    readonly status: number,
  ) {
    super(code);
    this.name = "RestError";
  }
}
export async function rest<T>(
  path: string,
  init: { method?: string; body?: unknown; signal?: AbortSignal } = {},
): Promise<T> {
  const timeout = AbortSignal.timeout(60000);
  const signal = init.signal
    ? AbortSignal.any([init.signal, timeout])
    : timeout;
  beginRequest();
  try {
    const response = await fetch(`/api/bff/rest${path}`, {
      method: init.method ?? "GET",
      cache: "no-store",
      signal,
      headers: {
        [CSRF_HEADER]: CSRF_VALUE,
        ...(init.body !== undefined
          ? { "content-type": "application/json" }
          : {}),
      },
      ...(init.body !== undefined ? { body: JSON.stringify(init.body) } : {}),
    });
    if (!response.ok) {
      const data = await response.json().catch(() => null);
      if (response.status >= 500) backendUnavailable();
      throw new RestError(
        typeof data?.code === "string" ? data.code : "UNKNOWN",
        response.status,
      );
    }
    return (response.status === 204 ? undefined : await response.json()) as T;
  } catch (error) {
    if (!(error instanceof RestError) && !init.signal?.aborted)
      backendUnavailable();
    throw error;
  } finally {
    endRequest();
  }
}
