import { act, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useVisiblePolling } from "./useVisiblePolling";
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});
it("never overlaps reads and stops when unmounted", async () => {
  vi.useFakeTimers();
  let finish!: () => void;
  const read = vi.fn(
    () =>
      new Promise<void>((resolve) => {
        finish = resolve;
      }),
  );
  const { unmount } = renderHook(() => useVisiblePolling(read, true, 1000));
  await act(() => vi.advanceTimersByTimeAsync(1000));
  expect(read).toHaveBeenCalledOnce();
  await act(() => vi.advanceTimersByTimeAsync(10000));
  expect(read).toHaveBeenCalledOnce();
  await act(async () => {
    finish();
  });
  unmount();
  await act(() => vi.advanceTimersByTimeAsync(10000));
  expect(read).toHaveBeenCalledOnce();
});
it("backs off failed reads and resumes immediately on visibility", async () => {
  vi.useFakeTimers();
  const hidden = vi.spyOn(document, "hidden", "get").mockReturnValue(false);
  const read = vi.fn().mockRejectedValue(new Error("offline"));
  const { unmount } = renderHook(() => useVisiblePolling(read, true, 1000));
  await act(() => vi.advanceTimersByTimeAsync(1000));
  expect(read).toHaveBeenCalledTimes(1);
  await act(() => vi.advanceTimersByTimeAsync(1999));
  expect(read).toHaveBeenCalledTimes(1);
  await act(() => vi.advanceTimersByTimeAsync(1));
  expect(read).toHaveBeenCalledTimes(2);
  hidden.mockReturnValue(true);
  act(() => document.dispatchEvent(new Event("visibilitychange")));
  await act(() => vi.advanceTimersByTimeAsync(10000));
  expect(read).toHaveBeenCalledTimes(2);
  hidden.mockReturnValue(false);
  await act(async () => document.dispatchEvent(new Event("visibilitychange")));
  expect(read).toHaveBeenCalledTimes(3);
  unmount();
});
