import { RestError } from "@/shared/network/rest";

/** What the learner was doing when a section call failed. */
export type SectionFailureContext = "save" | "open";

const DRAFT_CHANGED = "EXAM_DRAFT_CHANGED";
const DAILY_LIMIT = "GRADING_DAILY_LIMIT_REACHED";

/** The words for a failed section call: the backend's refusals by code, else a generic line for what was attempted. */
export function sectionErrorMessage(
  failure: unknown,
  isVi: boolean,
  context: SectionFailureContext = "save",
): string {
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const code = failure instanceof RestError ? failure.code : null;
  if (code === DRAFT_CHANGED)
    return tr(
      "Bản nháp đã thay đổi trên thiết bị khác. Tải lại rồi chọn bản cần khôi phục.",
      "The draft changed on another device. Reload and choose which draft to restore.",
    );
  if (code === DAILY_LIMIT)
    return tr(
      "Hôm nay bạn đã dùng hết lượt chấm AI cho bài Viết/Nói. Hãy quay lại vào ngày mai để mở phần này.",
      "Today's AI marking allowance is used up. Come back tomorrow to open this section.",
    );
  return context === "open"
    ? tr(
        "Chưa mở được phần này. Kiểm tra mạng rồi thử lại.",
        "This section could not be opened. Check the connection and try again.",
      )
    : tr(
        "Chưa lưu được thay đổi. Nội dung vẫn được giữ trên máy nếu bộ nhớ khả dụng. Kiểm tra mạng rồi thử lại.",
        "Changes could not be saved. Your device keeps a recovery copy when storage is available. Check the connection and retry.",
      );
}
