import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { useTutorUrlState } from "./useTutorUrlState";

const thread = "11111111-1111-4111-8111-111111111111";
const other = "22222222-2222-4222-8222-222222222222";
const attempt = "326c37a0-df28-4ef8-9b83-1835f8399cb0";
const question = "e005dc4d-d66e-4d48-a12d-940f6d1d7024";
const INVALID = "Liên kết ngữ cảnh không hợp lệ / Invalid study context link";

function go(search: string) {
  window.history.replaceState(null, "", `/ai-tutor${search}`);
}

function setup(options: { userId?: string; conversationId?: string } = {}) {
  const open = vi.fn().mockResolvedValue(undefined);
  const reset = vi.fn();
  const onError = vi.fn();
  // The chat hook hands out a new `open` whenever one of its inputs changes.
  const current = { open };
  const hook = renderHook(
    (props: { userId?: string; conversationId?: string }) =>
      useTutorUrlState({ ...props, open: current.open, reset, onError }),
    { initialProps: { userId: "user-1", ...options } },
  );
  return { ...hook, open, reset, onError, current };
}

beforeEach(() => go(""));

describe("when the learner signs in", () => {
  it("opens the conversation the link names", () => {
    go(`?conversation=${thread}`);
    const { open } = setup();
    expect(open).toHaveBeenCalledExactlyOnceWith(thread);
  });

  it("ignores a conversation id that is not well formed", () => {
    go("?conversation=not-an-id");
    const { open } = setup();
    expect(open).not.toHaveBeenCalled();
  });

  it("restores the study context and clears the banner", async () => {
    go(`?examAttempt=${attempt}&examQuestion=${question}`);
    const { result, onError } = setup();
    await waitFor(() =>
      expect(result.current.selectedContext).toEqual({
        examAttemptId: attempt,
        examQuestionId: question,
      }),
    );
    expect(onError).toHaveBeenCalledExactlyOnceWith(null);
  });

  it("reports an invalid study context link", async () => {
    go(`?examAttempt=${attempt}`);
    const { result, onError } = setup();
    await waitFor(() => expect(onError).toHaveBeenCalledWith(INVALID));
    expect(result.current.selectedContext).toBeUndefined();
  });

  it("reads nothing before there is a signed-in account", () => {
    go(`?conversation=${thread}`);
    const { open, onError } = setup({ userId: undefined });
    expect(open).not.toHaveBeenCalled();
    expect(onError).not.toHaveBeenCalled();
  });

  it("does not open the link's conversation again when `open` changes identity", async () => {
    go(`?conversation=${thread}`);
    const { open, rerender, onError, current } = setup();
    await waitFor(() => expect(onError).toHaveBeenCalledTimes(1));
    const replacement = vi.fn().mockResolvedValue(undefined);
    current.open = replacement;
    rerender({ userId: "user-1" });
    expect(open).toHaveBeenCalledTimes(1);
    expect(replacement).not.toHaveBeenCalled();
    expect(onError).toHaveBeenCalledTimes(1);
  });

  it("reads the address once per account, not on every render", async () => {
    go(`?conversation=${thread}`);
    const { open, rerender, onError } = setup();
    await waitFor(() => expect(onError).toHaveBeenCalledTimes(1));
    rerender({ userId: "user-1" });
    rerender({ userId: "user-1", conversationId: thread });
    expect(open).toHaveBeenCalledTimes(1);
    expect(onError).toHaveBeenCalledTimes(1);
    rerender({ userId: "user-2", conversationId: thread });
    await waitFor(() => expect(onError).toHaveBeenCalledTimes(2));
    expect(open).toHaveBeenCalledTimes(2);
  });
});

describe("on back and forward", () => {
  it("opens the conversation of the address it returns to", async () => {
    const { open, onError, result } = setup();
    await waitFor(() => expect(onError).toHaveBeenCalled());
    onError.mockClear();
    go(
      `?conversation=${other}&examAttempt=${attempt}&examQuestion=${question}`,
    );
    act(() => {
      window.dispatchEvent(new PopStateEvent("popstate"));
    });
    expect(open).toHaveBeenCalledExactlyOnceWith(other);
    expect(onError).toHaveBeenCalledExactlyOnceWith(null);
    expect(result.current.selectedContext).toEqual({
      examAttemptId: attempt,
      examQuestionId: question,
    });
  });

  it("starts an empty conversation when the address names none", async () => {
    const { reset, open, onError } = setup();
    await waitFor(() => expect(onError).toHaveBeenCalled());
    go(`?examAttempt=${attempt}`);
    act(() => {
      window.dispatchEvent(new PopStateEvent("popstate"));
    });
    expect(reset).toHaveBeenCalledTimes(1);
    expect(open).not.toHaveBeenCalled();
    expect(onError).toHaveBeenLastCalledWith(INVALID);
  });

  it("stops listening when the page unmounts", () => {
    const { unmount, reset } = setup();
    unmount();
    window.dispatchEvent(new PopStateEvent("popstate"));
    expect(reset).not.toHaveBeenCalled();
  });
});

describe("the open conversation", () => {
  it("is written into the address without adding a history entry", () => {
    go("?tab=chat");
    const before = window.history.length;
    const { rerender } = setup();
    rerender({ userId: "user-1", conversationId: thread });
    const params = new URL(window.location.href).searchParams;
    expect(params.get("conversation")).toBe(thread);
    expect(params.get("tab")).toBe("chat");
    expect(window.history.length).toBe(before);
  });

  it("leaves the address alone while there is none", () => {
    go("?tab=chat");
    setup();
    expect(window.location.search).toBe("?tab=chat");
  });
});

describe("choose", () => {
  it("pushes the conversation, drops the study context and opens it", async () => {
    go(`?examAttempt=${attempt}&examQuestion=${question}&tab=chat`);
    const { result, open, onError } = setup();
    await waitFor(() => expect(result.current.selectedContext).toBeDefined());
    onError.mockClear();
    const before = window.history.length;
    act(() => result.current.choose(thread));
    const params = new URL(window.location.href).searchParams;
    expect(params.get("conversation")).toBe(thread);
    expect(params.has("examAttempt")).toBe(false);
    expect(params.has("examQuestion")).toBe(false);
    expect(params.get("tab")).toBe("chat");
    expect(window.history.length).toBe(before + 1);
    expect(result.current.selectedContext).toBeUndefined();
    expect(onError).toHaveBeenCalledExactlyOnceWith(null);
    expect(open).toHaveBeenCalledWith(thread);
  });
});

describe("startNew", () => {
  it("empties the conversation and the study context and pushes the plain address", async () => {
    go(
      `?conversation=${thread}&examAttempt=${attempt}&examQuestion=${question}`,
    );
    const { result, reset, onError } = setup();
    await waitFor(() => expect(result.current.selectedContext).toBeDefined());
    onError.mockClear();
    const before = window.history.length;
    act(() => result.current.startNew());
    expect(reset).toHaveBeenCalledTimes(1);
    expect(window.location.search).toBe("");
    expect(window.history.length).toBe(before + 1);
    expect(result.current.selectedContext).toBeUndefined();
    expect(onError).toHaveBeenCalledExactlyOnceWith(null);
  });
});
