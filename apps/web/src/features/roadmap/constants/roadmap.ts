import {
  AdjustmentReason,
  RoadmapContentKind,
} from "@/lib/graphql/generated/schemaTypes";

type Words = { vi: string; en: string };

/** Where each kind of scheduled content is practised. */
export function contentHref(
  kind: RoadmapContentKind,
  contentId: string,
  skill: string | null | undefined,
  examId?: string | null,
): string {
  switch (kind) {
    case RoadmapContentKind.FLASHCARD_SET:
      return `/study/flashcards/${contentId}/study`;
    case RoadmapContentKind.DICTATION_LESSON:
      return `/study/dictation/${contentId}`;
    case RoadmapContentKind.QUIZ:
      return `/study/quiz/${contentId}`;
    case RoadmapContentKind.SPEAKING_PROMPT:
      return `/study/pronunciation/${contentId}`;
    case RoadmapContentKind.EXAM_PART:
      // The paper's page lists its parts to practise; the roadmap starts the
      // practice of this one part straight away (`RoadmapItemLink`) and falls
      // back to this page when it cannot.
      return examId ? `/exams/${examId}` : "/exams";
    case RoadmapContentKind.ASSESSMENT_TASK:
      return skill === "WRITING"
        ? `/study/writing/${contentId}`
        : `/study/speaking/${contentId}`;
  }
}

export const CONTENT_KIND_LABELS: Record<RoadmapContentKind, Words> = {
  [RoadmapContentKind.FLASHCARD_SET]: { vi: "Thẻ từ", en: "Flashcards" },
  [RoadmapContentKind.DICTATION_LESSON]: { vi: "Nghe chép", en: "Dictation" },
  [RoadmapContentKind.QUIZ]: {
    vi: "Kiểm tra kiến thức",
    en: "Knowledge check",
  },
  [RoadmapContentKind.SPEAKING_PROMPT]: { vi: "Phát âm", en: "Pronunciation" },
  [RoadmapContentKind.EXAM_PART]: {
    vi: "Viết / Nói IELTS",
    en: "IELTS Writing / Speaking",
  },
  [RoadmapContentKind.ASSESSMENT_TASK]: {
    vi: "Viết / Nói",
    en: "Writing / Speaking",
  },
};

export const ADJUSTMENT_LABELS: Record<AdjustmentReason, Words> = {
  [AdjustmentReason.MILESTONE_PASSED]: {
    vi: "Đạt mốc, sang giai đoạn sau",
    en: "Milestone passed, next stage",
  },
  [AdjustmentReason.MILESTONE_FAILED]: {
    vi: "Chưa đạt mốc, thêm bài cho phần yếu",
    en: "Milestone missed, more practice added",
  },
  [AdjustmentReason.BEHIND_SCHEDULE]: {
    vi: "Chậm hơn kế hoạch, sắp xếp lại",
    en: "Behind schedule, replanned",
  },
  [AdjustmentReason.AHEAD_OF_SCHEDULE]: {
    vi: "Nhanh hơn kế hoạch",
    en: "Ahead of schedule",
  },
  [AdjustmentReason.GOAL_CHANGED]: {
    vi: "Mục tiêu thay đổi",
    en: "Goal changed",
  },
  [AdjustmentReason.LEVEL_REASSESSED]: {
    vi: "Đo lại trình độ",
    en: "Level measured again",
  },
};

/** Backend refusals with a stable code, in words a learner can act on. */
export const ROADMAP_ERROR_MESSAGES: Record<string, Words> = {
  MILESTONE_SITTING_ALREADY_USED: {
    vi: "Lượt thi này đã dùng để vượt mốc trước. Hãy làm lượt thi mới cho mốc hiện tại.",
    en: "This sitting already passed an earlier milestone. Take a new test for the current milestone.",
  },
  ROADMAP_SCORE_CONFIGURATION_REQUIRED: {
    vi: "Chưa có bảng quy đổi TOEIC đã kiểm duyệt để tạo mốc lộ trình. Bạn có thể tự luyện trong thư viện trong lúc chờ quản trị viên hoàn tất cấu hình.",
    en: "A reviewed TOEIC conversion table is needed for roadmap milestones. You can keep practising while the administrator finishes configuration.",
  },
  ROADMAP_LEVEL_UNKNOWN: {
    vi: "Hệ thống chưa biết trình độ hiện tại của bạn. Hãy hoàn tất bước trình độ trong phần thiết lập.",
    en: "Your current level is not known yet. Finish the level step of your setup first.",
  },
  ROADMAP_GOAL_INCOMPLETE: {
    vi: "Bạn chưa đặt mục tiêu (điểm chứng chỉ hoặc trình độ muốn đạt). Hãy cập nhật mục tiêu trước.",
    en: "Set your goal (a certificate score or a target level) first.",
  },
  ROADMAP_NO_CONTENT: {
    vi: "Chưa đủ bài học đã xuất bản để lập lộ trình cho mục tiêu này. Vui lòng thử lại sau.",
    en: "There is not enough published content to plan this goal yet. Try again later.",
  },
  ROADMAP_DAILY_LIMIT: {
    vi: "Lộ trình đã được tạo lại nhiều lần hôm nay. Vui lòng thử lại vào ngày mai.",
    en: "The roadmap was rebuilt too often today. Try again tomorrow.",
  },
  ROADMAP_GENERATING: {
    vi: "Lộ trình của bạn đang được tạo.",
    en: "Your roadmap is still being made.",
  },
  LEVEL_CHECK_PAPER_NOT_FOUND: {
    vi: "Bài đo trình độ chưa sẵn sàng. Vui lòng thử lại sau.",
    en: "The level test is not ready yet. Try again later.",
  },
  LEVEL_CHECK_NOT_FOR_CERTIFICATE: {
    vi: "Bài đo trình độ dành cho người học không luyện chứng chỉ. Trình độ của bạn được ghi từ đề thi của chứng chỉ.",
    en: "The level test is for learners without a certificate goal. Your level is recorded from your certificate test.",
  },
  SECTION_NOT_SKIPPABLE: {
    vi: "Không bỏ qua được phần Nói của bài này nữa. Bạn hãy làm tiếp phần Nói.",
    en: "The Speaking part can no longer be skipped. Carry on with it.",
  },
};

export const GENERIC_ROADMAP_ERROR: Words = {
  vi: "Không thực hiện được. Vui lòng thử lại.",
  en: "That did not work. Please try again.",
};
