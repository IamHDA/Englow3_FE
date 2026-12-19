import { queryOptions } from "@tanstack/react-query";

import { unwrap, type ApiClient } from "./client";
import type { components } from "./generated/backend";

type Schemas = components["schemas"];

/** What a stop on today's path asks the learner to do. */
export const DailyTaskKind = {
  /** Cards the spaced-repetition schedule says are due. */
  FLASHCARD_REVIEW: "FLASHCARD_REVIEW",
  DICTATION: "DICTATION",
  WRITING: "WRITING",
  SPEAKING: "SPEAKING",
  /** The test closing the current roadmap stage. */
  MILESTONE: "MILESTONE",
} as const;
export type DailyTaskKind = (typeof DailyTaskKind)[keyof typeof DailyTaskKind];

/**
 * There is deliberately no `LOCKED`: nothing gates one piece of content behind
 * another, so `UPCOMING` says "not started", not "you may not".
 */
export const DailyTaskStatus = {
  COMPLETED: "COMPLETED",
  CURRENT: "CURRENT",
  UPCOMING: "UPCOMING",
} as const;
export type DailyTaskStatus =
  (typeof DailyTaskStatus)[keyof typeof DailyTaskStatus];

export const DailyQuestKind = {
  REVIEW_DUE_CARDS: "REVIEW_DUE_CARDS",
  TYPE_SENTENCES: "TYPE_SENTENCES",
  PRACTISE_EVERY_DAY: "PRACTISE_EVERY_DAY",
} as const;
export type DailyQuestKind =
  (typeof DailyQuestKind)[keyof typeof DailyQuestKind];

/**
 * One stop on the learner's path today. `targetId` is the set, lesson, exam or
 * milestone to open; for WRITING and SPEAKING `partId` names the part of the
 * exam to practise. Two tasks can share a `targetId`, so a task is told apart
 * by kind, `targetId` and `partId` together.
 */
export type DailyTask =
  Schemas["com.englow3.progress.dto.response.DailyPathResponse.DailyTaskResponse"];
export type DailyQuest =
  Schemas["com.englow3.progress.dto.response.DailyPathResponse.DailyQuestResponse"];

/**
 * The learner's plan for today: streak, points, tasks and goals.
 * `roadmapStageTitle` is `null` when the learner has no active roadmap and the
 * general rules chose the work; the spec says a plain `string`.
 */
export type DailyPath = Omit<
  Schemas["com.englow3.progress.dto.response.DailyPathResponse"],
  "roadmapStageTitle"
> & { roadmapStageTitle: string | null };

/**
 * Everything the overview counts: the two kinds of authored content, exams,
 * and the AI writing and speaking assessments. The backend sends the kind as a
 * plain string.
 */
export const OverviewContentKind = {
  FLASHCARD_SET: "FLASHCARD_SET",
  DICTATION_LESSON: "DICTATION_LESSON",
  EXAM: "EXAM",
  WRITING_ASSESSMENT: "WRITING_ASSESSMENT",
  SPEAKING_ASSESSMENT: "SPEAKING_ASSESSMENT",
} as const;
export type OverviewContentKind =
  (typeof OverviewContentKind)[keyof typeof OverviewContentKind];

type RawAdminOverview =
  Schemas["com.englow3.progress.dto.response.AdminOverviewResponse"];

/**
 * The administrator's landing page: what is waiting on a decision, how much is
 * live, and whether anyone is using it. The activity figures cover
 * `periodDays` days; `pendingReviewTotal` counts items of every kind.
 */
export type AdminOverview = Omit<RawAdminOverview, "content"> & {
  content: (Omit<RawAdminOverview["content"][number], "kind"> & {
    kind: OverviewContentKind;
  })[];
};

/**
 * Query keys, shared by the web app and the phone. Everything starts with
 * `all`, so one call can drop or refresh the whole module.
 */
export const progressKeys = {
  all: ["progress"] as const,
  dailyPath: () => [...progressKeys.all, "daily-path"] as const,
  adminOverview: () => [...progressKeys.all, "admin-overview"] as const,
};

/**
 * Query options for each read. Spread them into `useQuery`, with whatever the
 * screen adds (`enabled`, `refetchInterval`, `gcTime`).
 */
export const progressQueries = {
  /**
   * The learner's own plan for today. It is a view over the activity tables, not
   * a saved plan, so a screen asks again each time it opens.
   */
  dailyPath: (api: ApiClient) =>
    queryOptions({
      queryKey: progressKeys.dailyPath(),
      queryFn: async ({ signal }) =>
        (await unwrap(api.GET("/api/daily-path", { signal }))) as DailyPath,
    }),

  /** Staff and administrators only: the backend answers 403 to anyone else. */
  adminOverview: (api: ApiClient) =>
    queryOptions({
      queryKey: progressKeys.adminOverview(),
      queryFn: async ({ signal }) =>
        (await unwrap(
          api.GET("/api/admin/overview", { signal }),
        )) as AdminOverview,
    }),
};
