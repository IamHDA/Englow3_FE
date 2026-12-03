import type { SectionSitting, SectionType } from "@englow3/contracts";

type Labelled = { vi: string; en: string };

export const SECTION_TYPE_LABELS: Record<SectionType, Labelled> = {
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
