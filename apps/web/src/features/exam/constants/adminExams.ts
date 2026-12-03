import { ExamStatus, ExamType } from "@/lib/graphql/generated";

/**
 * Nhãn và màu của từng trạng thái đề. `Record` khoá bằng enum sinh ra, nên
 * thêm một trạng thái mới vào schema là lỗi biên dịch chứ không phải một ô
 * trống lúc chạy.
 */
type Words = { vi: string; en: string };

export const EXAM_STATUS_LABELS: Record<ExamStatus, Words> = {
  [ExamStatus.DRAFT]: { vi: "Bản nháp", en: "Draft" },
  [ExamStatus.PENDING_REVIEW]: { vi: "Chờ duyệt", en: "Awaiting review" },
  [ExamStatus.REJECTED]: { vi: "Bị trả lại", en: "Returned" },
  [ExamStatus.PUBLISHED]: { vi: "Đã phát hành", en: "Published" },
  [ExamStatus.ARCHIVED]: { vi: "Đã lưu trữ", en: "Archived" },
};

export const EXAM_STATUS_COLORS: Record<ExamStatus, string> = {
  [ExamStatus.DRAFT]: "gray",
  [ExamStatus.PENDING_REVIEW]: "blue",
  // Cam vàng chứ không đỏ: bị trả lại là một bước bình thường trong quy trình,
  // không phải lỗi hệ thống. Đỏ dành cho thứ bị hỏng.
  [ExamStatus.REJECTED]: "yellow",
  [ExamStatus.PUBLISHED]: "green",
  [ExamStatus.ARCHIVED]: "orange",
};

export const EXAM_TYPE_LABELS: Record<ExamType, Words> = {
  [ExamType.MOCK]: { vi: "Thi thử", en: "Mock test" },
  [ExamType.PLACEMENT]: { vi: "Xếp trình độ", en: "Placement" },
  [ExamType.LEVEL_CHECK]: { vi: "Đo trình độ", en: "Level check" },
};

export const ADMIN_EXAMS_PAGE_SIZE = 20;

/**
 * Hành động hợp lệ ở từng trạng thái. Khoá bằng enum sinh ra nên thêm trạng
 * thái mới vào schema là lỗi biên dịch, không phải một hàng nút bấm im lặng
 * không làm gì.
 *
 * Đây là bản sao của luật trong entity ở backend, và cố ý chỉ dùng để *ẩn* nút
 * - backend vẫn là nơi quyết định. Ẩn một nút chắc chắn sẽ bị từ chối thì đỡ
 * cho người dùng một lần thất bại; còn hiện một nút mà backend cho qua thì
 * không gây hại gì.
 */
export const EXAM_ACTIONS_BY_STATUS: Record<
  ExamStatus,
  {
    submit: boolean;
    approve: boolean;
    reject: boolean;
    publish: boolean;
    archive: boolean;
    restore?: boolean;
  }
> = {
  [ExamStatus.DRAFT]: {
    submit: true,
    approve: false,
    reject: false,
    publish: true,
    archive: true,
  },
  [ExamStatus.PENDING_REVIEW]: {
    submit: false,
    approve: true,
    reject: true,
    publish: false,
    archive: true,
  },
  [ExamStatus.REJECTED]: {
    submit: true,
    approve: false,
    reject: false,
    publish: false,
    archive: true,
  },
  [ExamStatus.PUBLISHED]: {
    submit: false,
    approve: false,
    reject: false,
    publish: false,
    archive: true,
  },
  [ExamStatus.ARCHIVED]: {
    submit: false,
    approve: false,
    reject: false,
    publish: false,
    archive: false,
    restore: true,
  },
};

export const ADMIN_EXAM_GENERIC_ERROR: Words = {
  vi: "Thao tác không thành công. Thử lại hoặc kiểm tra quyền truy cập.",
  en: "That did not work. Try again or check your access.",
};
