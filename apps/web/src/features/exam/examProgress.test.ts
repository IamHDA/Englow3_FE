import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { EXAM_LOCAL_STORAGE_PREFIX } from "./constants/examSitting";
import type { AnswerSlot } from "./examAnswers";
import {
  clearProgress,
  readProgress,
  restoreSitting,
  saveProgress,
  storageKey,
  type StoredProgress,
} from "./examProgress";

const progress: StoredProgress = {
  updatedAt: 1_700_000_000_000,
  answers: { q1: "a", q2: ["a", "b"], q3: { text: "museum" } },
  flaggedIds: ["q2"],
  currentIndex: 2,
};

function store(attemptId: string, value: unknown) {
  sessionStorage.setItem(
    storageKey(attemptId),
    typeof value === "string" ? value : JSON.stringify(value),
  );
}

beforeEach(() => sessionStorage.clear());
afterEach(() => vi.restoreAllMocks());

describe("local progress", () => {
  it("keeps each attempt under its own key", () => {
    expect(storageKey("a1")).toBe(`${EXAM_LOCAL_STORAGE_PREFIX}a1`);
    expect(storageKey("a1")).not.toBe(storageKey("a2"));

    saveProgress("a1", progress);
    expect(readProgress("a1")).toEqual(progress);
    expect(readProgress("a2")).toBeNull();
  });

  it("reads back what was saved, field for field", () => {
    saveProgress("a1", progress);

    expect(readProgress("a1")).toEqual(progress);
    expect(JSON.parse(sessionStorage.getItem(storageKey("a1"))!)).toEqual(
      progress,
    );
  });

  it("forgets an attempt once it is cleared, leaving the others", () => {
    saveProgress("a1", progress);
    saveProgress("a2", progress);

    clearProgress("a1");

    expect(readProgress("a1")).toBeNull();
    expect(readProgress("a2")).toEqual(progress);
  });

  it("reads nothing for an attempt never saved", () => {
    expect(readProgress("never")).toBeNull();
  });

  it("accepts progress with no time stamp, as stored before it was added", () => {
    const older = {
      answers: progress.answers,
      flaggedIds: progress.flaggedIds,
      currentIndex: progress.currentIndex,
    };
    store("a1", older);

    expect(readProgress("a1")).toEqual(older);
  });

  it.each([
    ["not JSON", "{broken"],
    ["null", "null"],
    ["a bare number", "7"],
    ["no answers", { flaggedIds: [], currentIndex: 0 }],
    ["answers that are null", { ...progress, answers: null }],
    ["answers that are not an object", { ...progress, answers: "a" }],
    ["answers that are an array", { ...progress, answers: ["a"] }],
    ["an answer of an unknown shape", { ...progress, answers: { q1: 3 } }],
    [
      "a list answer holding a non-string",
      { ...progress, answers: { q1: ["a", 2] } },
    ],
    [
      "a typed answer with no text",
      { ...progress, answers: { q1: { text: 4 } } },
    ],
    ["flaggedIds missing", { ...progress, flaggedIds: undefined }],
    ["flaggedIds that is not an array", { ...progress, flaggedIds: "q1" }],
    [
      "a flagged id that is not a string",
      { ...progress, flaggedIds: ["q1", 2] },
    ],
    [
      "a current index that is missing",
      { ...progress, currentIndex: undefined },
    ],
    ["a current index that is a string", { ...progress, currentIndex: "2" }],
    ["a current index with a fraction", { ...progress, currentIndex: 1.5 }],
    ["a negative current index", { ...progress, currentIndex: -1 }],
  ])("reads nothing when the stored progress has %s", (_name, stored) => {
    store("a1", stored);

    expect(readProgress("a1")).toBeNull();
  });

  it("carries on when the browser refuses storage", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("quota");
    });
    vi.spyOn(Storage.prototype, "removeItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("blocked");
    });

    expect(() => saveProgress("a1", progress)).not.toThrow();
    expect(() => clearProgress("a1")).not.toThrow();
    expect(readProgress("a1")).toBeNull();
  });
});

describe("restoreSitting", () => {
  const questions: AnswerSlot[] = [
    { id: "q1", kind: "choice", options: [{ id: "a" }, { id: "b" }] },
    { id: "q2", kind: "choice", options: [{ id: "a" }, { id: "b" }] },
    { id: "q3", kind: "text", options: [] },
  ];
  const savedAt = "2026-05-01T10:00:00.000Z";
  const savedAtMs = Date.parse(savedAt);
  const draft = {
    savedAt,
    answers: [
      { questionId: "q1", selectedOptionIds: ["a"], textAnswer: null },
      { questionId: "q3", selectedOptionIds: [], textAnswer: "server text" },
    ],
  };
  const local = (changes: Partial<StoredProgress> = {}): StoredProgress => ({
    updatedAt: savedAtMs + 1,
    answers: { q1: "b", q3: { text: "local text" } },
    flaggedIds: [],
    currentIndex: 0,
    ...changes,
  });

  it("shows the local answers when they were kept after the server's draft", () => {
    const restored = restoreSitting(questions, draft, local());

    expect(restored.currentAnswers).toEqual({
      q1: "b",
      q3: { text: "local text" },
    });
    expect(restored.serverAnswers).toEqual({
      q1: ["a"],
      q3: { text: "server text" },
    });
  });

  it("shows the server's answers when its draft is newer", () => {
    const restored = restoreSitting(
      questions,
      draft,
      local({ updatedAt: savedAtMs - 1 }),
    );

    expect(restored.currentAnswers).toEqual(restored.serverAnswers);
    expect(restored.currentAnswers).toEqual({
      q1: ["a"],
      q3: { text: "server text" },
    });
  });

  it("prefers the server's draft when both were saved at the same moment", () => {
    const restored = restoreSitting(
      questions,
      draft,
      local({ updatedAt: savedAtMs }),
    );

    expect(restored.currentAnswers).toEqual(restored.serverAnswers);
  });

  it("shows the server's answers when nothing is held locally", () => {
    const restored = restoreSitting(questions, draft, null);

    expect(restored).toEqual({
      serverAnswers: { q1: ["a"], q3: { text: "server text" } },
      currentAnswers: { q1: ["a"], q3: { text: "server text" } },
      flaggedIds: new Set(),
      currentIndex: 0,
    });
  });

  it("treats local progress with no time stamp as older than any draft", () => {
    const unstamped: StoredProgress = {
      answers: { q1: "b" },
      flaggedIds: [],
      currentIndex: 0,
    };

    const restored = restoreSitting(questions, draft, unstamped);

    expect(restored.currentAnswers).toEqual(restored.serverAnswers);
  });

  it("shows the server's answers when its time cannot be read", () => {
    const restored = restoreSitting(
      questions,
      { ...draft, savedAt: "not a date" },
      local(),
    );

    expect(restored.currentAnswers).toEqual(restored.serverAnswers);
  });

  it("still takes the flags and the position from local progress when the server's draft wins", () => {
    const restored = restoreSitting(
      questions,
      draft,
      local({ updatedAt: savedAtMs - 1, flaggedIds: ["q2"], currentIndex: 1 }),
    );

    expect(restored.flaggedIds).toEqual(new Set(["q2"]));
    expect(restored.currentIndex).toBe(1);
  });

  it("drops answers and flags for questions no longer on the paper", () => {
    const restored = restoreSitting(
      questions,
      {
        ...draft,
        answers: [
          ...draft.answers,
          { questionId: "gone", selectedOptionIds: ["a"], textAnswer: null },
        ],
      },
      local({
        answers: { q1: "b", gone: "a", q2: "removed-option" },
        flaggedIds: ["q1", "gone", "q3"],
      }),
    );

    expect(restored.serverAnswers).toEqual({
      q1: ["a"],
      q3: { text: "server text" },
    });
    expect(restored.currentAnswers).toEqual({ q1: "b" });
    expect(restored.flaggedIds).toEqual(new Set(["q1", "q3"]));
  });

  it("keeps the position when it is on the paper", () => {
    expect(
      restoreSitting(questions, draft, local({ currentIndex: 2 })).currentIndex,
    ).toBe(2);
  });

  it("keeps the learner on the last question when the paper got shorter", () => {
    expect(
      restoreSitting(questions, draft, local({ currentIndex: 40 }))
        .currentIndex,
    ).toBe(2);
  });

  it("stands on the first question of a paper with none", () => {
    const restored = restoreSitting(
      [],
      draft,
      local({ currentIndex: 5, flaggedIds: ["q1"] }),
    );

    expect(restored).toEqual({
      serverAnswers: {},
      currentAnswers: {},
      flaggedIds: new Set(),
      currentIndex: 0,
    });
  });
});
