import type { Words } from "./words";

/**
 * Backend từ chối phát hành kèm mã miền ổn định ở `extensions.backendCode` -
 * dịch sang lời đọc được thay vì hiện thông báo gốc của server.
 */
export const ADMIN_EXAM_ERROR_MESSAGES: Record<string, Words> = {
  EXAM_NOT_DRAFT: {
    vi: "Chỉ phát hành được đề đang ở trạng thái bản nháp.",
    en: "Only a draft exam can be published.",
  },
  EXAM_NOT_EDITABLE: {
    vi: "Chỉ sửa được đề đang là bản nháp hoặc bị trả lại.",
    en: "Only a draft or returned exam can be edited.",
  },
  STORAGE_UNAVAILABLE: {
    vi: "Kho lưu trữ tệp đang lỗi. Thử tải lên lại sau ít phút.",
    en: "File storage is failing. Try the upload again in a few minutes.",
  },
  EXAM_NOT_SUBMITTABLE: {
    vi: "Chỉ gửi duyệt được đề đang là bản nháp hoặc bị trả lại.",
    en: "Only a draft or returned exam can be submitted.",
  },
  EXAM_NOT_PENDING_REVIEW: {
    vi: "Đề này không còn chờ duyệt - có thể ai đó vừa xử lý.",
    en: "This exam is no longer awaiting review - someone may have just handled it.",
  },
  REVIEW_NOTE_REQUIRED: {
    vi: "Phải ghi rõ lý do khi trả lại đề.",
    en: "A reason is required when returning an exam.",
  },
  SECTION_TIME_LIMIT_REQUIRED: {
    vi: "Mỗi phần thi cần thời gian làm bài (giây). Nhập ở ô thời gian của từng phần rồi lưu.",
    en: "Every section needs a time limit. Set it on the section, then save.",
  },
  EXAM_HAS_INCOMPLETE_QUESTION: {
    vi: "Có câu chưa chấm được: câu trắc nghiệm cần đáp án đúng, câu điền từ cần đáp án chấp nhận, câu ghép cần một mục trong danh sách, câu viết/nói cần chọn loại bài (Task/Part).",
    en: "A question cannot be graded yet: a choice question needs a correct option, a gap needs an accepted answer, a matching question needs a list entry, and a written or spoken question needs its task type (Task/Part).",
  },
  EXAM_BLUEPRINT_INVALID: {
    vi: "Đề thi thử chưa đúng cấu trúc chứng chỉ. IELTS: Writing đúng 3600 giây với một Task 1 và một Task 2; Speaking 660-840 giây với đủ Part 1, 2, 3; Listening/Reading đúng số phần, điểm và thời gian.",
    en: "The mock does not follow the certificate blueprint. IELTS: Writing exactly 3600 seconds with one Task 1 and one Task 2; Speaking 660-840 seconds with Parts 1, 2 and 3; Listening and Reading with the right parts, marks and times.",
  },
  EXAM_TOEIC_LISTENING_READING_ONLY: {
    vi: "Đề TOEIC chỉ có Listening và Reading. Xóa phần Writing/Speaking hoặc đổi chứng chỉ.",
    en: "A TOEIC paper has Listening and Reading only. Remove the Writing or Speaking section or change the certificate.",
  },
  EXAM_SECTION_SCORE_MISMATCH: {
    vi: "Điểm các câu trong một phần không khớp điểm phần đó. Lưu lại đề để tính lại điểm.",
    en: "The questions of a section do not add up to the points it declares. Save the exam again to recalculate.",
  },
  QUESTION_TASK_TYPE_INVALID: {
    vi: "Câu viết là Task 1 hoặc Task 2, câu nói là Part 1, 2 hoặc 3. Chọn loại bài cho từng câu.",
    en: "A written response is Task 1 or Task 2 and a spoken response is Part 1, 2 or 3. Choose the task type of each question.",
  },
  QUESTION_TASK_TYPE_NOT_ALLOWED: {
    vi: "Chỉ câu viết hoặc ghi âm mới có loại bài (Task/Part).",
    en: "Only a written or spoken response has a task type.",
  },
  EXAM_SCORE_MISMATCH: {
    vi: "Tổng điểm các phần không khớp thang điểm tối đa của đề. Sửa lại rồi phát hành.",
    en: "The section scores do not add up to the exam maximum. Fix them, then publish.",
  },
  EXAM_HAS_NO_SECTION: {
    vi: "Đề chưa có phần nào.",
    en: "The exam has no sections yet.",
  },
  EXAM_HAS_NO_QUESTION: {
    vi: "Đề chưa có câu hỏi nào.",
    en: "The exam has no questions yet.",
  },
  ALREADY_ARCHIVED: {
    vi: "Đề này đã được lưu trữ từ trước.",
    en: "This exam was already archived.",
  },
  EXAM_NOT_ARCHIVED: {
    vi: "Chỉ khôi phục được đề đã lưu trữ.",
    en: "Only an archived exam can be restored.",
  },
};
