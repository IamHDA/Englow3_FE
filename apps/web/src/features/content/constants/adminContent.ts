import { ContentKind, ContentStatus } from "@englow3/api";

/**
 * Nhãn, màu và luật hành động của khu quản trị nội dung. Mọi `Record` đều khoá
 * bằng enum sinh ra, nên thêm một trạng thái hay một loại nội dung vào schema
 * là lỗi biên dịch chứ không phải một ô trống lúc chạy.
 */
type Words = { vi: string; en: string };

export const CONTENT_STATUS_LABELS: Record<ContentStatus, Words> = {
  [ContentStatus.DRAFT]: { vi: "Bản nháp", en: "Draft" },
  [ContentStatus.PENDING_REVIEW]: { vi: "Chờ duyệt", en: "Awaiting review" },
  [ContentStatus.REJECTED]: { vi: "Bị trả lại", en: "Returned" },
  [ContentStatus.PUBLISHED]: { vi: "Đã phát hành", en: "Published" },
  [ContentStatus.ARCHIVED]: { vi: "Đã lưu trữ", en: "Archived" },
};

export const CONTENT_STATUS_COLORS: Record<ContentStatus, string> = {
  [ContentStatus.DRAFT]: "gray",
  [ContentStatus.PENDING_REVIEW]: "blue",
  // Vàng chứ không đỏ: bị trả lại là một bước bình thường của quy trình, không
  // phải lỗi. Đỏ để dành cho thứ bị hỏng.
  [ContentStatus.REJECTED]: "yellow",
  [ContentStatus.PUBLISHED]: "green",
  [ContentStatus.ARCHIVED]: "orange",
};

export const CONTENT_KIND_LABELS: Record<ContentKind, Words> = {
  [ContentKind.FLASHCARD_SET]: { vi: "Bộ thẻ từ", en: "Flashcard sets" },
  [ContentKind.DICTATION_LESSON]: { vi: "Bài nghe chép", en: "Dictation" },
};

/** `itemCount` đếm thứ khác nhau tuỳ loại - "12 thẻ" chứ không phải "12 mục". */
export const CONTENT_ITEM_LABELS: Record<ContentKind, Words> = {
  [ContentKind.FLASHCARD_SET]: { vi: "thẻ", en: "cards" },
  [ContentKind.DICTATION_LESSON]: { vi: "câu", en: "sentences" },
};

/**
 * Hành động hợp lệ ở từng trạng thái. Là bản sao của luật trong entity ở
 * backend và cố ý chỉ dùng để *ẩn* nút - backend vẫn là nơi quyết định. Ẩn một
 * nút chắc chắn bị từ chối thì đỡ cho người dùng một lần thất bại.
 */
export const CONTENT_ACTIONS_BY_STATUS: Record<
  ContentStatus,
  {
    submit: boolean;
    approve: boolean;
    reject: boolean;
    publish: boolean;
    archive: boolean;
    restore?: boolean;
  }
> = {
  [ContentStatus.DRAFT]: {
    submit: true,
    approve: false,
    reject: false,
    publish: true,
    archive: true,
  },
  [ContentStatus.PENDING_REVIEW]: {
    submit: false,
    approve: true,
    reject: true,
    publish: false,
    archive: true,
  },
  [ContentStatus.REJECTED]: {
    submit: true,
    approve: false,
    reject: false,
    publish: false,
    archive: true,
  },
  [ContentStatus.PUBLISHED]: {
    submit: false,
    approve: false,
    reject: false,
    publish: false,
    archive: true,
  },
  [ContentStatus.ARCHIVED]: {
    submit: false,
    approve: false,
    reject: false,
    publish: false,
    archive: false,
    restore: true,
  },
};

export const ADMIN_CONTENT_PAGE_SIZE = 20;
