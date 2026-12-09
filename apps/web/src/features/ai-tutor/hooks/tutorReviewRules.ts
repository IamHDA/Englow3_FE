import {
  ANY_STATUS,
  NEW_RESOURCE,
  TUTOR_STATUS_LABELS,
  TutorReportStatus,
  TutorResourceStatus,
  type NewResource,
} from "../constants/tutorReview";
import type {
  TutorReport,
  TutorReportDraft,
  TutorReportPage,
  TutorResource,
  TutorViewer,
} from "../types";

/** The statuses a resource can still be edited in. */
const EDITABLE_RESOURCE_STATUSES: readonly string[] = [
  TutorResourceStatus.DRAFT,
  TutorResourceStatus.REJECTED,
];

/** The statuses a report is finished in: nothing more can be said about it. */
const CLOSED_REPORT_STATUSES: readonly string[] = [
  TutorReportStatus.RESOLVED,
  TutorReportStatus.DISMISSED,
];

/** The statuses a reviewer can still write a proposal in. */
const PROPOSABLE_REPORT_STATUSES: readonly string[] = [
  TutorReportStatus.ASSIGNED,
  TutorReportStatus.PROPOSED,
];

/** What a status is called on screen. A status this screen has no name for is shown as the backend sent it. */
export function tutorStatusLabel(status: string, isVi: boolean) {
  const label = (
    TUTOR_STATUS_LABELS as Partial<Record<string, { vi: string; en: string }>>
  )[status];
  return label ? (isVi ? label.vi : label.en) : status;
}

/** The options of a status filter: everything first, then each status by name. */
export function statusFilterOptions(
  statuses: readonly string[],
  isVi: boolean,
) {
  return [
    { value: ANY_STATUS, label: isVi ? "Tất cả" : "All" },
    ...statuses.map((value) => ({
      value,
      label: tutorStatusLabel(value, isVi),
    })),
  ];
}

/**
 * Where a report sits in the list, counting on from the pages before it. Takes
 * the page and size the backend answered with - `page` counts from 0 - so the
 * numbers follow the page that is on screen and the size it was cut by, not
 * what the pager says. `index` is the row's place on that page, from 0.
 */
export function reportRowNumber(
  { page, size }: Pick<TutorReportPage, "page" | "size">,
  index: number,
) {
  return page * size + index + 1;
}

/** What this viewer may do with a resource. The backend checks again on every call. */
export function resourceRights(
  resource: Pick<TutorResource, "status" | "authorId">,
  viewer: TutorViewer,
) {
  const author = viewer.admin || viewer.profileId === resource.authorId;
  return {
    /** Change the title and body. */
    canEdit: author && EDITABLE_RESOURCE_STATUSES.includes(resource.status),
    /** Send a draft to be reviewed. */
    canSubmit: author && resource.status === TutorResourceStatus.DRAFT,
    /** Publish a submitted resource, or send it back with a reason. */
    canDecide:
      viewer.admin && resource.status === TutorResourceStatus.SUBMITTED,
    /** Start a new version of a published resource. */
    canRevise: resource.status === TutorResourceStatus.PUBLISHED,
    /** Take a published resource out of use. */
    canWithdraw:
      viewer.admin && resource.status === TutorResourceStatus.PUBLISHED,
  };
}

/**
 * What the editor window allows for what it holds: a new resource is open to
 * edit, an existing one only where the viewer may change it. While the window
 * closes it holds nothing, and then there is nothing to lock or save.
 */
export function editorRights(
  editor: TutorResource | NewResource | null,
  viewer: TutorViewer,
) {
  if (editor === null) return { readOnly: false, canSave: false };
  if (editor === NEW_RESOURCE) return { readOnly: false, canSave: true };
  const { canEdit } = resourceRights(editor, viewer);
  return { readOnly: !canEdit, canSave: canEdit };
}

/** What can still be done with a report, by its status. Nothing can until the report has arrived. */
export function reportRights(status?: string) {
  const isOneOf = (statuses: readonly string[]) =>
    status !== undefined && statuses.includes(status);
  return {
    /** Finished: only the outcome is shown. */
    closed: isOneOf(CLOSED_REPORT_STATUSES),
    /** A proposal can be written or rewritten. */
    canPropose: isOneOf(PROPOSABLE_REPORT_STATUSES),
    /** A proposal is waiting for an administrator to settle it. */
    canResolve: status === TutorReportStatus.PROPOSED,
  };
}

/** What the reviewer's fields start from: what the report already says, or blank when it is not known. */
export function reportDraftOf(
  report?: Pick<TutorReport, "assignedTo" | "reviewerNote" | "correction">,
): TutorReportDraft {
  return {
    assignee: report?.assignedTo ?? null,
    reviewNote: report?.reviewerNote ?? "",
    correction: report?.correction ?? "",
  };
}
