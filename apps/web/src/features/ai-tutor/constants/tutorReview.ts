/** Where a library resource stands. The values are the backend's own status names. */
export const TutorResourceStatus = {
  DRAFT: "DRAFT",
  SUBMITTED: "SUBMITTED",
  PUBLISHED: "PUBLISHED",
  REJECTED: "REJECTED",
  ARCHIVED: "ARCHIVED",
} as const;
export type TutorResourceStatus =
  (typeof TutorResourceStatus)[keyof typeof TutorResourceStatus];

/** Where a learner's report on a tutor answer stands. The values are the backend's own status names. */
export const TutorReportStatus = {
  OPEN: "OPEN",
  ASSIGNED: "ASSIGNED",
  PROPOSED: "PROPOSED",
  RESOLVED: "RESOLVED",
  DISMISSED: "DISMISSED",
} as const;
export type TutorReportStatus =
  (typeof TutorReportStatus)[keyof typeof TutorReportStatus];

/** What a reviewer asks the backend to do with a resource. */
export const TutorResourceAction = {
  SUBMIT: "SUBMIT",
  PUBLISH: "PUBLISH",
  REJECT: "REJECT",
  ARCHIVE: "ARCHIVE",
  REVISION: "REVISION",
} as const;
export type TutorResourceAction =
  (typeof TutorResourceAction)[keyof typeof TutorResourceAction];

/** The actions that need a written reason before they are sent. */
export type TutorDecisionAction =
  typeof TutorResourceAction.REJECT | typeof TutorResourceAction.ARCHIVE;

/** What a reviewer asks the backend to do with a report. */
export const TutorReportAction = {
  ASSIGN: "ASSIGN",
  PROPOSE: "PROPOSE",
  RESOLVE: "RESOLVE",
  DISMISS: "DISMISS",
} as const;
export type TutorReportAction =
  (typeof TutorReportAction)[keyof typeof TutorReportAction];

/** The two lists the screen shows. The values are the tab ids. */
export const TutorManagementTab = {
  REPORTS: "reports",
  RESOURCES: "resources",
} as const;
export type TutorManagementTab =
  (typeof TutorManagementTab)[keyof typeof TutorManagementTab];

/** The status filter value that lets every status through. */
export const ANY_STATUS = "";

/** The editor's stand-in for a resource that does not exist yet. */
export const NEW_RESOURCE = "new";
export type NewResource = typeof NEW_RESOURCE;

/** The version a resource starts at; the backend moves it on every save. */
export const NEW_RESOURCE_ROW_VERSION = 0;

/** How many reports a page holds. The backend pages them by this and the list is numbered by it. */
export const REPORT_PAGE_SIZE = 15;

/** The statuses a resource list can be narrowed to, in the order they are offered. */
export const RESOURCE_STATUS_FILTERS: readonly TutorResourceStatus[] = [
  TutorResourceStatus.DRAFT,
  TutorResourceStatus.SUBMITTED,
  TutorResourceStatus.PUBLISHED,
  TutorResourceStatus.REJECTED,
  TutorResourceStatus.ARCHIVED,
];

/** The statuses a report list can be narrowed to, in the order they are offered. */
export const REPORT_STATUS_FILTERS: readonly TutorReportStatus[] = [
  TutorReportStatus.OPEN,
  TutorReportStatus.ASSIGNED,
  TutorReportStatus.PROPOSED,
  TutorReportStatus.RESOLVED,
  TutorReportStatus.DISMISSED,
];

/** What each status is called on screen. */
export const TUTOR_STATUS_LABELS: Readonly<
  Record<TutorResourceStatus | TutorReportStatus, { vi: string; en: string }>
> = {
  [TutorResourceStatus.DRAFT]: { vi: "Bản nháp", en: "Draft" },
  [TutorResourceStatus.SUBMITTED]: { vi: "Chờ duyệt", en: "Submitted" },
  [TutorResourceStatus.PUBLISHED]: { vi: "Đã xuất bản", en: "Published" },
  [TutorResourceStatus.REJECTED]: { vi: "Cần sửa", en: "Rejected" },
  [TutorResourceStatus.ARCHIVED]: { vi: "Đã lưu trữ", en: "Archived" },
  [TutorReportStatus.OPEN]: { vi: "Mới nhận", en: "New" },
  [TutorReportStatus.ASSIGNED]: { vi: "Đã phân công", en: "Assigned" },
  [TutorReportStatus.PROPOSED]: {
    vi: "Chờ kết luận",
    en: "Awaiting decision",
  },
  [TutorReportStatus.RESOLVED]: { vi: "Đã xử lý", en: "Resolved" },
  [TutorReportStatus.DISMISSED]: { vi: "Đã đóng", en: "Dismissed" },
};
