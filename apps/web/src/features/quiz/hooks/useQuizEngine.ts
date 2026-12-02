"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from "react";
import type { QuizItem } from "../types";

export interface UseQuizEngineOptions {
  quiz: QuizItem;
  isActive?: boolean;
  expiresAt?: string | null;
  onExpire?: () => void;
}

function secondsUntil(deadlineMs: number): number {
  return Math.max(0, Math.ceil((deadlineMs - Date.now()) / 1000));
}

export function useQuizEngine({
  quiz,
  isActive = true,
  expiresAt = null,
  onExpire,
}: UseQuizEngineOptions) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, unknown>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(
    quiz.timeLimitMinutes * 60,
  );
  const [, tick] = useReducer((count: number) => count + 1, 0);
  const deadlineMs = expiresAt === null ? null : Date.parse(expiresAt);
  const remainingSeconds =
    deadlineMs === null ? timeRemaining : secondsUntil(deadlineMs);

  const currentQuestion = useMemo(() => {
    return quiz.questions[currentIndex] || null;
  }, [quiz.questions, currentIndex]);

  const setAnswer = useCallback((questionId: string, val: unknown) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: val,
    }));
  }, []);

  const toggleFlag = useCallback((questionId: string) => {
    setFlaggedIds((prev) =>
      prev.includes(questionId)
        ? prev.filter((id) => id !== questionId)
        : [...prev, questionId],
    );
  }, []);

  const restoreProgress = useCallback(
    (progress: {
      answers: Record<string, unknown>;
      flaggedIds: string[];
      currentIndex: number;
    }) => {
      setAnswers(progress.answers);
      setFlaggedIds(progress.flaggedIds);
      setCurrentIndex(
        Math.max(0, Math.min(progress.currentIndex, quiz.questions.length - 1)),
      );
    },
    [quiz.questions.length],
  );

  const markSubmitted = useCallback(() => {
    setIsSubmitted(true);
  }, []);

  // Countdown timer
  useEffect(() => {
    if (!isActive || isSubmitted) return;
    if (deadlineMs !== null) {
      const timer = setInterval(tick, 1000);
      return () => clearInterval(timer);
    }
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onExpire?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isActive, isSubmitted, onExpire, deadlineMs]);

  // A sleeping/background tab may not run its interval. Recompute from the
  // server deadline as soon as the learner returns to the page.
  useEffect(() => {
    if (!isActive || isSubmitted || deadlineMs === null) return;
    const refreshDeadline = () => tick();
    window.addEventListener("focus", refreshDeadline);
    document.addEventListener("visibilitychange", refreshDeadline);
    return () => {
      window.removeEventListener("focus", refreshDeadline);
      document.removeEventListener("visibilitychange", refreshDeadline);
    };
  }, [isActive, isSubmitted, deadlineMs]);

  const expiredRef = useRef(false);
  useEffect(() => {
    expiredRef.current = false;
  }, [expiresAt]);
  useEffect(() => {
    if (
      !isActive ||
      isSubmitted ||
      deadlineMs === null ||
      remainingSeconds > 0 ||
      expiredRef.current
    ) {
      return;
    }
    expiredRef.current = true;
    onExpire?.();
  }, [isActive, isSubmitted, deadlineMs, remainingSeconds, onExpire]);

  const restartQuiz = useCallback(() => {
    setCurrentIndex(0);
    setAnswers({});
    setFlaggedIds([]);
    setIsSubmitted(false);
    setTimeRemaining(quiz.timeLimitMinutes * 60);
  }, [quiz.timeLimitMinutes]);

  const formatTimer = (totalSeconds: number) => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  };

  const answeredCount = useMemo(() => {
    return Object.keys(answers).filter((k) => {
      const val = answers[k];
      if (!val) return false;
      if (Array.isArray(val)) return val.length > 0;
      if (typeof val === "object") return Object.keys(val).length > 0;
      return true;
    }).length;
  }, [answers]);

  return {
    currentIndex,
    totalQuestions: quiz.questions.length,
    currentQuestion,
    answers,
    flaggedIds,
    isSubmitted,
    timeRemainingFormatted: formatTimer(remainingSeconds),
    timeRemainingSeconds: remainingSeconds,
    answeredCount,
    setAnswer,
    restoreProgress,
    toggleFlag,
    nextQuestion: () =>
      setCurrentIndex((prev) => Math.min(prev + 1, quiz.questions.length - 1)),
    prevQuestion: () => setCurrentIndex((prev) => Math.max(prev - 1, 0)),
    jumpToQuestion: (idx: number) => setCurrentIndex(idx),
    markSubmitted,
    restartQuiz,
  };
}
