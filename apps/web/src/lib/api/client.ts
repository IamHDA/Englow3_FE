import { createApiClient } from "@englow3/api";

import { CSRF_HEADER, CSRF_VALUE } from "@/lib/security/csrf";
import { beginRequest, endRequest } from "@/shared/network/pendingRequests";
import { backendUnavailable } from "@/shared/network/serviceAvailability";

/** This app's own route that passes a request on to Spring; see app/api/backend. */
const API_PROXY_URL = "/api/backend";

/** The slowest thing behind the proxy is an export. */
const TIMEOUT_MS = 60_000;

/**
 * Every call counts as pending while it is in flight, and a transport failure
 * or a 5xx tells the app the backend is unavailable, which drives the
 * slow-backend notice and the recovery. The failed call is never replayed. A caller that abandons a request is not an
 * outage.
 *
 * In flight means until the answer starts: the call settles when the headers
 * arrive, so a response that is read as it is written (the tutor's event
 * stream) is pending only while it is being opened, not for as long as it
 * stays open. Its body is still cut off by the same deadline.
 */
async function trackedFetch(request: Request): Promise<Response> {
  const timeout = AbortSignal.timeout(TIMEOUT_MS);
  beginRequest();
  try {
    const response = await fetch(request, {
      // Nothing here is meant to be cached by the browser; the query cache decides.
      cache: "no-store",
      signal: AbortSignal.any([request.signal, timeout]),
    });
    if (response.status >= 500) backendUnavailable();
    return response;
  } catch (error) {
    if (!request.signal.aborted) backendUnavailable();
    throw error;
  } finally {
    endRequest();
  }
}

export function createBrowserApi(baseUrl: string = API_PROXY_URL) {
  return createApiClient({
    baseUrl,
    fetch: trackedFetch,
    // The session is an HttpOnly cookie that the proxy turns into a token, so
    // the page sends no token of its own - only the header the proxy insists on.
    headers: { [CSRF_HEADER]: CSRF_VALUE },
  });
}

/**
 * The browser's typed client for Spring. Browser only: its address is
 * relative, which means nothing on a server. A Server Component uses
 * `@/lib/api/server`.
 */
export const api = createBrowserApi();
