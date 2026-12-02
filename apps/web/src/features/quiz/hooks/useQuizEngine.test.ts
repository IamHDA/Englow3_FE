import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { QuizItem } from "../types";
import { useQuizEngine } from "./useQuizEngine";

const mockQuiz: QuizItem = {
  id: "test-quiz",
  title: "Test Grammar Quiz",
  category: "Grammar",
  level: "Intermediate",
  description: "Test description",
  timeLimitMinutes: 10,
  passingScorePercent: 70,
  questions: [
    {
      id: "q1",
      type: "MULTIPLE_CHOICE",
      title: "Question 1",
      prompt: "Choose the correct option",
      points: 5,
      explanation: "Option A is correct",
      mcOptions: [
        { id: "opt-a", label: "A", text: "Alpha" },
        { id: "opt-b", label: "B", text: "Beta" },
      ],
      correctOptionId: "opt-a",
    },
    {
      id: "q2",
      type: "FILL_BLANK",
      title: "Question 2",
      prompt: "Fill in the blank",
      points: 5,
      explanation: "off is correct",
      beforeText: "Put",
      afterText: "the meeting",
      acceptedAnswers: ["off"],
    },
  ],
};

describe("useQuizEngine", () => {
  it("initializes properly with zero answers", () => {
    const { result } = renderHook(() => useQuizEngine({ quiz: mockQuiz }));

    expect(result.current.currentIndex).toBe(0);
    expect(result.current.totalQuestions).toBe(2);
    expect(result.current.currentQuestion?.id).toBe("q1");
    expect(result.current.answeredCount).toBe(0);
    expect(result.current.isSubmitted).toBe(false);
  });

  it("sets answers and updates answered count", () => {
    const { result } = renderHook(() => useQuizEngine({ quiz: mockQuiz }));

    act(() => {
      result.current.setAnswer("q1", "opt-a");
    });

    expect(result.current.answers["q1"]).toBe("opt-a");
    expect(result.current.answeredCount).toBe(1);

    act(() => {
      result.current.nextQuestion();
      result.current.setAnswer("q2", "off");
    });

    expect(result.current.currentIndex).toBe(1);
    expect(result.current.answeredCount).toBe(2);
  });

  it("toggles flagged question state", () => {
    const { result } = renderHook(() => useQuizEngine({ quiz: mockQuiz }));

    act(() => {
      result.current.toggleFlag("q1");
    });

    expect(result.current.flaggedIds).toContain("q1");

    act(() => {
      result.current.toggleFlag("q1");
    });

    expect(result.current.flaggedIds).not.toContain("q1");
  });

  it("restores a saved attempt without losing answers or position", () => {
    const { result } = renderHook(() => useQuizEngine({ quiz: mockQuiz }));

    act(() => {
      result.current.restoreProgress({
        answers: { q1: "opt-b" },
        flaggedIds: ["q2"],
        currentIndex: 1,
      });
    });

    expect(result.current.answers).toEqual({ q1: "opt-b" });
    expect(result.current.flaggedIds).toEqual(["q2"]);
    expect(result.current.currentIndex).toBe(1);
  });

  it("keeps a restored position once the paper question list is present", () => {
    const emptyQuiz: QuizItem = { ...mockQuiz, questions: [] };
    const { result, rerender } = renderHook(
      ({ quiz }: { quiz: QuizItem }) => useQuizEngine({ quiz }),
      { initialProps: { quiz: emptyQuiz } },
    );

    rerender({ quiz: mockQuiz });
    act(() =>
      result.current.restoreProgress({
        answers: { q1: "opt-b" },
        flaggedIds: ["q2"],
        currentIndex: 1,
      }),
    );

    expect(result.current.currentIndex).toBe(1);
    expect(result.current.currentQuestion?.id).toBe("q2");
  });

  it("uses the server expiration as the authoritative submit deadline", () => {
    const onExpire = vi.fn();
    const { result } = renderHook(() =>
      useQuizEngine({
        quiz: mockQuiz,
        isActive: true,
        expiresAt: new Date(Date.now() - 1_000).toISOString(),
        onExpire,
      }),
    );

    expect(result.current.timeRemainingSeconds).toBe(0);
    expect(onExpire).toHaveBeenCalledTimes(1);
  });

  it("recomputes the server deadline when a sleeping tab regains focus", () => {
    vi.useFakeTimers();
    const now = new Date("2026-12-02T03:00:00.000Z");
    vi.setSystemTime(now);
    const onExpire = vi.fn();
    const { result, unmount } = renderHook(() =>
      useQuizEngine({
        quiz: mockQuiz,
        expiresAt: new Date(now.getTime() + 120_000).toISOString(),
        onExpire,
      }),
    );

    try {
      expect(result.current.timeRemainingSeconds).toBe(120);

      act(() => {
        vi.setSystemTime(now.getTime() + 85_000);
        window.dispatchEvent(new Event("focus"));
      });

      expect(result.current.timeRemainingSeconds).toBe(35);
      expect(onExpire).not.toHaveBeenCalled();

      act(() => {
        vi.setSystemTime(now.getTime() + 121_000);
        document.dispatchEvent(new Event("visibilitychange"));
      });

      expect(result.current.timeRemainingSeconds).toBe(0);
      expect(onExpire).toHaveBeenCalledTimes(1);

      act(() => window.dispatchEvent(new Event("focus")));
      expect(onExpire).toHaveBeenCalledTimes(1);
    } finally {
      unmount();
      vi.useRealTimers();
    }
  });

  it("marks the attempt submitted only after the server confirms it", () => {
    const { result } = renderHook(() => useQuizEngine({ quiz: mockQuiz }));

    act(() => result.current.markSubmitted());

    expect(result.current.isSubmitted).toBe(true);
  });
});
