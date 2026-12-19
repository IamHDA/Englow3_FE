import { userKeys } from "@englow3/api";
import { partialMatchKey, type QueryClient } from "@tanstack/react-query";

/**
 * Whether a query's error is the service being down, rather than the request
 * being wrong. A 5xx (the proxy's own 502 for an unreachable backend included)
 * and a request that never got an answer - offline, timed out - are the
 * service; a 4xx is an answer, and asking again gets the same one.
 *
 * Only an `ApiError` has a status. Anything else a query throws is the
 * transport failing (`fetch`'s `TypeError`, an abort on the client's timeout).
 */
export function isServiceFailure(error: unknown): boolean {
  if (typeof error === "object" && error !== null && "status" in error) {
    const status = (error as { status: unknown }).status;
    return typeof status === "number" && status >= 500;
  }
  return true;
}

/**
 * Asks again for what a screen is showing an error for, once the backend is
 * back: queries that are on screen (they have an enabled observer) and failed
 * because the service was down. Healthy queries, ones that failed for a reason
 * a second try will not change, and ones nothing is watching are left alone,
 * and a mutation is never replayed.
 *
 * The profile is left to `AccountProvider`, which recovers it on its own.
 */
export function refetchAfterRecovery(queryClient: QueryClient): Promise<void> {
  return queryClient.refetchQueries({
    type: "active",
    predicate: (query) =>
      query.state.status === "error" &&
      isServiceFailure(query.state.error) &&
      !partialMatchKey(query.queryKey, userKeys.me()),
  });
}
