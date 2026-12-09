import { createQueryClient } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook } from "@testing-library/react-native";
import { createElement, type ReactNode } from "react";

import { backendCodeOf } from "@/lib/errors";

import type { Paper } from "../answers";
import { useExamAutosave, useExamPresence } from "../useExamSession";

const mockSave = jest.fn(),
  mockBeat = jest.fn();
jest.mock("@/lib/api/client", () => ({
  api: {
    PUT: (...args: unknown[]) => mockSave(...args),
    POST: (...args: unknown[]) => mockBeat(...args),
  },
}));
// The paper is not what is under test: each answer goes out as it was given.
jest.mock("../answers", () => ({
  toSubmitInput: (_: unknown, answers: Record<string, string>) =>
    Object.entries(answers).map(([questionId, option]) => ({
      questionId,
      selectedOptionIds: [option],
    })),
}));
const paper = { sections: [] } as unknown as Paper;

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});
const saved = (version: number) =>
  answer(200, { version, savedAt: "now", answers: [] });
const versions = () => mockSave.mock.calls.map((call) => call[1].body.version);

const client = createQueryClient();
const wrapper = ({ children }: { children: ReactNode }) =>
  createElement(QueryClientProvider, { client }, children);

beforeEach(() => {
  mockSave.mockReset();
  mockBeat.mockReset();
  jest.useFakeTimers();
});
afterEach(() => {
  jest.useRealTimers();
  client.clear();
});

it("serializes overlapping edits, then uses the acknowledged version for the latest answers", async () => {
  let resolve!: (value: unknown) => void;
  mockSave
    .mockImplementationOnce(
      () =>
        new Promise((done) => {
          resolve = done;
        }),
    )
    .mockResolvedValueOnce(saved(2));
  const { result, unmount } = await renderHook(
    () => useExamAutosave("attempt", paper, 0),
    { wrapper },
  );
  await act(async () => result.current.schedule({ q: "a" }));
  await act(async () => jest.advanceTimersByTimeAsync(600));
  await act(async () => result.current.schedule({ q: "b" }));
  await act(async () => jest.advanceTimersByTimeAsync(600));
  expect(mockSave).toHaveBeenCalledTimes(1);
  await act(async () => resolve(saved(1)));
  expect(versions()).toEqual([0, 1]);
  expect(mockSave.mock.calls[1]![1].body.answers).toEqual([
    { questionId: "q", selectedOptionIds: ["b"] },
  ]);
  expect(mockSave.mock.calls[1]![0]).toBe("/api/exam-attempts/{id}/draft");
  expect(mockSave.mock.calls[1]![1].params).toEqual({
    path: { id: "attempt" },
  });
  expect(result.current.blocked).toBe(false);
  await unmount();
});

it("retries a failed network save and blocks only genuine cross-device conflicts", async () => {
  mockSave
    .mockRejectedValueOnce(new Error("offline"))
    .mockResolvedValueOnce(saved(1))
    .mockResolvedValueOnce(answer(409, { code: "CONTENT_CHANGED" }));
  const { result } = await renderHook(
    () => useExamAutosave("attempt", paper, 0),
    { wrapper },
  );
  await act(async () => {
    expect(await result.current.flush({ q: "a" })).toBe(false);
  });
  expect(result.current.blocked).toBe(false);
  expect(result.current.saveError).toBe(true);
  expect(result.current.saveFailure).toEqual(new Error("offline"));
  await act(async () => {
    expect(await result.current.flush()).toBe(true);
  });
  expect(result.current.saveError).toBe(false);
  await act(async () => {
    expect(await result.current.flush({ q: "b" })).toBe(false);
  });
  expect(result.current.blocked).toBe(true);
  expect(backendCodeOf(result.current.saveFailure)).toBe("CONTENT_CHANGED");
  await act(async () => {
    expect(await result.current.flush()).toBe(false);
  });
  expect(mockSave).toHaveBeenCalledTimes(3);
});

it("submit's flush waits for the in-flight save and latest edit", async () => {
  let resolve!: (value: unknown) => void;
  mockSave
    .mockImplementationOnce(
      () =>
        new Promise((done) => {
          resolve = done;
        }),
    )
    .mockResolvedValueOnce(saved(2));
  const { result } = await renderHook(
    () => useExamAutosave("attempt", paper, 0),
    { wrapper },
  );
  let first!: Promise<boolean>, final!: Promise<boolean>;
  await act(async () => {
    first = result.current.flush({ q: "a" });
  });
  await act(async () => {
    final = result.current.flush({ q: "b" });
  });
  await act(async () => {
    resolve(saved(1));
    expect(await first).toBe(true);
    expect(await final).toBe(true);
  });
  expect(versions()).toEqual([0, 1]);
});

describe("presence of a full sitting", () => {
  const beat = (open: boolean) => answer(200, { open });

  it("tells the server at once and every 30 seconds, and says when the sitting is over", async () => {
    mockBeat
      .mockResolvedValueOnce(beat(true))
      .mockResolvedValueOnce(beat(false));
    const { result } = await renderHook(
      () => useExamPresence("attempt", "FULL", true),
      { wrapper },
    );
    await act(async () => {});
    expect(mockBeat).toHaveBeenCalledTimes(1);
    expect(mockBeat).toHaveBeenCalledWith(
      "/api/exam-attempts/{id}/heartbeat",
      expect.objectContaining({ params: { path: { id: "attempt" } } }),
    );
    expect(result.current).toBe(false);
    await act(async () => jest.advanceTimersByTimeAsync(30_000));
    expect(mockBeat).toHaveBeenCalledTimes(2);
    expect(result.current).toBe(true);
  });

  it("is silent for a practice and for a sitting that is not on screen", async () => {
    await renderHook(() => useExamPresence("attempt", "PRACTICE", true), {
      wrapper,
    });
    await renderHook(() => useExamPresence("attempt", "FULL", false), {
      wrapper,
    });
    await act(async () => jest.advanceTimersByTimeAsync(60_000));
    expect(mockBeat).not.toHaveBeenCalled();
  });

  it("retries a missed beat on the next tick and stops with the screen", async () => {
    mockBeat
      .mockRejectedValueOnce(new Error("offline"))
      .mockResolvedValue(beat(true));
    const { result, unmount } = await renderHook(
      () => useExamPresence("attempt", "FULL", true),
      { wrapper },
    );
    await act(async () => {});
    expect(result.current).toBe(false);
    await act(async () => jest.advanceTimersByTimeAsync(30_000));
    expect(mockBeat).toHaveBeenCalledTimes(2);
    await unmount();
    await act(async () => jest.advanceTimersByTimeAsync(60_000));
    expect(mockBeat).toHaveBeenCalledTimes(2);
  });
});
