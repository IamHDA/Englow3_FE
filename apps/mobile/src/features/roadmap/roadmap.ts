import type { Href } from "expo-router";

import type { AdjustmentReason, RoadmapContentKind } from "./types";

/** Same destinations as the web's contentHref (apps/web/src/features/roadmap/constants/roadmap.ts). */
export function contentHref(
  kind: RoadmapContentKind,
  contentId: string,
  examId?: string | null,
): Href {
  switch (kind) {
    case "FLASHCARD_SET":
      return {
        pathname: "/study/flashcards/[setId]/study",
        params: { setId: contentId },
      };
    case "DICTATION_LESSON":
      return {
        pathname: "/study/dictation/[lessonId]",
        params: { lessonId: contentId },
      };
    case "EXAM_PART":
      // The paper's page lists its parts to practise; the roadmap screen starts
      // the practice of this one part straight away and falls back to this page.
      return examId
        ? { pathname: "/exams/[id]", params: { id: examId } }
        : "/exams";
  }
}

export const CONTENT_KIND_LABELS: Record<RoadmapContentKind, string> = {
  FLASHCARD_SET: "Thẻ từ",
  DICTATION_LESSON: "Nghe chép",
  EXAM_PART: "Viết / Nói IELTS",
};

export const ADJUSTMENT_LABELS: Record<AdjustmentReason, string> = {
  MILESTONE_PASSED: "Đạt mốc, sang giai đoạn sau",
  MILESTONE_FAILED: "Chưa đạt mốc, thêm bài cho phần yếu",
  BEHIND_SCHEDULE: "Chậm hơn kế hoạch, sắp xếp lại",
  AHEAD_OF_SCHEDULE: "Nhanh hơn kế hoạch",
  GOAL_CHANGED: "Mục tiêu thay đổi",
  LEVEL_REASSESSED: "Đo lại trình độ",
};

export const ROADMAP_ERRORS: Record<string, string> = {
  MILESTONE_SITTING_ALREADY_USED:
    "Lượt thi này đã dùng để vượt mốc trước. Hãy làm lượt thi mới cho mốc hiện tại.",
  ROADMAP_SCORE_CONFIGURATION_REQUIRED:
    "Chưa có bảng quy đổi TOEIC đã kiểm duyệt để tạo mốc lộ trình. Bạn có thể tự luyện trong thư viện trong lúc chờ.",
  ROADMAP_LEVEL_UNKNOWN:
    "Hệ thống chưa biết trình độ hiện tại của bạn. Hãy hoàn tất bước trình độ trong phần thiết lập.",
  ROADMAP_GOAL_INCOMPLETE:
    "Bạn chưa đặt mục tiêu (điểm chứng chỉ hoặc trình độ muốn đạt). Hãy cập nhật mục tiêu trước.",
  ROADMAP_NO_CONTENT:
    "Chưa đủ bài học đã xuất bản để lập lộ trình cho mục tiêu này. Vui lòng thử lại sau.",
  ROADMAP_DAILY_LIMIT:
    "Lộ trình đã được tạo lại nhiều lần hôm nay. Vui lòng thử lại vào ngày mai.",
  ROADMAP_GENERATING: "Lộ trình của bạn đang được tạo.",
  NOT_FOUND:
    "Nội dung này (ví dụ bài đo trình độ) chưa sẵn sàng hoặc không còn nữa. Vui lòng thử lại sau.",
  LEVEL_CHECK_NOT_FOR_CERTIFICATE:
    "Bài đo trình độ dành cho người học không luyện chứng chỉ. Trình độ của bạn được ghi từ đề thi của chứng chỉ.",
  SECTION_NOT_SKIPPABLE:
    "Không bỏ qua được phần Nói của bài này nữa. Bạn hãy làm tiếp phần Nói.",
};
