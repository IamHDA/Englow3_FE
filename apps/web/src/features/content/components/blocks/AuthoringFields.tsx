"use client";
import { Checkbox, Group, Stack, Textarea, TextInput } from "@mantine/core";
import type {
  DictationSentenceDraft,
  ExamOptionDraft,
  FlashcardCardDraft,
} from "@englow3/api";
import { useLanguage } from "@/shared/hooks/useLanguage";
/** One input of a card or a sentence: the field it writes and how it is asked for. */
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
export function Fields<Entry extends object>({
  fields,
  value,
  change,
  errors,
  prefix,
  disabled,
}: {
  fields: Field<Entry>[];
  value: Entry;
  change: (value: Entry) => void;
  errors: Record<string, string>;
  prefix: string;
  disabled?: boolean;
}) {
  const { isVi } = useLanguage();
  return (
    <Stack>
      {fields.map((f) => {
        const raw = value[f.key];
        const props = {
          label: isVi ? f.vi : f.en,
          required: f.required,
          disabled,
          error: errors[`${prefix}.${f.key}`],
          value: Array.isArray(raw)
            ? raw.join("\n")
            : typeof raw === "string"
              ? raw
              : "",
          onChange: (
            e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
          ) =>
            change({
              ...value,
              [f.key]: f.list
                ? e.currentTarget.value.split("\n")
                : e.currentTarget.value,
            }),
        };
        return f.multiline || f.list ? (
          <Textarea
            key={f.key}
            {...props}
            autosize
            minRows={2}
            description={
              f.list
                ? isVi
                  ? "Mỗi mục trên một dòng."
                  : "One item per line."
                : undefined
            }
          />
        ) : (
          <TextInput key={f.key} {...props} />
        );
      })}
    </Stack>
  );
}
export function OptionsEditor({
  options,
  change,
  error,
  disabled,
  single,
}: {
  options: ExamOptionDraft[];
  change: (v: ExamOptionDraft[]) => void;
  error?: string;
  disabled?: boolean;
  single?: boolean;
}) {
  const { isVi } = useLanguage();
  return (
    <Stack>
      {options.map((o, i) => (
        <Group key={i} align="flex-start" wrap="wrap">
          <TextInput
            label={`${isVi ? "Đáp án" : "Option"} ${i + 1}`}
            value={o.content}
            required
            disabled={disabled}
            error={error}
            style={{ flex: 1, minWidth: 170 }}
            onChange={(e) =>
              change(
                options.map((v, j) =>
                  j === i ? { ...v, content: e.currentTarget.value } : v,
                ),
              )
            }
          />
          <Checkbox
            mt={38}
            label={isVi ? "Đúng" : "Correct"}
            checked={o.correct ?? false}
            disabled={disabled}
            onChange={(e) => {
              const checked = e.currentTarget.checked;
              change(
                options.map((v, j) =>
                  j === i
                    ? { ...v, correct: checked }
                    : single && checked
                      ? { ...v, correct: false }
                      : v,
                ),
              );
            }}
          />
        </Group>
      ))}
    </Stack>
  );
}
