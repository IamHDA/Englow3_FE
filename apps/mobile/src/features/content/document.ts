import {
  AuthoringKind,
  enumValue,
  isExamDocument,
  isFlashcardDocument,
  toSaveAuthoring,
  type AuthoringDocument,
  type DictationMetadataDraft,
  type ExamMetadataDraft,
  type FlashcardMetadataDraft,
  type SaveAuthoringBody,
} from "@englow3/api";

/** What each kind is called on the editor's title. */
export const KIND_NAMES: Record<AuthoringKind, string> = {
  FLASHCARD_SET: "Bộ từ vựng",
  DICTATION_LESSON: "Bài nghe chép chính tả",
  EXAM: "Đề thi",
};

export function isAuthoringKind(value: string): value is AuthoringKind {
  return enumValue(AuthoringKind, value) !== undefined;
}

/** Most entries a document of each kind may hold, as the web's editor caps them. */
export const ENTRY_LIMITS: Partial<Record<AuthoringKind, number>> = {
  DICTATION_LESSON: 200,
  FLASHCARD_SET: 500,
};

/** The keys of `Metadata` that hold a piece of text the author writes. */
type TextKey<Metadata> = {
  [Key in keyof Metadata]-?: NonNullable<Metadata[Key]> extends string
    ? Key
    : never;
}[keyof Metadata] &
  string;

export type MetadataField<Metadata> = {
  key: TextKey<Metadata>;
  label: string;
  required?: boolean;
  maxLength: number;
};

/** The free-text fields at the top of the form, per kind. */
export const flashcardMetadataFields: MetadataField<FlashcardMetadataDraft>[] =
  [
    { key: "name", label: "Tên bộ thẻ", required: true, maxLength: 200 },
    { key: "topic", label: "Chủ đề", required: true, maxLength: 200 },
    { key: "description", label: "Mô tả", maxLength: 2000 },
  ];
export const dictationMetadataFields: MetadataField<DictationMetadataDraft>[] =
  [
    { key: "title", label: "Tiêu đề", required: true, maxLength: 200 },
    { key: "topic", label: "Chủ đề", required: true, maxLength: 200 },
  ];
export const examMetadataFields: MetadataField<ExamMetadataDraft>[] = [
  { key: "title", label: "Tiêu đề", required: true, maxLength: 100 },
  { key: "description", label: "Mô tả", required: true, maxLength: 2000 },
];

/** `metadata` with the slug the author left empty filled in. */
const withSlug = <Metadata extends { slug: string }>(
  metadata: Metadata,
  newId: () => string,
): Metadata => ({
  ...metadata,
  slug: metadata.slug || `lesson-${newId()}`,
});

/**
 * What the backend saves: a slug when the author left it empty (not an exam,
 * which has none) and an exam's total from its questions. The document itself
 * is left as it was.
 */
export function saveBody(
  doc: AuthoringDocument,
  newId: () => string,
): SaveAuthoringBody {
  if (isExamDocument(doc))
    // A zero-question exam can be saved as a draft; publication validates completeness.
    return toSaveAuthoring({
      ...doc,
      metadata: {
        ...doc.metadata,
        maxRawScore: Math.max(
          1,
          doc.content.sections.reduce((n, s) => n + s.maxRawScore, 0),
        ),
      },
    });
  // Each kind has its own metadata, so the compiler wants them told apart.
  return isFlashcardDocument(doc)
    ? toSaveAuthoring({ ...doc, metadata: withSlug(doc.metadata, newId) })
    : toSaveAuthoring({ ...doc, metadata: withSlug(doc.metadata, newId) });
}
