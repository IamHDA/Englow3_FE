import { createQueryClient } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { backendCodeOf } from "@/shared/network/loadError";
import { useExamAutosave } from "./useExamAutosave";

const mocks = vi.hoisted(() => ({ put: vi.fn() }));
vi.mock("@/lib/api/client", () => ({ api: { PUT: mocks.put } }));

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});
const saved = (version: number) =>
  answer(200, { version, answers: [], savedAt: "2026-09-06T00:00:00Z" });
/** What the draft was sent as: the request body of the nth save. */
const sent = (call = 0) => mocks.put.mock.calls[call]?.[1].body;

const emptyAnswers = {};
let client = createQueryClient();
const wrapper = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={client}>{children}</QueryClientProvider>
);
const renderAutosave = () =>
  renderHook(() => useExamAutosave("attempt", emptyAnswers), { wrapper });

beforeEach(() => {
  mocks.put.mockReset();
  client = createQueryClient();
});
afterEach(() => client.clear());

describe("exam draft synchronization", () => {
  it("preserves all selected options for a multiple-choice question", async () => {
    mocks.put.mockResolvedValue(saved(1));
    const hook = renderAutosave();
    act(() => hook.result.current.initialize("attempt", 0, {}, {}));
    await act(async () => {
      expect(
        await hook.result.current.flush({ question: ["first", "second"] }),
      ).toBe(true);
    });
    expect(sent().answers).toEqual([
      { questionId: "question", selectedOptionIds: ["first", "second"] },
    ]);
  });
  it("flushes the answers passed by submit even before the debounce runs", async () => {
    mocks.put.mockResolvedValue(saved(1));
    const hook = renderAutosave();
    act(() => hook.result.current.initialize("attempt", 0, {}, {}));
    let result = false;
    await act(async () => {
      result = await hook.result.current.flush({ question: "option" });
    });
    expect(result).toBe(true);
    expect(mocks.put).toHaveBeenCalledWith(
      "/api/exam-attempts/{id}/draft",
      expect.objectContaining({
        params: { path: { id: "attempt" } },
        body: {
          version: 0,
          answers: [{ questionId: "question", selectedOptionIds: ["option"] }],
        },
      }),
    );
    expect(hook.result.current.status).toBe("saved");
  });
  it("serializes a second edit behind an in-flight save and uses its returned revision", async () => {
    let finish!: (value: unknown) => void;
    mocks.put
      .mockImplementationOnce(
        () =>
          new Promise((resolve) => {
            finish = resolve;
          }),
      )
      .mockResolvedValueOnce(saved(2));
    const hook = renderAutosave();
    act(() => hook.result.current.initialize("attempt", 0, {}, {}));
    let first!: Promise<boolean>;
    let second!: Promise<boolean>;
    await act(async () => {
      first = hook.result.current.flush({ question: "first" });
    });
    await act(async () => {
      second = hook.result.current.flush({ question: "second" });
    });
    expect(mocks.put).toHaveBeenCalledTimes(1);
    await act(async () => {
      finish(saved(1));
      await Promise.all([first, second]);
    });
    expect(mocks.put).toHaveBeenCalledTimes(2);
    expect(sent(1)).toEqual({
      version: 1,
      answers: [{ questionId: "question", selectedOptionIds: ["second"] }],
    });
  });
  it("blocks further writes after a competing tab changes the revision", async () => {
    mocks.put.mockResolvedValue(answer(409, { code: "CONTENT_CHANGED" }));
    const hook = renderAutosave();
    act(() => hook.result.current.initialize("attempt", 7, {}, {}));
    await act(async () => {
      expect(await hook.result.current.flush({ question: "option" })).toBe(
        false,
      );
    });
    expect(hook.result.current.status).toBe("conflict");
    await act(async () => {
      expect(await hook.result.current.flush({ question: "other" })).toBe(
        false,
      );
    });
    expect(mocks.put).toHaveBeenCalledTimes(1);
  });
  it("does not block on a refusal that is not a changed draft", async () => {
    mocks.put.mockResolvedValue(answer(409, { code: "ATTEMPT_EXPIRED" }));
    const hook = renderAutosave();
    act(() => hook.result.current.initialize("attempt", 7, {}, {}));
    await act(async () => {
      expect(await hook.result.current.flush({ question: "option" })).toBe(
        false,
      );
    });
    expect(hook.result.current.status).toBe("error");
    expect(backendCodeOf(hook.result.current.failure)).toBe("ATTEMPT_EXPIRED");
    mocks.put.mockResolvedValue(saved(8));
    await act(async () => {
      expect(await hook.result.current.flush()).toBe(true);
    });
    expect(hook.result.current.failure).toBeNull();
  });
  it("retries a network failure without discarding the current answers", async () => {
    mocks.put
      .mockRejectedValueOnce(new Error("offline"))
      .mockResolvedValueOnce(saved(4));
    const hook = renderAutosave();
    act(() => hook.result.current.initialize("attempt", 3, {}, {}));
    await act(async () => {
      expect(await hook.result.current.flush({ question: "option" })).toBe(
        false,
      );
    });
    await act(async () => {
      expect(await hook.result.current.flush()).toBe(true);
    });
    expect(sent(1)).toEqual(sent(0));
  });
});
