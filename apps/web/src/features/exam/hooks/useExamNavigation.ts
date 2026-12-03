"use client";
import { useCallback, useEffect, useState } from "react";
import { PART_SHEET_ANCHOR_ID } from "../constants/examSitting";
import type { ExamPartEntry } from "../examParts";

/**
 * How the learner reached the part on screen: going on to it (Next part, or
 * opening the attempt) starts its first clip; jumping to it with a tab or the
 * palette does not, so a look ahead does not use up a clip heard once.
 */
export type PartArrival = "advance" | "jump";

/**
 * Where the learner is in the paper: the question they are on, how they got to
 * its part, and the scrolling that follows a move.
 */
export function useExamNavigation(
  indexByQuestionId: ReadonlyMap<string, number>,
) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [arrival, setArrival] = useState<PartArrival>("advance");
  /** Where to scroll once the page shows it: a question, or the part's top. */
  const [scrollTarget, setScrollTarget] = useState<{
    anchorId: string;
    nonce: number;
  } | null>(null);

  /** Moves to a question, the way the learner asked for it, and scrolls to it. */
  const navigate = useCallback(
    (index: number, how: PartArrival, anchorId: string) => {
      setArrival(how);
      setCurrentIndex(index);
      setScrollTarget((previous) => ({
        anchorId,
        nonce: (previous?.nonce ?? 0) + 1,
      }));
    },
    [],
  );
  const openPart = useCallback(
    (part: ExamPartEntry, how: PartArrival) =>
      navigate(part.firstIndex, how, PART_SHEET_ANCHOR_ID),
    [navigate],
  );

  /** Opening or restarting an attempt: stand on a question, as if going on to it. */
  const resetPosition = useCallback((index = 0) => {
    setCurrentIndex(index);
    setArrival("advance");
  }, []);

  /** Touching a question makes it the current one, without scrolling. */
  const focusQuestion = useCallback(
    (questionId: string) => {
      const index = indexByQuestionId.get(questionId);
      if (index !== undefined) setCurrentIndex(index);
    },
    [indexByQuestionId],
  );

  // Scrolling is the browser's: once the page shows what was asked for, bring it
  // into view under the sticky exam header (scroll-margin-top in the CSS).
  useEffect(() => {
    if (!scrollTarget) return;
    document
      .getElementById(scrollTarget.anchorId)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [scrollTarget]);

  return {
    currentIndex,
    arrival,
    navigate,
    openPart,
    resetPosition,
    focusQuestion,
  };
}
