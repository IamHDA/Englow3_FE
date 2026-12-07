import { createQueryClient } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import { createElement, type ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { TutorReport } from "../types";
import { useTutorReportReview } from "./useTutorReportReview";

const http = vi.hoisted(() => ({ GET: vi.fn(), POST: vi.fn() }));
vi.mock("@/lib/api/client", () => ({ api: http }));

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});
const ok = (body: unknown) => answer(200, body);

/** What the backend is asked for: the report, and the answer to it. Each settles to what `ok` says. */
const api = {
  getReport: http.GET,
  review: http.POST,
};

let client = createQueryClient();
const wrapper = ({ children }: { children: ReactNode }) =>
  createElement(QueryClientProvider, { client }, children);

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

/** Makes `current` what the backend returns for every fetch from now on. */
function serve(current: TutorReport) {
  api.getReport.mockResolvedValue(ok(current));
}

/** A fetch the test settles itself, to decide which one comes back first. */
function slowFetch() {
  let resolve!: (current: TutorReport) => void;
  let reject!: (reason: unknown) => void;
  const promise = new Promise((res, rej) => {
    resolve = (current) => res(ok(current));
    reject = rej;
  });
  return { promise, resolve, reject };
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
  const hook = renderHook(
    () => useTutorReportReview({ run, onError, refetchReports }),
    { wrapper },
  );
  return { ...hook, run, onError, refetchReports, calls };
}

beforeEach(() => {
  client = createQueryClient();
  api.getReport.mockReset();
  api.review.mockReset();
  api.review.mockResolvedValue(ok({}));
  serve(report());
});
afterEach(() => client.clear());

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

    expect(api.getReport).toHaveBeenCalledWith(
      "/api/admin/tutor/reports/{id}",
      expect.objectContaining({ params: { path: { id: "rep-1" } } }),
    );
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

  it("shows only the report that was asked for, and says it is loading", async () => {
    const { result } = setup();
    // The query cache still holds an earlier report while the new one is on its way.
    await act(async () => {
      await result.current.open("rep-1");
    });
    api.getReport.mockReturnValue(new Promise(() => {}));
    act(() => void result.current.open("rep-2"));
    expect(result.current.selected).toBe("rep-2");
    expect(result.current.report).toBeNull();
    expect(result.current.loading).toBe(true);
  });

  it("shows nothing of the previous fetch, and blank fields, until a reopened report is fetched again", async () => {
    const { result } = setup();
    await act(async () => {
      await result.current.open("rep-1");
    });
    expect(result.current.report?.reviewerNote).toBe("Looking into it");

    const again = slowFetch();
    api.getReport.mockReturnValueOnce(again.promise);
    act(() => void result.current.open("rep-1"));
    expect(result.current.selected).toBe("rep-1");
    expect(result.current.report).toBeNull();
    expect(result.current.draft).toEqual({
      assignee: null,
      reviewNote: "",
      correction: "",
    });

    await act(async () => {
      again.resolve(report({ status: "PROPOSED", reviewerNote: "Newer note" }));
    });
    expect(result.current.report).toMatchObject({
      status: "PROPOSED",
      reviewerNote: "Newer note",
    });
    expect(result.current.draft.reviewNote).toBe("Newer note");
  });

  it("shows nothing of the old report when it is reopened after being closed", async () => {
    const { result } = setup();
    await act(async () => {
      await result.current.open("rep-1");
    });
    act(() => result.current.close());

    const again = slowFetch();
    api.getReport.mockReturnValueOnce(again.promise);
    act(() => void result.current.open("rep-1"));
    expect(result.current.report).toBeNull();

    await act(async () => {
      again.resolve(report());
    });
    expect(result.current.report?.id).toBe("rep-1");
  });

  it("ignores the result of an open that was replaced by a later one", async () => {
    const { result, onError } = setup();
    const slowA = slowFetch();
    api.getReport.mockReturnValueOnce(slowA.promise);
    const bReport = report({
      id: "rep-b",
      assignedTo: null,
      reviewerNote: "B's note",
      correction: null,
    });
    act(() => void result.current.open("rep-a"));
    serve(bReport);
    await act(async () => {
      await result.current.open("rep-b");
    });
    act(() => result.current.changeDraft({ correction: "Typed on B" }));

    await act(async () => {
      slowA.resolve(report({ id: "rep-a", reviewerNote: "A's note" }));
    });

    expect(result.current.selected).toBe("rep-b");
    expect(result.current.report).toBe(bReport);
    expect(result.current.draft).toEqual({
      assignee: null,
      reviewNote: "B's note",
      correction: "Typed on B",
    });
    expect(onError).toHaveBeenLastCalledWith(null);
  });

  it("does not report the failure of an open that was replaced by a later one", async () => {
    const { result, onError } = setup();
    const slowA = slowFetch();
    api.getReport.mockReturnValueOnce(slowA.promise);
    act(() => void result.current.open("rep-a"));
    serve(report({ id: "rep-b" }));
    await act(async () => {
      await result.current.open("rep-b");
    });

    await act(async () => {
      slowA.reject(new Error("gone"));
    });

    expect(onError).not.toHaveBeenCalledWith(OPEN_FAILED);
    expect(result.current.report?.id).toBe("rep-b");
  });

  it("ignores the result of an open whose window was closed meanwhile", async () => {
    const { result, onError } = setup();
    const slow = slowFetch();
    api.getReport.mockReturnValueOnce(slow.promise);
    act(() => void result.current.open("rep-1"));
    act(() => result.current.close());

    await act(async () => {
      slow.resolve(report());
    });

    expect(result.current.selected).toBeNull();
    expect(result.current.report).toBeNull();
    expect(result.current.draft.reviewNote).toBe("");
    expect(onError).toHaveBeenLastCalledWith(null);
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

      expect(api.review).toHaveBeenCalledExactlyOnceWith(
        "/api/admin/tutor/reports/{id}/actions",
        expect.objectContaining({
          params: { path: { id: "rep-1" } },
          body: input,
        }),
      );
    },
  );

  it("reopens the report and reloads the queue once the answer is saved, in that order", async () => {
    const { result, calls, run } = setup();
    api.review.mockImplementation(async () => {
      calls.push("review");
      return ok({});
    });
    api.getReport.mockImplementation(async () => {
      calls.push("getReport");
      return ok(report());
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

  it("shows the report again only once the reload after an answer is back", async () => {
    const { result } = setup();
    await act(async () => {
      await result.current.open("rep-1");
    });
    const reload = slowFetch();
    api.getReport.mockReturnValueOnce(reload.promise);

    let finished: Promise<boolean> | undefined;
    act(() => {
      finished = result.current.propose();
    });
    await waitFor(() => expect(api.getReport).toHaveBeenCalledTimes(2));
    expect(result.current.report).toBeNull();
    expect(result.current.draft.reviewNote).toBe("");

    await act(async () => {
      reload.resolve(report({ status: "PROPOSED", reviewerNote: "Saved" }));
      await finished;
    });
    expect(result.current.report?.status).toBe("PROPOSED");
    expect(result.current.draft.reviewNote).toBe("Saved");
  });

  it("fills the fields again from what the backend now holds", async () => {
    const { result } = setup();
    await act(async () => {
      await result.current.open("rep-1");
    });
    act(() => result.current.changeDraft({ reviewNote: "Typed, then saved" }));
    api.getReport.mockResolvedValue(
      ok(
        report({
          status: "PROPOSED",
          reviewerNote: "Saved note",
          correction: null,
        }),
      ),
    );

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
