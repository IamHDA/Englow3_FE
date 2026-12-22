import type { ExamSectionType, SectionSitting } from "@englow3/api";

type Labelled = { vi: string; en: string };

export const SECTION_TYPE_LABELS: Record<ExamSectionType, Labelled> = {
  LISTENING: { vi: "Nghe", en: "Listening" },
  READING: { vi: "Đọc", en: "Reading" },
  WRITING: { vi: "Viết", en: "Writing" },
  SPEAKING: { vi: "Nói", en: "Speaking" },
};

export const SECTION_STATUS_LABELS: Record<
  SectionSitting["sections"][number]["status"],
  Labelled
> = {
  NOT_STARTED: { vi: "Chưa bắt đầu", en: "Not started" },
  IN_PROGRESS: { vi: "Đang làm", en: "In progress" },
  SUBMITTED: { vi: "Đã nộp", en: "Submitted" },
  EXPIRED: { vi: "Hết giờ", en: "Time ran out" },
  SKIPPED: { vi: "Đã bỏ qua", en: "Skipped" },
};

export const SITTING_STATUS_LABELS: Record<SectionSitting["status"], Labelled> =
  {
    IN_PROGRESS: { vi: "Đang làm bài", en: "In progress" },
    AWAITING_GRADES: { vi: "Đang chờ chấm", en: "Awaiting grades" },
    SCORED: { vi: "Đã chấm", en: "Scored" },
    EXPIRED: { vi: "Đã hết hạn", en: "Expired" },
  };

/** How often the sitting is read again while it is open or waiting for marks. */
export const SITTING_POLL_INTERVAL_MS = 10_000;

/** How often a practice is read while an answer waits for the AI's mark, which the learner is waiting to see. */
export const MARKING_POLL_INTERVAL_MS = 3_000;

/** How long the sitting waits after the last keystroke before saving the draft. */
export const DRAFT_SAVE_DELAY_MS = 600;

/** A draft kept on this device older than this is not offered back. */
export const LOCAL_DRAFT_MAX_AGE_MS = 24 * 60 * 60 * 1000;

/** IELTS Speaking Part 2 is the long turn on a cue card, recorded in one go. */
export const SPEAKING_LONG_TURN_PART_NO = 2;
export const LONG_TURN_RECORDING_SECONDS = 120;
/** Parts 1 and 3 are a conversation; each answer is recorded on its own. */
export const SPEAKING_RECORDING_SECONDS = 180;
