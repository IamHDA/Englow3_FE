import type { ExamAttemptMode, ExamAttemptStatus } from "@englow3/api";

type Labelled = { vi: string; en: string };

/** Attempts per page of the history. */
export const HISTORY_PAGE_SIZE = 20;

export const ATTEMPT_MODE_LABELS: Record<ExamAttemptMode, Labelled> = {
  FULL: { vi: "Thi thật", en: "Full exam" },
  PRACTICE: { vi: "Luyện tập", en: "Practice" },
};

export const ATTEMPT_STATUS_LABELS: Record<ExamAttemptStatus, Labelled> = {
  IN_PROGRESS: { vi: "Đang làm", en: "In progress" },
  AWAITING_GRADES: { vi: "Đang chờ chấm", en: "Awaiting grades" },
  SCORED: { vi: "Đã chấm", en: "Scored" },
  EXPIRED: { vi: "Hết giờ", en: "Time ran out" },
};

export const ATTEMPT_STATUS_COLORS: Record<ExamAttemptStatus, string> = {
  IN_PROGRESS: "blue",
  AWAITING_GRADES: "yellow",
  SCORED: "teal",
  EXPIRED: "orange",
};
