/**
 * Limits of a learner's own set and card. They mirror the backend's request
 * validation (SavePersonalSetRequest, PersonalCardRequest), which is what
 * actually enforces them; here they only stop a form being sent to be refused.
 */
export const PERSONAL_SET_LIMITS = {
  name: 200,
  description: 2000,
  topic: 60,
  cards: 500,
  friends: 200,
} as const;

export const PERSONAL_CARD_LIMITS = {
  lemma: 120,
  definitionVi: 2000,
  partOfSpeech: 20,
  ipaUs: 120,
  definitionEn: 2000,
  exampleSentence: 1000,
  exampleTranslationVi: 1000,
  mnemonicTipVi: 1000,
} as const;

/** CEFR bands a set may target; empty means "mixed levels". */
export const CEFR_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;

/**
 * How many friends the picker loads. The BFF caps a page at 100, which is
 * also the most a picker list stays usable at.
 */
export const FRIEND_PICKER_PAGE_SIZE = 100;

/**
 * What to tell a learner when the backend refuses a save, by its code
 * (`extensions.backendCode`). A code not listed gets the generic message.
 */
export const PERSONAL_SET_REFUSALS: Record<string, { vi: string; en: string }> =
  {
    FLASHCARD_SHARE_NOT_FRIEND: {
      vi: "Có người trong danh sách không còn là bạn bè của bạn. Tải lại trang rồi chọn lại.",
      en: "Someone on the list is no longer your friend. Reload and choose again.",
    },
    FLASHCARD_SET_NO_FRIENDS_SELECTED: {
      vi: "Chọn ít nhất một người bạn được xem bộ thẻ này.",
      en: "Choose at least one friend who can see this set.",
    },
    CONTENT_CHANGED: {
      vi: "Bộ thẻ vừa được sửa ở nơi khác. Tải lại trang để xem bản mới nhất.",
      en: "This set was just changed elsewhere. Reload to see the latest version.",
    },
    CONCURRENT_UPDATE: {
      vi: "Bộ thẻ vừa được sửa ở nơi khác. Tải lại trang để xem bản mới nhất.",
      en: "This set was just changed elsewhere. Reload to see the latest version.",
    },
    FLASHCARD_SET_NOT_FOUND: {
      vi: "Không tìm thấy bộ thẻ này, có thể nó đã bị xóa.",
      en: "This set could not be found; it may have been deleted.",
    },
    FLASHCARD_NOT_FOUND: {
      vi: "Không tìm thấy thẻ này, có thể nó đã bị xóa.",
      en: "This card could not be found; it may have been deleted.",
    },
  };
