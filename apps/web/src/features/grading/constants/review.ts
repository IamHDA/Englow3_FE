import type { Grading } from "@englow3/api";

export const REVIEWABLE_STATUS: Grading["status"] = "NEEDS_REVIEW";
export const COMPLETED_STATUS: Grading["status"] = "COMPLETED";
export const GRADING_REVIEW_COPY = {
  vi: {
    back: "Hàng chờ chấm",
    title: "Chấm bài",
    prompt: "Đề bài",
    reference: "Hướng dẫn chấm & bài mẫu",
    answer: "Bài làm của học viên",
    words: "từ",
    recording: "Bản ghi âm",
    noAnswer: "Chưa có nội dung bài làm.",
    noAudio: "Chưa có bản ghi âm để nghe. Bản chép lời chỉ là tài liệu hỗ trợ.",
    transcript: "Bản chép lời đã kiểm tra",
    transcriptHint: "Đối chiếu với bản ghi âm khi chỉnh sửa.",
    rubric: "Đánh giá theo tiêu chí",
    scored: "{count}/{total} đã có điểm",
    score: "Điểm tiêu chí",
    feedback: "Nhận xét có dẫn chứng",
    required: "Vui lòng nhập nội dung.",
    scoreError: "Điểm từ 0–9, theo bước 0,5.",
    summary: "Nhận xét tổng quát",
    summaryHint: "Tóm tắt điểm mạnh và phần cần luyện thêm.",
    note: "Lý do / ghi chú đánh giá",
    notePlaceholder: "Nhập ghi chú trước khi hoàn tất…",
    provisional: "Trung bình tiêu chí",
    estimateHint: "Điểm chính thức được hệ thống tính khi hoàn tất.",
    dirty: "Có thay đổi chưa hoàn tất",
    draft: "Điểm và nhận xét đang ở bản nháp",
    close: "Đóng",
    finish: "Hoàn tất đánh giá",
    correct: "Lưu phiên bản sửa điểm",
    readOnly: "Bài này hiện chỉ được xem.",
    mine: "Bạn đang nhận chấm",
    assigned: "Đã phân công cho giáo viên khác",
    unassigned: "Chưa phân công",
    assign: "Phân công",
    claim: "Nhận bài để chấm",
    assignmentTitle: "Phân công người chấm",
    teacher: "Giáo viên",
    apply: "Áp dụng phân công",
    cancel: "Huỷ",
    assignmentNote: "Nhận bài để chấm",
    assignmentError:
      "Chưa phân công được. Thử tải lại danh sách giáo viên hoặc mở lại bài.",
    assignmentChanged:
      "Bài đã thay đổi. Đóng và mở lại bài để kiểm tra phiên bản và người chấm mới nhất.",
    assignmentDirty:
      "Bạn có thay đổi chưa hoàn tất. Tiếp tục phân công và mở lại phiên bản mới?",
    reviewersError: "Không tải được danh sách giáo viên.",
    retry: "Thử lại",
    validation:
      "Nhập nhận xét, lý do và đủ bốn tiêu chí với điểm 0–9 theo bước 0,5.",
    conflict:
      "Bài hoặc điểm đã thay đổi. Giữ lại nhận xét rồi mở lại phiên bản mới.",
    saveError:
      "Không lưu được đánh giá. Nội dung bạn nhập được giữ lại để thử lại.",
    aiDraft:
      "AI đã chấm nháp {overall}/9. Điểm và nhận xét bên dưới được điền sẵn từ bản nháp. Hãy đọc bài, chỉnh nếu cần và nhập lý do rồi hoàn tất; người học chỉ thấy điểm sau khi bạn hoàn tất.",
    askAi: "Nhờ AI chấm nháp",
    askAiHint:
      "AI sẽ chấm nháp bài này trong khoảng một phút; bạn vẫn là người chốt điểm.",
    aiWaiting: "AI đang chấm nháp… thường mất khoảng một phút.",
    aiFailed:
      "AI chưa chấm nháp được bài này. Bạn có thể thử lại sau hoặc tự chấm.",
    aiUnavailable: "AI đang tắt, bạn không thể nhờ AI lúc này.",
    aiLimit: "Bạn đã dùng hết lượt AI hôm nay.",
    aiDraftArrived:
      "AI đã chấm nháp {overall}/9 và điền sẵn vào bên dưới. Nếu bạn đã chỉnh sửa trước đó, bấm “Dùng bản nháp AI” để điền lại.",
    useAiDraft: "Dùng bản nháp AI",
    restored: "Đã khôi phục phần nhận xét chưa lưu trên thiết bị.",
    storageError: "Chưa lưu được bản nháp trên thiết bị.",
  },
  en: {
    back: "Grading queue",
    title: "Review",
    prompt: "Prompt",
    reference: "Rubric notes & sample answer",
    answer: "Learner's answer",
    words: "words",
    recording: "Recording",
    noAnswer: "No answer content is available.",
    noAudio:
      "No recording is available. The transcript is only a supporting reference.",
    transcript: "Checked transcript",
    transcriptHint: "Compare with the recording when editing.",
    rubric: "Review by criterion",
    scored: "{count}/{total} scored",
    score: "Criterion score",
    feedback: "Feedback with evidence",
    required: "This field is required.",
    scoreError: "Use a score from 0–9 in steps of 0.5.",
    summary: "Overall feedback",
    summaryHint: "Summarise strengths and what to practise next.",
    note: "Review reason / note",
    notePlaceholder: "Enter a note before completing the review…",
    provisional: "Criteria average",
    estimateHint: "The final band is calculated when the review is completed.",
    dirty: "You have unfinished changes",
    draft: "Scores and feedback are in draft",
    close: "Close",
    finish: "Complete review",
    correct: "Save score correction",
    readOnly: "This submission is currently read-only.",
    mine: "Assigned to you",
    assigned: "Assigned to another teacher",
    unassigned: "Not assigned",
    assign: "Assign",
    claim: "Claim submission",
    assignmentTitle: "Assign reviewer",
    teacher: "Teacher",
    apply: "Apply assignment",
    cancel: "Cancel",
    assignmentNote: "Claim submission for review",
    assignmentError:
      "Could not assign this submission. Retry the teacher list or reopen the submission.",
    assignmentChanged:
      "The submission changed. Close and reopen it to check the latest revision and reviewer.",
    assignmentDirty:
      "You have unfinished changes. Continue assigning and reopen the new revision?",
    reviewersError: "Could not load the teacher list.",
    retry: "Retry",
    validation:
      "Enter feedback, a reason and all four scores from 0–9 in steps of 0.5.",
    conflict:
      "The submission or score changed. Keep your feedback and reopen the latest revision.",
    saveError:
      "Could not save the review. Your input is kept so you can retry.",
    aiDraft:
      "The AI drafted a mark of {overall}/9. The scores and feedback below are pre-filled from that draft. Read the answer, adjust if needed and enter a reason before completing; the learner sees no mark until you complete the review.",
    askAi: "Ask the AI for a draft",
    askAiHint:
      "The AI drafts a mark for this submission in about a minute; you still decide the final mark.",
    aiWaiting: "The AI is drafting… this usually takes about a minute.",
    aiFailed:
      "The AI could not draft this submission. Try again later or mark it yourself.",
    aiUnavailable: "The AI is switched off, so you cannot ask it right now.",
    aiLimit: "You have used up today's AI allowance.",
    aiDraftArrived:
      "The AI drafted a mark of {overall}/9 and filled it in below. If you had already edited the form, press “Use the AI draft” to fill it in again.",
    useAiDraft: "Use the AI draft",
    restored: "Recovered your unfinished feedback from this device.",
    storageError: "Could not save a local draft on this device.",
  },
} as const;

export const GRADING_CRITERION_EN: Record<string, string> = {
  TASK_RESPONSE: "Task response",
  COHERENCE_COHESION: "Coherence and cohesion",
  LEXICAL_RESOURCE: "Lexical resource",
  GRAMMATICAL_RANGE: "Grammatical range and accuracy",
  FLUENCY_COHERENCE: "Fluency and coherence",
  PRONUNCIATION: "Pronunciation",
};
