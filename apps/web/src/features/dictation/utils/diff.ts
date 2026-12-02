import type {
  DictationProgressiveFeedback,
  DiffItem,
  DiffResult,
} from "../types";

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
    let actualWordsCount = 0;
    correctWordsCount += diff.correctWordsCount;
    for (const item of diff.items) {
      alignmentOperations++;
      if (item.type === "missing") {
        missingOperations++;
        continue;
      }

      actualWordsCount++;
      if (item.type === "ok") correctOperations++;
      else wrongOperations++;
    }
    totalWordsCount += Math.max(diff.totalWordsCount, actualWordsCount);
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

/**
 * Daily Dictation-style feedback: keep the correct prefix, reveal one next
 * word, and mask everything after it until the learner checks again.
 */
export function computeProgressiveFeedback(
  expectedText: string,
  actualText: string,
): DictationProgressiveFeedback {
  const expectedWords = words(expectedText);
  const actualWords = words(actualText);
  let correctPrefix = 0;

  while (
    correctPrefix < expectedWords.length &&
    correctPrefix < actualWords.length &&
    cleanWord(expectedWords[correctPrefix]) ===
      cleanWord(actualWords[correctPrefix])
  ) {
    correctPrefix++;
  }

  const correct =
    correctPrefix === expectedWords.length &&
    actualWords.length === expectedWords.length;

  return {
    correct,
    words: expectedWords.map((word, index) => ({
      text:
        correct || index <= correctPrefix
          ? word
          : Array.from(word, () => "*").join(""),
      state:
        correct || index < correctPrefix
          ? "correct"
          : index === correctPrefix
            ? "hint"
            : "masked",
    })),
  };
}

/**
 * Word alignment using Longest Common Subsequence (LCS)
 */
export function computeWordDiff(
  expectedText: string,
  actualText: string,
): DiffResult {
  // Một token chỉ toàn dấu câu (ví dụ "-") không phải từ, như phía backend.
  const expectedTokens = words(expectedText);
  const actualTokens = words(actualText);

  // DP table for LCS
  const n = actualTokens.length;
  const m = expectedTokens.length;
  const dp: number[][] = Array.from({ length: n + 1 }, () =>
    Array(m + 1).fill(0),
  );

  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      if (cleanWord(actualTokens[i - 1]) === cleanWord(expectedTokens[j - 1])) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }

  // Backtrack to get aligned items
  let i = n;
  let j = m;
  const reversedItems: DiffItem[] = [];
  const fixes: Array<{ from: string; to: string; strike: boolean }> = [];

  while (i > 0 || j > 0) {
    if (
      i > 0 &&
      j > 0 &&
      cleanWord(actualTokens[i - 1]) === cleanWord(expectedTokens[j - 1])
    ) {
      reversedItems.push({
        text: actualTokens[i - 1],
        type: "ok",
        expected: expectedTokens[j - 1],
        actual: actualTokens[i - 1],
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
      reversedItems.push({
        text: actualTokens[i - 1],
        type: "bad",
        expected: expectedTokens[j - 1],
        actual: actualTokens[i - 1],
      });
      fixes.push({
        from: actualTokens[i - 1],
        to: expectedTokens[j - 1],
        strike: true,
      });
      i--;
      j--;
    } else if (j > 0 && (i === 0 || dp[i][j - 1] >= dp[i - 1][j])) {
      // Word is in expected but missing from actual
      reversedItems.push({
        text: `⌷ [${expectedTokens[j - 1]}]`,
        type: "missing",
        expected: expectedTokens[j - 1],
      });
      fixes.push({
        from: "missing",
        to: expectedTokens[j - 1],
        strike: false,
      });
      j--;
    } else {
      // Extra word in actual
      reversedItems.push({
        text: actualTokens[i - 1],
        type: "extra",
        actual: actualTokens[i - 1],
      });
      fixes.push({
        from: actualTokens[i - 1],
        to: "(extra)",
        strike: true,
      });
      i--;
    }
  }

  const items = reversedItems.reverse();
  const correctCount = items.filter((it) => it.type === "ok").length;
  const mistakesCount = items.filter((it) => it.type !== "ok").length;
  const totalCount = expectedTokens.length;

  const accuracy = accuracyPercent(
    correctCount,
    totalCount,
    actualTokens.length,
  );

  return {
    accuracyPercent: accuracy,
    correctWordsCount: correctCount,
    totalWordsCount: totalCount,
    mistakesCount,
    items,
    fixes: fixes.reverse(),
  };
}
