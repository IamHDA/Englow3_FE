import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { PART_SHEET_ANCHOR_ID } from "../constants/examSitting";
import type { ExamPartEntry } from "../examParts";
import { useExamNavigation } from "./useExamNavigation";

const indexByQuestionId = new Map([
  ["q1", 0],
  ["q2", 1],
  ["q3", 2],
]);

const secondPart = { firstIndex: 2 } as ExamPartEntry;

function anchor(id: string) {
  const element = document.createElement("div");
  element.id = id;
  element.scrollIntoView = vi.fn();
  document.body.append(element);
  return element;
}

afterEach(() => {
  document.body.replaceChildren();
});

describe("useExamNavigation", () => {
  it("starts on the first question, as if the learner had gone on to it", () => {
    const { result } = renderHook(() => useExamNavigation(indexByQuestionId));

    expect(result.current.currentIndex).toBe(0);
    expect(result.current.arrival).toBe("advance");
  });

  it("moves to a question the way it was asked for", () => {
    const { result } = renderHook(() => useExamNavigation(indexByQuestionId));

    act(() => result.current.navigate(2, "jump", "exam-question-q3"));

    expect(result.current.currentIndex).toBe(2);
    expect(result.current.arrival).toBe("jump");

    act(() => result.current.navigate(1, "advance", "exam-question-q2"));

    expect(result.current.currentIndex).toBe(1);
    expect(result.current.arrival).toBe("advance");
  });

  it("opens a part at its first question and scrolls to the top of the sheet", () => {
    const sheet = anchor(PART_SHEET_ANCHOR_ID);
    const { result } = renderHook(() => useExamNavigation(indexByQuestionId));

    act(() => result.current.openPart(secondPart, "advance"));

    expect(result.current.currentIndex).toBe(2);
    expect(result.current.arrival).toBe("advance");
    expect(sheet.scrollIntoView).toHaveBeenCalledWith({
      behavior: "smooth",
      block: "start",
    });
  });

  it("scrolls smoothly to the anchor it was given", () => {
    const target = anchor("exam-question-q3");
    const other = anchor("exam-question-q2");
    const { result } = renderHook(() => useExamNavigation(indexByQuestionId));

    act(() => result.current.navigate(2, "jump", "exam-question-q3"));

    expect(target.scrollIntoView).toHaveBeenCalledTimes(1);
    expect(target.scrollIntoView).toHaveBeenCalledWith({
      behavior: "smooth",
      block: "start",
    });
    expect(other.scrollIntoView).not.toHaveBeenCalled();
  });

  it("scrolls again when asked for the same place twice", () => {
    const target = anchor("exam-question-q3");
    const { result } = renderHook(() => useExamNavigation(indexByQuestionId));

    act(() => result.current.navigate(2, "jump", "exam-question-q3"));
    act(() => result.current.navigate(2, "jump", "exam-question-q3"));

    expect(target.scrollIntoView).toHaveBeenCalledTimes(2);
  });

  it("does not fail when the page does not show the anchor", () => {
    const { result } = renderHook(() => useExamNavigation(indexByQuestionId));

    expect(() =>
      act(() => result.current.navigate(1, "jump", "nowhere")),
    ).not.toThrow();
    expect(result.current.currentIndex).toBe(1);
  });

  it("does not scroll before any move is asked for", () => {
    const sheet = anchor(PART_SHEET_ANCHOR_ID);

    renderHook(() => useExamNavigation(indexByQuestionId));

    expect(sheet.scrollIntoView).not.toHaveBeenCalled();
  });

  it("makes a touched question current without scrolling or changing how the part was reached", () => {
    const sheet = anchor(PART_SHEET_ANCHOR_ID);
    const { result } = renderHook(() => useExamNavigation(indexByQuestionId));
    act(() => result.current.navigate(0, "jump", PART_SHEET_ANCHOR_ID));
    vi.mocked(sheet.scrollIntoView).mockClear();

    act(() => result.current.focusQuestion("q3"));

    expect(result.current.currentIndex).toBe(2);
    expect(result.current.arrival).toBe("jump");
    expect(sheet.scrollIntoView).not.toHaveBeenCalled();
  });

  it("stays where it is for a question the paper does not have", () => {
    const { result } = renderHook(() => useExamNavigation(indexByQuestionId));
    act(() => result.current.focusQuestion("q2"));

    act(() => result.current.focusQuestion("gone"));

    expect(result.current.currentIndex).toBe(1);
  });

  it("stands on a question as if going on to it when an attempt is opened or restarted", () => {
    const { result } = renderHook(() => useExamNavigation(indexByQuestionId));
    act(() => result.current.navigate(2, "jump", "exam-question-q3"));

    act(() => result.current.resetPosition(1));
    expect(result.current.currentIndex).toBe(1);
    expect(result.current.arrival).toBe("advance");

    act(() => result.current.navigate(2, "jump", "exam-question-q3"));
    act(() => result.current.resetPosition());
    expect(result.current.currentIndex).toBe(0);
    expect(result.current.arrival).toBe("advance");
  });

  it("does not scroll when the position is reset", () => {
    const sheet = anchor(PART_SHEET_ANCHOR_ID);
    const { result } = renderHook(() => useExamNavigation(indexByQuestionId));

    act(() => result.current.resetPosition(2));

    expect(sheet.scrollIntoView).not.toHaveBeenCalled();
  });

  it("keeps its moves across renders", () => {
    const { result, rerender } = renderHook(() =>
      useExamNavigation(indexByQuestionId),
    );
    const first = result.current;

    rerender();

    expect(result.current.navigate).toBe(first.navigate);
    expect(result.current.openPart).toBe(first.openPart);
    expect(result.current.resetPosition).toBe(first.resetPosition);
    expect(result.current.focusQuestion).toBe(first.focusQuestion);
  });
});
