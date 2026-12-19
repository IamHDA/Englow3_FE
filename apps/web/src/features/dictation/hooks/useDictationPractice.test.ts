import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { DictationLesson, DictationSentence } from "../types";
import { useDictationPractice } from "./useDictationPractice";

const lesson: DictationLesson = {
  id: "lesson-1",
  slug: "lesson-1",
  title: "Everyday English",
  topic: "Daily Conversation",
  targetLevel: "A2",
  sentenceCount: 2,
  completedSentenceCount: 0,
  totalDurationSeconds: 8,
  lastPractisedAt: null,
  publishedAt: null,
};

function sentence(
  id: string,
  text: string,
  orderNo: number,
): DictationSentence {
  return {
    id,
    orderNo,
    text,
    translationVi: "Chào buổi sáng",
    audioUrl: "https://example.test/audio.wav",
    audioDurationSeconds: 8,
    hintWordCount: 2,
    hintFirstLetters: null,
    hintRevealWord: null,
    hintPartialTranscript: null,
    audioStartMs: null,
    audioEndMs: null,
    bestAccuracyPercent: null,
  };
}

const first = sentence("sentence-1", "Good morning", 1);
const second = sentence("sentence-2", "See you soon", 2);

function deferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((complete) => {
    resolve = complete;
  });
  return { promise, resolve };
}

function setup(
  record = vi.fn().mockResolvedValue(true),
  sentences = [first, second],
  userId: string | null = "user-1",
) {
  const hook = renderHook(() =>
    useDictationPractice(lesson, sentences, record, userId),
  );
  return { ...hook, record };
}

beforeEach(() => {
  sessionStorage.clear();
  vi.useFakeTimers();
});
afterEach(() => vi.useRealTimers());

describe("useDictationPractice", () => {
  it("marks an answer at once, without waiting for the server", () => {
    const record = vi.fn(() => new Promise<boolean>(() => {}));
    const { result } = setup(record);

    act(() => result.current.handleType("Good mornin"));
    act(() => result.current.checkAnswer());

    expect(result.current.isChecked).toBe(false);
    expect(result.current.diffResult?.mistakesCount).toBeGreaterThan(0);
    expect(result.current.progressiveFeedback?.words).toEqual([
      { text: "Good", state: "correct" },
      { text: "morning", state: "hint" },
    ]);
    expect(record).toHaveBeenCalledWith(
      first.id,
      "Good mornin",
      expect.any(String),
    );
  });

  it("keeps the typed text when it is edited after a check, and records the new answer", () => {
    const { result, record } = setup();

    act(() => result.current.handleType("Good mornin"));
    act(() => result.current.checkAnswer());
    act(() => result.current.handleType("Good mornin "));

    expect(result.current.typedText).toBe("Good mornin ");
    expect(result.current.isChecked).toBe(false);
    expect(result.current.progressiveFeedback?.words[1]).toEqual({
      text: "morning",
      state: "hint",
    });

    act(() => result.current.handleType("Good morning"));
    act(() => result.current.checkAnswer());
    expect(record).toHaveBeenLastCalledWith(
      first.id,
      "Good morning",
      expect.any(String),
    );
    expect(record.mock.calls[0][2]).not.toBe(record.mock.calls[1][2]);
  });

  it("moves on by itself after a perfect answer", () => {
    const { result } = setup();

    act(() => result.current.handleType("good morning!"));
    act(() => result.current.checkAnswer());
    expect(result.current.isAdvancing).toBe(true);
    expect(result.current.currentIndex).toBe(0);

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(result.current.currentIndex).toBe(1);
    expect(result.current.typedText).toBe("");
    expect(result.current.isChecked).toBe(false);
  });

  it("does not move on if the learner edits during the pause", () => {
    const { result } = setup();

    act(() => result.current.handleType("Good morning"));
    act(() => result.current.checkAnswer());
    act(() => result.current.handleType("Good morning, everyone"));
    act(() => {
      vi.advanceTimersByTime(2000);
    });

    expect(result.current.currentIndex).toBe(0);
  });

  it("reveals one word per check instead of advancing an incomplete answer", () => {
    const { result, record } = setup();

    act(() => result.current.handleType("Good"));
    act(() => result.current.submitOrAdvance());
    expect(result.current.isChecked).toBe(false);
    expect(result.current.currentIndex).toBe(0);
    expect(result.current.progressiveFeedback?.words[1]).toEqual({
      text: "morning",
      state: "hint",
    });

    act(() => result.current.submitOrAdvance());
    expect(result.current.currentIndex).toBe(0);
    expect(record).toHaveBeenCalledTimes(1);

    act(() => result.current.handleType("Good morning"));
    act(() => result.current.submitOrAdvance());
    expect(result.current.isChecked).toBe(true);

    act(() => vi.advanceTimersByTime(1000));
    expect(result.current.currentIndex).toBe(1);
  });

  it("ignores Enter on an empty answer", () => {
    const { result, record } = setup();

    act(() => result.current.submitOrAdvance());

    expect(result.current.isChecked).toBe(false);
    expect(record).not.toHaveBeenCalled();
  });

  it("skips straight on and still records the skipped line", () => {
    const { result, record } = setup();

    act(() => result.current.skipSentence());

    expect(record).toHaveBeenCalledWith(first.id, "", expect.any(String));
    expect(result.current.currentIndex).toBe(1);
  });

  it("keeps the result and flags the answer as unsaved when the server cannot be reached", async () => {
    const record = vi.fn().mockRejectedValue(new Error("offline"));
    const { result } = setup(record);

    act(() => result.current.handleType("Good mornin"));
    act(() => result.current.checkAnswer());
    await act(async () => {
      await vi.advanceTimersByTimeAsync(5000);
    });

    expect(record).toHaveBeenCalledTimes(3);
    const submissionId = record.mock.calls[0][2];
    expect(record.mock.calls.map((call) => call[2])).toEqual([
      submissionId,
      submissionId,
      submissionId,
    ]);
    expect(result.current.isChecked).toBe(false);
    expect(result.current.typedText).toBe("Good mornin");
    expect(result.current.progressiveFeedback).not.toBeNull();
    expect(result.current.unsavedCount).toBe(1);

    record.mockResolvedValue(true);
    await act(async () => {
      result.current.retrySaving();
      await vi.advanceTimersByTimeAsync(0);
    });

    expect(result.current.unsavedCount).toBe(0);
  });

  it("restores unsaved attempts for the same user and lesson and keeps the request id", async () => {
    const record = vi.fn().mockRejectedValue(new Error("offline"));
    const firstHook = setup(record);

    act(() => firstHook.result.current.handleType("Good mornin"));
    act(() => firstHook.result.current.checkAnswer());
    const submissionId = record.mock.calls[0][2];
    const draftKey = "englow-dictation:user-1:lesson-1";
    expect(JSON.parse(sessionStorage.getItem(draftKey)!).unsaved[0]).toEqual({
      sentenceId: first.id,
      answer: "Good mornin",
      submissionId,
    });

    await act(async () => {
      await vi.advanceTimersByTimeAsync(5000);
    });
    firstHook.unmount();

    const retry = vi.fn().mockResolvedValue(true);
    const restored = setup(retry);
    expect(restored.result.current.typedText).toBe("Good mornin");
    expect(restored.result.current.unsavedCount).toBe(1);

    await act(async () => {
      restored.result.current.retrySaving();
      await vi.advanceTimersByTimeAsync(0);
    });

    expect(retry).toHaveBeenCalledWith(first.id, "Good mornin", submissionId);
    expect(restored.result.current.unsavedCount).toBe(0);
  });

  it("does not restore a draft under a different user id", () => {
    const firstHook = setup(undefined, [first], "user-1");
    act(() => firstHook.result.current.handleType("Good mornin"));
    firstHook.unmount();

    const anotherUser = setup(undefined, [first], "user-2");

    expect(anotherUser.result.current.typedText).toBe("");
    expect(anotherUser.result.current.unsavedCount).toBe(0);
    expect(
      sessionStorage.getItem("englow-dictation:user-1:lesson-1"),
    ).not.toBeNull();
  });

  it("keeps the newest progress when an earlier save fails after a later answer", async () => {
    const firstSave = deferred<boolean>();
    const secondSave = deferred<boolean>();
    const calls = new Map<string, number>();
    const record = vi.fn((sentenceId: string) => {
      const count = (calls.get(sentenceId) ?? 0) + 1;
      calls.set(sentenceId, count);
      if (sentenceId === first.id && count === 1) return firstSave.promise;
      if (sentenceId === second.id && count === 1) return secondSave.promise;
      return Promise.resolve(false);
    });
    const { result } = setup(record);

    act(() => result.current.handleType("Good mornin"));
    act(() => result.current.checkAnswer());
    act(() => result.current.nextSentence());
    act(() => result.current.handleType("See you"));
    act(() => result.current.checkAnswer());

    await act(async () => {
      firstSave.resolve(false);
      await vi.advanceTimersByTimeAsync(5000);
    });

    const draftKey = "englow-dictation:user-1:lesson-1";
    const failedDraft = JSON.parse(sessionStorage.getItem(draftKey)!);
    expect(result.current.unsavedCount).toBe(2);
    expect(failedDraft.currentIndex).toBe(1);
    expect(failedDraft.typedText).toBe("See you");
    expect(failedDraft.answers).toHaveLength(2);
    expect(calls.get(first.id)).toBe(3);

    await act(async () => {
      secondSave.resolve(true);
      await Promise.resolve();
    });

    const latestDraft = JSON.parse(sessionStorage.getItem(draftKey)!);
    expect(result.current.unsavedCount).toBe(1);
    expect(latestDraft.currentIndex).toBe(1);
    expect(latestDraft.typedText).toBe("See you");
    expect(
      latestDraft.unsaved.map(
        ({ sentenceId }: { sentenceId: string }) => sentenceId,
      ),
    ).toEqual([first.id]);
  });

  it("stops retries and ignores an old user's completion after an identity switch", async () => {
    const request = deferred<boolean>();
    const record = vi.fn(() => request.promise);
    const { result, rerender } = renderHook(
      ({ owner }: { owner: string }) =>
        useDictationPractice(lesson, [first, second], record, owner),
      { initialProps: { owner: "user-1" } },
    );

    act(() => result.current.handleType("Good mornin"));
    act(() => result.current.checkAnswer());
    const oldDraftKey = "englow-dictation:user-1:lesson-1";
    const submissionId = JSON.parse(sessionStorage.getItem(oldDraftKey)!)
      .unsaved[0].submissionId;

    rerender({ owner: "user-2" });
    expect(result.current.typedText).toBe("");

    await act(async () => {
      request.resolve(false);
      await vi.advanceTimersByTimeAsync(5000);
    });

    expect(record).toHaveBeenCalledTimes(1);
    expect(result.current.unsavedCount).toBe(0);
    expect(
      JSON.parse(sessionStorage.getItem(oldDraftKey)!).unsaved[0].submissionId,
    ).toBe(submissionId);
    expect(
      sessionStorage.getItem("englow-dictation:user-2:lesson-1"),
    ).toBeNull();
  });

  it("stops retrying an in-flight save after unmount", async () => {
    const request = deferred<boolean>();
    const record = vi.fn(() => request.promise);
    const { result, unmount } = setup(record);

    act(() => result.current.handleType("Good mornin"));
    act(() => result.current.checkAnswer());
    unmount();

    await act(async () => {
      request.resolve(false);
      await vi.advanceTimersByTimeAsync(5000);
    });

    expect(record).toHaveBeenCalledTimes(1);
    expect(
      JSON.parse(sessionStorage.getItem("englow-dictation:user-1:lesson-1")!)
        .unsaved,
    ).toHaveLength(1);
  });

  it("does not revive an old request after switching away and back", async () => {
    const request = deferred<boolean>();
    const record = vi
      .fn()
      .mockImplementationOnce(() => request.promise)
      .mockResolvedValue(true);
    const { result, rerender } = renderHook(
      ({ owner }: { owner: string }) =>
        useDictationPractice(lesson, [first, second], record, owner),
      { initialProps: { owner: "user-1" } },
    );

    act(() => result.current.handleType("Good mornin"));
    act(() => result.current.checkAnswer());
    rerender({ owner: "user-2" });
    rerender({ owner: "user-1" });
    expect(result.current.unsavedCount).toBe(1);

    await act(async () => {
      request.resolve(false);
      await vi.advanceTimersByTimeAsync(5000);
    });

    expect(record).toHaveBeenCalledTimes(1);
    expect(result.current.unsavedCount).toBe(1);
  });

  it("cancels a perfect-answer auto-advance when the user identity changes", () => {
    const { result, rerender } = renderHook(
      ({ owner }: { owner: string }) =>
        useDictationPractice(
          lesson,
          [first, second],
          vi.fn().mockResolvedValue(true),
          owner,
        ),
      { initialProps: { owner: "user-1" } },
    );

    act(() => result.current.handleType("Good morning"));
    act(() => result.current.checkAnswer());
    rerender({ owner: "user-2" });

    act(() => vi.advanceTimersByTime(1000));

    expect(result.current.currentIndex).toBe(0);
    expect(result.current.currentSentence?.id).toBe(first.id);
  });

  it("restores only bounded submissions with valid IDs for known sentences", () => {
    const goodId = "4b7b1c25-9e15-4d0d-a25e-7ba8a4ad5f20";
    const badId = "not-a-uuid";
    sessionStorage.setItem(
      "englow-dictation:user-1:lesson-1",
      JSON.stringify({
        version: 1,
        savedAt: Date.now(),
        currentIndex: 0,
        typedText: "Good mornin",
        elapsedSeconds: 0,
        replayCount: 0,
        isCompleted: false,
        activeSentenceIds: [first.id],
        answers: [{ sentenceId: first.id, answer: "Good mornin" }],
        unsaved: [
          { sentenceId: first.id, answer: "Good mornin", submissionId: goodId },
          { sentenceId: first.id, answer: "Good mornin", submissionId: badId },
          {
            sentenceId: "unknown",
            answer: "Good mornin",
            submissionId: goodId,
          },
          {
            sentenceId: first.id,
            answer: "x".repeat(2001),
            submissionId: "8f14e45f-ea99-49b8-8a67-042a53af8c1d",
          },
        ],
      }),
    );

    const { result, record } = setup();

    expect(result.current.typedText).toBe("Good mornin");
    expect(result.current.unsavedCount).toBe(1);
    act(() => result.current.retrySaving());
    expect(record).toHaveBeenCalledWith(first.id, "Good mornin", goodId);
  });

  it("drops an expired draft safely", () => {
    const draftKey = "englow-dictation:user-1:lesson-1";
    sessionStorage.setItem(
      draftKey,
      JSON.stringify({
        version: 1,
        savedAt: Date.now() - 25 * 60 * 60 * 1000,
        currentIndex: 0,
        typedText: "stale answer",
        elapsedSeconds: 0,
        replayCount: 0,
        isCompleted: false,
        answers: [],
        unsaved: [],
      }),
    );

    const { result } = setup();

    expect(result.current.typedText).toBe("");
    expect(sessionStorage.getItem(draftKey)).toBeNull();
  });

  it("reports when the browser cannot store the local draft", () => {
    const setItem = vi
      .spyOn(Storage.prototype, "setItem")
      .mockImplementation(() => {
        throw new DOMException("Storage quota exceeded", "QuotaExceededError");
      });
    const { result } = setup();

    act(() => result.current.handleType("Good mornin"));

    expect(result.current.draftStorageFailed).toBe(true);
    setItem.mockRestore();
  });

  it("restores the current-review sentence subset and its position", () => {
    const firstHook = setup();

    act(() => firstHook.result.current.handleType("Good morning"));
    act(() => firstHook.result.current.checkAnswer());
    act(() => firstHook.result.current.nextSentence());
    act(() => firstHook.result.current.handleType("See you"));
    act(() => firstHook.result.current.checkAnswer());
    act(() => firstHook.result.current.nextSentence());
    expect(firstHook.result.current.isCompleted).toBe(true);
    expect(
      firstHook.result.current.summaryData.mistakes.map(({ id }) => id),
    ).toEqual([second.id]);

    act(() => firstHook.result.current.startMistakeReview());
    expect(firstHook.result.current.totalSentences).toBe(1);
    expect(firstHook.result.current.currentSentence?.id).toBe(second.id);
    act(() => firstHook.result.current.handleType("See you soon"));
    firstHook.unmount();

    const restored = setup();
    expect(restored.result.current.totalSentences).toBe(1);
    expect(restored.result.current.currentIndex).toBe(0);
    expect(restored.result.current.currentSentence?.id).toBe(second.id);
    expect(restored.result.current.typedText).toBe("See you soon");
  });

  it("restores the saved replay count without resetting it", () => {
    sessionStorage.setItem(
      "englow-dictation:user-1:lesson-1",
      JSON.stringify({
        version: 1,
        savedAt: Date.now(),
        currentIndex: 0,
        typedText: "",
        elapsedSeconds: 0,
        replayCount: 2,
        isCompleted: false,
        activeSentenceIds: [first.id, second.id],
        answers: [],
        unsaved: [],
      }),
    );

    const firstHook = setup();
    const draftKey = "englow-dictation:user-1:lesson-1";
    expect(sessionStorage.getItem(draftKey)).not.toBeNull();
    expect(firstHook.result.current.summaryData.metrics.replays).toBe(2);
    act(() => firstHook.result.current.addReplayCount(1));
    expect(firstHook.result.current.summaryData.metrics.replays).toBe(3);
    firstHook.unmount();

    const restored = setup();
    expect(restored.result.current.summaryData.metrics.replays).toBe(3);
  });

  it("clamps answers to the server's supported response length", () => {
    const { result } = setup();
    act(() => result.current.handleType("x".repeat(2500)));
    expect(result.current.typedText).toHaveLength(2000);
  });

  it("includes extra words in the session score denominator", () => {
    const { result } = setup(undefined, [first]);
    act(() => result.current.handleType("Good morning everyone"));
    act(() => result.current.checkAnswer());
    act(() => result.current.nextSentence());

    expect(result.current.summaryData.overallAccuracyPercent).toBe(66.67);
    expect(result.current.summaryData.wordsCorrectRatio).toBe("2 / 3");
    expect(result.current.summaryData.breakdown).toEqual({
      correctPercent: 67,
      incorrectPercent: 33,
      missingPercent: 0,
    });
  });

  it("uses measured session values", () => {
    const { result } = setup(undefined, [first]);

    act(() => {
      result.current.addReplayCount(2);
      result.current.handleType("Good morning");
    });
    act(() => result.current.checkAnswer());
    act(() => result.current.nextSentence());

    expect(result.current.isCompleted).toBe(true);
    expect(result.current.summaryData.metrics.replays).toBe(2);
    expect(result.current.summaryData.metrics.perfectSentences).toBe(1);
  });
});
