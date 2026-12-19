import type { AdjustmentReason, RoadmapContentKind } from "../types";

type Words = { vi: string; en: string };

/** Where each kind of scheduled content is practised. */
export function contentHref(
  kind: RoadmapContentKind,
  contentId: string,
  examId?: string | null,
): string {
  switch (kind) {
    case "FLASHCARD_SET":
      return `/study/flashcards/${contentId}/study`;
    case "DICTATION_LESSON":
      return `/study/dictation/${contentId}`;
    case "EXAM_PART":
      // The paper's page lists its parts to practise; the roadmap starts the
      // practice of this one part straight away (`RoadmapItemLink`) and falls
      // back to this page when it cannot.
      return examId ? `/exams/${examId}` : "/exams";
  }
}

export const CONTENT_KIND_LABELS: Record<RoadmapContentKind, Words> = {
  FLASHCARD_SET: { vi: "Thẻ từ", en: "Flashcards" },
  DICTATION_LESSON: { vi: "Nghe chép", en: "Dictation" },
  EXAM_PART: {
    vi: "Viết / Nói IELTS",
    en: "IELTS Writing / Speaking",
  },
};

export const ADJUSTMENT_LABELS: Record<AdjustmentReason, Words> = {
  MILESTONE_PASSED: {
    vi: "Đạt mốc, sang giai đoạn sau",
    en: "Milestone passed, next stage",
  },
  MILESTONE_FAILED: {
    vi: "Chưa đạt mốc, thêm bài cho phần yếu",
    en: "Milestone missed, more practice added",
  },
  BEHIND_SCHEDULE: {
    vi: "Chậm hơn kế hoạch, sắp xếp lại",
    en: "Behind schedule, replanned",
  },
  AHEAD_OF_SCHEDULE: {
    vi: "Nhanh hơn kế hoạch",
    en: "Ahead of schedule",
  },
  GOAL_CHANGED: {
    vi: "Mục tiêu thay đổi",
    en: "Goal changed",
  },
  LEVEL_REASSESSED: {
    vi: "Đo lại trình độ",
    en: "Level measured again",
  },
};

/**
 * Lời riêng của lộ trình cho NOT_FOUND và SECTION_NOT_SKIPPABLE; các mã miền
 * khác dùng `BACKEND_ERROR_MESSAGES` chung. Request không có phản hồi nhận
 * `OFFLINE_MESSAGE`.
 */
export const ROADMAP_ERROR_MESSAGES: Record<string, Words> = {
  NOT_FOUND: {
    vi: "Nội dung này (ví dụ bài đo trình độ) chưa sẵn sàng hoặc không còn nữa. Vui lòng thử lại sau.",
    en: "This content (such as the level test) is not ready or no longer exists. Try again later.",
  },
  SECTION_NOT_SKIPPABLE: {
    vi: "Không bỏ qua được phần Nói của bài này nữa. Bạn hãy làm tiếp phần Nói.",
    en: "The Speaking part can no longer be skipped. Carry on with it.",
  },
};
