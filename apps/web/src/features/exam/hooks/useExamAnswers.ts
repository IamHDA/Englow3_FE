"use client";
import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { ExamQuestionType } from "@/lib/graphql/generated/schemaTypes";
import { chosenOptionIds, type ExamAnswers } from "../examAnswers";
import type { ExamPaperQuestion } from "../types";

interface UseExamAnswersOptions {
  questionById: ReadonlyMap<
    string,
    Pick<ExamPaperQuestion, "questionType" | "choiceLimit">
  >;
  /**
   * Whether answers can no longer be edited: a start or a submit is in flight,
   * or the deadline has passed. Asked when an edit arrives, so the latest value
   * counts without the handlers being rebuilt. Flags are not gated by it.
   */
  isLocked: () => boolean;
  /** Touching a question makes it the current one. */
  focusQuestion: (questionId: string) => void;
  /** The answers already saved when the sitting is shown. */
  initialAnswers?: ExamAnswers;
}

/** The answers and flags of a sitting, and the edits the learner makes to them. */
export function useExamAnswers({
  questionById,
  isLocked,
  focusQuestion,
  initialAnswers,
}: UseExamAnswersOptions) {
  const [answers, setAnswers] = useState<ExamAnswers>(initialAnswers ?? {});
  const [flaggedIds, setFlaggedIds] = useState<Set<string>>(new Set());

  const locked = useRef(isLocked);
  useLayoutEffect(() => {
    locked.current = isLocked;
  }, [isLocked]);

  // The answer handlers keep their identity across renders: every question of a
  // part is memoised, and a new handler would render all of them on each key.
  const handleSelectOption = useCallback(
    (questionId: string, optionId: string) => {
      if (locked.current()) return;
      const question = questionById.get(questionId);
      if (!question) return;
      focusQuestion(questionId);
      setAnswers((prev) => {
        if (question.questionType !== ExamQuestionType.MULTIPLE_CHOICE)
          return { ...prev, [questionId]: optionId };
        const chosen = chosenOptionIds(prev[questionId]);
        // "Choose TWO": a third tick is refused rather than quietly swapping one,
        // which the backend would also refuse (TOO_MANY_SELECTED_OPTIONS).
        if (!chosen.includes(optionId) && chosen.length >= question.choiceLimit)
          return prev;
        const selected = chosen.includes(optionId)
          ? chosen.filter((id) => id !== optionId)
          : [...chosen, optionId];
        const next = { ...prev };
        if (selected.length) next[questionId] = selected;
        else delete next[questionId];
        return next;
      });
    },
    [questionById, focusQuestion],
  );

  const handleChangeText = useCallback(
    (questionId: string, text: string) => {
      if (locked.current()) return;
      focusQuestion(questionId);
      setAnswers((prev) => {
        const next = { ...prev };
        if (text.length) next[questionId] = { text };
        else delete next[questionId];
        return next;
      });
    },
    [focusQuestion],
  );

  const handleToggleFlag = useCallback(
    (questionId: string) => {
      focusQuestion(questionId);
      setFlaggedIds((prev) => {
        const next = new Set(prev);
        if (next.has(questionId)) {
          next.delete(questionId);
        } else {
          next.add(questionId);
        }
        return next;
      });
    },
    [focusQuestion],
  );

  return {
    answers,
    flaggedIds,
    setAnswers,
    setFlaggedIds,
    handleSelectOption,
    handleChangeText,
    handleToggleFlag,
  };
}
