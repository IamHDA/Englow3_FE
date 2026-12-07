import { mutationOptions, queryOptions } from "@tanstack/react-query";

import { unwrap, type ApiClient } from "./client";

/**
 * A 204 means "none yet": `unwrap` hands back no data for it, which the
 * generated type (a 200 with a body) does not allow for.
 */
function orNull<Data>(data: Data | undefined): Data | null {
  return data ?? null;
}

/**
 * Query keys, shared by the web app and the phone. Everything starts with
 * `all`, so one call can drop or refresh the whole module.
 */
export const roadmapKeys = {
  all: ["roadmap"] as const,
  current: () => [...roadmapKeys.all, "current"] as const,
  latestLevelCheck: () =>
    [...roadmapKeys.all, "level-check", "latest"] as const,
};

/**
 * Query options for each read. Spread them into `useQuery`, with whatever the
 * screen adds (`enabled`, `refetchInterval`, `gcTime`).
 */
export const roadmapQueries = {
  /**
   * The plan in play, else the newest one (failed or finished), else `null`
   * for a learner who has never had one. Reading it can start an automatic
   * replan when the learner is a week behind.
   */
  current: (api: ApiClient) =>
    queryOptions({
      queryKey: roadmapKeys.current(),
      queryFn: async ({ signal }) =>
        orNull(await unwrap(api.GET("/api/roadmap", { signal }))),
    }),

  /** The learner's most recent level check, or `null` when they never started one. */
  latestLevelCheck: (api: ApiClient) =>
    queryOptions({
      queryKey: roadmapKeys.latestLevelCheck(),
      queryFn: async ({ signal }) =>
        orNull(
          await unwrap(api.GET("/api/roadmap/level-checks/latest", { signal })),
        ),
    }),
};

/**
 * None of them invalidates anything: a screen that shows the roadmap says what
 * to refresh after it, as the GraphQL screens did with `refetch()`.
 */
export const roadmapMutations = {
  /** A plan for the learner's current goal; the same goal gets the same plan. */
  create: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...roadmapKeys.all, "create"],
      mutationFn: () => unwrap(api.POST("/api/roadmap")),
    }),

  /** Turns the roadmap off. Answers with no content. */
  abandon: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...roadmapKeys.all, "abandon"],
      mutationFn: () => unwrap(api.DELETE("/api/roadmap")),
    }),

  /**
   * Opens the learner's attempt of the level check paper, or returns the one
   * already open (`resumed`). The sections are sat, and Speaking skipped,
   * through the exam routes.
   */
  startLevelCheck: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...roadmapKeys.all, "start-level-check"],
      mutationFn: () => unwrap(api.POST("/api/roadmap/level-checks")),
    }),
};
