import { QueryClient } from "@tanstack/react-query";

/**
 * One `QueryClient`, configured the same way for the web app and the phone, to
 * behave as the Apollo client they replaced did - so moving a screen to
 * `@englow3/api` changes how it fetches, not what the learner sees:
 *
 * - `staleTime: 0` - what Apollo's `cache-and-network` does: a query shows what
 *   it has cached and asks the server again each time a screen mounts.
 * - `gcTime: Infinity` - Apollo's cache never evicts, so a lesson opened ten
 *   minutes ago still shows at once while it refreshes. Sign-out and the
 *   per-user provider drop the cache instead.
 * - `retry: false` - Apollo has no retry link; a failed request fails once and
 *   the screen's Retry button is the way to try again.
 * - no refetch on window focus or reconnect - Apollo does neither.
 * - `networkMode: "always"` - Apollo always sends the request. React Query's
 *   default pauses a query while the browser reports itself offline, which
 *   would leave a screen on its skeleton instead of showing its error state.
 */
export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 0,
        gcTime: Infinity,
        retry: false,
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
        networkMode: "always",
      },
      mutations: {
        retry: false,
        networkMode: "always",
      },
    },
  });
}
