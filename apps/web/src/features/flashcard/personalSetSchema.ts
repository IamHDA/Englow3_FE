import { z } from "zod";
import {
  FlashcardSetVisibility,
  type PersonalFlashcardInput,
  type SavePersonalFlashcardSetInput,
} from "@/lib/graphql/generated";
import {
  CEFR_LEVELS,
  PERSONAL_CARD_LIMITS as CARD,
  PERSONAL_SET_LIMITS as SET,
} from "./constants/personalSets";

const tooLong = (isVi: boolean, max: number) =>
  isVi ? `Tối đa ${max} ký tự.` : `At most ${max} characters.`;

/** One card a learner writes: a term and its Vietnamese meaning, the rest optional. */
export function personalCardSchema(isVi: boolean) {
  const optional = (max: number) =>
    z.string().trim().max(max, tooLong(isVi, max));
  return z.object({
    lemma: z
      .string()
      .trim()
      .min(1, isVi ? "Nhập từ hoặc cụm từ." : "Enter the word or phrase.")
      .max(CARD.lemma, tooLong(isVi, CARD.lemma)),
    definitionVi: z
      .string()
      .trim()
      .min(1, isVi ? "Nhập nghĩa tiếng Việt." : "Enter the Vietnamese meaning.")
      .max(CARD.definitionVi, tooLong(isVi, CARD.definitionVi)),
    partOfSpeech: optional(CARD.partOfSpeech),
    ipaUs: optional(CARD.ipaUs),
    definitionEn: optional(CARD.definitionEn),
    exampleSentence: optional(CARD.exampleSentence),
    exampleTranslationVi: optional(CARD.exampleTranslationVi),
    mnemonicTipVi: optional(CARD.mnemonicTipVi),
  });
}

export type PersonalCardValues = z.infer<ReturnType<typeof personalCardSchema>>;

export const EMPTY_PERSONAL_CARD: PersonalCardValues = {
  lemma: "",
  definitionVi: "",
  partOfSpeech: "",
  ipaUs: "",
  definitionEn: "",
  exampleSentence: "",
  exampleTranslationVi: "",
  mnemonicTipVi: "",
};

/**
 * A learner's own set. The friend list belongs to SELECTED_FRIENDS only: the
 * backend refuses one that is empty there, or present anywhere else, so the
 * form says so before sending.
 */
export function personalSetSchema(isVi: boolean) {
  return z
    .object({
      name: z
        .string()
        .trim()
        .min(1, isVi ? "Đặt tên cho bộ thẻ." : "Give the set a name.")
        .max(SET.name, tooLong(isVi, SET.name)),
      description: z
        .string()
        .trim()
        .max(SET.description, tooLong(isVi, SET.description)),
      topic: z
        .string()
        .trim()
        .min(1, isVi ? "Nhập chủ đề." : "Enter a topic.")
        .max(SET.topic, tooLong(isVi, SET.topic)),
      targetLevel: z.union([z.literal(""), z.enum(CEFR_LEVELS)]),
      visibility: z.enum(FlashcardSetVisibility),
      friendIds: z.array(z.string()).max(SET.friends),
      cards: z.array(personalCardSchema(isVi)).max(SET.cards),
    })
    .superRefine((values, ctx) => {
      if (
        values.visibility === FlashcardSetVisibility.SELECTED_FRIENDS &&
        values.friendIds.length === 0
      ) {
        ctx.addIssue({
          code: "custom",
          path: ["friendIds"],
          message: isVi
            ? "Chọn ít nhất một người bạn được xem bộ thẻ này."
            : "Choose at least one friend who can see this set.",
        });
      }
    });
}

export type PersonalSetValues = z.infer<ReturnType<typeof personalSetSchema>>;

const orNull = (value: string) => (value === "" ? null : value);

export function toPersonalCardInput(
  values: PersonalCardValues,
): PersonalFlashcardInput {
  return {
    lemma: values.lemma,
    definitionVi: values.definitionVi,
    partOfSpeech: orNull(values.partOfSpeech),
    ipaUs: orNull(values.ipaUs),
    definitionEn: orNull(values.definitionEn),
    exampleSentence: orNull(values.exampleSentence),
    exampleTranslationVi: orNull(values.exampleTranslationVi),
    mnemonicTipVi: orNull(values.mnemonicTipVi),
  };
}

/**
 * The form as the BFF takes it. The friend list is dropped unless the set is
 * shared with selected friends - switching away from that choice keeps the
 * picks in the form, in case the learner switches back, but must not send them.
 */
export function toPersonalSetInput(
  values: PersonalSetValues,
  version: number | null,
): SavePersonalFlashcardSetInput {
  return {
    name: values.name,
    description: values.description,
    topic: values.topic,
    targetLevel: orNull(values.targetLevel),
    visibility: values.visibility,
    friendIds:
      values.visibility === FlashcardSetVisibility.SELECTED_FRIENDS
        ? values.friendIds
        : [],
    cards: version === null ? values.cards.map(toPersonalCardInput) : null,
    version,
  };
}
