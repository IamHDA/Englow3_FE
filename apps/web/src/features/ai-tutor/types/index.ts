import type {
  TutorConversationSummary as ApiTutorConversationSummary,
  TutorMessage as ApiTutorMessage,
  TutorOperations as ApiTutorOperations,
  TutorReplyHistory as ApiTutorReplyHistory,
  TutorReport as ApiTutorReport,
  TutorReportPage as ApiTutorReportPage,
  TutorResource as ApiTutorResource,
  TutorResourcePage as ApiTutorResourcePage,
  TutorReviewer as ApiTutorReviewer,
} from "@englow3/api";

/**
 * Taken straight from the types of `@englow3/api`, never declared again here.
 * A hand-written type with optional fields swallows a missing field: it becomes
 * `undefined` for good instead of a compile error.
 */
export type TutorMessage = ApiTutorMessage;

export type TutorConversationSummary = ApiTutorConversationSummary;

/** The versions of one reply, and whether the learner may still pick another. */
export type TutorReplyHistory = ApiTutorReplyHistory;

/** The shared AI queue as the back office sees it: the counts and, when there are samples, the timings. */
export type TutorOperations = ApiTutorOperations;

/** One entry of the knowledge library. */
export type TutorResource = ApiTutorResource;

/** One page of the knowledge library. */
export type TutorResourcePage = ApiTutorResourcePage;

/** A learner's report on a tutor answer, with the reviewer's side of it. */
export type TutorReport = ApiTutorReport;

/** One page of the report queue. */
export type TutorReportPage = ApiTutorReportPage;

/** Someone a report can be assigned to. */
export type TutorReviewer = ApiTutorReviewer;

/** Who is looking at the back-office screen. An administrator may act on every resource; staff only on their own. */
export type TutorViewer = {
  admin: boolean;
  /** The signed-in person's profile id, once it is known. */
  profileId?: string;
};

/** What a reviewer has typed into an open report and not yet sent. */
export type TutorReportDraft = {
  /** The id of the person the report is assigned to. */
  assignee: string | null;
  reviewNote: string;
  correction: string;
};
