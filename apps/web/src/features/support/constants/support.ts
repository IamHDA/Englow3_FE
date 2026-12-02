import { SupportTicketStatus } from "@/lib/graphql/generated";
export const MAX_TITLE_LENGTH = 200;
export const MAX_DESCRIPTION_LENGTH = 10000;
export const MAX_RESPONSE_LENGTH = 5000;
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
export const IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp"];
export const PAGE_SIZE = 20;
export const UPLOAD_TIMEOUT_MS = 60000;
export const supportStatuses: Record<
  SupportTicketStatus,
  { vi: string; en: string; color: string }
> = {
  [SupportTicketStatus.OPEN]: { vi: "Mới gửi", en: "Open", color: "blue" },
  [SupportTicketStatus.IN_PROGRESS]: {
    vi: "Đang xử lý",
    en: "In progress",
    color: "orange",
  },
  [SupportTicketStatus.RESOLVED]: {
    vi: "Đã giải quyết",
    en: "Resolved",
    color: "teal",
  },
  [SupportTicketStatus.CLOSED]: { vi: "Đã đóng", en: "Closed", color: "gray" },
};
