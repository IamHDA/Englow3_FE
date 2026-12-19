import type { ExamSectionType, SectionSitting } from "@englow3/api";
import { writingTaskOf, type AwaitingAnswer } from "@englow3/contracts";

export const SECTION_LABELS: Record<ExamSectionType, string> = {
  LISTENING: "Nghe",
  READING: "Đọc",
  WRITING: "Viết",
  SPEAKING: "Nói",
};

export const SECTION_STATUS_LABELS: Record<
  SectionSitting["sections"][number]["status"],
  string
> = {
  NOT_STARTED: "Chưa bắt đầu",
  IN_PROGRESS: "Đang làm",
  SUBMITTED: "Đã nộp",
  EXPIRED: "Hết giờ",
  SKIPPED: "Đã bỏ qua",
};

export const SITTING_STATUS_LABELS: Record<SectionSitting["status"], string> = {
  IN_PROGRESS: "Đang làm bài",
  AWAITING_GRADES: "Đang chờ chấm",
  SCORED: "Đã chấm",
  EXPIRED: "Đã hết hạn",
};

/** How often the sitting is read again while it is open or waiting for marks. */
export const SITTING_POLL_INTERVAL_MS = 10_000;

const WRITING = "WRITING";

/** How an answer waiting for marks is named: "Writing Task 1", "Speaking câu 2". */
export function awaitingLabel({ place }: AwaitingAnswer): string {
  if (!place) return "Bài làm";
  if (place.sectionType === WRITING)
    return writingTaskOf(place) === "TASK_1"
      ? "Writing Task 1"
      : "Writing Task 2";
  return `Speaking câu ${place.numberFrom}`;
}
