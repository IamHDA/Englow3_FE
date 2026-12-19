import { mutationOptions, queryOptions } from "@tanstack/react-query";

import { unwrap, type ApiClient } from "./client";
import type { paths } from "./generated/backend";

type QueryOf<Path extends keyof paths> = paths[Path] extends {
  get: { parameters: { query?: infer Query } };
}
  ? NonNullable<Query>
  : never;

/** A filter a screen has not set may be `null` or left out; neither is sent. */
type Unset<Query> = { [Key in keyof Query]?: Query[Key] | null };

export type DictationCatalogueParams = Unset<
  Omit<QueryOf<"/api/dictation/catalogue">, "sort">
>;
export type DictationLessonsParams = Unset<
  Omit<QueryOf<"/api/dictation/lessons">, "sort">
>;
export type DictationStatsParams = Unset<QueryOf<"/api/dictation/stats">>;
export type DictationSubmitVariables = {
  sentenceId: string;
  response: string;
  /** Sent only when there is one: a retry of the same answer carries the same id. */
  submissionId?: string | null;
};

/** What the BFF capped a page at: the backend trusts the size it is given. */
const MAX_PAGE_SIZE = 100;
const CATALOGUE_PAGE_SIZE = 12;
const LESSONS_PAGE_SIZE = 20;
const STATS_PERIOD_DAYS = 7;

/** Drops what is unset - null, undefined, "" - as the BFF's query string did; 0 stays. */
function compact<Query extends object>(
  query: Query,
): { [Key in keyof Query]?: NonNullable<Query[Key]> } {
  return Object.fromEntries(
    Object.entries(query).filter(([, value]) => value != null && value !== ""),
  ) as { [Key in keyof Query]?: NonNullable<Query[Key]> };
}

function pageSize(size: number | null | undefined, fallback: number) {
  return Math.min(size ?? fallback, MAX_PAGE_SIZE);
}

/**
 * The query as it is sent, with the defaults the BFF used to fill in. Both the
 * request and the cache key are built from it, so asking for a default
 * explicitly is the same query as leaving it out.
 */
function catalogueQuery(params: DictationCatalogueParams) {
  return compact({
    topic: params.topic,
    title: params.title,
    level: params.level,
    progress: params.progress,
    order: params.order ?? "recent",
    page: params.page ?? 0,
    size: pageSize(params.size, CATALOGUE_PAGE_SIZE),
  });
}

function lessonsQuery(params: DictationLessonsParams) {
  return compact({
    topic: params.topic,
    title: params.title,
    page: params.page ?? 0,
    size: pageSize(params.size, LESSONS_PAGE_SIZE),
  });
}

function statsQuery(params: DictationStatsParams) {
  return { periodDays: params.periodDays ?? STATS_PERIOD_DAYS };
}

/**
 * Query keys, shared by the web app and the phone. Everything starts with
 * `all`, so one call can drop or refresh the whole module; `anyLesson` and
 * `anyStats` are the prefixes of every lesson and every stats period.
 */
export const dictationKeys = {
  all: ["dictation"] as const,
  anyLesson: ["dictation", "lesson"] as const,
  anyStats: ["dictation", "stats"] as const,
  catalogue: (params: DictationCatalogueParams = {}) =>
    [...dictationKeys.all, "catalogue", catalogueQuery(params)] as const,
  lessons: (params: DictationLessonsParams = {}) =>
    [...dictationKeys.all, "lessons", lessonsQuery(params)] as const,
  lesson: (id: string) => [...dictationKeys.anyLesson, id] as const,
  stats: (params: DictationStatsParams = {}) =>
    [...dictationKeys.anyStats, statsQuery(params)] as const,
  mistakes: () => [...dictationKeys.all, "mistakes"] as const,
};

/**
 * Query options for each read. Spread them into `useQuery`, with whatever the
 * screen adds (`enabled`, `select`).
 */
export const dictationQueries = {
  catalogue: (api: ApiClient, params: DictationCatalogueParams = {}) =>
    queryOptions({
      queryKey: dictationKeys.catalogue(params),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/dictation/catalogue", {
            params: { query: catalogueQuery(params) },
            signal,
          }),
        ),
    }),

  lessons: (api: ApiClient, params: DictationLessonsParams = {}) =>
    queryOptions({
      queryKey: dictationKeys.lessons(params),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/dictation/lessons", {
            params: { query: lessonsQuery(params) },
            signal,
          }),
        ),
    }),

  lesson: (api: ApiClient, id: string) =>
    queryOptions({
      queryKey: dictationKeys.lesson(id),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/dictation/lessons/{id}", {
            params: { path: { id } },
            signal,
          }),
        ),
    }),

  stats: (api: ApiClient, params: DictationStatsParams = {}) =>
    queryOptions({
      queryKey: dictationKeys.stats(params),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/dictation/stats", {
            params: { query: statsQuery(params) },
            signal,
          }),
        ),
    }),

  /** Lines this learner keeps getting wrong, across every lesson. */
  mistakes: (api: ApiClient) =>
    queryOptions({
      queryKey: dictationKeys.mistakes(),
      queryFn: ({ signal }) =>
        unwrap(api.GET("/api/dictation/mistakes", { signal })),
    }),
};

export const dictationMutations = {
  /**
   * The only call that returns a transcript, and only in exchange for an
   * answer. It invalidates nothing: a practice session is reading the lesson
   * it submits to, and a screen that wants the lists refreshed says so.
   */
  submit: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...dictationKeys.all, "submit"],
      mutationFn: ({
        sentenceId,
        response,
        submissionId,
      }: DictationSubmitVariables) =>
        unwrap(
          api.POST("/api/dictation/sentences/{id}/attempts", {
            params: { path: { id: sentenceId } },
            body: {
              response,
              ...(submissionId != null ? { submissionId } : {}),
            },
          }),
        ),
    }),
};
