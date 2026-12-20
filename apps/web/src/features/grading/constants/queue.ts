import type { Grading } from "@englow3/api";

export type GradingStatus = Grading["status"];
export type GradingSkill = Grading["skill"];
export const DEFAULT_GRADING_STATUS: GradingStatus = "NEEDS_REVIEW";
/** The queue is read one skill at a time: Writing and Speaking are marked differently. */
export const DEFAULT_GRADING_SKILL: GradingSkill = "WRITING";
export const GRADING_SKILLS: GradingSkill[] = ["WRITING", "SPEAKING"];
export const GRADING_QUEUE_PAGE_SIZE = 20;
export const GRADING_STATUS_LABELS: Record<
  GradingStatus,
  { vi: string; en: string }
> = {
  NEEDS_REVIEW: { vi: "Chờ giáo viên", en: "Needs review" },
  COMPLETED: { vi: "Đã chấm", en: "Completed" },
  QUEUED: { vi: "Đang chấm AI", en: "AI queued" },
  FAILED: { vi: "Lỗi chấm bài", en: "Failed" },
};
export const GRADING_QUEUE_COPY = {
  vi: {
    title: "Chấm bài theo đề thi",
    description:
      "Chấm Writing/Speaking theo tiêu chí. Mỗi lần sửa điểm được lưu thành một phiên bản lịch sử.",
    status: "Trạng thái",
    refresh: "Tải lại",
    queue: "Danh sách bài làm",
    total: "{count} bài",
    emptyTitle: "Không có bài làm trong trạng thái này",
    skill: "Kỹ năng",
    emptyDescription:
      "Hiện chưa có {skill} ở trạng thái “{status}”. Bạn có thể chọn trạng thái hoặc kỹ năng khác, hoặc tải lại danh sách.",
    queueErrorTitle: "Không tải được danh sách bài làm",
    queueError:
      "Kiểm tra kết nối rồi thử tải lại. Danh sách chưa được xác nhận là trống.",
    openError:
      "Không mở được bài. Bài có thể đã thay đổi hoặc được chuyển cho giáo viên khác.",
    userError: "Chưa tải được thông tin người chấm. Vui lòng thử lại.",
    reviewTitle: "Đánh giá bài làm",
    open: "Mở bài",
    revision: "Phiên bản",
    submittedAt: "Nộp lúc",
    assigned: "Đã phân công",
    unassigned: "Chưa phân công",
    writing: "Bài viết",
    speaking: "Bài nói",
  },
  en: {
    title: "Exam answer grading",
    description:
      "Review writing and speaking against the rubric. Each correction is retained as a new revision.",
    status: "Status",
    refresh: "Refresh",
    queue: "Submissions",
    total: "Submissions: {count}",
    emptyTitle: "No submissions in this status",
    skill: "Skill",
    emptyDescription:
      "There are currently no {skill} submissions with status “{status}”. Choose another status or skill, or refresh the list.",
    queueErrorTitle: "Could not load submissions",
    queueError:
      "Check your connection and try again. The queue has not been confirmed empty.",
    openError:
      "Could not open this submission. It may have changed or been assigned to another teacher.",
    userError: "Could not load the reviewer profile. Please try again.",
    reviewTitle: "Review submission",
    open: "Open submission",
    revision: "Revision",
    submittedAt: "Submitted",
    assigned: "Assigned",
    unassigned: "Unassigned",
    writing: "Writing",
    speaking: "Speaking",
  },
};
