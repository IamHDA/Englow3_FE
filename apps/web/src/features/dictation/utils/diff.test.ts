import { describe, expect, it } from "vitest";
import {
  computeDictationSessionScore,
  computeProgressiveFeedback,
  computeWordDiff,
} from "./diff";

describe("computeWordDiff", () => {
  it("returns 100% accuracy on exact match ignoring punctuation and case", () => {
    const expected = "I went to the supermarket yesterday.";
    const actual = "i went to the supermarket yesterday";
    const res = computeWordDiff(expected, actual);

    expect(res.accuracyPercent).toBe(100);
    expect(res.correctWordsCount).toBe(6);
    expect(res.mistakesCount).toBe(0);
    expect(res.items.every((it) => it.type === "ok")).toBe(true);
  });

  it("detects incorrect words and missing words accurately", () => {
    const expected = "I went to the supermarket yesterday.";
    const actual = "I go to supermarket yesterday.";
    const res = computeWordDiff(expected, actual);

    expect(res.accuracyPercent).toBeLessThan(100);
    expect(res.items.some((it) => it.type === "bad" && it.text === "go")).toBe(
      true,
    );
    expect(res.items.some((it) => it.type === "missing")).toBe(true);
    expect(res.fixes.length).toBeGreaterThan(0);
  });

  it("handles empty user input gracefully", () => {
    const expected = "Good morning.";
    const actual = "";
    const res = computeWordDiff(expected, actual);

    expect(res.accuracyPercent).toBe(0);
    expect(res.correctWordsCount).toBe(0);
    expect(res.items.length).toBe(2);
    expect(res.items.every((it) => it.type === "missing")).toBe(true);
  });

  it("matches the scorer's two-decimal accuracy for fractional scores", () => {
    const res = computeWordDiff(
      "The cat sat on the mat.",
      "The cat sat on a mat.",
    );

    expect(res.accuracyPercent).toBe(83.33);
  });

  it("scores an empty expected sentence as zero and marks entered words extra", () => {
    const res = computeWordDiff("", "guess");

    expect(res.accuracyPercent).toBe(0);
    expect(res.mistakesCount).toBe(1);
    expect(res.items).toEqual([
      { text: "guess", type: "extra", actual: "guess" },
    ]);
  });
});

describe("computeDictationSessionScore", () => {
  it("uses the longer expected or actual word count when there are extras", () => {
    const score = computeDictationSessionScore([
      computeWordDiff("the cat sat", "the cat sat on mat"),
    ]);

    expect(score.correctWordsCount).toBe(3);
    expect(score.totalWordsCount).toBe(5);
    expect(score.accuracyPercent).toBe(60);
    expect(score.breakdown).toEqual({
      correctPercent: 60,
      incorrectPercent: 40,
      missingPercent: 0,
    });
  });

  it("counts missing words in the score denominator and the missing category", () => {
    const score = computeDictationSessionScore([
      computeWordDiff("the cat sat", "the cat"),
    ]);

    expect(score.correctWordsCount).toBe(2);
    expect(score.totalWordsCount).toBe(3);
    expect(score.accuracyPercent).toBe(66.67);
    expect(score.breakdown).toEqual({
      correctPercent: 67,
      incorrectPercent: 0,
      missingPercent: 33,
    });
  });

  it("counts a substitution once as wrong", () => {
    const score = computeDictationSessionScore([
      computeWordDiff("the cat sat", "the dog sat"),
    ]);

    expect(score.correctWordsCount).toBe(2);
    expect(score.totalWordsCount).toBe(3);
    expect(score.accuracyPercent).toBe(66.67);
    expect(score.breakdown).toEqual({
      correctPercent: 67,
      incorrectPercent: 33,
      missingPercent: 0,
    });
  });

  it("keeps missing and extra alignment categories disjoint", () => {
    const score = computeDictationSessionScore([
      computeWordDiff("a b c", "a x b"),
    ]);

    expect(score.correctWordsCount).toBe(2);
    expect(score.totalWordsCount).toBe(3);
    expect(score.accuracyPercent).toBe(66.67);
    expect(score.breakdown).toEqual({
      correctPercent: 50,
      incorrectPercent: 25,
      missingPercent: 25,
    });
    expect(
      score.breakdown.correctPercent +
        score.breakdown.incorrectPercent +
        score.breakdown.missingPercent,
    ).toBe(100);
  });

  it("aggregates each sentence using its own scoring denominator", () => {
    const score = computeDictationSessionScore([
      computeWordDiff("a b", "a b c d"),
      computeWordDiff("x y z", "x y"),
    ]);

    expect(score.correctWordsCount).toBe(4);
    expect(score.totalWordsCount).toBe(7);
    expect(score.accuracyPercent).toBe(57.14);
  });

  it("returns zero score and empty percentages with no results", () => {
    const score = computeDictationSessionScore([]);

    expect(score).toEqual({
      correctWordsCount: 0,
      totalWordsCount: 0,
      accuracyPercent: 0,
      breakdown: {
        correctPercent: 0,
        incorrectPercent: 0,
        missingPercent: 0,
      },
    });
  });
});

describe("computeWordDiff word definition", () => {
  it("ignores punctuation of every kind and a lone dash, like the backend scorer", () => {
    const diff = computeWordDiff(
      "Well - it’s [fine], isn’t it?",
      "well its fine isnt it",
    );
    expect(diff.mistakesCount).toBe(0);
    expect(diff.accuracyPercent).toBe(100);
  });
});

describe("computeProgressiveFeedback", () => {
  it("reveals only the next word and masks the remainder", () => {
    const feedback = computeProgressiveFeedback(
      "Today is November 26th.",
      "Today",
    );

    expect(feedback.correct).toBe(false);
    expect(feedback.words).toEqual([
      { text: "Today", state: "correct" },
      { text: "is", state: "hint" },
      { text: "********", state: "masked" },
      { text: "*****", state: "masked" },
    ]);
  });

  it("shows the full sentence only when it is correct", () => {
    const feedback = computeProgressiveFeedback(
      "Today is November 26th.",
      "today is november 26th",
    );

    expect(feedback.correct).toBe(true);
    expect(feedback.words.every((word) => word.state === "correct")).toBe(true);
  });
});
