import { describe, expect, it } from "vitest";

import {
  ANY_STATUS,
  NEW_RESOURCE,
  REPORT_STATUS_FILTERS,
  RESOURCE_STATUS_FILTERS,
  TUTOR_STATUS_LABELS,
  TutorReportStatus,
  TutorResourceStatus,
} from "../constants/tutorReview";
import type { TutorResource, TutorViewer } from "../types";
import {
  editorRights,
  reportDraftOf,
  reportRights,
  reportRowNumber,
  resourceRights,
  statusFilterOptions,
  tutorStatusLabel,
} from "./tutorReviewRules";

const ADMIN: TutorViewer = { admin: true, profileId: "admin-1" };
const AUTHOR: TutorViewer = { admin: false, profileId: "me" };
const OTHER: TutorViewer = { admin: false, profileId: "someone-else" };
const UNKNOWN: TutorViewer = { admin: false };

const resource = (status: string, authorId = "me"): TutorResource => ({
  id: "r1",
  documentId: "d1",
  versionNumber: 1,
  title: "Title",
  body: "Body",
  status,
  authorId,
  reviewNote: null,
  rowVersion: 4,
});

describe("tutorStatusLabel", () => {
  it("names every status the screen knows, in both languages", () => {
    for (const [status, label] of Object.entries(TUTOR_STATUS_LABELS)) {
      expect(tutorStatusLabel(status, true)).toBe(label.vi);
      expect(tutorStatusLabel(status, false)).toBe(label.en);
    }
    expect(tutorStatusLabel(TutorReportStatus.PROPOSED, false)).toBe(
      "Awaiting decision",
    );
  });

  it("shows a status it has no name for as the backend sent it", () => {
    expect(tutorStatusLabel("SOMETHING_NEW", true)).toBe("SOMETHING_NEW");
    expect(tutorStatusLabel("", false)).toBe("");
  });
});

describe("statusFilterOptions", () => {
  it("offers everything first, then each status by name, in the order given", () => {
    expect(statusFilterOptions(REPORT_STATUS_FILTERS, false)).toEqual([
      { value: ANY_STATUS, label: "All" },
      { value: "OPEN", label: "New" },
      { value: "ASSIGNED", label: "Assigned" },
      { value: "PROPOSED", label: "Awaiting decision" },
      { value: "RESOLVED", label: "Resolved" },
      { value: "DISMISSED", label: "Dismissed" },
    ]);
  });

  it("is in Vietnamese on request", () => {
    const options = statusFilterOptions(RESOURCE_STATUS_FILTERS, true);
    expect(options[0]).toEqual({ value: ANY_STATUS, label: "Tất cả" });
    expect(options.map((option) => option.value)).toEqual([
      "",
      "DRAFT",
      "SUBMITTED",
      "PUBLISHED",
      "REJECTED",
      "ARCHIVED",
    ]);
    expect(options[1].label).toBe("Bản nháp");
  });

  it("matches every status with the empty value", () => {
    expect(ANY_STATUS).toBe("");
  });
});

describe("reportRowNumber", () => {
  it("starts at 1 on the first page, which the backend counts as page 0", () => {
    expect(reportRowNumber({ page: 0, size: 15 }, 0)).toBe(1);
    expect(reportRowNumber({ page: 0, size: 15 }, 14)).toBe(15);
  });

  it("carries on from the pages before it", () => {
    expect(reportRowNumber({ page: 1, size: 15 }, 0)).toBe(16);
    expect(reportRowNumber({ page: 2, size: 15 }, 4)).toBe(35);
  });

  it("counts by the size the backend cut the page to, not one of its own", () => {
    expect(reportRowNumber({ page: 2, size: 10 }, 3)).toBe(24);
  });
});

describe("resourceRights", () => {
  it("lets an author edit and submit only a draft, and edit a rejected one", () => {
    expect(
      resourceRights(resource(TutorResourceStatus.DRAFT), AUTHOR),
    ).toMatchObject({
      canEdit: true,
      canSubmit: true,
    });
    expect(
      resourceRights(resource(TutorResourceStatus.REJECTED), AUTHOR),
    ).toMatchObject({
      canEdit: true,
      canSubmit: false,
    });
    for (const status of [
      TutorResourceStatus.SUBMITTED,
      TutorResourceStatus.PUBLISHED,
      TutorResourceStatus.ARCHIVED,
      "SOMETHING_NEW",
    ])
      expect(resourceRights(resource(status), AUTHOR)).toMatchObject({
        canEdit: false,
        canSubmit: false,
      });
  });

  it("keeps staff away from other people's resources", () => {
    for (const status of [
      TutorResourceStatus.DRAFT,
      TutorResourceStatus.REJECTED,
    ])
      expect(resourceRights(resource(status), OTHER)).toMatchObject({
        canEdit: false,
        canSubmit: false,
      });
  });

  it("lets an administrator act on everyone's drafts and rejected resources", () => {
    expect(
      resourceRights(resource(TutorResourceStatus.DRAFT, "other"), ADMIN),
    ).toMatchObject({
      canEdit: true,
      canSubmit: true,
    });
    expect(
      resourceRights(resource(TutorResourceStatus.REJECTED, "other"), ADMIN),
    ).toMatchObject({
      canEdit: true,
      canSubmit: false,
    });
  });

  it("does not take someone with no profile yet for the author", () => {
    expect(
      resourceRights(resource(TutorResourceStatus.DRAFT), UNKNOWN).canEdit,
    ).toBe(false);
  });

  it("leaves publishing and sending back to administrators, on submitted resources only", () => {
    expect(
      resourceRights(resource(TutorResourceStatus.SUBMITTED), ADMIN).canDecide,
    ).toBe(true);
    expect(
      resourceRights(resource(TutorResourceStatus.SUBMITTED), AUTHOR).canDecide,
    ).toBe(false);
    for (const status of [
      TutorResourceStatus.DRAFT,
      TutorResourceStatus.PUBLISHED,
      TutorResourceStatus.REJECTED,
    ])
      expect(resourceRights(resource(status), ADMIN).canDecide).toBe(false);
  });

  it("offers a new version of a published resource to anyone, and withdrawing it only to administrators", () => {
    const published = resource(TutorResourceStatus.PUBLISHED, "other");
    expect(resourceRights(published, ADMIN)).toMatchObject({
      canRevise: true,
      canWithdraw: true,
    });
    expect(resourceRights(published, OTHER)).toMatchObject({
      canRevise: true,
      canWithdraw: false,
    });
    expect(
      resourceRights(resource(TutorResourceStatus.DRAFT), ADMIN),
    ).toMatchObject({
      canRevise: false,
      canWithdraw: false,
    });
  });
});

describe("editorRights", () => {
  it("opens a new resource to edit and save", () => {
    expect(editorRights(NEW_RESOURCE, AUTHOR)).toEqual({
      readOnly: false,
      canSave: true,
    });
    expect(editorRights(NEW_RESOURCE, UNKNOWN)).toEqual({
      readOnly: false,
      canSave: true,
    });
  });

  it("opens an existing resource to edit only where the viewer may change it", () => {
    expect(editorRights(resource(TutorResourceStatus.DRAFT), AUTHOR)).toEqual({
      readOnly: false,
      canSave: true,
    });
    expect(editorRights(resource(TutorResourceStatus.DRAFT), OTHER)).toEqual({
      readOnly: true,
      canSave: false,
    });
    expect(
      editorRights(resource(TutorResourceStatus.PUBLISHED), ADMIN),
    ).toEqual({
      readOnly: true,
      canSave: false,
    });
    expect(
      editorRights(resource(TutorResourceStatus.REJECTED, "other"), ADMIN),
    ).toEqual({
      readOnly: false,
      canSave: true,
    });
  });

  it("holds nothing to lock or save while the window closes", () => {
    expect(editorRights(null, ADMIN)).toEqual({
      readOnly: false,
      canSave: false,
    });
  });
});

describe("reportRights", () => {
  it("finishes a report in RESOLVED or DISMISSED", () => {
    expect(reportRights(TutorReportStatus.RESOLVED).closed).toBe(true);
    expect(reportRights(TutorReportStatus.DISMISSED).closed).toBe(true);
    for (const status of [
      TutorReportStatus.OPEN,
      TutorReportStatus.ASSIGNED,
      TutorReportStatus.PROPOSED,
      "SOMETHING_NEW",
    ])
      expect(reportRights(status).closed).toBe(false);
  });

  it("takes a proposal on an assigned or proposed report only", () => {
    expect(reportRights(TutorReportStatus.ASSIGNED).canPropose).toBe(true);
    expect(reportRights(TutorReportStatus.PROPOSED).canPropose).toBe(true);
    for (const status of [
      TutorReportStatus.OPEN,
      TutorReportStatus.RESOLVED,
      TutorReportStatus.DISMISSED,
    ])
      expect(reportRights(status).canPropose).toBe(false);
  });

  it("settles only a report that has a proposal", () => {
    expect(reportRights(TutorReportStatus.PROPOSED).canResolve).toBe(true);
    expect(reportRights(TutorReportStatus.ASSIGNED).canResolve).toBe(false);
  });

  it("allows nothing until the report has arrived", () => {
    expect(reportRights(undefined)).toEqual({
      closed: false,
      canPropose: false,
      canResolve: false,
    });
  });
});

describe("reportDraftOf", () => {
  it("starts from what the report already says", () => {
    expect(
      reportDraftOf({
        assignedTo: "s1",
        reviewerNote: "Note",
        correction: "Fix",
      }),
    ).toEqual({ assignee: "s1", reviewNote: "Note", correction: "Fix" });
  });

  it("is blank for a report with nothing written, and when there is no report", () => {
    const blank = { assignee: null, reviewNote: "", correction: "" };
    expect(
      reportDraftOf({
        assignedTo: null,
        reviewerNote: null,
        correction: null,
      }),
    ).toEqual(blank);
    expect(reportDraftOf()).toEqual(blank);
  });
});
