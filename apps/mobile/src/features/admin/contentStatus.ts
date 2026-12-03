import { ExamStatus } from "@/lib/graphql/generated";

export const CONTENT_STATUS_LABELS: Record<ExamStatus, string> = {
  [ExamStatus.DRAFT]: "Bản nháp",
  [ExamStatus.PENDING_REVIEW]: "Chờ duyệt",
  [ExamStatus.PUBLISHED]: "Đã xuất bản",
  [ExamStatus.REJECTED]: "Bị trả lại",
  [ExamStatus.ARCHIVED]: "Lưu trữ",
};

export const CONTENT_STATUS_TONE: Record<
  ExamStatus,
  "neutral" | "accent" | "success" | "danger" | "primary"
> = {
  [ExamStatus.DRAFT]: "neutral",
  [ExamStatus.PENDING_REVIEW]: "accent",
  [ExamStatus.PUBLISHED]: "success",
  [ExamStatus.REJECTED]: "danger",
  [ExamStatus.ARCHIVED]: "neutral",
};
