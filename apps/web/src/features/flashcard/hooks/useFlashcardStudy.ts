"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ReviewRating } from "@/lib/graphql/generated";
import {
  FlashcardReviewReceipt,
  FlashcardReviewSchedule,
  FlashcardItem,
  FlashcardSessionSummaryData,
  SRSRating,
} from "../types";

export interface UseFlashcardStudyOptions {
  cards: FlashcardItem[];
  setName: string;
  onComplete?: (summary: FlashcardSessionSummaryData) => void;
  /**
   * Báo cho nơi gọi biết một thẻ vừa được chấm. Hook không tự gửi đi: nó không
   * biết gì về Apollo, và giữ nguyên như vậy thì nó còn test được mà không cần
   * mock schema.
   */
  onRate: (
    cardId: string,
    rating: SRSRating,
    timeSpentSeconds: number,
  ) => Promise<FlashcardReviewReceipt>;
}

type PronunciationMode = "recorded" | "synthesized" | "unavailable";

function isValidReviewReceipt(
  receipt: FlashcardReviewReceipt,
  cardId: string,
): boolean {
  return (
    receipt.flashcardId === cardId &&
    Number.isSafeInteger(receipt.xpAwarded) &&
    receipt.xpAwarded >= 0 &&
    Number.isSafeInteger(receipt.intervalDays) &&
    receipt.intervalDays >= 0 &&
    Number.isFinite(Date.parse(receipt.dueAt))
  );
}

export function useFlashcardStudy({
  cards,
  setName,
  onComplete,
  onRate,
}: UseFlashcardStudyOptions) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [ratingCounts, setRatingCounts] = useState({
    again: 0,
    hard: 0,
    good: 0,
    easy: 0,
  });
  const [isCompleted, setIsCompleted] = useState(false);
  const [studySeconds, setStudySeconds] = useState(0);
  const [totalXpAwarded, setTotalXpAwarded] = useState(0);
  const [lastSavedSchedule, setLastSavedSchedule] =
    useState<FlashcardReviewSchedule | null>(null);
  const [pronunciationMode, setPronunciationMode] =
    useState<PronunciationMode | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const ratingPending = useRef(false);
  const cardShownAtRef = useRef<number | null>(null);
  const activeAudioRef = useRef<HTMLAudioElement | null>(null);
  const activeUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Timer
  useEffect(() => {
    if (isCompleted) return;
    const interval = setInterval(() => {
      setStudySeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isCompleted]);

  const currentCard = useMemo(() => {
    return cards[currentIndex] || null;
  }, [cards, currentIndex]);

  const progressPercent = useMemo(() => {
    if (cards.length === 0) return 0;
    return Math.round((currentIndex / cards.length) * 100);
  }, [cards.length, currentIndex]);

  const flipCard = useCallback(() => {
    // Lần lật đầu của một thẻ là lúc người học thật sự bắt đầu với nó. Đặt mốc
    // ở đây chứ không lúc render, vì `Date.now()` không thuần.
    cardShownAtRef.current ??= Date.now();
    setIsFlipped((prev) => !prev);
  }, []);

  const cancelPronunciation = useCallback(() => {
    const audio = activeAudioRef.current;
    activeAudioRef.current = null;
    if (audio) {
      audio.onended = null;
      audio.onerror = null;
      audio.pause();
      audio.removeAttribute("src");
    }
    activeUtteranceRef.current = null;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  const speakCard = useCallback(
    (text?: string) => {
      if (typeof window === "undefined") return;
      cancelPronunciation();

      const spokenText = text || currentCard?.lemma || "";
      if (!spokenText) return;
      setPronunciationMode(null);

      const speakFallback = () => {
        if (!("speechSynthesis" in window)) {
          setPronunciationMode("unavailable");
          return;
        }
        try {
          const utterance = new SpeechSynthesisUtterance(spokenText);
          utterance.lang = "en-US";
          utterance.rate = 0.9;
          activeUtteranceRef.current = utterance;
          utterance.onend = () => {
            if (activeUtteranceRef.current === utterance) {
              activeUtteranceRef.current = null;
            }
          };
          utterance.onerror = (event) => {
            if (activeUtteranceRef.current !== utterance) return;
            activeUtteranceRef.current = null;
            if (event.error === "canceled" || event.error === "interrupted") {
              return;
            }
            window.speechSynthesis.cancel();
            setPronunciationMode("unavailable");
          };
          window.speechSynthesis.speak(utterance);
          setPronunciationMode("synthesized");
        } catch {
          activeUtteranceRef.current = null;
          setPronunciationMode("unavailable");
        }
      };

      const audioUrl =
        currentCard?.audioUsUrl?.trim() || currentCard?.audioUkUrl?.trim();
      if (!audioUrl) {
        speakFallback();
        return;
      }

      try {
        const audio = new Audio(audioUrl);
        activeAudioRef.current = audio;
        const fallback = () => {
          if (activeAudioRef.current !== audio) return;
          activeAudioRef.current = null;
          audio.onended = null;
          audio.onerror = null;
          audio.pause();
          audio.removeAttribute("src");
          speakFallback();
        };
        audio.onended = () => {
          if (activeAudioRef.current === audio) {
            activeAudioRef.current = null;
            audio.onended = null;
            audio.onerror = null;
            audio.removeAttribute("src");
          }
        };
        audio.onerror = fallback;
        void audio.play().then(() => {
          if (activeAudioRef.current === audio) {
            setPronunciationMode("recorded");
          }
        }, fallback);
      } catch {
        speakFallback();
      }
    },
    [
      cancelPronunciation,
      currentCard?.audioUkUrl,
      currentCard?.audioUsUrl,
      currentCard?.lemma,
    ],
  );

  // Pronunciation must not keep playing when the learner moves to another card,
  // finishes/restarts the session, or leaves the page.
  useEffect(
    () => cancelPronunciation,
    [cancelPronunciation, currentCard?.id, isCompleted],
  );

  const formatDuration = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    if (mins === 0) return `${secs}s`;
    return `${mins}m ${secs}s`;
  };

  // Mốc thời gian của thẻ đang mở, để đo người học nghĩ bao lâu trước khi trả
  // lời. Ref chứ không phải state: đổi nó không cần vẽ lại gì cả. Đặt lại ngay
  // trong lúc chấm chứ không qua effect - đây là hệ quả của một hành động, không
  // phải đồng bộ với thứ gì bên ngoài React.

  const rateCard = useCallback(
    async (rating: SRSRating) => {
      if (ratingPending.current || isCompleted || !cards[currentIndex]) return;
      ratingPending.current = true;
      setSaving(true);
      setSaveError(false);
      try {
        const answeredAt = Date.now();
        const shownAt = cardShownAtRef.current;
        const card = cards[currentIndex];
        if (card) {
          const receipt = await onRate(
            card.id,
            rating,
            shownAt === null ? 0 : Math.round((answeredAt - shownAt) / 1000),
          );
          if (!isValidReviewReceipt(receipt, card.id)) {
            throw new Error("Invalid flashcard review response");
          }
          const nextTotalXpAwarded = totalXpAwarded + receipt.xpAwarded;
          const savedSchedule: FlashcardReviewSchedule = {
            dueAt: receipt.dueAt,
            cardLemma: card.lemma,
          };
          setTotalXpAwarded(nextTotalXpAwarded);
          setLastSavedSchedule(savedSchedule);
          setPronunciationMode(null);

          // Thẻ kế tiếp bắt đầu đếm lại từ lần lật của chính nó.
          cardShownAtRef.current = null;

          const nextCounts = { ...ratingCounts };
          if (rating === ReviewRating.AGAIN) nextCounts.again += 1;
          else if (rating === ReviewRating.HARD) nextCounts.hard += 1;
          else if (rating === ReviewRating.GOOD) nextCounts.good += 1;
          else if (rating === ReviewRating.EASY) nextCounts.easy += 1;
          setRatingCounts(nextCounts);

          if (currentIndex + 1 >= cards.length) {
            setIsCompleted(true);
            const totalReviewed = cards.length;
            const recalled =
              nextCounts.hard + nextCounts.good + nextCounts.easy;
            const selfAssessedRecallPercent =
              Math.round((recalled / totalReviewed) * 100) || 0;
            const summary: FlashcardSessionSummaryData = {
              setName,
              totalReviewed,
              selfAssessedRecallPercent,
              totalXpAwarded: nextTotalXpAwarded,
              lastSavedSchedule: savedSchedule,
              studyDurationFormatted: formatDuration(studySeconds),
              breakdown: nextCounts,
            };
            onComplete?.(summary);
          } else {
            setIsFlipped(false);
            setCurrentIndex((prev) => prev + 1);
          }
        }
      } catch {
        setSaveError(true);
      } finally {
        ratingPending.current = false;
        setSaving(false);
      }
    },
    [
      cards,
      currentIndex,
      onComplete,
      onRate,
      ratingCounts,
      setName,
      studySeconds,
      isCompleted,
      totalXpAwarded,
    ],
  );

  const restartStudy = useCallback(() => {
    if (ratingPending.current) return;
    cancelPronunciation();
    cardShownAtRef.current = null;
    setSaveError(false);
    setCurrentIndex(0);
    setIsFlipped(false);
    setRatingCounts({ again: 0, hard: 0, good: 0, easy: 0 });
    setStudySeconds(0);
    setTotalXpAwarded(0);
    setLastSavedSchedule(null);
    setPronunciationMode(null);
    setIsCompleted(false);
  }, [cancelPronunciation]);

  // Keyboard shortcut: Space (flip), 1: Again, 2: Hard, 3: Good, 4: Easy
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isCompleted || saving || e.repeat) return;
      // Don't trigger if user is typing in an input
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        (e.target instanceof HTMLElement &&
          (e.target.isContentEditable ||
            !!e.target.closest("button, a, select, [role='dialog']")))
      ) {
        return;
      }

      if (e.code === "Space") {
        e.preventDefault();
        flipCard();
      } else if (isFlipped) {
        if (e.key === "1") {
          rateCard(ReviewRating.AGAIN);
        } else if (e.key === "2") {
          rateCard(ReviewRating.HARD);
        } else if (e.key === "3") {
          rateCard(ReviewRating.GOOD);
        } else if (e.key === "4") {
          rateCard(ReviewRating.EASY);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [flipCard, isFlipped, rateCard, isCompleted, saving]);

  const summaryData: FlashcardSessionSummaryData = useMemo(() => {
    const totalReviewed =
      ratingCounts.again +
      ratingCounts.hard +
      ratingCounts.good +
      ratingCounts.easy;
    const recalled = ratingCounts.hard + ratingCounts.good + ratingCounts.easy;
    return {
      setName,
      totalReviewed,
      selfAssessedRecallPercent:
        totalReviewed > 0 ? Math.round((recalled / totalReviewed) * 100) : 0,
      totalXpAwarded,
      lastSavedSchedule,
      studyDurationFormatted: formatDuration(studySeconds),
      breakdown: ratingCounts,
    };
  }, [lastSavedSchedule, ratingCounts, setName, studySeconds, totalXpAwarded]);

  return {
    currentIndex,
    totalCards: cards.length,
    currentCard,
    isFlipped,
    progressPercent,
    studyDurationFormatted: formatDuration(studySeconds),
    isCompleted,
    summaryData,
    flipCard,
    speakCard,
    pronunciationMode,
    rateCard,
    restartStudy,
    saving,
    saveError,
    lastSavedSchedule,
  };
}
