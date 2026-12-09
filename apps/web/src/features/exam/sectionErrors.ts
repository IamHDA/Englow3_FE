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
  isVi: boolean,
  context: SectionFailureContext = "save",
): string {
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const code = failure instanceof ApiError ? failure.code : null;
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
  if (code === OUT_OF_ORDER)
    return tr(
      "Chưa tới lượt phần này: Listening, Reading, Writing làm lần lượt, Speaking làm trước hoặc sau cả ba.",
      "This section is not up yet: Listening, Reading and Writing go in order, Speaking before or after all three.",
    );
  if (code && CLOSED.includes(code))
    return tr(
      "Lượt thi đã quá hạn nộp bài nên không mở thêm phần nào được nữa.",
      "This attempt is past its hand-in deadline, so no more sections can be opened.",
    );
  if (code && TIME_UP.includes(code))
    return tr(
      "Phần này đã hết giờ. Hệ thống tự nộp bản nháp đã lưu gần nhất.",
      "Time is up for this section. The last saved draft is handed in for you.",
    );
  if (code && ALREADY_MOVED.includes(code))
    return tr(
      "Phần này đã được mở hoặc nộp ở nơi khác. Tải lại để xem trạng thái mới nhất.",
      "This section was already opened or handed in elsewhere. Reload to see where it stands.",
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
