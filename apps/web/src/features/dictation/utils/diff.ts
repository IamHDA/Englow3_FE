import type {
  DictationProgressiveFeedback,
  DiffItem,
  DiffResult,
} from "../types";
import { type DictationToken, dictationTokens } from "./dictationTokens";

/**
 * Cùng định nghĩa "một từ" với bộ chấm của backend (DictationScorer): bỏ mọi
 * dấu câu ASCII và dấu nháy cong, không phân biệt hoa thường. Hai bên mà hiểu
 * khác nhau thì điểm hiện ngay trên màn hình sẽ lệch điểm server lưu.
 */
function cleanWord(word: string): string {
  return word
    .replace(/[!-/:-@[-`{-~‘’“”]/g, "")
    .trim()
    .toLowerCase();
}

function words(text: string): string[] {
  return text
    .trim()
    .split(/\s+/)
    .filter((token) => cleanWord(token) !== "");
}

function roundedPercent(correctWords: number, denominator: number): number {
  if (denominator === 0) return 0;
  // Match the backend's two-decimal HALF_UP rounding using integer arithmetic.
  return (
    Math.floor((correctWords * 10_000 + denominator / 2) / denominator) / 100
  );
}

function accuracyPercent(
  correctWords: number,
  expectedWords: number,
  actualWords: number,
): number {
  if (expectedWords === 0) return 0;
  return roundedPercent(correctWords, Math.max(expectedWords, actualWords));
}

/**
 * Aggregate the latest result for each session sentence using the backend's
 * denominator. The word alignment breakdown is a separate, disjoint count of
 * displayed alignment operations, so its categories add up to 100%.
 */
export function computeDictationSessionScore(diffs: readonly DiffResult[]) {
  let correctWordsCount = 0;
  let totalWordsCount = 0;
  let correctOperations = 0;
  let wrongOperations = 0;
  let missingOperations = 0;
  let alignmentOperations = 0;

  for (const diff of diffs) {
    correctWordsCount += diff.correctWordsCount;
    for (const item of diff.items) {
      alignmentOperations++;
      if (item.type === "missing") missingOperations++;
      else if (item.type === "ok") correctOperations++;
      else wrongOperations++;
    }
    totalWordsCount += Math.max(diff.totalWordsCount, diff.actualWordsCount);
  }

  const operationCounts = [
    correctOperations,
    wrongOperations,
    missingOperations,
  ];
  const breakdown: [number, number, number] = [0, 0, 0];

  if (alignmentOperations > 0) {
    const exactPercentages = operationCounts.map(
      (count) => (count * 100) / alignmentOperations,
    );
    exactPercentages.forEach((percentage, index) => {
      breakdown[index] = Math.floor(percentage);
    });

    const remainingPercent =
      100 - breakdown.reduce((sum, value) => sum + value, 0);
    const byLargestRemainder = exactPercentages
      .map((percentage, index) => ({
        index,
        remainder: percentage - breakdown[index],
      }))
      .sort((left, right) => right.remainder - left.remainder);
    for (let index = 0; index < remainingPercent; index++) {
      const category = byLargestRemainder[index];
      if (category) breakdown[category.index]++;
    }
  }

  return {
    correctWordsCount,
    totalWordsCount,
    accuracyPercent: roundedPercent(correctWordsCount, totalWordsCount),
    breakdown: {
      correctPercent: breakdown[0],
      incorrectPercent: breakdown[1],
      missingPercent: breakdown[2],
    },
  };
}

/** Những token của câu phủ từ thứ `word`, theo chỉ số token. */
function tokensCovering(tokens: readonly DictationToken[], word: number) {
  const indexes: number[] = [];
  tokens.forEach((token, index) => {
    if (token.from <= word && word <= token.to) indexes.push(index);
  });
  return indexes;
}

/**
 * Daily Dictation-style feedback: keep the correct prefix, reveal one next
 * word, and mask everything after it until the learner checks again.
 *
 * Phần đúng được đo trên token như bộ chấm, nên "9" gõ cho "nine" vẫn tính là
 * đúng; rồi quy ngược về từ của câu để hiện ra.
 */
export function computeProgressiveFeedback(
  expectedText: string,
  actualText: string,
): DictationProgressiveFeedback {
  const expectedWords = words(expectedText);
  const expected = dictationTokens(expectedText);
  const actual = dictationTokens(actualText);
  let correctPrefix = 0;

  while (
    correctPrefix < expected.length &&
    correctPrefix < actual.length &&
    expected[correctPrefix].key === actual[correctPrefix].key
  ) {
    correctPrefix++;
  }

  const correct =
    correctPrefix === expected.length && actual.length === expected.length;

  // Một từ đã xong khi mọi token phủ nó nằm trong phần đúng. Từ không có token
  // nào (một gạch ngang "—") xong khi token đứng sau nó đã xong.
  const done = expectedWords.map((_, index) => {
    const covering = tokensCovering(expected, index);
    if (covering.length > 0) {
      return covering[covering.length - 1] < correctPrefix;
    }
    const next = expected.findIndex((token) => token.to >= index);
    return (next === -1 ? expected.length : next) <= correctPrefix;
  });
  const hintIndex = done.indexOf(false);

  return {
    correct,
    words: expectedWords.map((word, index) => {
      const state =
        correct || hintIndex === -1 || index < hintIndex
          ? "correct"
          : index === hintIndex
            ? "hint"
            : "masked";
      return {
        text: state === "masked" ? Array.from(word, () => "*").join("") : word,
        state,
      };
    }),
  };
}

type Operation = {
  type: DiffItem["type"];
  actual?: DictationToken;
  expected?: DictationToken;
};

function span(textWords: readonly string[], token: DictationToken) {
  return textWords.slice(token.from, token.to + 1).join(" ");
}

/**
 * Word alignment using Longest Common Subsequence (LCS), over the same tokens
 * the backend scores, then grouped back into the words the learner typed: the
 * two tokens of "3:30" are one item, shown against the sentence's "half past
 * three".
 */
export function computeWordDiff(
  expectedText: string,
  actualText: string,
): DiffResult {
  const expectedWords = words(expectedText);
  const actualWords = words(actualText);
  const expected = dictationTokens(expectedText);
  const actual = dictationTokens(actualText);

  // DP table for LCS
  const n = actual.length;
  const m = expected.length;
  const dp: number[][] = Array.from({ length: n + 1 }, () =>
    Array(m + 1).fill(0),
  );

  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      if (actual[i - 1].key === expected[j - 1].key) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }

  // Backtrack to get aligned token operations
  let i = n;
  let j = m;
  const reversed: Operation[] = [];

  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && actual[i - 1].key === expected[j - 1].key) {
      reversed.push({
        type: "ok",
        actual: actual[i - 1],
        expected: expected[j - 1],
      });
      i--;
      j--;
    } else if (
      i > 0 &&
      j > 0 &&
      dp[i - 1][j - 1] >= dp[i - 1][j] &&
      dp[i - 1][j - 1] >= dp[i][j - 1]
    ) {
      // Direct replacement/mismatch
      reversed.push({
        type: "bad",
        actual: actual[i - 1],
        expected: expected[j - 1],
      });
      i--;
      j--;
    } else if (j > 0 && (i === 0 || dp[i][j - 1] >= dp[i - 1][j])) {
      // Token is in expected but missing from actual
      reversed.push({ type: "missing", expected: expected[j - 1] });
      j--;
    } else {
      // Extra token in actual
      reversed.push({ type: "extra", actual: actual[i - 1] });
      i--;
    }
  }
  const operations = reversed.reverse();

  // Group consecutive operations on the same typed words (or, for a missing
  // stretch, the same words of the sentence) into one displayed item.
  const groups: Operation[][] = [];
  let lastKey: string | null = null;
  for (const operation of operations) {
    const source = operation.actual
      ? `a${operation.actual.from}-${operation.actual.to}`
      : `e${operation.expected!.from}-${operation.expected!.to}`;
    if (source === lastKey) groups[groups.length - 1].push(operation);
    else groups.push([operation]);
    lastKey = source;
  }

  const items: DiffItem[] = [];
  const fixes: DiffResult["fixes"] = [];
  for (const group of groups) {
    const typed = group.find((op) => op.actual)?.actual;
    const actualSpan = typed ? span(actualWords, typed) : undefined;
    const expectedSpans = [
      ...new Set(
        group
          .filter((op) => op.expected)
          .map((op) => span(expectedWords, op.expected!)),
      ),
    ];
    const expectedSpan =
      expectedSpans.length > 0 ? expectedSpans.join(" ") : undefined;

    if (actualSpan === undefined) {
      items.push({
        text: `⌷ [${expectedSpan}]`,
        type: "missing",
        expected: expectedSpan,
      });
      fixes.push({ from: "missing", to: expectedSpan!, strike: false });
    } else if (group.every((op) => op.type === "ok")) {
      items.push({
        text: actualSpan,
        type: "ok",
        expected: expectedSpan,
        actual: actualSpan,
      });
    } else if (expectedSpan === undefined) {
      items.push({ text: actualSpan, type: "extra", actual: actualSpan });
      fixes.push({ from: actualSpan, to: "(extra)", strike: true });
    } else {
      items.push({
        text: actualSpan,
        type: "bad",
        expected: expectedSpan,
        actual: actualSpan,
      });
      fixes.push({ from: actualSpan, to: expectedSpan, strike: true });
    }
  }

  const correctCount = operations.filter((op) => op.type === "ok").length;
  const mistakesCount = items.filter((it) => it.type !== "ok").length;

  return {
    accuracyPercent: accuracyPercent(correctCount, m, n),
    correctWordsCount: correctCount,
    totalWordsCount: m,
    actualWordsCount: n,
    mistakesCount,
    items,
    fixes,
  };
}
