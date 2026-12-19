import { createQueryClient } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook } from "@testing-library/react";
import { createElement, type ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { NEW_RESOURCE, TutorResourceAction } from "../constants/tutorReview";
import type { TutorResource } from "../types";
import { useTutorResourceActions } from "./useTutorResourceActions";

const http = vi.hoisted(() => ({ POST: vi.fn(), PUT: vi.fn() }));
vi.mock("@/lib/api/client", () => ({ api: http }));

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});
const ok = (body: unknown) => answer(200, body);

/** What the backend is asked for, one mock for each call; each settles to what `ok` says. */
const api = {
  create: vi.fn(),
  update: vi.fn(),
  review: vi.fn(),
};

let client = createQueryClient();
const wrapper = ({ children }: { children: ReactNode }) =>
  createElement(QueryClientProvider, { client }, children);

const draft: TutorResource = {
  id: "res-1",
  documentId: "doc-1",
  versionNumber: 1,
  title: "Gerunds",
  body: "A gerund is...",
  status: "DRAFT",
  authorId: "me",
  reviewNote: null,
  rowVersion: 7,
};
const revision: TutorResource = {
  ...draft,
  id: "res-2",
  versionNumber: 2,
  rowVersion: 1,
};

/**
 * `filterMoves` is what `showStatus` answers: whether showing the drafts moved
 * the list - true from any other status or page, false on page 1 of drafts.
 */
function setup({ filterMoves = true }: { filterMoves?: boolean } = {}) {
  const calls: string[] = [];
  /** The guarded runner the screen hands in: runs the task, says whether it finished. */
  const run = vi.fn(async (task: () => Promise<unknown>) => {
    try {
      await task();
      return true;
    } catch {
      return false;
    }
  });
  const onError = vi.fn();
  const refetch = vi.fn(async () => {
    calls.push("refetch");
  });
  const showStatus = vi.fn((status: string) => {
    calls.push(`show:${status}`);
    return filterMoves;
  });
  const hook = renderHook(
    () => useTutorResourceActions({ run, onError, refetch, showStatus }),
    { wrapper },
  );
  return { ...hook, run, onError, refetch, showStatus, calls };
}

beforeEach(() => {
  client = createQueryClient();
  for (const call of Object.values(api)) call.mockReset();
  http.POST.mockReset();
  http.POST.mockImplementation((path: string, options: unknown) =>
    path === "/api/admin/tutor/resources"
      ? api.create(options)
      : api.review(options),
  );
  http.PUT.mockReset();
  http.PUT.mockImplementation((_path: string, options: unknown) =>
    api.update(options),
  );
  api.create.mockResolvedValue(ok(draft));
  api.update.mockResolvedValue(ok(draft));
  api.review.mockResolvedValue(ok(revision));
});
afterEach(() => client.clear());

describe("the editor", () => {
  it("opens on a resource, or on a new one, and clears the banner", () => {
    const { result, onError } = setup();
    expect(result.current.editor).toBeNull();

    act(() => result.current.edit(draft));
    expect(result.current.editor).toBe(draft);
    expect(onError).toHaveBeenLastCalledWith(null);

    act(() => result.current.edit(NEW_RESOURCE));
    expect(result.current.editor).toBe(NEW_RESOURCE);
  });

  it("closes without saving", () => {
    const { result } = setup();
    act(() => result.current.edit(draft));
    act(() => result.current.closeEditor());
    expect(result.current.editor).toBeNull();
    expect(api.create).not.toHaveBeenCalled();
    expect(api.update).not.toHaveBeenCalled();
  });

  it("creates a new resource at version 0, closes, then reloads the list", async () => {
    const { result, calls, run } = setup();
    api.create.mockImplementation(async () => {
      calls.push("create");
      return ok(draft);
    });
    act(() => result.current.edit(NEW_RESOURCE));

    let finished!: boolean;
    await act(async () => {
      finished = await result.current.save(" Title ", "Body\n");
    });

    expect(finished).toBe(true);
    expect(run).toHaveBeenCalledTimes(1);
    expect(api.create).toHaveBeenCalledWith(
      expect.objectContaining({
        body: { title: " Title ", body: "Body\n", rowVersion: 0 },
      }),
    );
    expect(api.update).not.toHaveBeenCalled();
    expect(result.current.editor).toBeNull();
    expect(calls).toEqual(["create", "refetch"]);
  });

  it("updates an existing resource with the version it was opened at", async () => {
    const { result } = setup();
    act(() => result.current.edit(draft));
    await act(async () => {
      await result.current.save("New title", "New body");
    });
    expect(api.update).toHaveBeenCalledWith(
      expect.objectContaining({
        params: { path: { id: "res-1" } },
        body: { title: "New title", body: "New body", rowVersion: 7 },
      }),
    );
    expect(api.create).not.toHaveBeenCalled();
    expect(result.current.editor).toBeNull();
  });

  it("keeps the editor open, and does not reload, when saving fails", async () => {
    const { result, refetch } = setup();
    api.update.mockRejectedValue(new Error("conflict"));
    act(() => result.current.edit(draft));

    let finished!: boolean;
    await act(async () => {
      finished = await result.current.save("T", "B");
    });

    expect(finished).toBe(false);
    expect(result.current.editor).toBe(draft);
    expect(refetch).not.toHaveBeenCalled();
  });
});

describe("sending a resource to review", () => {
  it.each([
    ["submit", TutorResourceAction.SUBMIT],
    ["publish", TutorResourceAction.PUBLISH],
  ] as const)(
    "%s asks for its action, then reloads the list",
    async (method, action) => {
      const { result, calls } = setup();
      api.review.mockImplementation(async () => {
        calls.push("review");
        return ok(draft);
      });
      await act(async () => {
        await result.current[method]("res-1");
      });
      expect(api.review).toHaveBeenCalledWith(
        expect.objectContaining({
          params: { path: { id: "res-1" } },
          body: { action },
        }),
      );
      expect(calls).toEqual(["review", "refetch"]);
    },
  );

  it("reports a refused action as unfinished, without reloading", async () => {
    const { result, refetch } = setup();
    api.review.mockRejectedValue(new Error("forbidden"));
    let finished!: boolean;
    await act(async () => {
      finished = await result.current.publish("res-1");
    });
    expect(finished).toBe(false);
    expect(refetch).not.toHaveBeenCalled();
  });
});

describe("a decision that needs a reason", () => {
  it("waits for the reason: nothing is sent until it is confirmed", () => {
    const { result } = setup();
    act(() => result.current.askDecision("res-1", TutorResourceAction.REJECT));
    expect(result.current.decision).toEqual({
      id: "res-1",
      action: TutorResourceAction.REJECT,
    });
    expect(api.review).not.toHaveBeenCalled();
  });

  it("can be dropped", () => {
    const { result } = setup();
    act(() => result.current.askDecision("res-1", TutorResourceAction.ARCHIVE));
    act(() => result.current.closeDecision());
    expect(result.current.decision).toBeNull();
    expect(api.review).not.toHaveBeenCalled();
  });

  it("sends the action it was asked for with the reason as typed, closes, then reloads", async () => {
    const { result, calls } = setup();
    api.review.mockImplementation(async () => {
      calls.push("review");
      return ok(draft);
    });
    act(() => result.current.askDecision("res-1", TutorResourceAction.ARCHIVE));

    let finished!: boolean;
    await act(async () => {
      finished = await result.current.confirmDecision("  Out of date ");
    });

    expect(finished).toBe(true);
    expect(api.review).toHaveBeenCalledWith(
      expect.objectContaining({
        params: { path: { id: "res-1" } },
        body: { action: "ARCHIVE", note: "  Out of date " },
      }),
    );
    expect(result.current.decision).toBeNull();
    expect(calls).toEqual(["review", "refetch"]);
  });

  it("keeps the question open when the backend refuses", async () => {
    const { result } = setup();
    api.review.mockRejectedValue(new Error("forbidden"));
    act(() => result.current.askDecision("res-1", TutorResourceAction.REJECT));
    await act(async () => {
      await result.current.confirmDecision("Needs work");
    });
    expect(result.current.decision).toEqual({
      id: "res-1",
      action: TutorResourceAction.REJECT,
    });
  });

  it("does nothing when there is nothing to decide", async () => {
    const { result, run } = setup();
    let finished!: boolean;
    await act(async () => {
      finished = await result.current.confirmDecision("Reason");
    });
    expect(finished).toBe(false);
    expect(run).not.toHaveBeenCalled();
    expect(api.review).not.toHaveBeenCalled();
  });
});

describe("a new version of a published resource", () => {
  it("lists the drafts and opens the new version in the editor, leaving the reload to the list that has moved", async () => {
    const { result, calls, refetch, onError } = setup({ filterMoves: true });
    api.review.mockImplementation(async () => {
      calls.push("review");
      return ok(revision);
    });

    await act(async () => {
      await result.current.revise("res-1");
    });

    expect(api.review).toHaveBeenCalledWith(
      expect.objectContaining({
        params: { path: { id: "res-1" } },
        body: { action: "REVISION" },
      }),
    );
    expect(calls).toEqual(["review", "show:DRAFT"]);
    expect(refetch).not.toHaveBeenCalled();
    expect(result.current.editor).toEqual(revision);
    expect(onError).toHaveBeenLastCalledWith(null);
  });

  it("reloads the list once, after the drafts are shown, when it was already on the first page of drafts", async () => {
    const { result, calls, refetch } = setup({ filterMoves: false });
    api.review.mockImplementation(async () => {
      calls.push("review");
      return ok(revision);
    });

    await act(async () => {
      await result.current.revise("res-1");
    });

    expect(calls).toEqual(["review", "show:DRAFT", "refetch"]);
    expect(refetch).toHaveBeenCalledTimes(1);
    expect(result.current.editor).toEqual(revision);
  });

  it("opens no editor when the backend answers with nothing", async () => {
    const { result, showStatus } = setup();
    api.review.mockResolvedValue(ok(undefined));
    await act(async () => {
      await result.current.revise("res-1");
    });
    expect(showStatus).toHaveBeenCalledWith("DRAFT");
    expect(result.current.editor).toBeNull();
  });

  it("changes nothing when the backend refuses", async () => {
    const { result, showStatus, refetch } = setup();
    api.review.mockRejectedValue(new Error("forbidden"));
    let finished!: boolean;
    await act(async () => {
      finished = await result.current.revise("res-1");
    });
    expect(finished).toBe(false);
    expect(showStatus).not.toHaveBeenCalled();
    expect(refetch).not.toHaveBeenCalled();
    expect(result.current.editor).toBeNull();
  });
});
