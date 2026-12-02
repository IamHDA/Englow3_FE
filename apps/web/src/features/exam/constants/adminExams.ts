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
 * Backend từ chối phát hành kèm mã miền ổn định ở `extensions.backendCode` -
 * dịch sang lời đọc được thay vì hiện thông báo gốc của server.
 */
export const ADMIN_EXAM_ERROR_MESSAGES: Record<string, Words> = {
  FULL_TEST_COMPONENT_IN_USE: {
    vi: "Đề đang thuộc full test chờ duyệt, đã phát hành hoặc còn người đang thi. Lưu trữ full test và chờ các lượt thi kết thúc trước.",
    en: "This paper belongs to a full test in review, published or still being taken. Archive that full test and wait for its open sittings to finish first.",
  },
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
  EXAM_REVIEW_NOTE_REQUIRED: {
    vi: "Phải ghi rõ lý do khi trả lại đề.",
    en: "A reason is required when returning an exam.",
  },
  EXAM_SECTION_TIME_REQUIRED: {
    vi: "Phần Writing/Speaking cần thời gian riêng (giây). Nhập ở ô thời gian của từng phần rồi lưu.",
    en: "A Writing or Speaking section needs a time limit of its own. Set it on the section, then save.",
  },
  EXAM_PRODUCTIVE_NEEDS_WINDOW: {
    vi: "Đề có Writing/Speaking cần thời hạn nộp bài, vì bài được chấm sau khi nộp. Nhập thời hạn ở phần thông tin đề (ví dụ 7 ngày cho IELTS thi thử) rồi lưu.",
    en: "A paper with Writing or Speaking needs a submission window, because its answers are marked after they are handed in. Set it in the exam details (for example 7 days for an IELTS mock), then save.",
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
  EXAM_SUBMISSION_WINDOW_INVALID: {
    vi: "Thời hạn nộp bài phải từ 1 giờ đến 30 ngày.",
    en: "The submission window must be between 1 hour and 30 days.",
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
  EXAM_EMPTY: {
    vi: "Đề chưa có phần hoặc câu hỏi nào.",
    en: "The exam has no sections or questions yet.",
  },
  EXAM_HAS_NO_SECTION: {
    vi: "Đề chưa có phần nào.",
    en: "The exam has no sections yet.",
  },
  EXAM_HAS_NO_QUESTION: {
    vi: "Đề chưa có câu hỏi nào.",
    en: "The exam has no questions yet.",
  },
  EXAM_UNGRADEABLE_QUESTION: {
    vi: "Có câu hỏi chưa chấm được (thiếu đáp án đúng hoặc thiếu điểm).",
    en: "A question cannot be scored yet (no correct answer or no points).",
  },
  EXAM_ALREADY_ARCHIVED: {
    vi: "Đề này đã được lưu trữ từ trước.",
    en: "This exam was already archived.",
  },
  EXAM_NOT_ARCHIVED: {
    vi: "Chỉ khôi phục được đề đã lưu trữ.",
    en: "Only an archived exam can be restored.",
  },
};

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
