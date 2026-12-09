import { ApiError, type ApiErrorKind } from "@englow3/api";
import type { Words } from "./words";

/**
 * Lời cho các mã miền (`ApiError.code`) mà người dùng có thể gặp, dùng chung cho
 * web và mobile. Mã nhóm (NOT_FOUND, ACCESS_DENIED, VALIDATION_FAILED...) không
 * nằm ở đây: chúng được nói theo loại lỗi HTTP, hoặc theo bảng riêng của màn.
 */
export const BACKEND_ERROR_MESSAGES: Record<string, Words> = {
  CONTENT_CHANGED: {
    vi: "Dữ liệu vừa thay đổi ở nơi khác. Tải lại rồi thử lại.",
    en: "This changed somewhere else. Reload and try again.",
  },
  DATA_CONFLICT: {
    vi: "Thao tác trùng với dữ liệu đã có. Tải lại rồi thử lại.",
    en: "This clashes with existing data. Reload and try again.",
  },
  STORAGE_UNAVAILABLE: {
    vi: "Kho lưu trữ tệp đang lỗi. Thử lại sau ít phút.",
    en: "File storage is failing. Try again in a few minutes.",
  },
  ACCOUNT_AI_WORK_PENDING: {
    vi: "AI vẫn đang xử lý dữ liệu của tài khoản này. Thử lại sau vài phút.",
    en: "An AI job for this account is still running. Try again in a few minutes.",
  },
  ACCOUNT_ERASURE_NOT_SELF_SERVICE: {
    vi: "Tài khoản nhân viên hoặc quản trị chỉ được xoá bởi quản trị viên.",
    en: "Staff and administrator accounts are removed by an administrator.",
  },
  ACCOUNT_CONFIRMATION_MISMATCH: {
    vi: "Nhập đúng email của tài khoản này để xác nhận.",
    en: "Type the email address of this account to confirm.",
  },
  AI_QUEUE_BUSY: {
    vi: "Hàng đợi AI đang đầy. Nội dung được giữ, hãy thử lại sau ít phút.",
    en: "The AI queue is full. Your draft is kept; please retry in a few minutes.",
  },

  // Thi và luyện tập
  ATTEMPT_IN_PROGRESS: {
    vi: "Đề này còn một lượt làm dở. Hãy làm tiếp hoặc kết thúc lượt đó trước.",
    en: "This exam has an unfinished attempt. Continue or end it first.",
  },
  ATTEMPT_NO_LONGER_ACTIVE: {
    vi: "Lượt làm này không còn mở để làm tiếp. Hãy bắt đầu lượt mới.",
    en: "This attempt can no longer be resumed. Start a new one.",
  },
  ATTEMPT_EXPIRED: {
    vi: "Lượt thi đã hết giờ hoặc đã đóng. Đáp án đã lưu trước đó vẫn được chấm.",
    en: "This attempt has run out of time or was closed. Answers saved before then are still marked.",
  },
  ATTEMPT_ALREADY_FINALIZED: {
    vi: "Lượt thi này đã được chốt. Mở trang kết quả để xem điểm.",
    en: "This attempt is already finalized. Open the result page to see the score.",
  },
  ATTEMPT_NOT_IN_PROGRESS: {
    vi: "Lượt thi này đã kết thúc. Mở trang kết quả để xem điểm.",
    en: "This attempt has ended. Open the result page to see the score.",
  },
  ATTEMPT_SUBMITTED_PER_SECTION: {
    vi: "Lượt thi này được nộp theo từng phần. Tải lại để làm theo từng phần.",
    en: "This attempt is handed in section by section. Reload to continue that way.",
  },
  DRAFT_SAVED_PER_SECTION: {
    vi: "Lượt thi này được lưu theo từng phần. Tải lại để làm theo từng phần.",
    en: "This attempt is saved section by section. Reload to continue that way.",
  },
  ATTEMPT_NOT_REPLACEABLE: {
    vi: "Lượt thi theo từng phần không thể bị thay bằng lượt mới.",
    en: "An attempt handed in section by section cannot be replaced.",
  },
  ATTEMPT_RESULT_NOT_READY: {
    vi: "Bài chưa chấm xong. Quay lại sau ít phút để xem kết quả.",
    en: "This attempt is not scored yet. Check back in a few minutes.",
  },
  ATTEMPT_DEADLINE_PASSED: {
    vi: "Lượt thi đã quá hạn nộp bài nên không mở thêm phần nào được nữa.",
    en: "This attempt is past its hand-in deadline, so no more sections can be opened.",
  },
  ATTEMPT_NOT_OPEN: {
    vi: "Lượt thi đã đóng nên các phần không thay đổi được nữa.",
    en: "This attempt is closed, so its sections can no longer change.",
  },
  GRADING_DAILY_LIMIT_REACHED: {
    vi: "Hôm nay bạn đã dùng hết lượt chấm AI cho bài Viết/Nói. Hãy quay lại vào ngày mai để mở phần này.",
    en: "Today's AI marking allowance is used up. Come back tomorrow to open this section.",
  },
  SECTION_OUT_OF_ORDER: {
    vi: "Chưa tới lượt phần này: Listening, Reading, Writing làm lần lượt, Speaking làm trước hoặc sau cả ba.",
    en: "This section is not up yet: Listening, Reading and Writing go in order, Speaking before or after all three.",
  },
  SECTION_TIME_UP: {
    vi: "Phần này đã hết giờ. Hệ thống tự nộp bản nháp đã lưu gần nhất.",
    en: "Time is up for this section. The last saved draft is handed in for you.",
  },
  SECTION_EXPIRED: {
    vi: "Phần này đã hết giờ. Hệ thống tự nộp bản nháp đã lưu gần nhất.",
    en: "Time is up for this section. The last saved draft is handed in for you.",
  },
  SECTION_NOT_OPEN: {
    vi: "Phần này đã được mở hoặc nộp ở nơi khác. Tải lại để xem trạng thái mới nhất.",
    en: "This section was already opened or handed in elsewhere. Reload to see where it stands.",
  },
  SECTION_NOT_OPENABLE: {
    vi: "Phần này đã được mở hoặc nộp ở nơi khác. Tải lại để xem trạng thái mới nhất.",
    en: "This section was already opened or handed in elsewhere. Reload to see where it stands.",
  },
  SECTION_NOT_SKIPPABLE: {
    vi: "Không bỏ qua được phần này: chỉ bỏ qua được phần Nói của bài đo trình độ khi chưa mở.",
    en: "This section cannot be skipped: only the unopened Speaking section of a level check can be.",
  },
  SECTION_GRADES_PENDING: {
    vi: "Phần này còn câu chưa chấm xong. Quay lại sau để xem điểm.",
    en: "Some answers in this section are still being marked. Check back later.",
  },
  RECORDING_MISSING: {
    vi: "Còn câu Nói chưa có bản ghi. Ghi âm và lưu câu trả lời trước khi nộp.",
    en: "A Speaking question has no recording yet. Record and save it before handing in.",
  },
  RECORDING_INVALID: {
    vi: "Bản ghi không hợp lệ (quá ngắn, quá dài hoặc sai định dạng). Hãy ghi âm lại.",
    en: "The recording is not valid (too short, too long or the wrong format). Record it again.",
  },
  QUESTION_NOT_SPOKEN: {
    vi: "Câu này không nhận bản ghi âm.",
    en: "This question does not take a recording.",
  },
  QUESTION_NOT_IN_EXAM: {
    vi: "Câu hỏi không thuộc lượt thi này. Tải lại trang rồi thử lại.",
    en: "That question is not part of this attempt. Reload and try again.",
  },
  TEXT_ANSWER_TOO_LONG: {
    vi: "Có câu trả lời dài quá giới hạn ký tự. Rút gọn rồi nộp lại.",
    en: "An answer is longer than allowed. Shorten it and submit again.",
  },
  TEXT_ANSWER_NOT_ACCEPTED: {
    vi: "Có câu chỉ nhận đáp án chọn, không nhận chữ gõ. Tải lại trang rồi thử lại.",
    en: "A question takes chosen options, not typed text. Reload and try again.",
  },
  TOO_MANY_SELECTED_OPTIONS: {
    vi: "Có câu được chọn nhiều đáp án hơn cho phép. Bỏ bớt rồi nộp lại.",
    en: "A question has more options chosen than allowed. Remove some and submit again.",
  },
  DUPLICATE_SELECTED_OPTION: {
    vi: "Bài nộp có đáp án bị lặp. Tải lại trang rồi thử lại.",
    en: "An option was sent twice. Reload and try again.",
  },
  DUPLICATE_QUESTION_ANSWER: {
    vi: "Bài nộp có câu bị gửi hai lần. Tải lại trang rồi thử lại.",
    en: "A question was sent twice. Reload and try again.",
  },
  OPTION_NOT_IN_QUESTION: {
    vi: "Có đáp án không thuộc câu hỏi (đề có thể vừa được cập nhật). Tải lại trang rồi thử lại.",
    en: "An option does not belong to its question (the paper may have changed). Reload and try again.",
  },
  RESPONSE_NOT_ACCEPTED_HERE: {
    vi: "Bài Viết/Nói được nộp theo từng phần của lượt thi, không nộp ở đây.",
    en: "Written and spoken answers are handed in with their section, not here.",
  },
  PRACTICE_NOT_AVAILABLE: {
    vi: "Đề xếp trình độ chỉ làm được trọn bài, không luyện từng phần.",
    en: "A placement or level test is taken in full, not practised by part.",
  },
  PRACTICE_PARTS_REQUIRED: {
    vi: "Chọn ít nhất một part để luyện.",
    en: "Choose at least one part to practise.",
  },
  PRACTICE_TIME_LIMIT_INVALID: {
    vi: "Thời gian luyện tập không hợp lệ. Chọn lại thời gian.",
    en: "That practice time limit is not allowed. Choose another.",
  },
  PART_NOT_IN_EXAM: {
    vi: "Part vừa chọn không còn thuộc đề này. Tải lại trang rồi chọn lại.",
    en: "A chosen part is no longer in this exam. Reload and choose again.",
  },
  PRACTICE_HAS_NO_QUESTIONS: {
    vi: "Các part vừa chọn chưa có câu hỏi nào. Chọn part khác.",
    en: "The chosen parts have no questions. Choose other parts.",
  },
  AUDIO_UPLOAD_INVALID: {
    vi: "File âm thanh không hợp lệ. Dùng WAV hoặc MP3 dung lượng cho phép.",
    en: "The audio file is not valid. Use a WAV or MP3 within the size limit.",
  },

  // Thiết lập ban đầu và mục tiêu
  ONBOARDING_TARGET_SCORE_REQUIRED: {
    vi: "Chọn điểm mục tiêu để hệ thống lập lộ trình học.",
    en: "Choose a target score so we can plan your roadmap.",
  },
  ONBOARDING_TARGET_LEVEL_REQUIRED: {
    vi: "Chọn trình độ muốn đạt để hệ thống lập lộ trình học.",
    en: "Choose a target level so we can plan your roadmap.",
  },
  TARGET_SCORE_NOT_ABOVE_CURRENT: {
    vi: "Điểm mục tiêu phải cao hơn điểm hiện tại. Bạn có thể tiếp tục tự luyện nếu đã đạt mục tiêu.",
    en: "The target must be above your current score. You can keep practising if your goal is already reached.",
  },
  TARGET_LEVEL_NOT_ABOVE_CURRENT: {
    vi: "Trình độ muốn đạt phải cao hơn trình độ hiện tại.",
    en: "The target level must be above your current level.",
  },
  DAILY_MINUTES_OUT_OF_RANGE: {
    vi: "Thời gian học mỗi ngày nằm trong khoảng 10 - 240 phút.",
    en: "Daily study time is between 10 and 240 minutes.",
  },
  CERTIFICATE_TARGET_NOT_APPLICABLE: {
    vi: "Bước này chỉ dành cho người học luyện chứng chỉ.",
    en: "This step is only for learners preparing for a certificate.",
  },
  PLACEMENT_NOT_AVAILABLE: {
    vi: "Bài kiểm tra xếp trình độ chưa mở. Hãy tự chọn một mức cho tới khi có.",
    en: "The placement test is not open yet. Pick a level yourself until it is.",
  },
  LEVEL_CHECK_NOT_AVAILABLE: {
    vi: "Bài kiểm tra xếp trình độ chưa mở. Hãy tự chọn một mức cho tới khi có.",
    en: "The level check is not open yet. Pick a level yourself until it is.",
  },
  TARGET_SCORE_NOT_APPLICABLE: {
    vi: "Chỉ người học luyện chứng chỉ mới đặt được mốc điểm.",
    en: "Only learners preparing for a certificate can set a target score.",
  },
  TARGET_LEVEL_NOT_APPLICABLE: {
    vi: "Người học luyện chứng chỉ đặt mục tiêu bằng điểm, không bằng trình độ.",
    en: "A certificate learner aims at a score, not a level.",
  },
  GOAL_SCORE_AND_LEVEL: {
    vi: "Chỉ chọn một loại mục tiêu: điểm chứng chỉ hoặc trình độ.",
    en: "Aim at a certificate score or at a level, not both.",
  },
  TARGET_SCORE_OUT_OF_RANGE: {
    vi: "Điểm mục tiêu không đúng thang điểm: IELTS từ 0 đến 9 (bước 0.5), TOEIC từ 10 đến 990 (bước 5).",
    en: "The target score is off the scale: IELTS 0 to 9 (steps of 0.5), TOEIC 10 to 990 (steps of 5).",
  },
  CURRENT_SCORE_OUT_OF_RANGE: {
    vi: "Điểm hiện tại không đúng thang điểm: IELTS từ 0 đến 9 (bước 0.5), TOEIC từ 10 đến 990 (bước 5).",
    en: "The current score is off the scale: IELTS 0 to 9 (steps of 0.5), TOEIC 10 to 990 (steps of 5).",
  },
  ONBOARDING_LEVEL_REQUIRED: {
    vi: "Cần chọn trình độ hiện tại trước đã.",
    en: "Pick your current level first.",
  },
  ONBOARDING_PURPOSE_REQUIRED: {
    vi: "Cần chọn ít nhất một mục đích học.",
    en: "Pick at least one learning goal.",
  },
  PRIMARY_PURPOSE_REQUIRED: {
    vi: "Chọn mục đích học quan trọng nhất.",
    en: "Choose which learning goal comes first.",
  },
  PRIMARY_PURPOSE_NOT_SELECTED: {
    vi: "Mục đích quan trọng nhất phải nằm trong các mục đích đã chọn.",
    en: "The goal that comes first must be one of those chosen.",
  },
  ONBOARDING_CERTIFICATE_TARGET_REQUIRED: {
    vi: "Cần chọn chứng chỉ bạn đang nhắm tới.",
    en: "Pick the certificate you are aiming for.",
  },

  // Lộ trình
  MILESTONE_SITTING_ALREADY_USED: {
    vi: "Lượt thi này đã dùng để vượt mốc trước. Hãy làm lượt thi mới cho mốc hiện tại.",
    en: "This sitting already passed an earlier milestone. Take a new test for the current milestone.",
  },
  ROADMAP_SCORE_CONFIGURATION_REQUIRED: {
    vi: "Chưa có bảng quy đổi TOEIC đã kiểm duyệt để tạo mốc lộ trình. Bạn có thể tự luyện trong thư viện trong lúc chờ quản trị viên hoàn tất cấu hình.",
    en: "A reviewed TOEIC conversion table is needed for roadmap milestones. You can keep practising while the administrator finishes configuration.",
  },
  ROADMAP_LEVEL_UNKNOWN: {
    vi: "Hệ thống chưa biết trình độ hiện tại của bạn. Hãy hoàn tất bước trình độ trong phần thiết lập.",
    en: "Your current level is not known yet. Finish the level step of your setup first.",
  },
  ROADMAP_GOAL_INCOMPLETE: {
    vi: "Bạn chưa đặt mục tiêu (điểm chứng chỉ hoặc trình độ muốn đạt). Hãy cập nhật mục tiêu trước.",
    en: "Set your goal (a certificate score or a target level) first.",
  },
  ROADMAP_NO_CONTENT: {
    vi: "Chưa đủ bài học đã xuất bản để lập lộ trình cho mục tiêu này. Vui lòng thử lại sau.",
    en: "There is not enough published content to plan this goal yet. Try again later.",
  },
  ROADMAP_DAILY_LIMIT: {
    vi: "Lộ trình đã được tạo lại nhiều lần hôm nay. Vui lòng thử lại vào ngày mai.",
    en: "The roadmap was rebuilt too often today. Try again tomorrow.",
  },
  ROADMAP_GENERATING: {
    vi: "Lộ trình của bạn đang được tạo.",
    en: "Your roadmap is still being made.",
  },
  LEVEL_CHECK_NOT_FOR_CERTIFICATE: {
    vi: "Bài đo trình độ dành cho người học không luyện chứng chỉ. Trình độ của bạn được ghi từ đề thi của chứng chỉ.",
    en: "The level test is for learners without a certificate goal. Your level is recorded from your certificate test.",
  },
  ROADMAP_ADJUSTMENT_IN_PROGRESS: {
    vi: "Lộ trình đang được điều chỉnh. Đợi một lát rồi tải lại.",
    en: "The roadmap is already being adjusted. Wait a moment, then reload.",
  },
  ROADMAP_NOT_ACTIVE: {
    vi: "Lộ trình này không còn hoạt động. Tải lại để xem lộ trình hiện tại.",
    en: "This roadmap is no longer active. Reload to see the current one.",
  },
  ROADMAP_NOT_ADJUSTABLE: {
    vi: "Chỉ lộ trình đang hoạt động mới điều chỉnh được. Tải lại để xem trạng thái mới nhất.",
    en: "Only an active roadmap can be changed. Reload to see where it stands.",
  },
  ROADMAP_CLOSED: {
    vi: "Lộ trình này đã kết thúc nên không thay đổi được nữa.",
    en: "This roadmap is finished and can no longer change.",
  },
  ROADMAP_NOT_FAILED: {
    vi: "Lộ trình này không bị lỗi nên không cần tạo lại. Tải lại để xem trạng thái mới nhất.",
    en: "This roadmap did not fail, so there is nothing to retry. Reload to see where it stands.",
  },
  ROADMAP_NOT_GENERATING: {
    vi: "Lộ trình đã được tạo xong. Tải lại để xem.",
    en: "The roadmap is already made. Reload to see it.",
  },
  ROADMAP_RESULT_STALE: {
    vi: "Yêu cầu này đã được thay bằng yêu cầu mới hơn. Tải lại để xem lộ trình hiện tại.",
    en: "This request was replaced by a newer one. Reload to see the current roadmap.",
  },
  ROADMAP_FINAL_MILESTONE_PENDING: {
    vi: "Lộ trình chỉ hoàn thành khi bạn vượt mốc cuối.",
    en: "The roadmap completes only once its last milestone is passed.",
  },
  ROADMAP_MILESTONE_NOT_PASSED: {
    vi: "Chặng này chỉ hoàn thành khi bạn vượt mốc của nó.",
    en: "A stage is passed only by its milestone.",
  },
  ROADMAP_STAGE_NOT_CURRENT: {
    vi: "Chỉ hoàn thành được chặng hiện tại.",
    en: "Only the current stage can be passed.",
  },
  ROADMAP_STAGE_NOT_LOCKED: {
    vi: "Chặng này đã mở rồi. Tải lại để xem trạng thái mới nhất.",
    en: "This stage is already open. Reload to see where it stands.",
  },
  ROADMAP_STAGE_PASSED: {
    vi: "Chặng này đã hoàn thành nên không thay được nữa.",
    en: "A passed stage cannot be replaced.",
  },
  ROADMAP_TARGET_NOT_ABOVE_START: {
    vi: "Trình độ mục tiêu phải cao hơn trình độ bắt đầu.",
    en: "The target level must be above the starting level.",
  },
  GOAL_TARGET_DATE_NOT_FUTURE: {
    vi: "Ngày mục tiêu phải sau hôm nay.",
    en: "The target date must be after today.",
  },
  ROADMAP_TARGET_DATE_PASSED: {
    vi: "Ngày mục tiêu đã qua. Hãy đặt ngày mới cho mục tiêu để lập lại lộ trình.",
    en: "Your goal's target date has passed. Set a new date to plan the roadmap again.",
  },
  ROADMAP_AI_DISABLED: {
    vi: "Tính năng lập lộ trình đang tạm tắt. Bạn vẫn có thể tự luyện trong thư viện.",
    en: "Roadmap planning is turned off for now. You can keep practising in the library.",
  },
  ROADMAP_TARGET_ALREADY_REACHED: {
    vi: "Mục tiêu mới phải cao hơn trình độ bạn đã vượt qua.",
    en: "The new target must be above a level you have already passed.",
  },
  MILESTONE_NOT_CURRENT: {
    vi: "Chỉ làm được mốc của chặng hiện tại.",
    en: "Only the current stage's milestone can be taken.",
  },
  MILESTONE_ALREADY_PASSED: {
    vi: "Bạn đã vượt mốc này rồi.",
    en: "This milestone is already passed.",
  },
  MILESTONE_RESULT_RECORDED: {
    vi: "Kết quả lượt thi này đã được ghi nhận rồi.",
    en: "That sitting is already recorded.",
  },
  MILESTONE_RESULT_NOT_SCORED: {
    vi: "Chỉ lượt thi trọn đề đã chấm xong mới được tính cho mốc này.",
    en: "Only a finished, scored sitting of the whole paper counts.",
  },
  MILESTONE_SITTING_TOO_OLD: {
    vi: "Chỉ lượt thi làm từ khi bắt đầu chặng này mới được tính. Hãy làm lượt mới.",
    en: "Only a sitting taken since this stage began counts. Take a new one.",
  },
  MILESTONE_WRONG_EXAM: {
    vi: "Lượt thi này là của đề khác, không tính cho mốc hiện tại.",
    en: "That sitting is of a different paper.",
  },
  MILESTONE_KIND_MISMATCH: {
    vi: "Mốc này không được vượt theo cách đó.",
    en: "This milestone is not passed that way.",
  },

  // Gia sư AI
  TUTOR_MEMORY_DISABLED: {
    vi: "Dùng phần Ghi nhớ cuộc trò chuyện để tạo bản tổng kết mới khi tính năng khả dụng.",
    en: "Use the conversation memory controls to create a new summary when available.",
  },
  TUTOR_MEMORY_ACTION: {
    vi: "Dùng phần Ghi nhớ cuộc trò chuyện để tạo bản tổng kết mới khi tính năng khả dụng.",
    en: "Use the conversation memory controls to create a new summary when available.",
  },
  TUTOR_MEMORY_CURRENT: {
    vi: "Chưa có thêm tin nhắn hoàn tất để tổng kết.",
    en: "There are no new completed messages to summarize.",
  },
  TUTOR_CONTEXT_NOT_READY: {
    vi: "Bài này chưa có kết quả chấm. Hãy hoàn tất và chấm bài trước khi nhờ Tutor giải thích.",
    en: "This work has not been assessed. Finish and grade it before asking Tutor for feedback.",
  },
  TUTOR_CONTEXT_CHANGE: {
    vi: "Hãy mở cuộc trò chuyện mới khi đổi bài hoặc câu hỏi ngữ cảnh.",
    en: "Start a new conversation for a different submission or question.",
  },
  TUTOR_REQUEST_REMOVED: {
    vi: "Cuộc trò chuyện này đã được xóa. Hãy bắt đầu câu hỏi mới.",
    en: "This conversation was deleted. Start a new question.",
  },
  TUTOR_DAILY_LIMIT_REACHED: {
    vi: "Bạn đã dùng hết lượt AI hôm nay. Lượt dùng chung với Viết và Nói.",
    en: "Today's shared AI allowance has been reached.",
  },
  TUTOR_RATE_LIMIT: {
    vi: "Bạn hỏi hơi nhanh. Vui lòng đợi một phút.",
    en: "Please wait a minute before asking again.",
  },
  TUTOR_REPLY_PENDING: {
    vi: "Câu trước vẫn đang xử lý. Mở lại để nhận kết quả hoặc dừng câu đó.",
    en: "The previous reply is still being processed. Reopen it or stop it first.",
  },
  TUTOR_CONVERSATION_ARCHIVED: {
    vi: "Khôi phục cuộc trò chuyện trước khi hỏi tiếp.",
    en: "Restore this conversation before continuing.",
  },
  TUTOR_DISABLED: {
    vi: "Gia sư đang tạm ngừng. Bản nháp của bạn vẫn được giữ.",
    en: "The tutor is temporarily unavailable. Your draft is kept.",
  },
  TUTOR_MODE_DISABLED: {
    vi: "Chế độ học này đang tạm ngừng. Chọn chế độ khác hoặc thử lại sau.",
    en: "This learning mode is temporarily unavailable. Choose another or try later.",
  },
  TUTOR_VOICE_DISABLED: {
    vi: "Nhập bằng giọng nói đang tạm ngừng. Hãy gõ câu hỏi.",
    en: "Voice input is unavailable. Type your question instead.",
  },
  TUTOR_RETRY_LIMIT: {
    vi: "Đã đạt giới hạn thử lại. Hãy bắt đầu một câu hỏi mới.",
    en: "The retry limit has been reached. Start a new question.",
  },
  TUTOR_REPLY_HAS_FOLLOWUPS: {
    vi: "Câu trả lời này đã có lượt tiếp theo. Hãy mở cuộc mới để giữ đúng ngữ cảnh.",
    en: "This reply already has follow-ups. Start a new conversation to preserve context.",
  },
  TUTOR_REPLY_NOT_RETRYABLE: {
    vi: "Câu trả lời này không tạo lại được.",
    en: "This reply cannot be restarted.",
  },
  TUTOR_HISTORY_LIMIT: {
    vi: "Cuộc trò chuyện đã quá dài. Hãy mở cuộc trò chuyện mới.",
    en: "This conversation is too long. Start a new one.",
  },
  TUTOR_HISTORY_UNAVAILABLE: {
    vi: "Đợi câu trả lời hiện tại xong rồi thử lại.",
    en: "Wait for this reply to finish, then try again.",
  },
  TUTOR_STREAM_LIMIT: {
    vi: "Bạn đang mở gia sư ở quá nhiều tab hoặc thiết bị. Đóng bớt rồi thử lại.",
    en: "The tutor is open in too many tabs or devices. Close one and try again.",
  },
  TUTOR_AUDIO_BUSY: {
    vi: "Bản ghi trước vẫn đang được xử lý. Thử lại sau giây lát.",
    en: "Your previous recording is still being handled. Try again shortly.",
  },
  TUTOR_AUDIO_INVALID: {
    vi: "Bản ghi không hợp lệ. Hãy ghi âm từ 1 đến 60 giây.",
    en: "The recording is not valid. Record between 1 and 60 seconds.",
  },
  TUTOR_AUDIO_TOO_LARGE: {
    vi: "Bản ghi quá dài. Ghi tối đa một phút.",
    en: "The recording is too long. Record at most one minute.",
  },
  TUTOR_AUDIO_LOCALE: {
    vi: "Chọn tiếng Anh hoặc tiếng Việt cho bản ghi.",
    en: "Choose English or Vietnamese for the recording.",
  },
  TUTOR_MESSAGE_EMPTY: {
    vi: "Nhập câu hỏi trước khi gửi.",
    en: "Type a question before sending.",
  },
  TUTOR_CONTEXT_TOO_LARGE: {
    vi: "Câu hỏi hoặc ngữ cảnh quá dài. Hãy rút gọn.",
    en: "This question or its context is too long. Shorten it.",
  },
  TUTOR_MODE_INVALID: {
    vi: "Chọn một chế độ học được hỗ trợ.",
    en: "Choose a supported learning mode.",
  },
  TUTOR_TITLE_INVALID: {
    vi: "Tên cuộc trò chuyện cần từ 1 đến 200 ký tự.",
    en: "Use a title between 1 and 200 characters.",
  },
  TUTOR_MESSAGE_NOT_REPORTABLE: {
    vi: "Chỉ báo cáo được câu trả lời của gia sư.",
    en: "Only the tutor's own answers can be reported.",
  },
  TUTOR_MESSAGE_NOT_ANSWERED: {
    vi: "Lượt này chưa có câu trả lời để báo cáo.",
    en: "There is no answer here to report yet.",
  },
  TUTOR_MESSAGE_NOT_PENDING: {
    vi: "Câu trả lời này đã xong hoặc đã dừng. Tải lại để xem.",
    en: "This reply has already finished or stopped. Reload to see it.",
  },
  TUTOR_REQUEST_CONFLICT: {
    vi: "Yêu cầu này trùng với một yêu cầu khác. Tải lại rồi thử lại.",
    en: "This request clashes with another one. Reload and try again.",
  },
  TUTOR_REPLY_EMPTY: {
    vi: "Gia sư chưa trả lời được câu này. Hãy hỏi lại.",
    en: "The tutor returned nothing for this one. Ask again.",
  },
  TUTOR_REPLY_UNREADABLE: {
    vi: "Gia sư chưa trả lời được câu này. Hãy hỏi lại.",
    en: "The tutor returned nothing for this one. Ask again.",
  },

  // Bạn bè, thẻ cá nhân, blog, chép chính tả, hồ sơ
  ALREADY_FRIENDS: {
    vi: "Hai bạn đã là bạn bè.",
    en: "You are already friends.",
  },
  FRIEND_REQUEST_NOT_PENDING: {
    vi: "Lời mời này đã được trả lời. Tải lại để xem trạng thái mới nhất.",
    en: "This request has already been answered. Reload to see where it stands.",
  },
  FRIENDSHIP_NOT_ACCEPTED: {
    vi: "Hai bạn chưa là bạn bè.",
    en: "You are not friends yet.",
  },
  FRIENDSHIP_SELF: {
    vi: "Bạn không thể kết bạn với chính mình.",
    en: "You cannot befriend yourself.",
  },
  FLASHCARD_SET_VISIBILITY_REQUIRED: {
    vi: "Chọn ai được xem bộ thẻ này.",
    en: "Choose who can see this set.",
  },
  FLASHCARD_SET_FRIENDS_NOT_ALLOWED: {
    vi: "Chỉ chọn bạn bè khi bộ thẻ được chia sẻ cho bạn bè chọn lọc.",
    en: "Friends can only be chosen for a set shared with selected friends.",
  },
  FLASHCARD_SET_NOT_PERSONAL: {
    vi: "Bộ thẻ này không phải bộ thẻ của bạn.",
    en: "This is not one of your own sets.",
  },
  BLOG_POST_NOT_EDITABLE: {
    vi: "Bài viết đã bị ẩn hoặc gỡ nên không sửa được.",
    en: "A hidden or removed post cannot be edited.",
  },
  BLOG_POST_MODERATED: {
    vi: "Bài viết đã bị ẩn hoặc gỡ nên không xoá được.",
    en: "A hidden or removed post cannot be deleted.",
  },
  BLOG_POST_NOT_OPEN: {
    vi: "Bài viết đã bị ẩn hoặc gỡ.",
    en: "This post has been hidden or removed.",
  },
  BLOG_COMMENT_NOT_EDITABLE: {
    vi: "Bình luận đã bị ẩn hoặc gỡ nên không sửa được.",
    en: "A hidden or removed comment cannot be edited.",
  },
  BLOG_COMMENT_MODERATED: {
    vi: "Bình luận đã bị ẩn hoặc gỡ nên không xoá được.",
    en: "A hidden or removed comment cannot be deleted.",
  },
  BLOG_REPORT_OWN_CONTENT: {
    vi: "Bạn không thể báo cáo nội dung của chính mình.",
    en: "You cannot report your own content.",
  },
  BLOG_REPORT_CLOSED: {
    vi: "Báo cáo này đã được xử lý. Tải lại để xem trạng thái mới nhất.",
    en: "This report has already been closed. Reload to see where it stands.",
  },
  BLOG_REPORT_DETAIL_TOO_LONG: {
    vi: "Ghi chú báo cáo quá dài. Hãy rút gọn.",
    en: "The report note is too long. Shorten it.",
  },
  BLOG_IMAGE_TYPE_NOT_ALLOWED: {
    vi: "Ảnh phải là JPEG, PNG hoặc WebP.",
    en: "Images must be JPEG, PNG or WebP.",
  },
  BLOG_IMAGE_NOT_UPLOADED: {
    vi: "Có ảnh chưa tải lên xong. Đợi ảnh tải xong rồi đăng lại.",
    en: "An image has not finished uploading. Wait for it, then post again.",
  },
  DICTATION_SUBMISSION_ID_REUSED: {
    vi: "Câu trả lời này đã được gửi với nội dung khác. Tải lại trang rồi làm lại câu đó.",
    en: "This answer was already sent with different content. Reload and redo that sentence.",
  },
  IMAGE_TOO_LARGE: {
    vi: "Ảnh quá lớn (tối đa 5 MB).",
    en: "The image is too large (5 MB at most).",
  },
  IMAGE_TYPE_NOT_SUPPORTED: {
    vi: "Chỉ nhận ảnh PNG, JPEG hoặc WebP.",
    en: "Only PNG, JPEG and WebP images are accepted.",
  },
  IMAGE_CONTENT_MISMATCH: {
    vi: "File ảnh không đúng định dạng của nó. Chọn ảnh khác.",
    en: "The file is not the image it claims to be. Choose another.",
  },
  IMAGE_UNREADABLE: {
    vi: "Không đọc được ảnh này. Chọn ảnh khác.",
    en: "The image could not be read. Choose another.",
  },
  IMAGE_REQUIRED: {
    vi: "Chưa có ảnh nào được tải lên.",
    en: "No image was uploaded.",
  },
  AVATAR_PRESET_UNKNOWN: {
    vi: "Ảnh này không còn trong danh sách. Tải lại rồi chọn ảnh khác.",
    en: "That picture is no longer offered. Reload and choose another.",
  },
  SEARCH_TERM_TOO_SHORT: {
    vi: "Nhập thêm vài ký tự để tìm.",
    en: "Type a few more characters to search.",
  },
  SEARCH_TOO_LONG: {
    vi: "Từ khoá tìm kiếm tối đa 200 ký tự.",
    en: "Search is at most 200 characters.",
  },
  SUPPORT_IMAGE_MISSING: {
    vi: "Tải ảnh chụp màn hình lên trước khi gửi.",
    en: "Upload the screenshot before submitting.",
  },
  SUPPORT_INVALID_IMAGE: {
    vi: "Ảnh phải là PNG, JPEG hoặc WebP, tối đa 5 MB.",
    en: "Use a PNG, JPEG or WebP image of at most 5 MB.",
  },
  SUPPORT_INVALID_TEXT: {
    vi: "Nội dung không được để trống và phải trong giới hạn độ dài.",
    en: "Text is required and must be within the length limit.",
  },
  ROLE_CHANGE_INVALID: {
    vi: "Vai trò này không đổi được theo cách đó.",
    en: "That role change is not allowed.",
  },
  SELF_ROLE_CHANGE_NOT_ALLOWED: {
    vi: "Nhờ một quản trị viên khác đổi vai trò của bạn.",
    en: "Ask another administrator to change your role.",
  },
  USER_ROLE_CHANGED: {
    vi: "Vai trò vừa được thay đổi. Tải lại danh sách rồi thử lại.",
    en: "This role just changed. Reload the list and try again.",
  },
};

/** Lời theo loại lỗi HTTP, khi mã của backend không có lời riêng. */
const KIND_MESSAGES: Record<ApiErrorKind, Words> = {
  BAD_USER_INPUT: {
    vi: "Dữ liệu chưa hợp lệ. Vui lòng kiểm tra lại.",
    en: "Some details are invalid. Please check them.",
  },
  UNAUTHENTICATED: {
    vi: "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.",
    en: "Your session has expired. Please sign in again.",
  },
  FORBIDDEN: {
    vi: "Bạn không có quyền thực hiện thao tác này.",
    en: "You are not allowed to do this.",
  },
  NOT_FOUND: {
    vi: "Không tìm thấy nội dung này. Có thể nó đã bị xoá.",
    en: "This could not be found. It may have been removed.",
  },
  CONFLICT: {
    vi: "Thao tác không thực hiện được ở trạng thái hiện tại. Tải lại để xem trạng thái mới nhất.",
    en: "This cannot be done right now. Reload to see where things stand.",
  },
  TOO_MANY_REQUESTS: {
    vi: "Bạn thao tác quá nhanh. Vui lòng thử lại sau ít phút.",
    en: "Too many requests. Please try again in a few minutes.",
  },
  BACKEND_UNAVAILABLE: {
    vi: "Máy chủ đang khởi động hoặc bận. Vui lòng thử lại sau giây lát.",
    en: "The server is starting or busy. Please try again shortly.",
  },
  INTERNAL_SERVER_ERROR: {
    vi: "Máy chủ gặp lỗi khi xử lý. Vui lòng thử lại sau.",
    en: "The server hit an error. Please try again later.",
  },
};

/** Request không nhận được phản hồi nào: mất mạng, quá thời gian. */
export const OFFLINE_MESSAGE: Words = {
  vi: "Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại.",
  en: "Could not reach the server. Check the connection and try again.",
};

/** Server đã trả lời (dù là lỗi). Chỉ khi không có câu trả lời mới nên nhắc tới mạng. */
export function reachedServer(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

/**
 * Lời cho một request thất bại: bảng riêng của màn (`known`) trước, rồi bảng
 * chung theo mã, rồi theo loại lỗi HTTP. Chỉ request không có phản hồi mới nhận
 * `offline` (mặc định nhắc kiểm tra mạng).
 */
export function requestErrorWords(
  error: unknown,
  known: Record<string, Words> = {},
  offline: Words = OFFLINE_MESSAGE,
): Words {
  if (!(error instanceof ApiError)) return offline;
  return (
    known[error.code] ??
    BACKEND_ERROR_MESSAGES[error.code] ??
    KIND_MESSAGES[error.kind]
  );
}
