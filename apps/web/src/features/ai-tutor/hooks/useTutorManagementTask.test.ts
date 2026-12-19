import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { useTutorManagementTask } from "./useTutorManagementTask";

const FAILED =
  "Chưa hoàn tất. Kiểm tra quyền, trạng thái hiện tại rồi thử lại; nội dung đang nhập vẫn được giữ.";

/** A task that finishes when the test says so. */
function deferred() {
  let finish!: () => void;
  const promise = new Promise<void>((resolve) => (finish = resolve));
  return { promise, finish };
}

describe("a management task", () => {
  it("runs the task, reports it finished and leaves no banner", async () => {
    const { result } = renderHook(() => useTutorManagementTask());
    const task = vi.fn(async () => undefined);

    let finished!: boolean;
    await act(async () => {
      finished = await result.current.run(task);
    });

    expect(finished).toBe(true);
    expect(task).toHaveBeenCalledTimes(1);
    expect(result.current.busy).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it("is busy while the task runs and ignores a second call meanwhile", async () => {
    const running = deferred();
    const { result } = renderHook(() => useTutorManagementTask());
    const first = vi.fn(() => running.promise);
    const second = vi.fn(async () => undefined);

    let firstRun!: Promise<boolean>;
    let secondRun!: boolean | "still running";
    await act(async () => {
      firstRun = result.current.run(first);
      // An ignored call answers at once; one let through would wait for the first.
      secondRun = await Promise.race([
        result.current.run(second),
        Promise.resolve("still running" as const),
      ]);
    });

    expect(secondRun).toBe(false);
    expect(second).not.toHaveBeenCalled();
    expect(result.current.busy).toBe(true);

    await act(async () => {
      running.finish();
      await firstRun;
    });
    expect(result.current.busy).toBe(false);
  });

  it("accepts another task once the first has finished", async () => {
    const { result } = renderHook(() => useTutorManagementTask());
    const task = vi.fn(async () => undefined);
    await act(async () => {
      await result.current.run(task);
      await result.current.run(task);
    });
    expect(task).toHaveBeenCalledTimes(2);
  });

  it("turns a failure into one message that says the draft is kept, and returns false", async () => {
    const { result } = renderHook(() => useTutorManagementTask());

    let finished!: boolean;
    await act(async () => {
      finished = await result.current.run(async () => {
        throw new Error("offline");
      });
    });

    expect(finished).toBe(false);
    expect(result.current.error).toBe(FAILED);
    expect(result.current.busy).toBe(false);
  });

  it("clears the banner when the next task starts, and is usable again after a failure", async () => {
    const { result } = renderHook(() => useTutorManagementTask());
    await act(async () => {
      await result.current.run(async () => {
        throw new Error("offline");
      });
    });
    expect(result.current.error).toBe(FAILED);

    const running = deferred();
    let next!: Promise<boolean>;
    await act(async () => {
      next = result.current.run(() => running.promise);
    });
    expect(result.current.error).toBeNull();

    await act(async () => {
      running.finish();
      expect(await next).toBe(true);
    });
  });

  it("lets the rest of the screen put its own message in the banner", async () => {
    const { result } = renderHook(() => useTutorManagementTask());
    act(() => result.current.setError("Could not open this report."));
    expect(result.current.error).toBe("Could not open this report.");
    act(() => result.current.setError(null));
    expect(result.current.error).toBeNull();
  });
});
