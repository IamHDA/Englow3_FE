import { createQueryClient } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook } from "@testing-library/react";
import { createElement, type ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { TutorReportReason } from "../constants/tutorReportReasons";
import { useTutorActions } from "./useTutorActions";

const http = vi.hoisted(() => ({
  DELETE: vi.fn(),
  POST: vi.fn(),
  PUT: vi.fn(),
}));
vi.mock("@/lib/api/client", () => ({ api: http }));

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

/** What each action asks of the backend. */
const api = {
  archive: http.DELETE,
  restore: http.POST,
  rename: http.PUT,
  report: http.POST,
  select: http.POST,
};

let client = createQueryClient();
const wrapper = ({ children }: { children: ReactNode }) =>
  createElement(QueryClientProvider, { client }, children);

const FAILED = "Chưa hoàn tất thao tác. Vui lòng thử lại.";

/** `null` means no conversation is open. */
function setup(openConversation: string | null = "c1") {
  const conversationId = openConversation ?? undefined;
  const calls: string[] = [];
  const open = vi.fn(async () => {
    calls.push("open");
  });
  const refetchHistory = vi.fn(async () => {
    calls.push("refetch");
  });
  const onError = vi.fn();
  const hook = renderHook(
    () => useTutorActions({ conversationId, open, refetchHistory, onError }),
    { wrapper },
  );
  return { ...hook, open, refetchHistory, onError, calls };
}

/** A mutation that finishes when the test says so. */
function deferred() {
  let finish!: () => void;
  const promise = new Promise<ReturnType<typeof answer>>((resolve) => {
    finish = () => resolve(answer(200, {}));
  });
  return { promise, finish };
}

beforeEach(() => {
  client = createQueryClient();
  for (const call of Object.values(http)) {
    call.mockReset();
    call.mockResolvedValue(answer(200, {}));
  }
});
afterEach(() => client.clear());

describe("a guarded action", () => {
  it("ignores a second call while one is running", async () => {
    const running = deferred();
    http.POST.mockReturnValue(running.promise);
    const { result, refetchHistory } = setup();

    let first!: Promise<boolean>;
    let second!: boolean | "still running";
    await act(async () => {
      first = result.current.restore("c1");
      // An ignored call answers at once; one let through would wait for the first.
      second = await Promise.race([
        result.current.restore("c1"),
        Promise.resolve("still running" as const),
      ]);
    });

    expect(second).toBe(false);
    expect(result.current.busy).toBe(true);
    expect(http.POST).toHaveBeenCalledTimes(1);

    await act(async () => {
      running.finish();
      await first;
    });
    expect(result.current.busy).toBe(false);
    expect(refetchHistory).toHaveBeenCalledTimes(1);
  });

  it("accepts another call once the first has finished", async () => {
    const { result } = setup();
    await act(async () => {
      await result.current.restore("c1");
      await result.current.restore("c1");
    });
    expect(http.POST).toHaveBeenCalledTimes(2);
  });

  it("tells the learner and returns false when it fails, without refreshing", async () => {
    http.POST.mockRejectedValue(new Error("network"));
    const { result, onError, refetchHistory } = setup();

    let finished!: boolean;
    await act(async () => {
      finished = await result.current.restore("c1");
    });

    expect(finished).toBe(false);
    expect(onError).toHaveBeenLastCalledWith(FAILED);
    expect(refetchHistory).not.toHaveBeenCalled();
    expect(result.current.busy).toBe(false);
  });

  it("is usable again after a failure", async () => {
    http.POST.mockRejectedValueOnce(new Error("network"));
    const { result } = setup();
    let second!: boolean;
    await act(async () => {
      await result.current.restore("c1");
      second = await result.current.restore("c1");
    });
    expect(second).toBe(true);
  });

  it("clears the previous message, refreshes the history and returns true when it succeeds", async () => {
    const { result, onError, refetchHistory, calls } = setup();

    let finished!: boolean;
    await act(async () => {
      finished = await result.current.restore("c1");
    });

    expect(finished).toBe(true);
    expect(onError).toHaveBeenCalledExactlyOnceWith(null);
    expect(refetchHistory).toHaveBeenCalledTimes(1);
    expect(calls).toEqual(["open", "refetch"]);
  });

  it("counts a failing history refresh as a failure", async () => {
    const { result, onError, refetchHistory } = setup();
    refetchHistory.mockRejectedValue(new Error("offline"));
    let finished!: boolean;
    await act(async () => {
      finished = await result.current.restore("c1");
    });
    expect(finished).toBe(false);
    expect(onError).toHaveBeenLastCalledWith(FAILED);
  });
});

describe("the operations", () => {
  it("archive hands over to the caller once saved, and does not reopen", async () => {
    const { result, open } = setup();
    const onArchived = vi.fn();
    await act(async () => {
      await result.current.archive("c1", onArchived);
    });
    expect(api.archive).toHaveBeenCalledWith(
      "/api/tutor/conversations/{id}",
      expect.objectContaining({ params: { path: { id: "c1" } } }),
    );
    expect(onArchived).toHaveBeenCalledTimes(1);
    expect(open).not.toHaveBeenCalled();
  });

  it("remove deletes for good, hands over to the caller and refreshes the history", async () => {
    const { result, open, refetchHistory } = setup();
    const onRemoved = vi.fn();
    let finished = false;
    await act(async () => {
      finished = await result.current.remove("c1", onRemoved);
    });
    expect(http.DELETE).toHaveBeenCalledWith(
      "/api/tutor/data/conversations/{id}",
      expect.objectContaining({ params: { path: { id: "c1" } } }),
    );
    expect(finished).toBe(true);
    expect(onRemoved).toHaveBeenCalledTimes(1);
    expect(refetchHistory).toHaveBeenCalledTimes(1);
    expect(open).not.toHaveBeenCalled();
  });

  it("remove counts a conversation that is already gone as deleted", async () => {
    http.DELETE.mockResolvedValue(
      answer(404, { code: "NOT_FOUND", message: "Conversation not found" }),
    );
    const { result, onError } = setup();
    const onRemoved = vi.fn();
    let finished = false;
    await act(async () => {
      finished = await result.current.remove("c1", onRemoved);
    });
    expect(finished).toBe(true);
    expect(onRemoved).toHaveBeenCalledTimes(1);
    expect(onError).not.toHaveBeenCalledWith(FAILED);
  });

  it("remove keeps the caller waiting and tells the learner when the delete fails", async () => {
    http.DELETE.mockResolvedValue(
      answer(500, { code: "INTERNAL_ERROR", message: "boom" }),
    );
    const { result, onError } = setup();
    const onRemoved = vi.fn();
    let finished = true;
    await act(async () => {
      finished = await result.current.remove("c1", onRemoved);
    });
    expect(finished).toBe(false);
    expect(onRemoved).not.toHaveBeenCalled();
    expect(onError).toHaveBeenLastCalledWith(FAILED);
  });

  it("restore reopens the conversation", async () => {
    const { result, open } = setup();
    await act(async () => {
      await result.current.restore("c1");
    });
    expect(api.restore).toHaveBeenCalledWith(
      "/api/tutor/conversations/{id}/restore",
      expect.objectContaining({ params: { path: { id: "c1" } } }),
    );
    expect(open).toHaveBeenCalledWith("c1");
  });

  it("rename closes the window before reopening the open conversation", async () => {
    const { result, calls } = setup();
    await act(async () => {
      await result.current.rename("c1", "New title", () => calls.push("close"));
    });
    expect(api.rename).toHaveBeenCalledWith(
      "/api/tutor/conversations/{id}/title",
      expect.objectContaining({
        params: { path: { id: "c1" } },
        body: { title: "New title" },
      }),
    );
    expect(calls).toEqual(["close", "open", "refetch"]);
  });

  it("rename leaves another conversation closed", async () => {
    const { result, open } = setup("c1");
    const onRenamed = vi.fn();
    await act(async () => {
      await result.current.rename("c2", "New title", onRenamed);
    });
    expect(onRenamed).toHaveBeenCalledTimes(1);
    expect(open).not.toHaveBeenCalled();
  });

  it("report sends the reason and the note as one note, then closes and reopens", async () => {
    const { result, calls } = setup();
    await act(async () => {
      await result.current.report(
        "m1",
        TutorReportReason.UNSUITABLE,
        "Off topic",
        () => calls.push("close"),
      );
    });
    expect(api.report).toHaveBeenCalledWith(
      "/api/tutor/conversations/{conversationId}/messages/{messageId}/report",
      expect.objectContaining({
        params: { path: { conversationId: "c1", messageId: "m1" } },
        body: { note: "UNSUITABLE: Off topic" },
      }),
    );
    expect(calls).toEqual(["close", "open", "refetch"]);
  });

  it("report keeps the reason when the note is empty", async () => {
    const { result } = setup();
    await act(async () => {
      await result.current.report(
        "m1",
        TutorReportReason.INCORRECT,
        "",
        vi.fn(),
      );
    });
    expect(api.report.mock.calls[0]![1].body.note).toBe("INCORRECT: ");
  });

  it("report does nothing without an open conversation", async () => {
    const { result, refetchHistory } = setup(null);
    let finished!: boolean;
    await act(async () => {
      finished = await result.current.report(
        "m1",
        TutorReportReason.OTHER,
        "x",
        vi.fn(),
      );
    });
    expect(finished).toBe(false);
    expect(api.report).not.toHaveBeenCalled();
    expect(refetchHistory).not.toHaveBeenCalled();
  });
});

describe("picking an earlier version of an answer", () => {
  const pick = (
    result: { current: ReturnType<typeof useTutorActions> },
    revision = 0,
    currentRevision = 2,
    onSelected: () => void = () => {},
  ) => result.current.selectReply("m1", currentRevision, revision, onSelected);

  it("sends the pick, reopens the conversation, then closes the window", async () => {
    const { result, calls } = setup();
    await act(async () => {
      await pick(result, 0, 2, () => calls.push("close"));
    });
    expect(api.select).toHaveBeenCalledWith(
      "/api/tutor/conversations/{id}/messages/{messageId}/select",
      expect.objectContaining({
        params: { path: { id: "c1", messageId: "m1" } },
        body: { revision: 0, clientMessageId: expect.any(String) },
      }),
    );
    expect(calls).toEqual(["open", "close", "refetch"]);
  });

  it("reuses the request id when the same pick is retried after a failure", async () => {
    http.POST.mockRejectedValueOnce(new Error("timeout"));
    const { result } = setup();
    await act(async () => {
      await pick(result);
      await pick(result);
    });
    const [first, second] = api.select.mock.calls.map(
      ([, options]) => options.body.clientMessageId,
    );
    expect(api.select).toHaveBeenCalledTimes(2);
    expect(second).toBe(first);
  });

  it("uses a new request id for another version, another message or a newer current version", async () => {
    const { result } = setup();
    await act(async () => {
      await pick(result, 0, 2);
      await pick(result, 1, 2);
      await pick(result, 0, 3);
      await result.current.selectReply("m2", 2, 0, vi.fn());
    });
    const ids = api.select.mock.calls.map(
      ([, options]) => options.body.clientMessageId,
    );
    expect(new Set(ids).size).toBe(4);
  });

  it("does not close the window when the pick fails", async () => {
    http.POST.mockRejectedValue(new Error("timeout"));
    const { result } = setup();
    const onSelected = vi.fn();
    await act(async () => {
      await pick(result, 0, 2, onSelected);
    });
    expect(onSelected).not.toHaveBeenCalled();
  });

  it("sends nothing without an open conversation", async () => {
    const { result } = setup(null);
    await act(async () => {
      await pick(result);
    });
    expect(api.select).not.toHaveBeenCalled();
  });
});
