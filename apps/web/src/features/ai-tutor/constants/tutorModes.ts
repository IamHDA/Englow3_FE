/** How the learner wants the tutor to help. The values are the backend's own `mode` names. */
export const TutorMode = {
  GENERAL: "GENERAL",
  CORRECTION: "CORRECTION",
  CONVERSATION: "CONVERSATION",
  PRACTICE: "PRACTICE",
} as const;
export type TutorMode = (typeof TutorMode)[keyof typeof TutorMode];

type TutorModeOption = {
  value: TutorMode;
  label: { vi: string; en: string };
};

/** The modes in the order a learner is offered them. */
export const TUTOR_MODES: readonly TutorModeOption[] = [
  {
    value: TutorMode.GENERAL,
    label: { vi: "Hỏi và giải thích", en: "Ask and explain" },
  },
  {
    value: TutorMode.CORRECTION,
    label: { vi: "Sửa câu / đoạn văn", en: "Correct my writing" },
  },
  {
    value: TutorMode.CONVERSATION,
    label: { vi: "Luyện hội thoại", en: "Conversation practice" },
  },
  {
    value: TutorMode.PRACTICE,
    label: { vi: "Bài tập ngắn", en: "Quick practice" },
  },
];
