import type { Words } from "./words";

/**
 * Backend từ chối kèm mã miền ổn định (`ApiError.code`). Bốn loại nội
 * dung có mã riêng cho cùng một luật, trừ `REVIEW_NOTE_REQUIRED` - cái đó dùng
 * chung vì luật và câu thông báo y hệt nhau.
 */
export const CONTENT_ERROR_MESSAGES: Record<string, Words> = {
  REVIEW_NOTE_REQUIRED: {
    vi: "Phải ghi rõ lý do khi trả lại.",
    en: "A reason is required when returning it.",
  },

  FLASHCARD_SET_EMPTY: {
    vi: "Bộ thẻ chưa có thẻ nào.",
    en: "The set has no cards yet.",
  },
  FLASHCARD_SET_NOT_DRAFT: {
    vi: "Bộ thẻ này không còn là bản nháp nên không phát hành hay nhập thêm được.",
    en: "This set is no longer a draft, so it cannot be published or imported into.",
  },
  FLASHCARD_SET_NOT_EDITABLE: {
    vi: "Bộ thẻ đang chờ duyệt hoặc đã lưu trữ nên không thêm thẻ được.",
    en: "The set is awaiting review or archived, so cards cannot be added.",
  },
  FLASHCARD_SET_NOT_SUBMITTABLE: {
    vi: "Chỉ gửi duyệt được bộ thẻ đang là bản nháp hoặc bị trả lại.",
    en: "Only a draft or returned set can be submitted.",
  },
  FLASHCARD_SET_NOT_PENDING_REVIEW: {
    vi: "Bộ thẻ này không còn chờ duyệt - có thể ai đó vừa xử lý.",
    en: "This set is no longer awaiting review - someone may have just handled it.",
  },
  FLASHCARD_SET_NOT_ARCHIVED: {
    vi: "Chỉ khôi phục được bộ thẻ đã lưu trữ.",
    en: "Only an archived set can be restored.",
  },

  DICTATION_LESSON_EMPTY: {
    vi: "Bài nghe chép chưa có câu nào.",
    en: "The lesson has no sentences yet.",
  },
  DICTATION_LESSON_NOT_DRAFT: {
    vi: "Chỉ phát hành được bài đang là bản nháp.",
    en: "Only a draft can be published.",
  },
  DICTATION_LESSON_NOT_EDITABLE: {
    vi: "Bài đang chờ duyệt hoặc đã lưu trữ nên không thêm câu được.",
    en: "The lesson is awaiting review or archived, so sentences cannot be added.",
  },
  ACCESS_DENIED: {
    vi: "Bạn không có quyền làm việc này. Nội dung đã phát hành chỉ quản trị viên được thêm.",
    en: "You are not allowed to do that. Only an administrator can add to published content.",
  },
  DICTATION_LESSON_NOT_SUBMITTABLE: {
    vi: "Chỉ gửi duyệt được bài đang là bản nháp hoặc bị trả lại.",
    en: "Only a draft or returned lesson can be submitted.",
  },
  DICTATION_LESSON_NOT_PENDING_REVIEW: {
    vi: "Bài này không còn chờ duyệt - có thể ai đó vừa xử lý.",
    en: "This lesson is no longer awaiting review - someone may have just handled it.",
  },
  ALREADY_ARCHIVED: {
    vi: "Nội dung này đã được lưu trữ từ trước.",
    en: "This content was already archived.",
  },
  DICTATION_LESSON_NOT_ARCHIVED: {
    vi: "Chỉ khôi phục được bài đã lưu trữ.",
    en: "Only an archived lesson can be restored.",
  },

  // Tải media lên khi soạn nội dung
  MEDIA_REQUIRED: {
    vi: "Chưa chọn file nào để tải lên.",
    en: "No file was chosen to upload.",
  },
  MEDIA_UNREADABLE: {
    vi: "Không đọc được file này. Chọn file khác.",
    en: "The file could not be read. Choose another.",
  },
  MEDIA_TYPE_NOT_SUPPORTED: {
    vi: "Chỉ nhận MP3, WAV, JPEG hoặc PNG.",
    en: "Only MP3, WAV, JPEG and PNG files are accepted.",
  },
  MEDIA_CONTENT_MISMATCH: {
    vi: "Nội dung file không đúng định dạng của nó. Chọn file khác.",
    en: "The file is not the format it claims to be. Choose another.",
  },
  MEDIA_SIZE_INVALID: {
    vi: "File quá lớn: âm thanh tối đa 50 MiB, ảnh tối đa 10 MiB.",
    en: "The file is too large: 50 MiB for audio, 10 MiB for images.",
  },
  MEDIA_KEY_NOT_IN_EXAM: {
    vi: "File này không thuộc đề đang soạn. Tải file lên lại.",
    en: "This file does not belong to the exam being edited. Upload it again.",
  },
  FLASHCARD_MEDIA_INVALID: {
    vi: "Chọn file WAV hoặc MP3 đúng định dạng, tối đa 12 MiB.",
    en: "Choose a valid WAV or MP3 file of at most 12 MiB.",
  },
  FLASHCARD_MEDIA_UNREADABLE: {
    vi: "Không đọc được file âm thanh này. Chọn file khác.",
    en: "The audio file could not be read. Choose another.",
  },
  DICTATION_MEDIA_INVALID: {
    vi: "Chọn file WAV hoặc MP3 đúng định dạng, tối đa 12 MiB.",
    en: "Choose a valid WAV or MP3 file of at most 12 MiB.",
  },
  DICTATION_MEDIA_UNREADABLE: {
    vi: "Không đọc được file âm thanh này. Chọn file khác.",
    en: "The audio file could not be read. Choose another.",
  },
};
