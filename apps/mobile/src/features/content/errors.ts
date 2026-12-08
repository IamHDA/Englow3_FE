/** Backend refusals for content review, as the web's constants/adminContent.ts words them. */
export const CONTENT_ERRORS: Record<string, string> = {
  REVIEW_NOTE_REQUIRED: "Phải ghi rõ lý do khi trả lại.",
  FLASHCARD_SET_EMPTY: "Bộ thẻ chưa có thẻ nào.",
  FLASHCARD_SET_NOT_DRAFT:
    "Bộ thẻ này không còn là bản nháp nên không phát hành hay nhập thêm được.",
  FLASHCARD_SET_NOT_EDITABLE:
    "Bộ thẻ đang chờ duyệt hoặc đã lưu trữ nên không thêm thẻ được.",
  FLASHCARD_SET_NOT_SUBMITTABLE:
    "Chỉ gửi duyệt được bộ thẻ đang là bản nháp hoặc bị trả lại.",
  FLASHCARD_SET_NOT_PENDING_REVIEW:
    "Bộ thẻ này không còn chờ duyệt - có thể ai đó vừa xử lý.",
  FLASHCARD_SET_NOT_ARCHIVED: "Chỉ khôi phục được bộ thẻ đã lưu trữ.",
  DICTATION_LESSON_EMPTY: "Bài nghe chép chưa có câu nào.",
  DICTATION_LESSON_NOT_DRAFT: "Chỉ phát hành được bài đang là bản nháp.",
  DICTATION_LESSON_NOT_EDITABLE:
    "Bài đang chờ duyệt hoặc đã lưu trữ nên không thêm câu được.",
  ACCESS_DENIED:
    "Bạn không có quyền làm việc này. Nội dung đã phát hành chỉ quản trị viên được thêm.",
  DICTATION_LESSON_NOT_SUBMITTABLE:
    "Chỉ gửi duyệt được bài đang là bản nháp hoặc bị trả lại.",
  DICTATION_LESSON_NOT_PENDING_REVIEW:
    "Bài này không còn chờ duyệt - có thể ai đó vừa xử lý.",
  ALREADY_ARCHIVED: "Nội dung này đã được lưu trữ từ trước.",
  DICTATION_LESSON_NOT_ARCHIVED: "Chỉ khôi phục được bài đã lưu trữ.",
};
