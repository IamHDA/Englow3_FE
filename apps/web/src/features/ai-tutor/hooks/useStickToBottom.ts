"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** How far from the end of the thread still counts as reading the latest message. */
const NEAR_BOTTOM_PX = 80;

/** Smooth scrolling, unless the person asked their system for less motion. */
function scrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";
}

type StickToBottomOptions = {
  messageCount: number;
  /** A reply is still being written; its text grows the thread without a new message. */
  waiting: boolean;
  /** Switching conversation starts at the latest message again. */
  conversationId?: string;
};

/**
 * Keeps a chat thread scrolled to its newest message while the learner is
 * reading the end of it, and leaves them where they are when they have
 * scrolled up - saying so with `unseen` instead of pulling the page away.
 *
 * Attach `viewportRef` to the scrolling element, `bottomRef` to an empty
 * element after the last message, and `onScrollPositionChange` to its scroll.
 */
export function useStickToBottom({
  messageCount,
  waiting,
  conversationId,
}: StickToBottomOptions) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const nearBottom = useRef(true);
  const [unseen, setUnseen] = useState(false);

  useEffect(() => {
    nearBottom.current = true;
  }, [conversationId]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (nearBottom.current) {
        bottomRef.current?.scrollIntoView({
          behavior: scrollBehavior(),
          block: "nearest",
        });
        setUnseen(false);
      } else setUnseen(true);
    });
    return () => cancelAnimationFrame(frame);
  }, [messageCount, waiting, conversationId]);

  const onScrollPositionChange = useCallback(() => {
    const node = viewportRef.current;
    if (!node) return;
    nearBottom.current =
      node.scrollHeight - node.scrollTop - node.clientHeight < NEAR_BOTTOM_PX;
    if (nearBottom.current) setUnseen(false);
  }, []);

  const scrollToBottom = useCallback(() => {
    nearBottom.current = true;
    setUnseen(false);
    bottomRef.current?.scrollIntoView({
      behavior: scrollBehavior(),
      block: "nearest",
    });
  }, []);

  /** Runs a load that adds content above, then scrolls by what it added so the learner stays on the same message. */
  const keepPositionDuring = useCallback(
    async (load: () => Promise<unknown>) => {
      const node = viewportRef.current;
      const previous = node?.scrollHeight ?? 0;
      await load();
      requestAnimationFrame(() => {
        if (node) node.scrollTop += node.scrollHeight - previous;
      });
    },
    [],
  );

  return {
    viewportRef,
    bottomRef,
    unseen,
    onScrollPositionChange,
    scrollToBottom,
    keepPositionDuring,
  };
}
