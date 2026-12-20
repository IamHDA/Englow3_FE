import { mutationOptions, queryOptions } from "@tanstack/react-query";

import { unwrap, type ApiClient } from "./client";
import type { components } from "./generated/backend";

type Schemas = components["schemas"];

/** `T` with some of its fields replaced: how a plain `string` becomes the set of values it can hold, or a field the spec calls required is allowed to be `null`. */
type With<T, Fields> = Omit<T, keyof Fields> & Fields;

/** Where a marking stands. Spring builds these with `enum.name()`, so its spec carries a plain `string`. */
export const GradingStatus = {
  QUEUED: "QUEUED",
  NEEDS_REVIEW: "NEEDS_REVIEW",
  COMPLETED: "COMPLETED",
  FAILED: "FAILED",
} as const;
export type GradingStatus = (typeof GradingStatus)[keyof typeof GradingStatus];

/** The skills a person marks: the two a machine cannot be left to mark alone. */
export const GradingSkill = {
  WRITING: "WRITING",
  SPEAKING: "SPEAKING",
} as const;
export type GradingSkill = (typeof GradingSkill)[keyof typeof GradingSkill];

/** What the AI proposed for a marking. Back office only: the learner never reads it, and a teacher still decides. */
export type AiDraft = With<
  Schemas["com.englow3.grading.dto.result.ReviewGradingResult.AiDraft"],
  { transcript: string | null }
>;

/**
 * A Writing or Speaking answer's marking. Spring's spec does not mark which of
 * these may be `null`: the ones a marking has not reached yet.
 */
export type Grading = With<
  Schemas["com.englow3.grading.dto.response.ReviewGradingResponse"],
  {
    skill: GradingSkill;
    status: GradingStatus;
    answerText: string | null;
    audioUrl: string | null;
    report: string | null;
    transcript: string | null;
    overall: number | null;
    assignedTo: string | null;
    reviewerId: string | null;
    note: string | null;
    gradedAt: string | null;
    /** Set once the AI has drafted a mark; absent until then. */
    aiDraft?: AiDraft | null;
  }
>;
export type GradingPage = With<
  Schemas["com.englow3.shared.page.PageResponseCom.englow3.grading.dto.response.ReviewGradingResponse"],
  { items: Grading[] }
>;
/** Someone a marking may be handed to. */
export type Reviewer =
  Schemas["com.englow3.grading.dto.response.ReviewerResponse"];

export type GradingQueueParams = {
  status?: GradingStatus | null;
  /** Writing or Speaking; left out, the queue lists both. */
  skill?: GradingSkill | null;
  page?: number | null;
  size?: number | null;
};

/** What the review needs to land: the marking's `revision` it was made against, so a change made meanwhile is refused. */
export type ReviewGradingInput = {
  revision: number;
  note: string;
  report: string;
  transcript?: string | null;
};

export type AssignGradingInput = {
  revision: number;
  /** Who the marking is held by now, or `null` if no one; a different holder refuses the assignment. */
  expectedAssignee: string | null;
  reviewer: string;
  note: string;
};

/** What the queue shows when a screen does not say: the markings waiting for a person, 20 to a page. */
const DEFAULT_STATUS = GradingStatus.NEEDS_REVIEW;
const DEFAULT_PAGE_SIZE = 20;
/** The cap the BFF put on the queue's pages. */
const MAX_PAGE_SIZE = 100;

/** The queue's query as it is sent, with the defaults filled in. Requests and cache keys are built from it. */
function queueQuery({ status, skill, page, size }: GradingQueueParams) {
  return {
    status: status ?? DEFAULT_STATUS,
    // `undefined` is left out of the query string, so no skill means both.
    skill: skill ?? undefined,
    page: page ?? 0,
    size: Math.min(size ?? DEFAULT_PAGE_SIZE, MAX_PAGE_SIZE),
  };
}

export const gradingKeys = {
  all: ["grading"] as const,
  /** Every page of the queue, whatever its status. */
  queues: () => [...gradingKeys.all, "queue"] as const,
  queue: (params: GradingQueueParams = {}) =>
    [...gradingKeys.queues(), queueQuery(params)] as const,
  reviewers: () => [...gradingKeys.all, "reviewers"] as const,
  detail: (id: string) => [...gradingKeys.all, "detail", id] as const,
};

export const gradingQueries = {
  /** The markings of one status, newest first. Staff and administrators only. */
  queue: (api: ApiClient, params: GradingQueueParams = {}) =>
    queryOptions({
      queryKey: gradingKeys.queue(params),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/admin/gradings", {
            params: { query: queueQuery(params) },
            signal,
          }),
        ) as Promise<GradingPage>,
    }),

  /** The people a marking may be handed to. Administrators only. */
  reviewers: (api: ApiClient) =>
    queryOptions({
      queryKey: gradingKeys.reviewers(),
      queryFn: ({ signal }) =>
        unwrap(api.GET("/api/admin/gradings/reviewers", { signal })),
    }),

  detail: (api: ApiClient, id: string) =>
    queryOptions({
      queryKey: gradingKeys.detail(id),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/admin/gradings/{id}", {
            params: { path: { id } },
            signal,
          }),
        ) as Promise<Grading>,
    }),
};

function reviewBody({
  revision,
  note,
  report,
  transcript,
}: ReviewGradingInput) {
  return { revision, note, report, transcript: transcript ?? undefined };
}

export const gradingMutations = {
  /**
   * Hands a marking to a reviewer. Refused with `GRADING_ASSIGNMENT_CHANGED`,
   * `CONCURRENT_UPDATE` or `GRADE_CHANGED` when it changed since it was read.
   */
  assign: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...gradingKeys.all, "assign"],
      mutationFn: ({ id, ...input }: { id: string } & AssignGradingInput) =>
        unwrap(
          api.POST("/api/admin/gradings/{id}/assign", {
            params: { path: { id } },
            body: {
              revision: input.revision,
              expectedAssignee: input.expectedAssignee ?? undefined,
              reviewer: input.reviewer,
              note: input.note,
            },
          }),
        ) as Promise<Grading>,
    }),

  /**
   * Asks the AI to draft a mark for a marking that waits for a person. The draft arrives later as `aiDraft`. Refused
   * with `AI_UNAVAILABLE`, `AI_DAILY_LIMIT_REACHED`, `AI_DRAFT_IN_PROGRESS` or `AI_DRAFT_EXISTS`.
   */
  requestAiDraft: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...gradingKeys.all, "requestAiDraft"],
      mutationFn: ({ id, revision }: { id: string; revision: number }) =>
        unwrap(
          api.POST("/api/admin/gradings/{id}/ai-draft", {
            params: { path: { id } },
            body: { revision },
          }),
        ) as Promise<Grading>,
    }),

  /** Marks an answer that is waiting for a person. Refused like `assign` when it changed meanwhile. */
  review: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...gradingKeys.all, "review"],
      mutationFn: ({ id, ...input }: { id: string } & ReviewGradingInput) =>
        unwrap(
          api.POST("/api/admin/gradings/{id}/review", {
            params: { path: { id } },
            body: reviewBody(input),
          }),
        ) as Promise<Grading>,
    }),

  /** Corrects a marking that is already complete. Administrators only. */
  correct: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...gradingKeys.all, "correct"],
      mutationFn: ({ id, ...input }: { id: string } & ReviewGradingInput) =>
        unwrap(
          api.POST("/api/admin/gradings/{id}/correct", {
            params: { path: { id } },
            body: reviewBody(input),
          }),
        ) as Promise<Grading>,
    }),
};
