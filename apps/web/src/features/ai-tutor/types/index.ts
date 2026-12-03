import type {
  TutorConversationQuery,
  TutorConversationSummaryFieldsFragment,
  TutorOperationsQuery,
  TutorReplyHistoryQuery,
  TutorReportFieldsFragment,
  TutorReportsQuery,
  TutorResourceFieldsFragment,
  TutorResourcesQuery,
  TutorStaffMembersQuery,
} from "@/lib/graphql/generated/documents";

/**
 * Lấy thẳng từ kiểu codegen sinh ra, không tự khai lại. Một type viết tay với
 * các field optional sẽ nuốt luôn field bị thiếu - nó thành `undefined` vĩnh
 * viễn thay vì thành lỗi biên dịch.
 */
export type TutorMessage =
  TutorConversationQuery["tutorConversation"]["messages"][number];

export type TutorConversationSummary = TutorConversationSummaryFieldsFragment;

/** The versions of one reply, and whether the learner may still pick another. */
export type TutorReplyHistory = TutorReplyHistoryQuery["tutorReplyHistory"];

/** The shared AI queue as the back office sees it: the counts and, when there are samples, the timings. */
export type TutorOperations = TutorOperationsQuery["tutorOperations"];

/** One entry of the knowledge library. */
export type TutorResource = TutorResourceFieldsFragment;

/** One page of the knowledge library. */
export type TutorResourcePage = TutorResourcesQuery["tutorResources"];

/** A learner's report on a tutor answer, with the reviewer's side of it. */
export type TutorReport = TutorReportFieldsFragment;

/** One page of the report queue. */
export type TutorReportPage = TutorReportsQuery["tutorReports"];

/** Someone a report can be assigned to. */
export type TutorReviewer = TutorStaffMembersQuery["tutorStaffMembers"][number];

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
