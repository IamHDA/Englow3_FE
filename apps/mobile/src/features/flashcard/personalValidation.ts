import type { FlashcardSetVisibility } from "@englow3/api";
import { z } from "zod";

const VISIBILITIES = [
  "PRIVATE",
  "PUBLIC",
  "SELECTED_FRIENDS",
] as const satisfies readonly FlashcardSetVisibility[];

export const metadataSchema = z
  .object({
    name: z.string().trim().min(1, "Nhập tên bộ thẻ.").max(200),
    description: z.string().trim().max(2000),
    topic: z.string().trim().min(1, "Nhập chủ đề.").max(60),
    targetLevel: z.enum(["", "A1", "A2", "B1", "B2", "C1", "C2"]),
    visibility: z.enum(VISIBILITIES),
    friendIds: z.array(z.string()).max(200),
  })
  .refine(
    (v) => v.visibility !== "SELECTED_FRIENDS" || v.friendIds.length > 0,
    {
      message: "Chọn ít nhất một người bạn để chia sẻ.",
      path: ["friendIds"],
    },
  );
export type SetMetadata = z.infer<typeof metadataSchema>;
export const cardSchema = z.object({
  lemma: z.string().trim().min(1, "Nhập từ vựng.").max(120),
  definitionVi: z.string().trim().min(1, "Nhập nghĩa tiếng Việt.").max(2000),
  partOfSpeech: z.string().trim().max(20),
  ipaUs: z.string().trim().max(120),
  definitionEn: z.string().trim().max(2000),
  exampleSentence: z.string().trim().max(1000),
  exampleTranslationVi: z.string().trim().max(1000),
  mnemonicTipVi: z.string().trim().max(1000),
});
export type CardFields = z.infer<typeof cardSchema>;
// Drafts can be incomplete; strict submission validation is applied on Save.
export function isMetadataDraft(value: unknown): value is SetMetadata {
  if (!value || typeof value !== "object") return false;
  const v = value as SetMetadata;
  return (
    [v.name, v.description, v.topic, v.targetLevel].every(
      (x) => typeof x === "string",
    ) &&
    VISIBILITIES.includes(v.visibility) &&
    Array.isArray(v.friendIds) &&
    v.friendIds.length <= 200 &&
    v.friendIds.every((x) => typeof x === "string")
  );
}
export function isCardDraft(value: unknown): value is CardFields {
  return (
    !!value &&
    typeof value === "object" &&
    Object.keys(emptyCard).every(
      (k) => typeof (value as Record<string, unknown>)[k] === "string",
    )
  );
}
export const emptyCard: CardFields = {
  lemma: "",
  definitionVi: "",
  partOfSpeech: "",
  ipaUs: "",
  definitionEn: "",
  exampleSentence: "",
  exampleTranslationVi: "",
  mnemonicTipVi: "",
};
export const personalErrors = {
  CONTENT_CHANGED:
    "Bộ thẻ đã đổi trên thiết bị khác. Giữ lại nội dung cần thiết rồi mở lại trang để tải phiên bản mới.",
  CONCURRENT_UPDATE:
    "Bộ thẻ vừa thay đổi. Mở lại trang để tải phiên bản mới trước khi lưu.",
  FLASHCARD_SHARE_NOT_FRIEND:
    "Có người không còn là bạn bè của bạn. Tải lại danh sách và chọn lại.",
  FLASHCARD_SET_NO_FRIENDS_SELECTED: "Chọn ít nhất một người bạn.",
  FLASHCARD_SET_NOT_FOUND:
    "Bộ thẻ không còn tồn tại hoặc bạn không có quyền sửa.",
  FLASHCARD_LIMIT_REACHED: "Mỗi bộ tối đa 500 thẻ.",
};
