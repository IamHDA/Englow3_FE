import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { GradingReview, PageResult } from "@englow3/contracts";
import { useGradingQueue } from "./useGradingQueue";
import type { GradingStatus } from "../constants/queue";

const request = vi.hoisted(() => vi.fn());
vi.mock("@/shared/network/rest", () => ({ rest: request }));

const emptyQueue: PageResult<GradingReview> = {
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
beforeEach(() => request.mockReset());

describe("grading queue loading", () => {
  it("distinguishes a failed request from an empty queue and recovers on refresh", async () => {
    request
      .mockRejectedValueOnce(new Error("offline"))
      .mockResolvedValueOnce(emptyQueue);
    const { result } = renderHook(() => useGradingQueue("NEEDS_REVIEW", 0));
    await waitFor(() => expect(result.current.error).toBe(true));
    expect(result.current.loading).toBe(false);
    expect(result.current.data).toBeUndefined();
    act(() => result.current.refresh());
    await waitFor(() => expect(result.current.data).toBe(emptyQueue));
    expect(result.current.error).toBe(false);
    expect(result.current.loading).toBe(false);
  });

  it("does not let an older response replace the selected status", async () => {
    const oldRequest = deferred<PageResult<GradingReview>>();
    const newRequest = deferred<PageResult<GradingReview>>();
    const oldQueue = { ...emptyQueue };
    const completedQueue = { ...emptyQueue };
    request
      .mockReturnValueOnce(oldRequest.promise)
      .mockReturnValueOnce(newRequest.promise);
    const { result, rerender } = renderHook(
      ({ status }: { status: GradingStatus }) => useGradingQueue(status, 0),
      { initialProps: { status: "NEEDS_REVIEW" as GradingStatus } },
    );
    const oldSignal: AbortSignal = request.mock.calls[0][1].signal;
    rerender({ status: "COMPLETED" });
    expect(oldSignal.aborted).toBe(true);
    await act(async () => newRequest.resolve(completedQueue));
    await waitFor(() => expect(result.current.data).toBe(completedQueue));
    await act(async () => oldRequest.resolve(oldQueue));
    expect(result.current.data).toBe(completedQueue);
    const url = new URL(request.mock.calls[1][0], "https://example.test");
    expect(url.searchParams.get("status")).toBe("COMPLETED");
  });

  it("clears the previous page while loading a new page and cancels on unmount", async () => {
    const nextPage = deferred<PageResult<GradingReview>>();
    request
      .mockResolvedValueOnce(emptyQueue)
      .mockReturnValueOnce(nextPage.promise);
    const { result, rerender, unmount } = renderHook(
      ({ page }) => useGradingQueue("NEEDS_REVIEW", page),
      { initialProps: { page: 0 } },
    );
    await waitFor(() => expect(result.current.data).toBe(emptyQueue));
    rerender({ page: 1 });
    expect(result.current.loading).toBe(true);
    expect(result.current.data).toBeUndefined();
    const signal: AbortSignal = request.mock.calls[1][1].signal;
    unmount();
    expect(signal.aborted).toBe(true);
  });
});
