import type {
  Flashcard,
  FlashcardReview,
  FlashcardSet as FlashcardSetResponse,
  ReviewRating,
} from "@englow3/api";

export type FlashcardTopic =
  | "IELTS"
  | "TOEIC"
  | "Work"
  | "Daily Conversation"
  | "Academic English"
  | "Travel";

/**
 * A card and a set as the backend returns them. Taken from `@englow3/api`
 * rather than declared again here - the spec owns the shape, and two
 * declarations of it drift the moment a field is added.
 */
export type FlashcardItem = Flashcard;
export type FlashcardSet = FlashcardSetResponse;
export type FlashcardReviewReceipt = FlashcardReview;
export type FlashcardReviewSchedule = Pick<FlashcardReviewReceipt, "dueAt"> & {
  cardLemma: string;
};

/** The four buttons, as the backend names them. */
export type SRSRating = ReviewRating;

export interface FlashcardStudyResult {
  cardId: string;
  rating: SRSRating;
  timeSpentSeconds: number;
}

export interface FlashcardSessionSummaryData {
  setName: string;
  totalReviewed: number;
  selfAssessedRecallPercent: number;
  totalXpAwarded: number;
  lastSavedSchedule: FlashcardReviewSchedule | null;
  studyDurationFormatted: string;
  breakdown: {
    again: number;
    hard: number;
    good: number;
    easy: number;
  };
}

export interface FlashcardStatsData {
  period: "7 Days" | "30 Days" | "3 Months" | "All Time";
  cardsReviewed: number;
  selfAssessedRecallPercent: number;
  studyTimeHours: number;
  dailyStreakDays: number;
  activityDays: Array<{
    day: string;
    cardsCount: number;
  }>;
  difficultCards: Array<{
    id: string;
    card: string;
    set: string;
    missCount: number;
    lastReview: string;
  }>;
  history: Array<{
    id: string;
    date: string;
    set: string;
    cardsCount: number;
    recallPercent: number;
    studyTime: string;
  }>;
}
