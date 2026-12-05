/** Quiz categories: a fixed list on the backend, as the web's shared/constants/contentCategories. */
export const QUIZ_CATEGORY_OPTIONS = [
  { value: "GRAMMAR", label: "Ngữ pháp" },
  { value: "VOCABULARY", label: "Từ vựng" },
  { value: "READING", label: "Đọc hiểu" },
  { value: "MIXED", label: "Tổng hợp" },
] as const;
