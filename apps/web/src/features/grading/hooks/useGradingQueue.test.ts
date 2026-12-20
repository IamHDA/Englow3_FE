import { ApiError, createQueryClient, type GradingPage } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import { createElement, type ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { GradingStatus } from "../constants/queue";
import { useGradingQueue } from "./useGradingQueue";

const request = vi.hoisted(() => vi.fn());
vi.mock("@/lib/api/client", () => ({ api: { GET: request } }));

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const emptyQueue: GradingPage = {
  items: [],
  page: 0,
  size: 20,
  totalItems: 0,
  totalPages: 0,
};
function deferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((finish) => {
    resolve = finish;
  });
  return { promise, resolve };
}

const client = createQueryClient();
const wrapper = ({ children }: { children: ReactNode }) =>
  createElement(QueryClientProvider, { client }, children);
beforeEach(() => request.mockReset());
afterEach(() => client.clear());

describe("grading queue loading", () => {
  it("distinguishes a failed request from an empty queue and recovers on refresh", async () => {
    request
      .mockResolvedValueOnce(answer(503, { code: "UNAVAILABLE" }))
      .mockResolvedValueOnce(answer(200, emptyQueue));
    const { result } = renderHook(
      () => useGradingQueue("NEEDS_REVIEW", "WRITING", 0),
      {
        wrapper,
      },
    );
    await waitFor(() => expect(result.current.error).toBe(true));
    expect(result.current.failure).toBeInstanceOf(ApiError);
    expect(result.current.loading).toBe(false);
    expect(result.current.data).toBeUndefined();
    act(() => result.current.refresh());
    await waitFor(() => expect(result.current.data).toEqual(emptyQueue));
    expect(result.current.error).toBe(false);
    expect(result.current.loading).toBe(false);
  });

  it("reads the page, status and skill it was asked for", async () => {
    request.mockResolvedValue(answer(200, emptyQueue));
    renderHook(() => useGradingQueue("COMPLETED", "WRITING", 2), { wrapper });
    await waitFor(() => expect(request).toHaveBeenCalledTimes(1));
    expect(request).toHaveBeenCalledWith(
      "/api/admin/gradings",
      expect.objectContaining({
        params: {
          query: {
            status: "COMPLETED",
            skill: "WRITING",
            page: 2,
            size: 20,
          },
        },
      }),
    );
  });

  it("does not let an older response replace the selected status", async () => {
    const oldRequest = deferred<ReturnType<typeof answer>>();
    const newRequest = deferred<ReturnType<typeof answer>>();
    const oldQueue = { ...emptyQueue };
    const completedQueue = { ...emptyQueue, totalItems: 1 };
    request
      .mockReturnValueOnce(oldRequest.promise)
      .mockReturnValueOnce(newRequest.promise);
    const { result, rerender } = renderHook(
      ({ status }: { status: GradingStatus }) =>
        useGradingQueue(status, "WRITING", 0),
      { initialProps: { status: "NEEDS_REVIEW" as GradingStatus }, wrapper },
    );
    const oldSignal: AbortSignal = request.mock.calls[0]![1].signal;
    rerender({ status: "COMPLETED" });
    await waitFor(() => expect(oldSignal.aborted).toBe(true));
    await act(async () => newRequest.resolve(answer(200, completedQueue)));
    await waitFor(() => expect(result.current.data).toEqual(completedQueue));
    await act(async () => oldRequest.resolve(answer(200, oldQueue)));
    expect(result.current.data).toEqual(completedQueue);
    expect(request.mock.calls[1]![1].params.query.status).toBe("COMPLETED");
  });

  it("clears the previous page while loading a new page and cancels on unmount", async () => {
    const nextPage = deferred<ReturnType<typeof answer>>();
    request
      .mockResolvedValueOnce(answer(200, emptyQueue))
      .mockReturnValueOnce(nextPage.promise);
    const { result, rerender, unmount } = renderHook(
      ({ page }) => useGradingQueue("NEEDS_REVIEW", "WRITING", page),
      { initialProps: { page: 0 }, wrapper },
    );
    await waitFor(() => expect(result.current.data).toEqual(emptyQueue));
    rerender({ page: 1 });
    expect(result.current.loading).toBe(true);
    expect(result.current.data).toBeUndefined();
    await waitFor(() => expect(request).toHaveBeenCalledTimes(2));
    const signal: AbortSignal = request.mock.calls[1]![1].signal;
    unmount();
    expect(signal.aborted).toBe(true);
  });

  it("reads the queue from the server each time it is shown, never from an earlier read", async () => {
    request.mockResolvedValue(answer(200, emptyQueue));
    const first = renderHook(
      () => useGradingQueue("NEEDS_REVIEW", "WRITING", 0),
      {
        wrapper,
      },
    );
    await waitFor(() => expect(first.result.current.data).toEqual(emptyQueue));
    first.unmount();
    // `gcTime: 0` frees the read on the next task, as leaving the screen does.
    await act(async () => new Promise((done) => setTimeout(done, 0)));

    const second = renderHook(
      () => useGradingQueue("NEEDS_REVIEW", "WRITING", 0),
      {
        wrapper,
      },
    );
    expect(second.result.current.loading).toBe(true);
    expect(second.result.current.data).toBeUndefined();
    await waitFor(() => expect(second.result.current.data).toEqual(emptyQueue));
    expect(request).toHaveBeenCalledTimes(2);
  });
});
