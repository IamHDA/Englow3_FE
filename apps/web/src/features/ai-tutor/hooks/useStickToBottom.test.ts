import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useStickToBottom } from "./useStickToBottom";

type Props = { messageCount: number; waiting: boolean; id?: string };

/** A thread of the given height, scrolled to `scrollTop`, seen through a 300px window. */
function geometry(scrollHeight: number, scrollTop: number) {
  return { scrollHeight, scrollTop, clientHeight: 300 };
}

function setup() {
  const scrollIntoView = vi.fn();
  const view = renderHook(
    ({ messageCount, waiting, id }: Props) =>
      useStickToBottom({ messageCount, waiting, conversationId: id }),
    { initialProps: { messageCount: 1, waiting: false, id: "c1" } as Props },
  );
  const viewport = geometry(1000, 700);
  view.result.current.viewportRef.current = viewport as HTMLDivElement;
  view.result.current.bottomRef.current = {
    scrollIntoView,
  } as unknown as HTMLDivElement;
  const nextFrame = () => act(() => void vi.advanceTimersByTime(20));
  return { ...view, viewport, scrollIntoView, nextFrame };
}

beforeEach(() => {
  vi.useFakeTimers({
    toFake: ["requestAnimationFrame", "cancelAnimationFrame"],
  });
});
afterEach(() => {
  vi.useRealTimers();
});

describe("while the learner reads the end of the thread", () => {
  it("follows each new message", () => {
    const { rerender, scrollIntoView, nextFrame, result } = setup();
    rerender({ messageCount: 2, waiting: false, id: "c1" });
    nextFrame();
    expect(scrollIntoView).toHaveBeenCalledWith({
      behavior: "smooth",
      block: "nearest",
    });
    expect(result.current.unseen).toBe(false);
  });

  it("follows a reply that grows while it is being written", () => {
    const { rerender, scrollIntoView, nextFrame } = setup();
    rerender({ messageCount: 2, waiting: true, id: "c1" });
    nextFrame();
    scrollIntoView.mockClear();
    rerender({ messageCount: 2, waiting: false, id: "c1" });
    nextFrame();
    expect(scrollIntoView).toHaveBeenCalledTimes(1);
  });

  it("counts anything under 80px from the end as the end", () => {
    const { result, viewport, rerender, scrollIntoView, nextFrame } = setup();
    viewport.scrollTop = 1000 - 300 - 79;
    act(() => result.current.onScrollPositionChange());
    rerender({ messageCount: 2, waiting: false, id: "c1" });
    nextFrame();
    expect(scrollIntoView).toHaveBeenCalledTimes(1);
  });
});

describe("after the learner scrolls up", () => {
  function scrolledUp() {
    const setupResult = setup();
    setupResult.viewport.scrollTop = 1000 - 300 - 80;
    act(() => setupResult.result.current.onScrollPositionChange());
    return setupResult;
  }

  it("does not pull them away; it says there is something new", () => {
    const { rerender, scrollIntoView, nextFrame, result } = scrolledUp();
    rerender({ messageCount: 2, waiting: false, id: "c1" });
    nextFrame();
    expect(scrollIntoView).not.toHaveBeenCalled();
    expect(result.current.unseen).toBe(true);
  });

  it("drops the notice when they scroll back to the end by hand", () => {
    const { rerender, nextFrame, result, viewport } = scrolledUp();
    rerender({ messageCount: 2, waiting: false, id: "c1" });
    nextFrame();
    viewport.scrollTop = 700;
    act(() => result.current.onScrollPositionChange());
    expect(result.current.unseen).toBe(false);
  });

  it("scrolls down and drops the notice on request", () => {
    const { rerender, scrollIntoView, nextFrame, result } = scrolledUp();
    rerender({ messageCount: 2, waiting: false, id: "c1" });
    nextFrame();
    act(() => result.current.scrollToBottom());
    expect(result.current.unseen).toBe(false);
    expect(scrollIntoView).toHaveBeenCalledWith({
      behavior: "smooth",
      block: "nearest",
    });
    // and it follows again afterwards
    scrollIntoView.mockClear();
    rerender({ messageCount: 3, waiting: false, id: "c1" });
    nextFrame();
    expect(scrollIntoView).toHaveBeenCalledTimes(1);
  });

  it("starts at the latest message again in another conversation", () => {
    const { rerender, scrollIntoView, nextFrame, result } = scrolledUp();
    rerender({ messageCount: 5, waiting: false, id: "c2" });
    nextFrame();
    expect(scrollIntoView).toHaveBeenCalledTimes(1);
    expect(result.current.unseen).toBe(false);
  });
});

describe("loading older messages", () => {
  it("scrolls by the height they added, so the learner stays on the same message", async () => {
    const { result, viewport } = setup();
    viewport.scrollTop = 0;
    await act(async () => {
      await result.current.keepPositionDuring(async () => {
        viewport.scrollHeight = 1400;
      });
      vi.advanceTimersByTime(20);
    });
    expect(viewport.scrollTop).toBe(400);
  });
});

describe("for a learner who asked their system for less motion", () => {
  it("jumps instead of scrolling smoothly, also when they ask to scroll down", () => {
    const reduced = vi
      .spyOn(window, "matchMedia")
      .mockReturnValue({ matches: true } as MediaQueryList);
    try {
      const { rerender, scrollIntoView, nextFrame, result } = setup();
      rerender({ messageCount: 2, waiting: false, id: "c1" });
      nextFrame();
      expect(scrollIntoView).toHaveBeenLastCalledWith({
        behavior: "auto",
        block: "nearest",
      });
      act(() => result.current.scrollToBottom());
      expect(scrollIntoView).toHaveBeenLastCalledWith({
        behavior: "auto",
        block: "nearest",
      });
    } finally {
      reduced.mockRestore();
    }
  });
});
