import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { TutorReport } from "../types";
import { useTutorReportReview } from "./useTutorReportReview";

const api = vi.hoisted(() => ({
  getReport: vi.fn(),
  review: vi.fn(),
  detail: { data: undefined as unknown, loading: false },
}));
vi.mock("@/lib/graphql/generated/hooks", () => ({
  useTutorReportLazyQuery: () => [api.getReport, api.detail],
  useReviewTutorReportMutation: () => [api.review],
}));

const OPEN_FAILED =
  "Không mở được báo cáo. Báo cáo có thể đã được phân công lại.";

const report = (over: Partial<TutorReport> = {}): TutorReport => ({
  id: "rep-1",
  messageId: "m1",
  revision: 1,
  question: "Q",
  answer: "A",
  learnerNote: null,
  status: "ASSIGNED",
  assignedTo: "staff-1",
  reviewerNote: "Looking into it",
  correction: "Maybe this",
  createdAt: "2026-06-01T09:00:00.000Z",
  resolvedAt: null,
  ...over,
});

/** Makes `report` what the backend returns, and what the lazy query then holds. */
function serve(current: TutorReport) {
  api.detail = { data: { tutorReport: current }, loading: false };
  api.getReport.mockResolvedValue({ data: { tutorReport: current } });
}

function setup() {
  const calls: string[] = [];
  const run = vi.fn(async (task: () => Promise<unknown>) => {
    try {
      await task();
      return true;
    } catch {
      return false;
    }
  });
  const onError = vi.fn();
  const refetchReports = vi.fn(async () => {
    calls.push("refetchReports");
  });
  const hook = renderHook(() =>
    useTutorReportReview({ run, onError, refetchReports }),
  );
  return { ...hook, run, onError, refetchReports, calls };
}

beforeEach(() => {
  vi.clearAllMocks();
  api.detail = { data: undefined, loading: false };
  api.review.mockResolvedValue({ data: {} });
  serve(report());
});

describe("opening a report", () => {
  it("selects it, clears the banner, fetches it, and fills the fields from what it says", async () => {
    const { result, onError } = setup();
    expect(result.current.selected).toBeNull();
    expect(result.current.draft).toEqual({
      assignee: null,
      reviewNote: "",
      correction: "",
    });

    await act(async () => {
      await result.current.open("rep-1");
    });

    expect(api.getReport).toHaveBeenCalledWith({ variables: { id: "rep-1" } });
    expect(onError).toHaveBeenCalledExactlyOnceWith(null);
    expect(result.current.selected).toBe("rep-1");
    expect(result.current.report?.id).toBe("rep-1");
    expect(result.current.draft).toEqual({
      assignee: "staff-1",
      reviewNote: "Looking into it",
      correction: "Maybe this",
    });
  });

  it("starts the fields blank for a report nobody has written on", async () => {
    serve(
      report({
        status: "OPEN",
        assignedTo: null,
        reviewerNote: null,
        correction: null,
      }),
    );
    const { result } = setup();
    await act(async () => {
      await result.current.open("rep-1");
    });
    expect(result.current.draft).toEqual({
      assignee: null,
      reviewNote: "",
      correction: "",
    });
  });

  it("drops what was typed for the previous report", async () => {
    const { result } = setup();
    await act(async () => {
      await result.current.open("rep-1");
    });
    act(() => result.current.changeDraft({ reviewNote: "Half typed" }));

    serve(
      report({
        id: "rep-2",
        assignedTo: null,
        reviewerNote: null,
        correction: null,
      }),
    );
    await act(async () => {
      await result.current.open("rep-2");
    });
    expect(result.current.draft.reviewNote).toBe("");
  });

  it("shows only the report that was asked for", async () => {
    // The query still holds an earlier report while the new one is on its way.
    api.detail = {
      data: { tutorReport: report({ id: "rep-1" }) },
      loading: true,
    };
    api.getReport.mockReturnValue(new Promise(() => {}));
    const { result } = setup();
    act(() => void result.current.open("rep-2"));
    expect(result.current.selected).toBe("rep-2");
    expect(result.current.report).toBeNull();
    expect(result.current.loading).toBe(true);
  });

  it("says so, and leaves the fields blank, when the report cannot be fetched", async () => {
    api.getReport.mockRejectedValue(new Error("gone"));
    const { result, onError } = setup();
    await act(async () => {
      await result.current.open("rep-1");
    });
    expect(onError).toHaveBeenLastCalledWith(OPEN_FAILED);
    expect(result.current.selected).toBe("rep-1");
    expect(result.current.draft).toEqual({
      assignee: null,
      reviewNote: "",
      correction: "",
    });
  });

  it("closes", async () => {
    const { result } = setup();
    await act(async () => {
      await result.current.open("rep-1");
    });
    act(() => result.current.close());
    expect(result.current.selected).toBeNull();
    expect(result.current.report).toBeNull();
  });
});

describe("the reviewer's fields", () => {
  it("change one at a time", () => {
    const { result } = setup();
    act(() => result.current.changeDraft({ assignee: "staff-2" }));
    act(() => result.current.changeDraft({ reviewNote: "Note" }));
    act(() => result.current.changeDraft({ correction: "Fix" }));
    expect(result.current.draft).toEqual({
      assignee: "staff-2",
      reviewNote: "Note",
      correction: "Fix",
    });
  });
});

describe("answering a report", () => {
  it.each([
    ["assign", { action: "ASSIGN", assignedTo: "staff-2" }],
    [
      "propose",
      { action: "PROPOSE", note: "My note", correction: "My correction" },
    ],
    ["resolve", { action: "RESOLVE", note: "My note" }],
    ["dismiss", { action: "DISMISS", note: "My note" }],
  ] as const)(
    "%s sends its action with what is typed",
    async (method, input) => {
      const { result } = setup();
      await act(async () => {
        await result.current.open("rep-1");
      });
      act(() =>
        result.current.changeDraft({
          assignee: "staff-2",
          reviewNote: "My note",
          correction: "My correction",
        }),
      );

      await act(async () => {
        await result.current[method]();
      });

      expect(api.review).toHaveBeenCalledExactlyOnceWith({
        variables: { id: "rep-1", input },
      });
    },
  );

  it("reopens the report and reloads the queue once the answer is saved, in that order", async () => {
    const { result, calls, run } = setup();
    api.review.mockImplementation(async () => {
      calls.push("review");
    });
    api.getReport.mockImplementation(async () => {
      calls.push("getReport");
      return { data: { tutorReport: report() } };
    });
    await act(async () => {
      await result.current.open("rep-1");
    });
    calls.length = 0;

    let finished!: boolean;
    await act(async () => {
      finished = await result.current.propose();
    });

    expect(finished).toBe(true);
    expect(run).toHaveBeenCalledTimes(1);
    expect(calls).toEqual(["review", "getReport", "refetchReports"]);
  });

  it("fills the fields again from what the backend now holds", async () => {
    const { result } = setup();
    await act(async () => {
      await result.current.open("rep-1");
    });
    act(() => result.current.changeDraft({ reviewNote: "Typed, then saved" }));
    api.getReport.mockResolvedValue({
      data: {
        tutorReport: report({
          status: "PROPOSED",
          reviewerNote: "Saved note",
          correction: null,
        }),
      },
    });

    await act(async () => {
      await result.current.propose();
    });

    expect(result.current.draft).toEqual({
      assignee: "staff-1",
      reviewNote: "Saved note",
      correction: "",
    });
  });

  it("leaves the fields as typed, and does not reopen, when the backend refuses", async () => {
    const { result, refetchReports } = setup();
    await act(async () => {
      await result.current.open("rep-1");
    });
    act(() => result.current.changeDraft({ reviewNote: "Typed note" }));
    api.getReport.mockClear();
    api.review.mockRejectedValue(new Error("forbidden"));

    let finished!: boolean;
    await act(async () => {
      finished = await result.current.dismiss();
    });

    expect(finished).toBe(false);
    expect(api.getReport).not.toHaveBeenCalled();
    expect(refetchReports).not.toHaveBeenCalled();
    expect(result.current.draft.reviewNote).toBe("Typed note");
  });

  it("does nothing when no report is open", async () => {
    const { result, run } = setup();
    let finished!: boolean;
    await act(async () => {
      finished = await result.current.resolve();
    });
    expect(finished).toBe(false);
    expect(run).not.toHaveBeenCalled();
    expect(api.review).not.toHaveBeenCalled();
  });
});
