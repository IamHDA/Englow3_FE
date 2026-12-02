/** Backend refusals for exam review, as the web's constants/adminExams.ts words them. */
export const EXAM_ADMIN_ERRORS: Record<string, string> = {
  FULL_TEST_COMPONENT_IN_USE:
    "Đề đang thuộc full test chờ duyệt, đã phát hành hoặc còn người đang thi. Lưu trữ full test và chờ các lượt thi kết thúc trước.",
  EXAM_NOT_DRAFT: "Chỉ phát hành được đề đang ở trạng thái bản nháp.",
  EXAM_NOT_EDITABLE: "Chỉ sửa được đề đang là bản nháp hoặc bị trả lại.",
  STORAGE_UNAVAILABLE: "Kho lưu trữ tệp đang lỗi. Thử tải lên lại sau ít phút.",
  EXAM_NOT_SUBMITTABLE:
    "Chỉ gửi duyệt được đề đang là bản nháp hoặc bị trả lại.",
  EXAM_NOT_PENDING_REVIEW:
    "Đề này không còn chờ duyệt - có thể ai đó vừa xử lý.",
  EXAM_REVIEW_NOTE_REQUIRED: "Phải ghi rõ lý do khi trả lại đề.",
  EXAM_SECTION_TIME_REQUIRED:
    "Phần Writing/Speaking cần thời gian riêng (giây). Nhập ở ô thời gian của từng phần rồi lưu.",
  EXAM_PRODUCTIVE_NEEDS_WINDOW:
    "Đề có Writing/Speaking cần thời hạn nộp bài, vì bài được chấm sau khi nộp. Nhập thời hạn ở phần thông tin đề (ví dụ 7 ngày cho IELTS thi thử) rồi lưu.",
  EXAM_HAS_INCOMPLETE_QUESTION:
    "Có câu chưa chấm được: câu trắc nghiệm cần đáp án đúng, câu điền từ cần đáp án chấp nhận, câu ghép cần một mục trong danh sách, câu viết/nói cần chọn loại bài (Task/Part).",
  EXAM_BLUEPRINT_INVALID:
    "Đề thi thử chưa đúng cấu trúc chứng chỉ. IELTS: Writing đúng 3600 giây với một Task 1 và một Task 2; Speaking 660-840 giây với đủ Part 1, 2, 3; Listening/Reading đúng số phần, điểm và thời gian.",
  EXAM_TOEIC_LISTENING_READING_ONLY:
    "Đề TOEIC chỉ có Listening và Reading. Xóa phần Writing/Speaking hoặc đổi chứng chỉ.",
  EXAM_SUBMISSION_WINDOW_INVALID: "Thời hạn nộp bài phải từ 1 giờ đến 30 ngày.",
  EXAM_SECTION_SCORE_MISMATCH:
    "Điểm các câu trong một phần không khớp điểm phần đó. Lưu lại đề để tính lại điểm.",
  QUESTION_TASK_TYPE_INVALID:
    "Câu viết là Task 1 hoặc Task 2, câu nói là Part 1, 2 hoặc 3. Chọn loại bài cho từng câu.",
  QUESTION_TASK_TYPE_NOT_ALLOWED:
    "Chỉ câu viết hoặc ghi âm mới có loại bài (Task/Part).",
  EXAM_SCORE_MISMATCH:
    "Tổng điểm các phần không khớp thang điểm tối đa của đề. Sửa lại rồi phát hành.",
  EXAM_EMPTY: "Đề chưa có phần hoặc câu hỏi nào.",
  EXAM_HAS_NO_SECTION: "Đề chưa có phần nào.",
  EXAM_HAS_NO_QUESTION: "Đề chưa có câu hỏi nào.",
  EXAM_UNGRADEABLE_QUESTION:
    "Có câu hỏi chưa chấm được (thiếu đáp án đúng hoặc thiếu điểm).",
  EXAM_ALREADY_ARCHIVED: "Đề này đã được lưu trữ từ trước.",
  EXAM_NOT_ARCHIVED: "Chỉ khôi phục được đề đã lưu trữ.",
};
