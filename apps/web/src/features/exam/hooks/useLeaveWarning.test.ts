import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useLeaveWarning } from "./useLeaveWarning";

function leave() {
  const event = new Event("beforeunload", { cancelable: true });
  window.dispatchEvent(event);
  return event;
}

describe("useLeaveWarning", () => {
  it("makes the browser ask before the page is left while active", () => {
    renderHook(() => useLeaveWarning(true));

    expect(leave().defaultPrevented).toBe(true);
  });

  it("lets the page go when not active", () => {
    renderHook(() => useLeaveWarning(false));

    expect(leave().defaultPrevented).toBe(false);
  });

  it("follows the flag as it changes", () => {
    const { rerender } = renderHook(
      ({ active }: { active: boolean }) => useLeaveWarning(active),
      { initialProps: { active: false } },
    );

    rerender({ active: true });
    expect(leave().defaultPrevented).toBe(true);

    rerender({ active: false });
    expect(leave().defaultPrevented).toBe(false);
  });

  it("lets the page go once the exam screen is gone", () => {
    const { unmount } = renderHook(() => useLeaveWarning(true));

    unmount();

    expect(leave().defaultPrevented).toBe(false);
  });
});
