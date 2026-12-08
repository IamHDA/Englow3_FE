import { ApiError } from "@englow3/api";

/** What the learner was doing when a section call failed. */
export type SectionFailureContext = "save" | "open";

const DRAFT_CHANGED = "CONTENT_CHANGED";
const DAILY_LIMIT = "GRADING_DAILY_LIMIT_REACHED";
const OUT_OF_ORDER = "SECTION_OUT_OF_ORDER";

/** The words for a failed section call: the backend's refusals by code, else a generic line for what was attempted. */
export function sectionErrorMessage(
  failure: unknown,
  context: SectionFailureContext = "save",
): string {
  const code = failure instanceof ApiError ? failure.code : null;
  if (code === DRAFT_CHANGED)
    return "Bản nháp đã đổi từ nơi khác. Mở lại lượt thi để tải bản mới nhất.";
  if (code === DAILY_LIMIT)
    return "Hôm nay bạn đã dùng hết lượt chấm AI cho bài Viết/Nói. Hãy quay lại vào ngày mai để mở phần này.";
  if (code === OUT_OF_ORDER)
    return "Chưa tới lượt phần này: Listening, Reading, Writing làm lần lượt, Speaking làm trước hoặc sau cả ba.";
  return context === "open"
    ? "Chưa mở được phần này. Kiểm tra mạng rồi thử lại."
    : "Chưa lưu được thay đổi. Kiểm tra mạng rồi bấm Lưu lại. Nháp trên thiết bị vẫn được giữ khi bộ nhớ khả dụng.";
}
