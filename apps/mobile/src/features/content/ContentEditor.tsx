import {
  ApiError,
  CertificateType,
  CertificateVariant,
  ExamLearningPurpose,
  ExamType,
  TargetLevel,
  authoringKeys,
  authoringMutations,
  authoringQueries,
  blankCard,
  blankSentence,
  isDictationDocument,
  isExamDocument,
  isFlashcardDocument,
  newAuthoringDocument,
  toAuthoringDocument,
  type Authoring,
  type AuthoringDocument,
  type AuthoringKind,
  type DictationMetadataDraft,
  type DictationSentenceDraft,
  type ExamAuthoringDocument,
  type ExamMetadataDraft,
  type FlashcardCardDraft,
  type FlashcardMetadataDraft,
} from "@englow3/api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Stack, router, usePreventRemove } from "expo-router";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Alert, Pressable, View } from "react-native";

import { useAuth } from "@/features/auth/AuthProvider";
import { EXAM_ADMIN_ERRORS } from "@/features/exam/adminErrors";
import { errorMessage } from "@/lib/errors";
import { api } from "@/lib/api/client";
import { useDeviceDraft } from "@/lib/useDeviceDraft";
import { randomUUID } from "@/lib/uuid";
import {
  AppText,
  Badge,
  Button,
  Card,
  Chip,
  ChipRow,
  ErrorState,
  LoadingState,
  Notice,
  Row,
  Screen,
  TextField,
} from "@/ui/components";
import { spacing } from "@/ui/theme";

import { isAuthoringDraft } from "./authoringDraft";
import {
  dictationMetadataFields,
  ENTRY_LIMITS,
  examMetadataFields,
  flashcardMetadataFields,
  KIND_NAMES,
  saveBody,
  type MetadataField,
} from "./document";
import { Fields } from "./EntryFields";
import { hasProductiveSection, withSubmissionWindowDefault } from "./exam";
import { ExamTree } from "./ExamTree";
import { SubmissionWindowField } from "./SubmissionWindowField";
import { cardFields, sentenceFields } from "./fields";
import { MediaUpload } from "./MediaUpload";
import { ContentPreview } from "./Preview";
import { ReviewActions } from "./ReviewActions";
import { validateAuthoring } from "./validation";

const LEVELS = Object.values(TargetLevel);

/** The purposes a level-check paper can be written for; null is the general paper. */
const LEVEL_CHECK_PURPOSES: [ExamLearningPurpose | null, string][] = [
  [null, "Đề chung"],
  [ExamLearningPurpose.WORK, "Công việc"],
  [ExamLearningPurpose.COMMUNICATION, "Giao tiếp hằng ngày"],
  [ExamLearningPurpose.TRAVEL, "Du lịch"],
  [ExamLearningPurpose.STUDY_ABROAD, "Du học"],
  [ExamLearningPurpose.SCHOOL, "Học tốt trên trường"],
];

const EXAM_TYPES: [ExamType, string][] = [
  [ExamType.MOCK, "Thi thử"],
  [ExamType.PLACEMENT, "Kiểm tra đầu vào"],
  [ExamType.LEVEL_CHECK, "Đo trình độ (từ vựng, ngữ pháp, nghe)"],
];

/** The certificates a paper or a lesson can be for; null is none. */
const CERTIFICATES: (CertificateType | null)[] = [
  null,
  CertificateType.IELTS,
  CertificateType.TOEIC,
];

/**
 * Writes or reviews one piece of learning content - a vocabulary set,
 * dictation lesson or exam - as the web's
 * ContentEditorView. `id` is "new" for a draft not yet on the server.
 */
export function ContentEditor({
  kind,
  id,
}: {
  kind: AuthoringKind;
  id: string;
}) {
  const creating = id === "new";
  const queryClient = useQueryClient();
  // Read once and edited here: a refetch would move the document under the
  // author, so it is neither refreshed behind them nor kept once they leave.
  const loaded = useQuery({
    ...authoringQueries.document(api, kind, id),
    enabled: !creating,
    staleTime: Infinity,
    gcTime: 0,
  });
  const document = useMemo(
    () =>
      creating
        ? newAuthoringDocument(kind)
        : loaded.data
          ? toAuthoringDocument(loaded.data)
          : undefined,
    [creating, kind, loaded.data],
  );

  if (!document && loaded.isError)
    return (
      <Screen>
        <Stack.Screen options={{ title: KIND_NAMES[kind] }} />
        <ErrorState
          message="Không tải được nội dung."
          onRetry={() => void loaded.refetch()}
        />
      </Screen>
    );
  if (!document)
    return (
      <Screen>
        <Stack.Screen options={{ title: KIND_NAMES[kind] }} />
        <LoadingState label="Đang tải nội dung…" />
      </Screen>
    );
  return (
    <Editor
      key={`${document.id ?? "new"}:${document.version}:${document.status ?? ""}`}
      kind={kind}
      initial={document}
      saved={(doc) =>
        queryClient.setQueryData(authoringKeys.document(kind, id), doc)
      }
      reload={() => void loaded.refetch()}
      refresh={async () => {
        await loaded.refetch({ throwOnError: true });
      }}
    />
  );
}

function Editor({
  kind,
  initial,
  saved,
  reload,
  refresh,
}: {
  kind: AuthoringKind;
  initial: AuthoringDocument;
  saved: (doc: Authoring) => void;
  reload: () => void;
  refresh: () => Promise<void>;
}) {
  const { me } = useAuth();
  const { mutateAsync: saveDocument } = useMutation(
    authoringMutations.save(api),
  );
  const draft = useDeviceDraft<AuthoringDocument>(
    me?.id,
    `content:${kind}:${initial.id ?? "new"}:${initial.version}`,
    { ...initial, media: undefined },
    isAuthoringDraft,
  );
  const doc: AuthoringDocument = { ...draft.value, media: initial.media };
  const [busy, setBusy] = useState(false);
  const lock = useRef(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [failure, setFailure] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);
  const [tab, setTab] = useState<"edit" | "preview">("edit");
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const [mediaPending, setMediaPending] = useState(0);
  const mediaBusy = (active: boolean) =>
    setMediaPending((count) => Math.max(0, count + (active ? 1 : -1)));

  const readonly =
    !!initial.status && !["DRAFT", "REJECTED"].includes(initial.status);
  const disabled = busy || readonly || mediaPending > 0;

  // Leaving with edits: they stay on the phone, but say so; never mid-upload.
  const uploading = mediaPending > 0;
  // The confirm callback needs the hook's own "stop preventing" function.
  const allowLeaveRef = useRef<() => void>(() => undefined);
  const allowLeave = usePreventRemove(
    uploading || (draft.dirty && !readonly),
    ({ repeat }) => {
      if (uploading) {
        Alert.alert(
          "Đang tải media",
          "Chờ media tải xong trước khi rời trang.",
        );
        return;
      }
      Alert.alert(
        "Rời trang?",
        "Thay đổi chưa lưu lên máy chủ vẫn được giữ trên máy này trong 24 giờ.",
        [
          { text: "Ở lại", style: "cancel" },
          {
            text: "Rời trang",
            onPress: () => {
              allowLeaveRef.current();
              repeat();
            },
          },
        ],
      );
    },
  );
  useEffect(() => {
    allowLeaveRef.current = allowLeave;
  });

  /** Changes the document if it is of the kind `is` tells; a document of another kind is left as it is. */
  function update<Kind extends AuthoringDocument>(
    is: (document: AuthoringDocument) => document is Kind,
    change: (document: Kind) => Kind,
  ) {
    setSavedNotice(false);
    draft.setValue((current) => (is(current) ? change(current) : current));
  }
  const patchFlashcard = (patch: Partial<FlashcardMetadataDraft>) =>
    update(isFlashcardDocument, (d) => ({
      ...d,
      metadata: { ...d.metadata, ...patch },
    }));
  const patchDictation = (patch: Partial<DictationMetadataDraft>) =>
    update(isDictationDocument, (d) => ({
      ...d,
      metadata: { ...d.metadata, ...patch },
    }));
  const patchExam = (patch: Partial<ExamMetadataDraft>) =>
    update(isExamDocument, (d) => ({
      ...d,
      metadata: { ...d.metadata, ...patch },
    }));
  const setCards = (cards: FlashcardCardDraft[]) =>
    update(isFlashcardDocument, (d) => ({ ...d, content: { cards } }));
  const setSentences = (sentences: DictationSentenceDraft[]) =>
    update(isDictationDocument, (d) => ({ ...d, sentences }));

  async function save() {
    if (lock.current || readonly || mediaPending > 0) return;
    const invalid = validateAuthoring(doc, true);
    setErrors(invalid);
    if (Object.keys(invalid).length) {
      setTab("edit");
      setFailure("Kiểm tra các trường được đánh dấu trước khi lưu.");
      return;
    }
    lock.current = true;
    setBusy(true);
    setFailure(null);
    try {
      const result = await saveDocument({
        kind,
        id: initial.id,
        body: saveBody(doc, randomUUID),
      });
      draft.markSaved();
      if (!initial.id && result.id) {
        allowLeave();
        router.replace({
          pathname: "/admin/content/editor/[kind]/[id]",
          params: { kind, id: result.id },
        });
        return;
      }
      setSavedNotice(true);
      saved(result);
    } catch (cause) {
      // A failure that is not an answer from the backend is the connection.
      const code =
        cause instanceof ApiError ? cause.code : "BACKEND_UNREACHABLE";
      setErrors(cause instanceof ApiError ? cause.fieldErrors : {});
      setFailure(
        code === "CONTENT_CHANGED"
          ? "Nội dung đã thay đổi ở phiên khác. Nháp của bạn vẫn được giữ trên máy; tải bản mới trước khi lưu lại."
          : kind === "EXAM" && EXAM_ADMIN_ERRORS[code]
            ? EXAM_ADMIN_ERRORS[code]!
            : cause instanceof ApiError && cause.kind === "UNAUTHENTICATED"
              ? "Phiên đăng nhập đã hết. Đăng nhập lại rồi mở nháp."
              : errorMessage(
                  cause,
                  {},
                  "Chưa lưu được nội dung. Kiểm tra các trường và kết nối rồi thử lại.",
                ),
      );
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }

  const title = `${readonly ? "Xem" : initial.id ? "Sửa" : "Tạo"} · ${KIND_NAMES[kind]}`;
  const limit = ENTRY_LIMITS[kind] ?? 0;
  const entryCount = isFlashcardDocument(doc)
    ? doc.content.cards.length
    : isDictationDocument(doc)
      ? doc.sentences.length
      : 0;
  const toggle = (index: number) =>
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });

  return (
    <Screen>
      <Stack.Screen options={{ title }} />
      {initial.status ? (
        <Badge label={initial.status} tone={readonly ? "neutral" : "primary"} />
      ) : null}
      {mediaPending > 0 ? (
        <Notice
          tone="info"
          message="Đang tải media. Chờ hoàn tất trước khi lưu hoặc rời trang."
        />
      ) : null}
      {initial.reviewNote ? (
        <Notice message={`Lý do trả lại: ${initial.reviewNote}`} />
      ) : null}
      {draft.restored ? (
        <Card style={{ marginVertical: spacing.sm }}>
          <AppText>
            Đã khôi phục nháp trên thiết bị. Chưa lưu lên máy chủ.
          </AppText>
          <Button
            title="Bỏ nháp trên máy"
            size="sm"
            variant="ghost"
            onPress={draft.discard}
          />
        </Card>
      ) : null}
      {draft.storageError ? (
        <Notice message="Không lưu được nháp trên thiết bị. Giữ màn hình này mở cho đến khi lưu thành công." />
      ) : null}
      {readonly ? (
        <Notice
          tone="info"
          message="Nội dung đang duyệt, đã xuất bản hoặc lưu trữ được khóa sửa. Lịch sử học được bảo toàn."
        />
      ) : null}
      {failure ? (
        <Card style={{ marginVertical: spacing.sm }}>
          <Notice message={failure} />
          {initial.id ? (
            <Button
              title="Tải bản hiện hành"
              size="sm"
              variant="secondary"
              onPress={() =>
                Alert.alert(
                  "Tải bản hiện hành?",
                  "Nội dung đang hiển thị sẽ được thay bằng bản trên máy chủ.",
                  [
                    { text: "Huỷ", style: "cancel" },
                    {
                      text: "Tải lại",
                      style: "destructive",
                      onPress: () => {
                        draft.discard();
                        reload();
                      },
                    },
                  ],
                )
              }
            />
          ) : null}
        </Card>
      ) : null}
      {savedNotice ? (
        <Notice tone="success" message="Đã lưu nháp trên máy chủ." />
      ) : null}

      <ChipRow>
        <Chip
          label="Soạn nội dung"
          selected={tab === "edit"}
          onPress={() => setTab("edit")}
        />
        <Chip
          label="Xem trước và đáp án"
          selected={tab === "preview"}
          onPress={() => setTab("preview")}
        />
      </ChipRow>

      {tab === "edit" ? (
        <>
          <Card style={{ marginBottom: spacing.md }}>
            <MetadataForm
              doc={doc}
              errors={errors}
              disabled={disabled}
              patchFlashcard={patchFlashcard}
              patchDictation={patchDictation}
              patchExam={patchExam}
            />
          </Card>

          {isExamDocument(doc) ? (
            <ExamTree
              id={initial.id}
              media={initial.media}
              onMediaBusy={mediaBusy}
              disabled={disabled}
              sections={doc.content.sections}
              errors={errors}
              change={(sections) =>
                update(isExamDocument, (current) => ({
                  ...current,
                  metadata: withSubmissionWindowDefault(
                    current.metadata,
                    sections,
                  ),
                  content: { sections },
                }))
              }
            />
          ) : null}
          {isFlashcardDocument(doc)
            ? doc.content.cards.map((card, index) => {
                const prefix = `content.cards[${index}]`;
                const change = (value: FlashcardCardDraft) =>
                  setCards(
                    doc.content.cards.map((item, i) =>
                      i === index ? value : item,
                    ),
                  );
                return (
                  <EntryItem
                    key={index}
                    index={index}
                    summary={card.lemma}
                    expanded={open.has(index)}
                    failed={failedAt(errors, prefix)}
                    toggle={() => toggle(index)}
                    removable={!disabled && doc.content.cards.length > 1}
                    remove={() => {
                      setCards(doc.content.cards.filter((_, j) => j !== index));
                      setOpen(new Set());
                    }}
                  >
                    <Fields
                      fields={cardFields}
                      value={card}
                      change={change}
                      errors={errors}
                      prefix={prefix}
                      disabled={disabled}
                    />
                    <AppText variant="label">Trình độ từ (tùy chọn)</AppText>
                    <ChipRow>
                      <Chip
                        label="Không đặt"
                        selected={!card.cefrLevel}
                        onPress={() =>
                          !disabled && change({ ...card, cefrLevel: null })
                        }
                      />
                      {LEVELS.map((level) => (
                        <Chip
                          key={level}
                          label={level}
                          selected={card.cefrLevel === level}
                          onPress={() =>
                            !disabled && change({ ...card, cefrLevel: level })
                          }
                        />
                      ))}
                    </ChipRow>
                    {(["Us", "Uk"] as const).map((accent) => (
                      <MediaUpload
                        key={accent}
                        kind="FLASHCARD_SET"
                        label={`Tải audio ${accent.toUpperCase()}`}
                        disabled={disabled}
                        onBusyChange={mediaBusy}
                        url={
                          card[`audio${accent}Url`] ??
                          doc.media?.[card[`audio${accent}ObjectKey`] ?? ""]
                        }
                        onUploaded={(key, url) =>
                          change({
                            ...card,
                            [`audio${accent}ObjectKey`]: key,
                            [`audio${accent}Url`]: url,
                          })
                        }
                      />
                    ))}
                  </EntryItem>
                );
              })
            : null}
          {isDictationDocument(doc)
            ? doc.sentences.map((sentence, index) => {
                const prefix = `sentences[${index}]`;
                const change = (value: DictationSentenceDraft) =>
                  setSentences(
                    doc.sentences.map((item, i) =>
                      i === index ? value : item,
                    ),
                  );
                return (
                  <EntryItem
                    key={index}
                    index={index}
                    summary={sentence.text}
                    expanded={open.has(index)}
                    failed={failedAt(errors, prefix)}
                    toggle={() => toggle(index)}
                    removable={!disabled && doc.sentences.length > 1}
                    remove={() => {
                      setSentences(doc.sentences.filter((_, j) => j !== index));
                      setOpen(new Set());
                    }}
                  >
                    <Fields
                      fields={sentenceFields}
                      value={sentence}
                      change={change}
                      errors={errors}
                      prefix={prefix}
                      disabled={disabled}
                    />
                    <MediaUpload
                      kind="DICTATION_LESSON"
                      disabled={disabled}
                      onBusyChange={mediaBusy}
                      url={
                        sentence.audioUrl ??
                        (sentence.audioObjectKey
                          ? doc.media?.[sentence.audioObjectKey]
                          : undefined)
                      }
                      onUploaded={(key, url, seconds) =>
                        change({
                          ...sentence,
                          audioObjectKey: key,
                          audioUrl: url,
                          audioDurationSeconds: seconds ?? 1,
                          audioStartMs: null,
                          audioEndMs: null,
                        })
                      }
                    />
                    {errors[`${prefix}.audioObjectKey`] ? (
                      <AppText variant="caption" tone="danger">
                        {errors[`${prefix}.audioObjectKey`]}
                      </AppText>
                    ) : null}
                    {sentence.audioStartMs != null ? (
                      <AppText variant="caption" tone="muted">
                        Đoạn audio được giữ: {sentence.audioStartMs / 1000}–
                        {(sentence.audioEndMs ?? 0) / 1000}s
                      </AppText>
                    ) : null}
                  </EntryItem>
                );
              })
            : null}
          {!isExamDocument(doc) ? (
            <Button
              title="Thêm nội dung"
              icon="add"
              variant="secondary"
              disabled={disabled || entryCount >= limit}
              onPress={() => {
                if (isFlashcardDocument(doc))
                  setCards([...doc.content.cards, blankCard()]);
                else if (isDictationDocument(doc))
                  setSentences([...doc.sentences, blankSentence()]);
                setOpen(new Set([entryCount]));
              }}
            />
          ) : null}
        </>
      ) : (
        <>
          <ContentPreview doc={doc} />
          {initial.id ? (
            <ReviewActions
              key={initial.status}
              kind={kind}
              id={initial.id}
              status={initial.status}
              dirty={draft.dirty}
              refresh={refresh}
            />
          ) : (
            <AppText tone="muted">Lưu nháp trước khi gửi duyệt.</AppText>
          )}
        </>
      )}

      <View style={{ marginTop: spacing.lg }}>
        <AppText
          variant="caption"
          tone="muted"
          style={{ marginBottom: spacing.xs }}
        >
          {readonly
            ? "Chỉ xem"
            : draft.dirty
              ? "Có thay đổi chưa lưu lên máy chủ"
              : "Không có thay đổi chưa lưu"}
        </AppText>
        {!readonly ? (
          <Button
            title="Lưu nháp"
            loading={busy}
            disabled={mediaPending > 0}
            onPress={() => void save()}
          />
        ) : null}
      </View>
    </Screen>
  );
}

/** Whether any error is on a field of the entry at `prefix`. */
const failedAt = (errors: Record<string, string>, prefix: string) =>
  Object.keys(errors).some((key) => key.startsWith(`${prefix}.`));

/** One card or sentence of a set or lesson, folded to its heading until it is opened. */
function EntryItem({
  index,
  summary,
  expanded,
  failed,
  toggle,
  removable,
  remove,
  children,
}: {
  index: number;
  summary?: string | null;
  expanded: boolean;
  failed: boolean;
  toggle: () => void;
  removable: boolean;
  remove: () => void;
  children: ReactNode;
}) {
  return (
    <Card style={{ marginBottom: spacing.sm }}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded }}
        onPress={toggle}
      >
        <Row style={{ justifyContent: "space-between" }}>
          <AppText
            variant="label"
            tone={failed ? "danger" : "default"}
            style={{ flex: 1 }}
            numberOfLines={1}
          >
            {index + 1}. {summary || "Nội dung mới"}
          </AppText>
          <AppText tone="primary">{expanded ? "Thu gọn" : "Mở"}</AppText>
        </Row>
      </Pressable>
      {expanded ? (
        <View style={{ marginTop: spacing.sm }}>
          {children}
          <Button
            title="Xoá mục"
            size="sm"
            variant="ghost"
            disabled={!removable}
            onPress={() =>
              Alert.alert("Xoá mục này?", undefined, [
                { text: "Huỷ", style: "cancel" },
                { text: "Xoá", style: "destructive", onPress: remove },
              ])
            }
          />
        </View>
      ) : null}
    </Card>
  );
}

/** The text fields a kind asks for at the top of its form. */
function MetadataTextFields<Metadata extends object>({
  fields,
  metadata,
  errors,
  disabled,
  change,
}: {
  fields: MetadataField<Metadata>[];
  metadata: Metadata;
  errors: Record<string, string>;
  disabled: boolean;
  change: (patch: Partial<Metadata>) => void;
}) {
  return (
    <>
      {fields.map((field) => (
        <TextField
          key={field.key}
          label={`${field.label}${field.required ? " *" : ""}`}
          value={String(metadata[field.key as keyof Metadata] ?? "")}
          maxLength={field.maxLength}
          multiline={field.key === "description"}
          editable={!disabled}
          error={errors[`metadata.${field.key}`]}
          onChangeText={(text) =>
            change({ [field.key]: text } as Partial<Metadata>)
          }
        />
      ))}
    </>
  );
}

function MetadataForm({
  doc,
  errors,
  disabled,
  patchFlashcard,
  patchDictation,
  patchExam,
}: {
  doc: AuthoringDocument;
  errors: Record<string, string>;
  disabled: boolean;
  patchFlashcard: (patch: Partial<FlashcardMetadataDraft>) => void;
  patchDictation: (patch: Partial<DictationMetadataDraft>) => void;
  patchExam: (patch: Partial<ExamMetadataDraft>) => void;
}) {
  const setTargetLevel = (targetLevel: TargetLevel | null) => {
    if (isFlashcardDocument(doc)) patchFlashcard({ targetLevel });
    else if (isDictationDocument(doc)) patchDictation({ targetLevel });
    else patchExam({ targetLevel });
  };

  return (
    <>
      {isFlashcardDocument(doc) ? (
        <MetadataTextFields
          fields={flashcardMetadataFields}
          metadata={doc.metadata}
          errors={errors}
          disabled={disabled}
          change={patchFlashcard}
        />
      ) : isDictationDocument(doc) ? (
        <MetadataTextFields
          fields={dictationMetadataFields}
          metadata={doc.metadata}
          errors={errors}
          disabled={disabled}
          change={patchDictation}
        />
      ) : (
        <MetadataTextFields
          fields={examMetadataFields}
          metadata={doc.metadata}
          errors={errors}
          disabled={disabled}
          change={patchExam}
        />
      )}
      <AppText variant="label" style={{ marginTop: spacing.sm }}>
        Trình độ CEFR (tùy chọn)
      </AppText>
      <ChipRow>
        <Chip
          label="Không đặt"
          selected={!doc.metadata.targetLevel}
          onPress={() => !disabled && setTargetLevel(null)}
        />
        {LEVELS.map((level) => (
          <Chip
            key={level}
            label={level}
            selected={doc.metadata.targetLevel === level}
            onPress={() => !disabled && setTargetLevel(level)}
          />
        ))}
      </ChipRow>

      {isDictationDocument(doc) ? (
        <>
          <AppText variant="label" style={{ marginTop: spacing.sm }}>
            Chứng chỉ (tùy chọn)
          </AppText>
          <AppText variant="caption" tone="muted">
            Để trống nếu là bài luyện chung. Lộ trình chỉ đưa bài IELTS cho
            người luyện IELTS, bài TOEIC cho người luyện TOEIC.
          </AppText>
          <ChipRow>
            {CERTIFICATES.map((type) => (
              <Chip
                key={type ?? "none"}
                label={type ?? "Không"}
                selected={(doc.metadata.certificateType ?? null) === type}
                onPress={() =>
                  !disabled && patchDictation({ certificateType: type })
                }
              />
            ))}
          </ChipRow>
        </>
      ) : null}

      {isExamDocument(doc) ? (
        <ExamMetadataFields
          doc={doc}
          errors={errors}
          disabled={disabled}
          patch={patchExam}
        />
      ) : null}
    </>
  );
}

/** What an exam asks for beside its title and description. */
function ExamMetadataFields({
  doc,
  errors,
  disabled,
  patch,
}: {
  doc: ExamAuthoringDocument;
  errors: Record<string, string>;
  disabled: boolean;
  patch: (patch: Partial<ExamMetadataDraft>) => void;
}) {
  const m = doc.metadata;
  const sections = doc.content.sections;
  return (
    <View style={{ marginTop: spacing.sm }}>
      <AppText variant="label">Loại đề</AppText>
      <ChipRow>
        {EXAM_TYPES.map(([value, label]) => (
          <Chip
            key={value}
            label={label}
            selected={m.examType === value}
            onPress={() =>
              !disabled &&
              patch({
                examType: value,
                // Only a level check is chosen by purpose.
                learningPurpose:
                  value === ExamType.LEVEL_CHECK
                    ? (m.learningPurpose ?? null)
                    : null,
              })
            }
          />
        ))}
      </ChipRow>
      {m.examType === ExamType.LEVEL_CHECK ? (
        <>
          <AppText variant="label">Dành cho mục đích học</AppText>
          <ChipRow>
            {LEVEL_CHECK_PURPOSES.map(([value, label]) => (
              <Chip
                key={value ?? "general"}
                label={label}
                selected={(m.learningPurpose ?? null) === value}
                onPress={() => !disabled && patch({ learningPurpose: value })}
              />
            ))}
          </ChipRow>
        </>
      ) : null}
      <TextField
        label="Thời gian làm bài (giây)"
        value={
          m.durationSeconds == null || Number.isNaN(m.durationSeconds)
            ? ""
            : String(m.durationSeconds)
        }
        keyboardType="number-pad"
        editable={!disabled}
        error={errors["metadata.durationSeconds"]}
        onChangeText={(text) =>
          patch({ durationSeconds: Number(text.replace(/\D/g, "")) })
        }
      />
      <AppText variant="label">Chứng chỉ (tùy chọn)</AppText>
      <ChipRow>
        {CERTIFICATES.map((type) => (
          <Chip
            key={type ?? "none"}
            label={type ?? "Không"}
            selected={(m.certificateType ?? null) === type}
            onPress={() =>
              !disabled &&
              patch({ certificateType: type, certificateVariant: null })
            }
          />
        ))}
      </ChipRow>
      {m.certificateType ? (
        <>
          <AppText variant="label">Phiên bản chứng chỉ</AppText>
          <ChipRow>
            {(m.certificateType === CertificateType.IELTS
              ? [CertificateVariant.ACADEMIC, CertificateVariant.GENERAL]
              : [CertificateVariant.LR]
            ).map((variant) => (
              <Chip
                key={variant}
                label={variant}
                selected={m.certificateVariant === variant}
                onPress={() =>
                  !disabled && patch({ certificateVariant: variant })
                }
              />
            ))}
          </ChipRow>
          {errors["metadata.certificateVariant"] ? (
            <AppText variant="caption" tone="danger">
              {errors["metadata.certificateVariant"]}
            </AppText>
          ) : null}
        </>
      ) : null}
      <TextField
        label="Điểm đạt (tùy chọn)"
        value={m.passScore == null ? "" : String(m.passScore)}
        keyboardType="decimal-pad"
        editable={!disabled}
        error={errors["metadata.passScore"]}
        onChangeText={(text) => {
          const clean = text.replace(",", ".").replace(/[^\d.]/g, "");
          patch({ passScore: clean === "" ? null : Number(clean) });
        }}
      />
      {hasProductiveSection(sections) || m.submissionWindowSeconds != null ? (
        <SubmissionWindowField
          seconds={m.submissionWindowSeconds}
          required={hasProductiveSection(sections)}
          disabled={disabled}
          error={errors["metadata.submissionWindowSeconds"]}
          onChange={(seconds) => patch({ submissionWindowSeconds: seconds })}
        />
      ) : null}
      <AppText>
        Tổng điểm từ câu hỏi: {sections.reduce((n, s) => n + s.maxRawScore, 0)}
      </AppText>
    </View>
  );
}
