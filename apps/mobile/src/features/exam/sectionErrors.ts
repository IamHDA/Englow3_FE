import { errorMessage } from "@/lib/errors";

/** What the learner was doing when a section call failed. */
export type SectionFailureContext = "save" | "open";

const KNOWN = {
  CONTENT_CHANGED:
    "Bản nháp đã đổi từ nơi khác. Mở lại lượt thi để tải bản mới nhất.",
};

const OFFLINE: Record<SectionFailureContext, string> = {
  open: "Chưa mở được phần này. Kiểm tra mạng rồi thử lại.",
  save: "Chưa lưu được thay đổi. Kiểm tra mạng rồi bấm Lưu lại. Nháp trên thiết bị vẫn được giữ khi bộ nhớ khả dụng.",
};

/** The words for a failed section call: the backend's refusals by code (shared words), the offline line only when the server never answered. */
export function sectionErrorMessage(
  failure: unknown,
  context: SectionFailureContext = "save",
): string {
  return errorMessage(failure, KNOWN, OFFLINE[context]);
}
