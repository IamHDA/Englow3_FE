import { ApiError } from "@englow3/api";

/** What the learner was doing when a section call failed. */
export type SectionFailureContext = "save" | "open";

const DRAFT_CHANGED = "CONTENT_CHANGED";
const DAILY_LIMIT = "GRADING_DAILY_LIMIT_REACHED";
const OUT_OF_ORDER = "SECTION_OUT_OF_ORDER";
const CLOSED = ["ATTEMPT_DEADLINE_PASSED", "ATTEMPT_NOT_OPEN"];
const TIME_UP = ["SECTION_TIME_UP", "SECTION_EXPIRED"];
const ALREADY_MOVED = ["SECTION_NOT_OPENABLE", "SECTION_NOT_OPEN"];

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
  if (code && CLOSED.includes(code))
    return "Lượt thi đã quá hạn nộp bài nên không mở thêm phần nào được nữa.";
  if (code && TIME_UP.includes(code))
    return "Phần này đã hết giờ. Hệ thống tự nộp bản nháp đã lưu gần nhất.";
  if (code && ALREADY_MOVED.includes(code))
    return "Phần này đã được mở hoặc nộp ở nơi khác. Tải lại để xem trạng thái mới nhất.";
  return context === "open"
    ? "Chưa mở được phần này. Kiểm tra mạng rồi thử lại."
    : "Chưa lưu được thay đổi. Kiểm tra mạng rồi bấm Lưu lại. Nháp trên thiết bị vẫn được giữ khi bộ nhớ khả dụng.";
}
