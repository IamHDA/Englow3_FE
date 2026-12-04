import { describe, expect, it } from "vitest";
import {
  computeDictationSessionScore,
  computeProgressiveFeedback,
  computeWordDiff,
} from "./diff";
import { dictationTokens } from "./dictationTokens";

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

/**
 * Cùng bảng với `DictationTokenizerTest` phía backend. Thêm một dòng ở đây mà
 * không thêm ở đó là lúc màn hình và server bắt đầu chấm khác nhau.
 */
const SAME_SOUND: Array<[expected: string, typed: string]> = [
  ["Let's meet at nine o'clock.", "Let's meet at 9 o'clock."],
  ["Let's meet at nine o'clock.", "Let's meet at 9."],
  ["Let's meet at nine o'clock.", "Let's meet at 9 AM."],
  ["Let's meet at nine o'clock.", "Let's meet at 9 p.m."],
  ["Let's meet at nine o'clock.", "Let's meet at 9:00."],
  ["Let's meet at nine o'clock.", "Let's meet at 9am"],
  ["Let's meet at nine.", "Let's meet at 9 PM"],
  ["It is half past three.", "It is 3:30."],
  ["It is half past three.", "It is half past 3."],
  ["It starts at quarter past six.", "It starts at 6:15"],
  ["It starts at quarter to six.", "It starts at 5:45"],
  ["It closes at five thirty.", "It closes at 5:30 pm"],
  ["It's thirty dollars.", "It's $30."],
  ["It's thirty dollars.", "It's 30 dollars."],
  ["It's one dollar.", "It's $1."],
  ["That's twenty pounds.", "That's £20."],
  ["Less than one percent.", "Less than 1%."],
  ["Less than one per cent.", "Less than 1 percent."],
  ["They planted two hundred trees.", "They planted 200 trees."],
  ["Two hundred and fifty people.", "250 people."],
  ["A hundred people came.", "100 people came."],
  ["It has twenty-five rooms.", "It has 25 rooms."],
  ["It has twenty five rooms.", "It has 25 rooms."],
  ["Over two thousand years.", "Over 2,000 years."],
  ["Read the first paragraph.", "Read the 1st paragraph."],
  ["The twenty-first century.", "The 21st century."],
  ["On the third floor.", "On the 3rd floor."],
  ["First time buyers.", "First-time buyers."],
  ["Rows twenty through thirty.", "Rows 20 through 30."],
];

const STILL_DIFFERENT: Array<[expected: string, typed: string]> = [
  ["It is half past three.", "It is 3:15."],
  ["Meet at nine.", "Meet at 10."],
  ["It's thirty dollars.", "It's $13."],
  ["Five thirty.", "35"],
  ["Rows twenty thirty.", "Rows 50"],
  ["The first one.", "The 1 one."],
];

describe("dictationTokens", () => {
  it.each(SAME_SOUND)('"%s" is transcribed by "%s"', (expected, typed) => {
    expect(dictationTokens(typed).map((t) => t.key)).toEqual(
      dictationTokens(expected).map((t) => t.key),
    );
  });

  it.each(STILL_DIFFERENT)(
    '"%s" is not transcribed by "%s"',
    (expected, typed) => {
      expect(dictationTokens(typed).map((t) => t.key)).not.toEqual(
        dictationTokens(expected).map((t) => t.key),
      );
    },
  );

  it("keeps the verb am and a quarter that is not a time", () => {
    expect(dictationTokens("I am nine").map((t) => t.key)).toEqual([
      "i",
      "am",
      "9",
    ]);
    expect(
      dictationTokens("around a quarter of all species").map((t) => t.key),
    ).toEqual(["around", "a", "quarter", "of", "all", "species"]);
  });

  it("remembers which words of the sentence a token stands for", () => {
    expect(dictationTokens("It is half past three.")).toEqual([
      { key: "it", from: 0, to: 0 },
      { key: "is", from: 1, to: 1 },
      { key: "3", from: 2, to: 4 },
      { key: "30", from: 2, to: 4 },
    ]);
    expect(dictationTokens("Yes - two hundred.")).toEqual([
      { key: "yes", from: 0, to: 0 },
      { key: "200", from: 1, to: 2 },
    ]);
  });
});

describe("computeWordDiff with numbers", () => {
  it.each(SAME_SOUND)('marks "%s" typed as "%s" fully right', (e, typed) => {
    const diff = computeWordDiff(e, typed);

    expect(diff.accuracyPercent).toBe(100);
    expect(diff.mistakesCount).toBe(0);
  });

  it("shows the learner's own numeral against the sentence's words", () => {
    const diff = computeWordDiff("It is half past three.", "It is 3:30.");

    expect(diff.items).toEqual([
      { text: "It", type: "ok", expected: "It", actual: "It" },
      { text: "is", type: "ok", expected: "is", actual: "is" },
      {
        text: "3:30.",
        type: "ok",
        expected: "half past three.",
        actual: "3:30.",
      },
    ]);
  });

  it("marks a wrong time as one wrong item, not two", () => {
    const diff = computeWordDiff("It is half past three.", "It is 3:15.");

    expect(diff.accuracyPercent).toBe(75);
    expect(diff.mistakesCount).toBe(1);
    expect(diff.items[2]).toEqual({
      text: "3:15.",
      type: "bad",
      expected: "half past three.",
      actual: "3:15.",
    });
    expect(diff.fixes).toEqual([
      { from: "3:15.", to: "half past three.", strike: true },
    ]);
  });

  it("lists a missing time phrase once", () => {
    const diff = computeWordDiff("It is half past three.", "It is");

    expect(diff.items[2]).toEqual({
      text: "⌷ [half past three.]",
      type: "missing",
      expected: "half past three.",
    });
    expect(diff.mistakesCount).toBe(1);
  });

  it("scores a session on tokens, as the server does", () => {
    const score = computeDictationSessionScore([
      computeWordDiff("It's thirty dollars.", "It's $30."),
    ]);

    expect(score.correctWordsCount).toBe(3);
    expect(score.totalWordsCount).toBe(3);
    expect(score.accuracyPercent).toBe(100);
  });
});

describe("computeProgressiveFeedback with numbers", () => {
  it("accepts a numeral and reveals the next word", () => {
    const feedback = computeProgressiveFeedback(
      "Let's meet at nine o'clock tomorrow.",
      "Let's meet at 9",
    );

    expect(feedback.correct).toBe(false);
    expect(feedback.words.map((w) => w.state)).toEqual([
      "correct",
      "correct",
      "correct",
      "correct",
      "correct",
      "hint",
    ]);
  });

  it("calls a sentence typed with numerals correct", () => {
    expect(
      computeProgressiveFeedback("It is half past three.", "It is 3:30")
        .correct,
    ).toBe(true);
  });

  it("does not reveal part of a time phrase as correct", () => {
    const feedback = computeProgressiveFeedback(
      "It is half past three.",
      "It is 3:15",
    );

    expect(feedback.words.map((w) => w.state)).toEqual([
      "correct",
      "correct",
      "hint",
      "masked",
      "masked",
    ]);
  });
});
