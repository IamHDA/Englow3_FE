import type { Words } from "./words";

/** What each tutor resource and report status is called on screen. */
export const TUTOR_STATUS_LABELS: Readonly<
  Record<
    | "DRAFT"
    | "SUBMITTED"
    | "PUBLISHED"
    | "REJECTED"
    | "ARCHIVED"
    | "OPEN"
    | "ASSIGNED"
    | "PROPOSED"
    | "RESOLVED"
    | "DISMISSED",
    Words
  >
> = {
  DRAFT: { vi: "Bản nháp", en: "Draft" },
  SUBMITTED: { vi: "Chờ duyệt", en: "Submitted" },
  PUBLISHED: { vi: "Đã xuất bản", en: "Published" },
  REJECTED: { vi: "Cần sửa", en: "Rejected" },
  ARCHIVED: { vi: "Đã lưu trữ", en: "Archived" },
  OPEN: { vi: "Mới nhận", en: "New" },
  ASSIGNED: { vi: "Đã phân công", en: "Assigned" },
  PROPOSED: { vi: "Chờ kết luận", en: "Awaiting decision" },
  RESOLVED: { vi: "Đã xử lý", en: "Resolved" },
  DISMISSED: { vi: "Đã đóng", en: "Dismissed" },
};
