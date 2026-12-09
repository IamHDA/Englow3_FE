import type { DictationSentenceDraft, FlashcardCardDraft } from "@englow3/api";

/**
 * What each authoring entry asks for, as the web's AuthoringFields declares
 * it. Kept apart from the form so validation can read it without React.
 */
export type Field<Entry> = {
  key: keyof Entry & string;
  vi: string;
  en: string;
  required?: boolean;
  multiline?: boolean;
  list?: boolean;
};

export const cardFields: Field<FlashcardCardDraft>[] = [
  { key: "lemma", vi: "Từ vựng", en: "Word", required: true },
  { key: "partOfSpeech", vi: "Từ loại", en: "Part of speech", required: true },
  { key: "senseLabel", vi: "Nghĩa đang học", en: "Sense", required: true },
  { key: "ipaUs", vi: "Phiên âm US", en: "US pronunciation", required: true },
  { key: "ipaUk", vi: "Phiên âm UK", en: "UK pronunciation" },
  {
    key: "definitionEn",
    vi: "Định nghĩa tiếng Anh",
    en: "English definition",
    required: true,
    multiline: true,
  },
  {
    key: "definitionVi",
    vi: "Nghĩa tiếng Việt",
    en: "Vietnamese meaning",
    required: true,
    multiline: true,
  },
  {
    key: "exampleSentence",
    vi: "Câu ví dụ",
    en: "Example sentence",
    required: true,
    multiline: true,
  },
  {
    key: "exampleTranslationVi",
    vi: "Dịch câu ví dụ",
    en: "Example translation",
    multiline: true,
  },
  {
    key: "mnemonicTipVi",
    vi: "Mẹo ghi nhớ",
    en: "Memory tip",
    multiline: true,
  },
];

export const sentenceFields: Field<DictationSentenceDraft>[] = [
  {
    key: "text",
    vi: "Câu đúng để đối chiếu",
    en: "Answer transcript",
    required: true,
    multiline: true,
  },
  { key: "translationVi", vi: "Bản dịch", en: "Translation", multiline: true },
  { key: "hintFirstLetters", vi: "Gợi ý chữ đầu", en: "First-letter hint" },
  { key: "hintRevealWord", vi: "Từ gợi ý", en: "Revealed word" },
  {
    key: "hintPartialTranscript",
    vi: "Gợi ý một phần câu",
    en: "Partial transcript",
    multiline: true,
  },
];
