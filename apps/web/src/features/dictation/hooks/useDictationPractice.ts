"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  computeDictationSessionScore,
  computeProgressiveFeedback,
  computeWordDiff,
} from "../utils/diff";
import type {
  DictationLesson,
  DictationSentence,
  DictationSessionSummaryData,
  DiffResult,
} from "../types";
import {
  DICTATION_DRAFT_MAX_AGE_MS,
  DICTATION_DRAFT_MAX_ENTRIES,
  DICTATION_DRAFT_MAX_SIZE,
  DICTATION_DRAFT_VERSION,
  MAX_DICTATION_RESPONSE_LENGTH,
} from "../constants/practiceLimits";

/**
 * Ghi một lần trả lời lên server. Trả về `true` khi server đã nhận. Hook không
 * tự gọi Apollo: nó không biết gì về BFF, và giữ nguyên như vậy thì còn test
 * được mà không cần mock schema.
 */
type RecordAttempt = (
  sentenceId: string,
  typed: string,
  submissionId: string,
) => Promise<boolean>;

/** Số lần thử ghi một câu trước khi báo là chưa lưu được. */
const SAVE_ATTEMPTS = 3;
/** Một câu đúng hoàn toàn dừng lại chừng này để người học thấy, rồi sang câu tiếp. */
const AUTO_ADVANCE_MS = 900;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function formatDuration(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return minutes === 0 ? `${seconds}s` : `${minutes}m ${seconds}s`;
}

type Unsaved = { sentenceId: string; answer: string; submissionId: string };
type CompletedResult = {
  sentence: DictationSentence;
  learnerAnswer: string;
  correctText: string;
  translationVi: string | null;
  diff: DiffResult;
};
type PracticeDraft = {
  version: number;
  savedAt: number;
  currentIndex: number;
  typedText: string;
  elapsedSeconds: number;
  replayCount: number;
  isCompleted: boolean;
  activeSentenceIds: string[];
  answers: Array<{ sentenceId: string; answer: string }>;
  unsaved: Unsaved[];
};

type PracticeIdentity = { scope: string; draftKey: string | null };
type DraftSnapshot = {
  currentIndex: number;
  typedText: string;
  elapsedSeconds: number;
  replayCount: number;
  isCompleted: boolean;
  activeSentenceIds: string[];
};

function isStoredAnswer(value: unknown): value is {
  sentenceId: string;
  answer: string;
} {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.sentenceId === "string" &&
    typeof item.answer === "string" &&
    item.answer.length <= MAX_DICTATION_RESPONSE_LENGTH
  );
}

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function isStoredSubmission(value: unknown): value is Unsaved {
  return (
    isStoredAnswer(value) &&
    UUID_PATTERN.test(
      String((value as Record<string, unknown>).submissionId ?? ""),
    )
  );
}

/**
 * Luyện một bài nghe chép. Chấm ngay trên trình duyệt: câu đã có transcript
 * từ lúc mở bài, nên Enter cho kết quả tức thì, không chờ mạng. Server vẫn là
 * nơi lưu: mỗi lần chấm được gửi nền, server chấm lại từ transcript của nó và
 * chỉ điểm đó mới được ghi. Gửi hỏng không làm mất câu trả lời hay chặn người
 * học - nó hiện thành cảnh báo "chưa lưu" kèm nút thử lại.
 */
export function useDictationPractice(
  lesson: DictationLesson,
  sentences: DictationSentence[],
  recordAttempt: RecordAttempt,
  userId?: string | null,
) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeSentenceIds, setActiveSentenceIds] = useState(() =>
    sentences.map(({ id }) => id),
  );
  const [typedText, setTypedText] = useState("");
  const [isChecked, setIsChecked] = useState(false);
  const [diffResult, setDiffResult] = useState<DiffResult | null>(null);
  const [feedbackAnswer, setFeedbackAnswer] = useState<string | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [replayCount, setReplayCountState] = useState(0);
  const [clockStarted, setClockStarted] = useState(false);
  const [unsaved, setUnsaved] = useState<Unsaved[]>([]);
  const [failedSubmissionIds, setFailedSubmissionIds] = useState<string[]>([]);
  const [savingCount, setSavingCount] = useState(0);
  const [draftStorageFailed, setDraftStorageFailed] = useState(false);
  const startedAtRef = useRef<number | null>(null);
  const advanceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inFlightSubmissionIds = useRef(new Set<string>());
  const unsavedRef = useRef<Unsaved[]>([]);
  const [hydratedIdentity, setHydratedIdentity] = useState<string | null>(null);
  const hydratedIdentityRef = useRef<string | null>(null);
  const mountedRef = useRef(false);
  const draftKey =
    userId && lesson.id ? `englow-dictation:${userId}:${lesson.id}` : null;
  const identityScope =
    (userId === null || userId === undefined ? "anonymous" : "user:" + userId) +
    ":" +
    lesson.id;
  const identity = useMemo<PracticeIdentity>(
    () => ({ scope: identityScope, draftKey }),
    [draftKey, identityScope],
  );
  const identityRef = useRef(identity);
  useLayoutEffect(() => {
    identityRef.current = identity;
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, [identity]);

  const draftSnapshotRef = useRef<DraftSnapshot>({
    currentIndex,
    typedText,
    elapsedSeconds,
    replayCount,
    isCompleted,
    activeSentenceIds,
  });
  useLayoutEffect(() => {
    draftSnapshotRef.current = {
      currentIndex,
      typedText,
      elapsedSeconds,
      replayCount,
      isCompleted,
      activeSentenceIds,
    };
  }, [
    activeSentenceIds,
    currentIndex,
    elapsedSeconds,
    isCompleted,
    replayCount,
    typedText,
  ]);

  const reportDraftStorageFailure = useCallback(() => {
    queueMicrotask(() => {
      if (mountedRef.current) setDraftStorageFailed(true);
    });
  }, []);

  const addReplayCount = useCallback(
    (count: number) =>
      setReplayCountState((current) => Math.max(0, current + count)),
    [],
  );

  const startClock = useCallback(() => {
    if (startedAtRef.current === null) {
      startedAtRef.current = Date.now() - elapsedSeconds * 1000;
      setClockStarted(true);
    }
  }, [elapsedSeconds]);

  useEffect(() => {
    if (!clockStarted || isCompleted) return;
    const timer = setInterval(() => {
      const startedAt = startedAtRef.current;
      if (startedAt !== null) {
        setElapsedSeconds(Math.floor((Date.now() - startedAt) / 1000));
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [clockStarted, isCompleted]);

  const cancelAdvance = useCallback(() => {
    if (advanceTimer.current !== null) {
      clearTimeout(advanceTimer.current);
      advanceTimer.current = null;
    }
  }, []);
  useEffect(() => cancelAdvance, [cancelAdvance]);

  // Per-sentence recorded results
  const [completedResults, setCompletedResults] = useState<CompletedResult[]>(
    [],
  );
  const completedResultsRef = useRef<CompletedResult[]>([]);

  const currentSentence = useMemo(() => {
    const sentenceId = activeSentenceIds[currentIndex];
    return sentences.find(({ id }) => id === sentenceId) ?? sentences[0];
  }, [activeSentenceIds, currentIndex, sentences]);

  const totalSentences = activeSentenceIds.length;

  useEffect(() => {
    if (hydratedIdentityRef.current === identity.scope) return;
    cancelAdvance();
    setCurrentIndex(0);
    setActiveSentenceIds(sentences.map(({ id }) => id));
    setTypedText("");
    setIsChecked(false);
    setDiffResult(null);
    setFeedbackAnswer(null);
    setIsCompleted(false);
    setElapsedSeconds(0);
    setReplayCountState(0);
    setClockStarted(false);
    setSavingCount(0);
    setDraftStorageFailed(false);
    setFailedSubmissionIds([]);
    startedAtRef.current = null;
    completedResultsRef.current = [];
    setCompletedResults([]);
    unsavedRef.current = [];
    setUnsaved([]);

    if (draftKey && sentences.length === 0) return;

    if (draftKey) {
      let raw: string | null = null;
      try {
        raw = sessionStorage.getItem(draftKey);
      } catch {
        reportDraftStorageFailure();
      }

      if (raw) {
        let draft: Partial<PracticeDraft> | null = null;
        if (raw.length <= DICTATION_DRAFT_MAX_SIZE) {
          try {
            draft = JSON.parse(raw) as Partial<PracticeDraft>;
          } catch {
            draft = null;
          }
        }
        if (
          draft &&
          draft.version === DICTATION_DRAFT_VERSION &&
          typeof draft.savedAt === "number" &&
          Number.isFinite(draft.savedAt) &&
          draft.savedAt <= Date.now() &&
          Date.now() - draft.savedAt <= DICTATION_DRAFT_MAX_AGE_MS &&
          Array.isArray(draft.answers) &&
          Array.isArray(draft.unsaved) &&
          draft.answers.length <= DICTATION_DRAFT_MAX_ENTRIES &&
          draft.unsaved.length <= DICTATION_DRAFT_MAX_ENTRIES &&
          (!Array.isArray(draft.activeSentenceIds) ||
            draft.activeSentenceIds.length <= DICTATION_DRAFT_MAX_ENTRIES)
        ) {
          const sentenceById = new Map(
            sentences.map((sentence) => [sentence.id, sentence]),
          );
          const answers = new Map<string, string>();
          for (const answer of draft.answers) {
            if (isStoredAnswer(answer) && sentenceById.has(answer.sentenceId)) {
              answers.set(answer.sentenceId, answer.answer);
            }
          }
          const restoredResults = Array.from(
            answers,
            ([sentenceId, answer]) => {
              const sentence = sentenceById.get(sentenceId)!;
              return {
                sentence,
                learnerAnswer: answer,
                correctText: sentence.text,
                translationVi: sentence.translationVi ?? null,
                diff: computeWordDiff(sentence.text, answer),
              };
            },
          );
          const restoredUnsaved: Unsaved[] = [];
          const restoredSubmissionIds = new Set<string>();
          for (const item of draft.unsaved) {
            if (
              isStoredSubmission(item) &&
              sentenceById.has(item.sentenceId) &&
              !restoredSubmissionIds.has(item.submissionId)
            ) {
              restoredSubmissionIds.add(item.submissionId);
              restoredUnsaved.push(item);
            }
          }
          const restoredActiveIds = Array.isArray(draft.activeSentenceIds)
            ? Array.from(
                new Set(
                  draft.activeSentenceIds.filter(
                    (id): id is string =>
                      typeof id === "string" && sentenceById.has(id),
                  ),
                ),
              )
            : sentences.map(({ id }) => id);
          const activeIds =
            restoredActiveIds.length > 0
              ? restoredActiveIds
              : sentences.map(({ id }) => id);
          const restoredIndex = Number.isInteger(draft.currentIndex)
            ? Math.max(
                0,
                Math.min(
                  Math.max(0, activeIds.length - 1),
                  draft.currentIndex!,
                ),
              )
            : 0;
          const currentSentenceId = activeIds[restoredIndex];
          const restoredText =
            typeof draft.typedText === "string" &&
            draft.typedText.length <= MAX_DICTATION_RESPONSE_LENGTH
              ? draft.typedText
              : "";
          const currentAnswer = currentSentenceId
            ? answers.get(currentSentenceId)
            : undefined;
          const restoredFeedback =
            currentAnswer === restoredText ? restoredText : null;
          const restoredSentence = currentSentenceId
            ? sentenceById.get(currentSentenceId)
            : undefined;
          const restoredDiff =
            restoredFeedback !== null && restoredSentence
              ? computeWordDiff(restoredSentence.text, restoredFeedback)
              : null;

          completedResultsRef.current = restoredResults;
          // Restore the persisted attempt data for this authenticated lesson.
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setCompletedResults(restoredResults);
          unsavedRef.current = restoredUnsaved;
          setUnsaved(restoredUnsaved);
          setFailedSubmissionIds(
            restoredUnsaved.map(({ submissionId }) => submissionId),
          );
          setActiveSentenceIds(activeIds);
          setCurrentIndex(restoredIndex);
          setTypedText(restoredText);
          setFeedbackAnswer(restoredFeedback);
          setDiffResult(restoredDiff);
          setIsChecked(restoredDiff?.mistakesCount === 0);
          setElapsedSeconds(
            typeof draft.elapsedSeconds === "number" &&
              Number.isFinite(draft.elapsedSeconds) &&
              draft.elapsedSeconds >= 0
              ? Math.floor(draft.elapsedSeconds)
              : 0,
          );
          setReplayCountState(
            typeof draft.replayCount === "number" &&
              Number.isFinite(draft.replayCount) &&
              draft.replayCount >= 0
              ? Math.floor(draft.replayCount)
              : 0,
          );
          setIsCompleted(draft.isCompleted === true);
        } else {
          try {
            sessionStorage.removeItem(draftKey);
          } catch {
            reportDraftStorageFailure();
          }
          if (raw.length > DICTATION_DRAFT_MAX_SIZE) {
            reportDraftStorageFailure();
          }
        }
      }
    }

    hydratedIdentityRef.current = identity.scope;
    setHydratedIdentity(identity.scope);
  }, [
    cancelAdvance,
    draftKey,
    identity.scope,
    reportDraftStorageFailure,
    sentences,
  ]);

  useEffect(() => {
    if (
      draftKey ||
      hydratedIdentityRef.current !== identity.scope ||
      completedResultsRef.current.length > 0 ||
      unsavedRef.current.length > 0 ||
      currentIndex !== 0 ||
      typedText.length > 0
    ) {
      return;
    }
    setActiveSentenceIds(sentences.map(({ id }) => id));
  }, [currentIndex, draftKey, identity.scope, sentences, typedText]);

  const updateUnsaved = useCallback(
    (update: (current: Unsaved[]) => Unsaved[]) => {
      const next = update(unsavedRef.current);
      unsavedRef.current = next;
      setUnsaved(next);
      return next;
    },
    [],
  );

  const isCurrentIdentity = useCallback(
    (expected: PracticeIdentity) =>
      mountedRef.current && identityRef.current === expected,
    [],
  );

  const writeDraft = useCallback(
    (expected: PracticeIdentity) => {
      if (
        !expected.draftKey ||
        !isCurrentIdentity(expected) ||
        hydratedIdentity !== expected.scope
      ) {
        return;
      }

      const snapshot = draftSnapshotRef.current;
      const results = completedResultsRef.current;
      const pending = unsavedRef.current;
      const hasProgress =
        results.length > 0 ||
        pending.length > 0 ||
        snapshot.typedText.length > 0 ||
        snapshot.elapsedSeconds > 0 ||
        snapshot.replayCount > 0 ||
        snapshot.currentIndex > 0 ||
        snapshot.isCompleted;
      try {
        if (!hasProgress) {
          sessionStorage.removeItem(expected.draftKey);
          setDraftStorageFailed(false);
          return;
        }
        if (
          results.length > DICTATION_DRAFT_MAX_ENTRIES ||
          pending.length > DICTATION_DRAFT_MAX_ENTRIES ||
          snapshot.activeSentenceIds.length > DICTATION_DRAFT_MAX_ENTRIES
        ) {
          setDraftStorageFailed(true);
          return;
        }
        const draft: PracticeDraft = {
          version: DICTATION_DRAFT_VERSION,
          savedAt: Date.now(),
          currentIndex: snapshot.currentIndex,
          typedText: snapshot.typedText,
          elapsedSeconds: snapshot.elapsedSeconds,
          replayCount: snapshot.replayCount,
          isCompleted: snapshot.isCompleted,
          activeSentenceIds: snapshot.activeSentenceIds,
          answers: results.map(({ sentence, learnerAnswer }) => ({
            sentenceId: sentence.id,
            answer: learnerAnswer,
          })),
          unsaved: pending,
        };
        const serialized = JSON.stringify(draft);
        if (serialized.length > DICTATION_DRAFT_MAX_SIZE) {
          setDraftStorageFailed(true);
          return;
        }
        sessionStorage.setItem(expected.draftKey, serialized);
        setDraftStorageFailed(false);
      } catch {
        setDraftStorageFailed(true);
      }
    },
    [hydratedIdentity, isCurrentIdentity],
  );

  useEffect(() => {
    // Keep the external sessionStorage draft in sync with learner progress.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    writeDraft(identity);
  }, [
    activeSentenceIds,
    completedResults,
    currentIndex,
    elapsedSeconds,
    identity,
    isCompleted,
    replayCount,
    typedText,
    unsaved,
    writeDraft,
  ]);

  /** Keep the request id until the server acknowledges this exact submission. */
  const persist = useCallback(
    async (item: Unsaved, requestIdentity: PracticeIdentity) => {
      if (
        !isCurrentIdentity(requestIdentity) ||
        inFlightSubmissionIds.current.has(item.submissionId)
      ) {
        return;
      }
      inFlightSubmissionIds.current.add(item.submissionId);
      updateUnsaved((list) =>
        list.some(({ submissionId }) => submissionId === item.submissionId)
          ? list
          : [...list, item],
      );
      setFailedSubmissionIds((ids) =>
        ids.filter((id) => id !== item.submissionId),
      );
      writeDraft(requestIdentity);
      setSavingCount((count) => count + 1);
      let saved = false;
      try {
        for (let attempt = 0; attempt < SAVE_ATTEMPTS && !saved; attempt++) {
          saved = await recordAttempt(
            item.sentenceId,
            item.answer,
            item.submissionId,
          ).catch(() => false);
          if (!isCurrentIdentity(requestIdentity)) return;
          if (!saved && attempt + 1 < SAVE_ATTEMPTS) {
            await wait(600 * (attempt + 1));
            if (!isCurrentIdentity(requestIdentity)) return;
          }
        }
      } finally {
        inFlightSubmissionIds.current.delete(item.submissionId);
        if (isCurrentIdentity(requestIdentity)) {
          setSavingCount((count) => Math.max(0, count - 1));
        }
      }
      if (!isCurrentIdentity(requestIdentity)) return;
      updateUnsaved((list) =>
        saved
          ? list.filter(
              ({ submissionId }) => submissionId !== item.submissionId,
            )
          : list.some(({ submissionId }) => submissionId === item.submissionId)
            ? list
            : [...list, item],
      );
      setFailedSubmissionIds((ids) =>
        saved
          ? ids.filter((id) => id !== item.submissionId)
          : ids.includes(item.submissionId)
            ? ids
            : [...ids, item.submissionId],
      );
      writeDraft(requestIdentity);
    },
    [isCurrentIdentity, recordAttempt, updateUnsaved, writeDraft],
  );

  const retrySaving = useCallback(() => {
    for (const item of unsaved) void persist(item, identity);
  }, [identity, persist, unsaved]);

  /** Giữ gợi ý lần chấm trước trong lúc người học bổ sung câu trả lời. */
  const handleType = useCallback(
    (value: string) => {
      const boundedValue = value.slice(0, MAX_DICTATION_RESPONSE_LENGTH);
      startClock();
      cancelAdvance();
      draftSnapshotRef.current = {
        ...draftSnapshotRef.current,
        typedText: boundedValue,
      };
      setTypedText(boundedValue);
      if (isChecked) {
        setFeedbackAnswer(null);
        setDiffResult(null);
      }
      setIsChecked(false);
    },
    [startClock, cancelAdvance, isChecked],
  );

  /** Chấm một câu trả lời trên trình duyệt, ghi vào kết quả phiên và gửi nền lên server. */
  const gradeAndRecord = useCallback(
    (answer: string): DiffResult | null => {
      if (!currentSentence || isCompleted) return null;
      startClock();
      const diff = computeWordDiff(currentSentence.text, answer);
      const result = {
        sentence: currentSentence,
        learnerAnswer: answer,
        correctText: currentSentence.text,
        translationVi: currentSentence.translationVi ?? null,
        diff,
      };
      const nextResults = [
        ...completedResultsRef.current.filter(
          (r) => r.sentence.id !== currentSentence.id,
        ),
        result,
      ];
      completedResultsRef.current = nextResults;
      setCompletedResults(nextResults);
      void persist(
        {
          sentenceId: currentSentence.id,
          answer,
          submissionId: crypto.randomUUID(),
        },
        identity,
      );
      return diff;
    },
    [currentSentence, identity, isCompleted, startClock, persist],
  );

  const nextSentence = useCallback(() => {
    cancelAdvance();
    if (currentIndex + 1 < totalSentences) {
      draftSnapshotRef.current = {
        ...draftSnapshotRef.current,
        currentIndex: currentIndex + 1,
        typedText: "",
        isCompleted: false,
      };
      setCurrentIndex((prev) => prev + 1);
      setTypedText("");
      setIsChecked(false);
      setDiffResult(null);
      setFeedbackAnswer(null);
    } else {
      if (startedAtRef.current !== null) {
        setElapsedSeconds(
          Math.floor((Date.now() - startedAtRef.current) / 1000),
        );
      }
      draftSnapshotRef.current = {
        ...draftSnapshotRef.current,
        isCompleted: true,
      };
      setIsCompleted(true);
    }
  }, [currentIndex, totalSentences, cancelAdvance]);

  const nextRef = useRef(nextSentence);
  useEffect(() => {
    nextRef.current = nextSentence;
  }, [nextSentence]);

  const checkAnswer = useCallback(() => {
    if (!typedText.trim()) return;
    if (typedText === feedbackAnswer) return;
    const diff = gradeAndRecord(typedText);
    if (!diff) return;
    setFeedbackAnswer(typedText);
    setDiffResult(diff);
    setIsChecked(diff.mistakesCount === 0);
    // Đúng hết thì không còn gì để xem lại: sang câu kế sau một nhịp ngắn.
    if (diff.mistakesCount === 0) {
      cancelAdvance();
      advanceTimer.current = setTimeout(
        () => nextRef.current(),
        AUTO_ADVANCE_MS,
      );
    }
  }, [typedText, feedbackAnswer, gradeAndRecord, cancelAdvance]);

  /** Enter: chưa chấm thì chấm; đã chấm mà chưa sửa gì thì sang câu kế. */
  const submitOrAdvance = useCallback(() => {
    if (isChecked) nextSentence();
    else checkAnswer();
  }, [isChecked, nextSentence, checkAnswer]);

  // Bỏ qua vẫn là một lần trả lời - ghi lại chuỗi rỗng để lịch sử phản ánh đúng
  // những câu người học né, chứ không phải những câu họ chưa gặp.
  const skipSentence = useCallback(() => {
    if (!gradeAndRecord("")) return;
    nextSentence();
  }, [gradeAndRecord, nextSentence]);

  const startMistakeReview = useCallback(() => {
    const mistakeIds = completedResultsRef.current
      .filter(({ diff }) => diff.mistakesCount > 0)
      .map(({ sentence }) => sentence.id);
    if (mistakeIds.length === 0) return;

    cancelAdvance();
    draftSnapshotRef.current = {
      ...draftSnapshotRef.current,
      currentIndex: 0,
      typedText: "",
      isCompleted: false,
      activeSentenceIds: mistakeIds,
    };
    setActiveSentenceIds(mistakeIds);
    setCurrentIndex(0);
    setTypedText("");
    setIsChecked(false);
    setDiffResult(null);
    setFeedbackAnswer(null);
    setIsCompleted(false);
    startedAtRef.current = Date.now() - elapsedSeconds * 1000;
    setClockStarted(true);
  }, [cancelAdvance, elapsedSeconds]);

  const restartPractice = useCallback(() => {
    cancelAdvance();
    const allSentenceIds = sentences.map(({ id }) => id);
    draftSnapshotRef.current = {
      ...draftSnapshotRef.current,
      currentIndex: 0,
      typedText: "",
      isCompleted: false,
      activeSentenceIds: allSentenceIds,
    };
    setCurrentIndex(0);
    setActiveSentenceIds(allSentenceIds);
    setTypedText("");
    setIsChecked(false);
    setDiffResult(null);
    setFeedbackAnswer(null);
    completedResultsRef.current = [];
    setCompletedResults([]);
    setIsCompleted(false);
    setElapsedSeconds(0);
    setReplayCountState(0);
    setClockStarted(false);
    startedAtRef.current = null;
  }, [cancelAdvance, sentences]);

  // Summary computed data
  const summaryData: DictationSessionSummaryData = useMemo(() => {
    const sessionScore = computeDictationSessionScore(
      completedResults.map(({ diff }) => diff),
    );
    const perfectCount = completedResults.filter(
      (r) => r.diff.mistakesCount === 0,
    ).length;

    const mistakesList = completedResults
      .filter((r) => r.diff.mistakesCount > 0)
      .map((r, i) => ({
        id: r.sentence.id,
        sentenceNumber: r.sentence.orderNo || i + 1,
        accuracyPercent: r.diff.accuracyPercent,
        learnerAnswer: r.learnerAnswer,
        correctAnswer: r.correctText,
      }));

    return {
      lessonTitle: lesson.title,
      lessonLevel: lesson.targetLevel ?? "",
      overallAccuracyPercent: sessionScore.accuracyPercent,
      wordsCorrectRatio: `${sessionScore.correctWordsCount} / ${sessionScore.totalWordsCount}`,
      sentencesCompletedCount: completedResults.length,
      studyDurationFormatted: formatDuration(elapsedSeconds),
      metrics: {
        replays: replayCount,
        perfectSentences: perfectCount,
        sentencesWithMistakes: mistakesList.length,
      },
      breakdown: sessionScore.breakdown,
      mistakes: mistakesList,
    };
  }, [
    completedResults,
    elapsedSeconds,
    lesson.targetLevel,
    lesson.title,
    replayCount,
  ]);

  const progressiveFeedback = useMemo(
    () =>
      currentSentence && feedbackAnswer !== null
        ? computeProgressiveFeedback(currentSentence.text, feedbackAnswer)
        : null,
    [currentSentence, feedbackAnswer],
  );

  return {
    currentIndex,
    totalSentences,
    currentSentence,
    typedText,
    isChecked,
    /** Đúng hết và đang chuyển sang câu kế - khoá ô nhập trong nhịp ngắn đó. */
    isAdvancing: isChecked && diffResult?.mistakesCount === 0,
    /** Số lần chấm chưa gửi xong lên server (đang gửi hoặc đã hỏng). */
    unsavedCount: unsaved.length,
    failedCount: failedSubmissionIds.length,
    isSaving: savingCount > 0,
    draftStorageFailed,
    retrySaving,
    addReplayCount,
    startSession: startClock,
    diffResult,
    progressiveFeedback,
    isCompleted,
    summaryData,
    handleType,
    checkAnswer,
    submitOrAdvance,
    nextSentence,
    skipSentence,
    startMistakeReview,
    restartPractice,
  };
}
