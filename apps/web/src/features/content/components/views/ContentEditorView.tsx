"use client";
import {
  ApiError,
  CertificateType,
  CertificateVariant,
  ExamLearningPurpose,
  ExamType,
  TargetLevel,
  authoringAutosaveMutations,
  authoringAutosaveQueries,
  authoringMutations,
  authoringQueries,
  blankCard,
  blankSentence,
  enumValue,
  isDictationDocument,
  isExamDocument,
  isFlashcardDocument,
  newAuthoringDocument,
  toAuthoringDocument,
  toSaveAuthoring,
  type Authoring,
  type AuthoringDocument,
  type AuthoringKind,
  type DictationMetadataDraft,
  type DictationSentenceDraft,
  type ExamMetadataDraft,
  type FlashcardCardDraft,
  type FlashcardMetadataDraft,
} from "@englow3/api";
import {
  Accordion,
  Alert,
  Button,
  Card,
  Group,
  Image,
  Loader,
  NumberInput,
  Select,
  Stack,
  Tabs,
  Text,
  TextInput,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { AuthContext } from "@/features/auth/context";
import { api } from "@/lib/api/client";
import {
  ADMIN_EXAM_ERROR_MESSAGES,
  CONTENT_ERROR_MESSAGES,
  requestErrorWords,
} from "@englow3/contracts";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { EditorFrame } from "@/shared/components/EditorFrame";
import { validateAuthoring } from "../../api/authoringValidation";
import {
  deviceCopyKey,
  openingOf,
  removeDeviceCopy,
  type EditorOpening,
} from "../../autosaveRecovery";
import { useServerDraft } from "../../hooks/useServerDraft";
import { AutosaveConflictModal } from "../blocks/AutosaveConflictModal";
import { Fields, cardFields, sentenceFields } from "../blocks/AuthoringFields";
import { AuthoringMedia } from "../blocks/AuthoringMedia";
import { AuthoringReviewActions } from "../blocks/AuthoringReviewActions";
import { StaleAutosaveModal } from "../blocks/StaleAutosaveModal";
import { ExamTreeEditor } from "../blocks/ExamTreeEditor";
import { SubmissionWindowInput } from "../blocks/SubmissionWindowInput";
import {
  hasProductiveSection,
  normalizeExam,
  sumExamScores,
  withSubmissionWindowDefault,
} from "../../examDocument";
import { useConfirm } from "@/shared/hooks/useConfirm";

/** The purposes a level-check paper can be written for, as the backend's ExamPurpose. */
const LEVEL_CHECK_PURPOSES = [
  { value: "WORK", vi: "Công việc", en: "Work" },
  {
    value: "COMMUNICATION",
    vi: "Giao tiếp hằng ngày",
    en: "Everyday communication",
  },
  { value: "TRAVEL", vi: "Du lịch", en: "Travel" },
  { value: "STUDY_ABROAD", vi: "Du học", en: "Study abroad" },
  { value: "SCHOOL", vi: "Học tốt trên trường", en: "School" },
];

const names: Record<AuthoringKind, [string, string]> = {
  FLASHCARD_SET: ["Bộ từ vựng", "Vocabulary set"],
  DICTATION_LESSON: ["Bài nghe chép chính tả", "Dictation lesson"],
  EXAM: ["Đề thi", "Exam"],
};

/** Hands a document to the browser as a JSON file. */
function downloadJson(filename: string, value: unknown) {
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(value, null, 2)], { type: "application/json" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 0);
}

export function ContentEditorView({
  kind,
  id,
}: {
  kind: AuthoringKind;
  id?: string;
}) {
  const { isVi } = useLanguage();
  const owner = useContext(AuthContext)?.session?.userId;
  const [opening, setOpening] = useState<EditorOpening | null>(null);
  const [error, setError] = useState(false);
  const [reload, setReload] = useState(0);
  const queryClient = useQueryClient();
  const { mutateAsync: deleteAutosave } = useMutation(
    authoringAutosaveMutations.discard(api),
  );
  /** Throws the author's autosave away, here and on the server. Says so and settles to `false` when the server could not be reached. */
  async function discardAutosave() {
    try {
      await deleteAutosave({ kind, contentId: id ?? null });
    } catch {
      notifications.show({
        color: "orange",
        message: isVi
          ? "Chưa bỏ được bản tự lưu. Kiểm tra kết nối rồi thử lại."
          : "Could not discard the autosave. Check the connection, then retry.",
      });
      return false;
    }
    removeDeviceCopy(deviceCopyKey(owner, kind, id ?? null));
    return true;
  }
  useEffect(() => {
    let active = true;
    // Read once and kept here: a document being edited is not refreshed under
    // the author, so neither it nor its autosave is left in the query cache.
    const once = { staleTime: 0, gcTime: 0 };
    // ---------------- [1]. Load the content and the autosave together ----------------
    Promise.all([
      id
        ? queryClient
            .fetchQuery({
              ...authoringQueries.document(api, kind, id),
              ...once,
            })
            .then((d) => toAuthoringDocument(d))
        : newAuthoringDocument(kind),
      queryClient.fetchQuery({
        ...authoringAutosaveQueries.get(api, kind, id ?? null),
        ...once,
      }),
    ])
      .then(([content, autosave]) => {
        // ---------------- [2]. Decide what to open on: the autosave, a newer copy on this device, or the content ----------------
        if (!active) return;
        setOpening(
          openingOf(content, autosave, deviceCopyKey(owner, kind, id ?? null)),
        );
        setError(false);
      })
      .catch(() => {
        if (active) setError(true);
      });
    return () => {
      active = false;
    };
  }, [queryClient, kind, id, owner, reload]);
  if (error)
    return (
      <Alert
        color="orange"
        m="lg"
        title={isVi ? "Không tải được nội dung" : "Could not load content"}
      >
        <Button
          mt="sm"
          onClick={() => {
            setError(false);
            setReload((v) => v + 1);
          }}
        >
          {isVi ? "Thử lại" : "Retry"}
        </Button>
      </Alert>
    );
  if (!opening)
    return (
      <Group p="xl">
        <Loader />
        <Text>{isVi ? "Đang tải nội dung…" : "Loading content…"}</Text>
      </Group>
    );
  const { content, restore } = opening;
  if (restore && opening.stale)
    return (
      <StaleAutosaveModal
        savedAt={restore.savedAt}
        // Saving the draft would be refused as stale: it is made to quote the version the content has now.
        onUse={() =>
          setOpening({
            ...opening,
            stale: false,
            restore: {
              ...restore,
              document: { ...restore.document, version: content.version },
            },
          })
        }
        onDiscard={async () => {
          if (await discardAutosave())
            setOpening(openingOf(content, null, null));
        }}
        onDownload={() =>
          downloadJson(
            `englow-autosave-${kind}-${id ?? "new"}.json`,
            toSaveAuthoring(restore.document),
          )
        }
      />
    );
  return (
    <Editor
      key={`${id ?? "new"}:${content.version}`}
      kind={kind}
      opening={opening}
      saved={(d) => setOpening(openingOf(toAuthoringDocument(d), null, null))}
      onReload={() => {
        setOpening(null);
        setReload((v) => v + 1);
      }}
      discardAutosave={discardAutosave}
    />
  );
}
function Editor({
  kind,
  opening,
  saved,
  onReload,
  discardAutosave,
}: {
  kind: AuthoringKind;
  opening: EditorOpening;
  saved: (d: Authoring) => void;
  /** Open the editor again on what the server has now. */
  onReload: () => void;
  /** Throws the autosave away; `false` when it could not. */
  discardAutosave: () => Promise<boolean>;
}) {
  const { content: initial, restore, server } = opening;
  const { isVi } = useLanguage();
  const { confirm, confirmModal } = useConfirm();
  const t = (vi: string, en: string) => (isVi ? vi : en);
  const router = useRouter();
  const queryClient = useQueryClient();
  const { mutateAsync: saveDocument } = useMutation(
    authoringMutations.save(api),
  );
  const readonly =
    !!initial.status && !["DRAFT", "REJECTED"].includes(initial.status);
  // The document as the author has it, from the autosave when there is one to pick up.
  const [value, setValue] = useState<AuthoringDocument>(() => ({
    ...(restore?.document ?? initial),
    media: undefined,
  }));
  const doc: AuthoringDocument = { ...value, media: initial.media };
  const draft = useServerDraft({
    kind,
    contentId: initial.id ?? null,
    value,
    server,
    enabled: !readonly,
    onReload,
  });
  // Whether the document differs from the content saved on the server: what "Submit for review" needs to wait for.
  const savedJson = useMemo(
    () => JSON.stringify(toSaveAuthoring(initial)),
    [initial],
  );
  const dirty = useMemo(
    () => JSON.stringify(toSaveAuthoring(value)) !== savedJson,
    [value, savedJson],
  );
  const [busy, setBusy] = useState(false);
  const lock = useRef(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [failure, setFailure] = useState<string | null>(null);
  const [tab, setTab] = useState<string | null>("edit");
  const [mediaPending, setMediaPending] = useState(0);
  const mediaBusy = (active: boolean) =>
    setMediaPending((n) => Math.max(0, n + (active ? 1 : -1)));
  useEffect(() => {
    if (mediaPending === 0) return;
    const protect = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    const navigate = (event: MouseEvent) => {
      const link =
        event.target instanceof Element
          ? (event.target.closest("a[href]") as HTMLAnchorElement | null)
          : null;
      if (
        !link ||
        link.target === "_blank" ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey
      )
        return;
      event.preventDefault();
      event.stopPropagation();
      notifications.show({
        color: "orange",
        message: isVi
          ? "Chờ media tải xong trước khi rời trang."
          : "Wait for the media upload before leaving.",
      });
    };
    window.addEventListener("beforeunload", protect);
    document.addEventListener("click", navigate, true);
    return () => {
      window.removeEventListener("beforeunload", protect);
      document.removeEventListener("click", navigate, true);
    };
  }, [mediaPending, isVi]);
  /** Changes the document if it is of the kind `is` tells; a document of another kind is left as it is. */
  function update<Kind extends AuthoringDocument>(
    is: (document: AuthoringDocument) => document is Kind,
    change: (document: Kind) => Kind,
  ) {
    setValue((v) => (is(v) ? change(v) : v));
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
  const confirmEntryRemoval = () =>
    confirm({
      title: t("Xóa mục này?", "Remove this item?"),
      body: t(
        "Mục này và nội dung của nó sẽ bị xóa khỏi bản nháp.",
        "The item and its content are removed from the draft.",
      ),
      confirmLabel: t("Xóa mục", "Remove item"),
      danger: true,
    });
  const back = () =>
    router.push(
      kind === "EXAM" ? "/admin/exams" : `/admin/content?kind=${kind}`,
    );
  async function save() {
    if (lock.current || readonly || mediaPending > 0) return;
    const invalid = validateAuthoring(doc, isVi);
    setErrors(invalid);
    if (Object.keys(invalid).length) {
      setTab("edit");
      setFailure(
        t(
          "Kiểm tra các trường được đánh dấu trước khi lưu.",
          "Check the highlighted fields before saving.",
        ),
      );
      return;
    }
    lock.current = true;
    setBusy(true);
    setFailure(null);
    try {
      // ---------------- [1]. Let the autosave on its way land first, so it cannot reach the server after the save and leave a stale one ----------------
      await draft.flush();
      // ---------------- [2]. Save the draft ----------------
      const body = structuredClone(doc);
      // A zero-question exam can be saved as a draft; publication validates completeness.
      if (isExamDocument(body)) {
        body.content = {
          sections: normalizeExam(
            body.content.sections,
            body.metadata.certificateType,
          ),
        };
        body.metadata.maxRawScore = Math.max(
          1,
          sumExamScores(body.content.sections.map((s) => s.maxRawScore)),
        );
      } else body.metadata.slug ||= `lesson-${crypto.randomUUID()}`;
      const result = await saveDocument({
        kind,
        id: initial.id,
        body: toSaveAuthoring(body),
      });
      // ---------------- [3]. The backend dropped the autosave with the save: forget it ----------------
      draft.reset();
      notifications.show({
        color: "teal",
        message: t("Đã lưu nháp trên máy chủ.", "Draft saved to the server."),
      });
      if (!initial.id)
        router.replace(`/admin/content/editor/${kind}/${result.id}`);
      else saved(result);
    } catch (e) {
      // A failure that is not an answer from the backend is the connection.
      const code = e instanceof ApiError ? e.code : "BACKEND_UNREACHABLE";
      setErrors(e instanceof ApiError ? e.fieldErrors : {});
      setFailure(
        code === "CONTENT_CHANGED"
          ? t(
              "Nội dung đã thay đổi ở phiên khác. Nháp của bạn vẫn được giữ; tải bản mới trước khi lưu lại.",
              "This item changed in another session. Your draft is retained; reload before saving again.",
            )
          : kind === "EXAM" && ADMIN_EXAM_ERROR_MESSAGES[code]
            ? ADMIN_EXAM_ERROR_MESSAGES[code][isVi ? "vi" : "en"]
            : e instanceof ApiError && e.kind === "UNAUTHENTICATED"
              ? t(
                  "Phiên đăng nhập đã hết. Đăng nhập lại rồi mở nháp.",
                  "Your session expired. Sign in and reopen the draft.",
                )
              : requestErrorWords(e, CONTENT_ERROR_MESSAGES, {
                  vi: "Chưa lưu được nội dung. Kiểm tra kết nối rồi thử lại.",
                  en: "Save failed. Check the connection, then retry.",
                })[isVi ? "vi" : "en"],
      );
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  const downloadDraft = () =>
    downloadJson(
      `englow-draft-${kind}-${initial.id ?? "new"}-v${initial.version}.json`,
      { ...doc, media: undefined },
    );
  const savedTime = draft.savedAt?.toLocaleTimeString(
    isVi ? "vi-VN" : "en-US",
    {
      hour: "2-digit",
      minute: "2-digit",
    },
  );
  const autosaveText = {
    idle: null,
    saving: t("Đang lưu…", "Saving…"),
    saved: savedTime
      ? t(`Đã tự lưu lúc ${savedTime}`, `Autosaved at ${savedTime}`)
      : null,
    error: t("Lỗi tự lưu", "Autosave error"),
    conflict: t("Xung đột bản tự lưu", "Autosave conflict"),
  }[draft.status];
  const name = names[kind][isVi ? 0 : 1];
  const disabled = busy || readonly || mediaPending > 0;
  /** The text inputs at the top of the form, each one reading and writing its own field of the metadata. */
  const metadataFields: {
    key: string;
    vi: string;
    en: string;
    required?: boolean;
    value: string;
    change: (value: string) => void;
  }[] = isFlashcardDocument(doc)
    ? [
        {
          key: "name",
          vi: "Tên bộ thẻ",
          en: "Set name",
          required: true,
          value: doc.metadata.name,
          change: (name) => patchFlashcard({ name }),
        },
        {
          key: "topic",
          vi: "Chủ đề",
          en: "Topic",
          required: true,
          value: doc.metadata.topic,
          change: (topic) => patchFlashcard({ topic }),
        },
        {
          key: "description",
          vi: "Mô tả",
          en: "Description",
          value: doc.metadata.description ?? "",
          change: (description) => patchFlashcard({ description }),
        },
      ]
    : isDictationDocument(doc)
      ? [
          {
            key: "title",
            vi: "Tiêu đề",
            en: "Title",
            required: true,
            value: doc.metadata.title,
            change: (title) => patchDictation({ title }),
          },
          {
            key: "topic",
            vi: "Chủ đề",
            en: "Topic",
            required: true,
            value: doc.metadata.topic,
            change: (topic) => patchDictation({ topic }),
          },
        ]
      : [
          {
            key: "title",
            vi: "Tiêu đề",
            en: "Title",
            required: true,
            value: doc.metadata.title,
            change: (title) => patchExam({ title }),
          },
          {
            key: "description",
            vi: "Mô tả",
            en: "Description",
            required: true,
            value: doc.metadata.description,
            change: (description) => patchExam({ description }),
          },
        ];
  /** CEFR level of the set, lesson or paper; the three share the control but each writes its own metadata. */
  const setTargetLevel = (value: string | null) => {
    const targetLevel = enumValue(TargetLevel, value) ?? null;
    if (isFlashcardDocument(doc)) patchFlashcard({ targetLevel });
    else if (isDictationDocument(doc)) patchDictation({ targetLevel });
    else patchExam({ targetLevel });
  };
  return (
    <EditorFrame
      standalone
      title={`${readonly ? t("Xem trước", "Preview") : initial.id ? t("Sửa", "Edit") : t("Tạo", "Create")} · ${name}`}
      subtitle={
        initial.id
          ? (isFlashcardDocument(doc)
              ? doc.metadata.name
              : doc.metadata.title) || undefined
          : undefined
      }
      busy={busy || mediaPending > 0}
      onClose={() => draft.confirmClose(back)}
    >
      {confirmModal}
      <Stack gap="lg">
        {kind === "EXAM" && !initial.id && (
          <Alert color="blue">
            {t(
              "Bước 1: nhập thông tin đề và lưu nháp. Sau đó thêm từng kỹ năng, phần thi, nhóm câu và upload ảnh/audio tại đúng vị trí.",
              "Step 1: enter exam details and save a draft. Then add sections, parts, question groups and upload images/audio where they belong.",
            )}
          </Alert>
        )}
        {mediaPending > 0 && (
          <Alert color="blue" role="status">
            {t(
              "Đang tải media. Chờ hoàn tất trước khi lưu hoặc rời trang.",
              "Media is uploading. Wait before saving or leaving.",
            )}
          </Alert>
        )}
        {initial.reviewNote && (
          <Alert color="orange" title={t("Lý do trả lại", "Review feedback")}>
            {initial.reviewNote}
          </Alert>
        )}
        {restore && (
          <Alert color="blue">
            {t(
              `Đã khôi phục bản tự lưu lúc ${restore.savedAt.toLocaleString("vi-VN")}. Chưa lưu nháp.`,
              `Restored the autosave from ${restore.savedAt.toLocaleString("en-US")}. Not saved as a draft yet.`,
            )}
            {!readonly && (
              <Group mt="sm">
                <Button
                  variant="light"
                  disabled={busy}
                  onClick={async () => {
                    if (
                      !(await confirm({
                        title: t("Bỏ bản tự lưu?", "Discard the autosave?"),
                        body: t(
                          "Những gì chưa lưu nháp sẽ mất, trình soạn mở lại nội dung đã lưu (hoặc trang trắng nếu đang tạo mới).",
                          "What was not saved as a draft is lost; the editor reopens the saved content (or a blank one when creating).",
                        ),
                        confirmLabel: t("Bỏ bản tự lưu", "Discard autosave"),
                        danger: true,
                      }))
                    )
                      return;
                    // ---------------- [1]. Let an autosave on its way land first, so it cannot bring the draft back after the delete ----------------
                    await draft.flush();
                    // ---------------- [2]. Delete it, then open again on what the server has ----------------
                    if (await discardAutosave()) onReload();
                  }}
                >
                  {t("Bỏ bản tự lưu", "Discard autosave")}
                </Button>
              </Group>
            )}
          </Alert>
        )}
        {draft.status === "conflict" && (
          <AutosaveConflictModal onChoose={draft.resolveConflict} />
        )}
        {readonly && (
          <Alert color="blue">
            {t(
              "Nội dung đang duyệt, đã xuất bản hoặc lưu trữ được khóa sửa. Lịch sử học được bảo toàn.",
              "Content under review, published or archived is read-only to preserve learner history.",
            )}
          </Alert>
        )}
        {failure && (
          <Alert color="orange" role="alert">
            {failure}
            <Group mt="sm">
              <Button variant="default" onClick={downloadDraft}>
                {t("Tải nháp xuống máy", "Download draft")}
              </Button>
              <Button
                variant="light"
                onClick={async () => {
                  if (
                    await confirm({
                      title: t(
                        "Tải bản hiện hành?",
                        "Reload the current version?",
                      ),
                      body: t(
                        "Tải bản mới sẽ thay nội dung đang hiển thị. Hãy tải nháp xuống trước để có thể đối chiếu lại.",
                        "It replaces what is on screen. Download your draft first so you can compare your changes.",
                      ),
                      confirmLabel: t("Tải bản hiện hành", "Reload"),
                      danger: true,
                    })
                  )
                    location.reload();
                }}
              >
                {t("Tải bản hiện hành", "Reload current version")}
              </Button>
            </Group>
          </Alert>
        )}
        <Tabs value={tab} onChange={setTab}>
          <Tabs.List>
            <Tabs.Tab value="edit">
              {t("Soạn nội dung", "Edit content")}
            </Tabs.Tab>
            <Tabs.Tab value="preview">
              {t("Xem trước và đáp án", "Preview and answer key")}
            </Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value="edit" pt="lg">
            <Stack gap="lg">
              <Card withBorder>
                <Stack>
                  {metadataFields.map((f) => (
                    <TextInput
                      key={f.key}
                      label={isVi ? f.vi : f.en}
                      required={f.required}
                      maxLength={
                        kind === "EXAM" && f.key === "title"
                          ? 100
                          : f.key === "description"
                            ? 2000
                            : 200
                      }
                      value={f.value}
                      disabled={disabled}
                      error={errors[`metadata.${f.key}`]}
                      onChange={(e) => f.change(e.currentTarget.value)}
                    />
                  ))}
                  <Select
                    label={t(
                      "Trình độ CEFR (tùy chọn)",
                      "CEFR level (optional)",
                    )}
                    data={["A1", "A2", "B1", "B2", "C1", "C2"]}
                    clearable
                    value={doc.metadata.targetLevel ?? null}
                    disabled={disabled}
                    onChange={setTargetLevel}
                  />
                  {isDictationDocument(doc) && (
                    <Select
                      label={t(
                        "Chứng chỉ (tùy chọn)",
                        "Certificate (optional)",
                      )}
                      description={t(
                        "Để trống nếu là bài luyện chung. Lộ trình chỉ đưa bài IELTS cho người luyện IELTS, bài TOEIC cho người luyện TOEIC.",
                        "Leave empty for general practice. Roadmaps give IELTS items only to IELTS learners, TOEIC items only to TOEIC learners.",
                      )}
                      data={["IELTS", "TOEIC"]}
                      clearable
                      value={doc.metadata.certificateType ?? null}
                      disabled={disabled}
                      onChange={(v) =>
                        patchDictation({
                          certificateType:
                            enumValue(CertificateType, v) ?? null,
                        })
                      }
                    />
                  )}
                  {isExamDocument(doc) && (
                    <>
                      <Group grow>
                        <Select
                          label={t("Loại đề", "Exam type")}
                          data={[
                            { value: "MOCK", label: t("Thi thử", "Mock exam") },
                            {
                              value: "PLACEMENT",
                              label: t("Kiểm tra đầu vào", "Placement test"),
                            },
                            {
                              value: "LEVEL_CHECK",
                              label: t(
                                "Đo trình độ (từ vựng, ngữ pháp, nghe)",
                                "Level check (vocabulary, grammar, listening)",
                              ),
                            },
                          ]}
                          value={doc.metadata.examType}
                          disabled={disabled}
                          allowDeselect={false}
                          onChange={(v) =>
                            update(isExamDocument, (d) => ({
                              ...d,
                              metadata: {
                                ...d.metadata,
                                examType: enumValue(ExamType, v) ?? "MOCK",
                                // Only a level check is chosen by purpose.
                                learningPurpose:
                                  v === "LEVEL_CHECK"
                                    ? (d.metadata.learningPurpose ?? null)
                                    : null,
                              },
                            }))
                          }
                        />
                        {/* In minutes, as a paper's time is thought of (92, not
                            5520); stored in seconds as the backend keeps it. */}
                        <NumberInput
                          label={t(
                            "Thời gian làm bài (phút)",
                            "Duration (minutes)",
                          )}
                          min={1}
                          allowDecimal={false}
                          suffix={t(" phút", " min")}
                          error={errors["metadata.durationSeconds"]}
                          value={
                            doc.metadata.durationSeconds
                              ? Math.round(doc.metadata.durationSeconds / 60)
                              : ""
                          }
                          disabled={disabled}
                          onChange={(v) =>
                            patchExam({
                              durationSeconds:
                                v === "" ? 0 : Math.round(Number(v) * 60),
                            })
                          }
                        />
                      </Group>
                      {doc.metadata.examType === "LEVEL_CHECK" && (
                        <Select
                          label={t("Dành cho mục đích học", "Learning purpose")}
                          description={t(
                            "Người học có mục đích chính này sẽ được ưu tiên đề này. Để trống là đề chung.",
                            "Learners whose main goal is this get this paper first. Leave empty for the general paper.",
                          )}
                          placeholder={t("Đề chung", "General paper")}
                          data={LEVEL_CHECK_PURPOSES.map((purpose) => ({
                            value: purpose.value,
                            label: t(purpose.vi, purpose.en),
                          }))}
                          clearable
                          value={doc.metadata.learningPurpose ?? null}
                          disabled={disabled}
                          onChange={(v) =>
                            patchExam({
                              learningPurpose:
                                enumValue(ExamLearningPurpose, v) ?? null,
                            })
                          }
                        />
                      )}
                      <Group grow>
                        <Select
                          label={t(
                            "Chứng chỉ (tùy chọn)",
                            "Certificate (optional)",
                          )}
                          data={["IELTS", "TOEIC"]}
                          clearable
                          value={doc.metadata.certificateType ?? null}
                          disabled={disabled}
                          onChange={(v) =>
                            patchExam({
                              certificateType:
                                enumValue(CertificateType, v) ?? null,
                              certificateVariant: null,
                            })
                          }
                        />
                        <Select
                          label={t(
                            "Phiên bản chứng chỉ",
                            "Certificate variant",
                          )}
                          data={
                            doc.metadata.certificateType === "IELTS"
                              ? ["ACADEMIC", "GENERAL"]
                              : doc.metadata.certificateType === "TOEIC"
                                ? ["LR"]
                                : []
                          }
                          value={doc.metadata.certificateVariant ?? null}
                          disabled={disabled || !doc.metadata.certificateType}
                          error={errors["metadata.certificateVariant"]}
                          onChange={(v) =>
                            patchExam({
                              certificateVariant:
                                enumValue(CertificateVariant, v) ?? null,
                            })
                          }
                        />
                        <NumberInput
                          label={t(
                            "Điểm đạt (tùy chọn)",
                            "Passing score (optional)",
                          )}
                          min={0}
                          value={doc.metadata.passScore ?? ""}
                          max={9999.9}
                          decimalScale={1}
                          disabled={disabled}
                          error={errors["metadata.passScore"]}
                          onChange={(v) =>
                            patchExam({
                              passScore: v === "" ? null : Number(v),
                            })
                          }
                        />
                      </Group>
                      {(hasProductiveSection(doc.content.sections) ||
                        doc.metadata.submissionWindowSeconds != null) && (
                        <SubmissionWindowInput
                          seconds={doc.metadata.submissionWindowSeconds}
                          required={hasProductiveSection(doc.content.sections)}
                          disabled={disabled}
                          error={errors["metadata.submissionWindowSeconds"]}
                          onChange={(seconds) =>
                            patchExam({ submissionWindowSeconds: seconds })
                          }
                        />
                      )}
                      <Text>
                        {t("Tổng điểm từ câu hỏi:", "Total question points:")}{" "}
                        {doc.content.sections.reduce(
                          (n, s) => n + s.maxRawScore,
                          0,
                        )}
                      </Text>
                    </>
                  )}
                </Stack>
              </Card>
              {isExamDocument(doc) ? (
                <ExamTreeEditor
                  onMediaBusy={mediaBusy}
                  media={initial.media}
                  id={initial.id}
                  disabled={disabled}
                  sections={doc.content.sections}
                  certificateType={doc.metadata.certificateType}
                  errors={errors}
                  change={(sections) =>
                    update(isExamDocument, (d) => ({
                      ...d,
                      metadata: withSubmissionWindowDefault(
                        d.metadata,
                        sections,
                      ),
                      content: { sections },
                    }))
                  }
                />
              ) : (
                <>
                  <Accordion multiple defaultValue={["0"]}>
                    {isFlashcardDocument(doc)
                      ? doc.content.cards.map((card, i) => {
                          const cards = doc.content.cards;
                          const setCard = (value: FlashcardCardDraft) =>
                            setCards(
                              cards.map((c, j) => (j === i ? value : c)),
                            );
                          return (
                            <EntryItem
                              key={i}
                              index={i}
                              summary={
                                card.lemma || t("Nội dung mới", "New item")
                              }
                              removable={!disabled && cards.length !== 1}
                              remove={async () => {
                                if (await confirmEntryRemoval())
                                  setCards(cards.filter((_, j) => i !== j));
                              }}
                            >
                              <Fields
                                fields={cardFields}
                                value={card}
                                change={setCard}
                                errors={errors}
                                prefix={`content.cards[${i}]`}
                                disabled={disabled}
                              />
                              <Select
                                label={t(
                                  "Trình độ từ (tùy chọn)",
                                  "Word level (optional)",
                                )}
                                clearable
                                data={["A1", "A2", "B1", "B2", "C1", "C2"]}
                                value={card.cefrLevel ?? null}
                                disabled={disabled}
                                onChange={(v) =>
                                  setCard({ ...card, cefrLevel: v })
                                }
                              />
                              <Group grow align="flex-start">
                                {(["Us", "Uk"] as const).map((accent) => (
                                  <AuthoringMedia
                                    onBusyChange={mediaBusy}
                                    key={accent}
                                    kind="FLASHCARD_SET"
                                    label={t(
                                      `Tải audio ${accent.toUpperCase()}`,
                                      `Upload ${accent.toUpperCase()} audio`,
                                    )}
                                    disabled={disabled}
                                    url={
                                      card[`audio${accent}Url`] ??
                                      doc.media?.[
                                        card[`audio${accent}ObjectKey`] ?? ""
                                      ]
                                    }
                                    onUploaded={(key, url) =>
                                      setCard({
                                        ...card,
                                        [`audio${accent}ObjectKey`]: key,
                                        [`audio${accent}Url`]: url,
                                      })
                                    }
                                  />
                                ))}
                              </Group>
                            </EntryItem>
                          );
                        })
                      : isDictationDocument(doc)
                        ? doc.sentences.map((sentence, i) => {
                            const sentences = doc.sentences;
                            const prefix = `sentences[${i}]`;
                            const setSentence = (
                              value: DictationSentenceDraft,
                            ) =>
                              setSentences(
                                sentences.map((s, j) => (j === i ? value : s)),
                              );
                            return (
                              <EntryItem
                                key={i}
                                index={i}
                                summary={
                                  sentence.text || t("Nội dung mới", "New item")
                                }
                                removable={!disabled && sentences.length !== 1}
                                remove={async () => {
                                  if (await confirmEntryRemoval())
                                    setSentences(
                                      sentences.filter((_, j) => i !== j),
                                    );
                                }}
                              >
                                <Fields
                                  fields={sentenceFields}
                                  value={sentence}
                                  change={setSentence}
                                  errors={errors}
                                  prefix={prefix}
                                  disabled={disabled}
                                />
                                <AuthoringMedia
                                  onBusyChange={mediaBusy}
                                  kind="DICTATION_LESSON"
                                  disabled={disabled}
                                  url={
                                    sentence.audioUrl ??
                                    (sentence.audioObjectKey
                                      ? doc.media?.[sentence.audioObjectKey]
                                      : undefined)
                                  }
                                  onUploaded={(key, url, seconds) =>
                                    setSentence({
                                      ...sentence,
                                      audioObjectKey: key,
                                      audioUrl: url,
                                      audioDurationSeconds: seconds ?? 1,
                                      audioStartMs: null,
                                      audioEndMs: null,
                                    })
                                  }
                                />
                                {errors[`${prefix}.audioObjectKey`] && (
                                  <Text c="red" role="alert">
                                    {errors[`${prefix}.audioObjectKey`]}
                                  </Text>
                                )}
                                {sentence.audioStartMs != null && (
                                  <Text c="dimmed">
                                    {t(
                                      "Đoạn audio được giữ:",
                                      "Preserved audio segment:",
                                    )}{" "}
                                    {sentence.audioStartMs / 1000}–
                                    {(sentence.audioEndMs ?? 0) / 1000}s
                                  </Text>
                                )}
                              </EntryItem>
                            );
                          })
                        : null}
                  </Accordion>
                  <Button
                    variant="light"
                    disabled={
                      disabled ||
                      (isFlashcardDocument(doc)
                        ? doc.content.cards.length >= 500
                        : isDictationDocument(doc) &&
                          doc.sentences.length >= 200)
                    }
                    onClick={() =>
                      isFlashcardDocument(doc)
                        ? setCards([...doc.content.cards, blankCard()])
                        : isDictationDocument(doc) &&
                          setSentences([...doc.sentences, blankSentence()])
                    }
                  >
                    {t("Thêm nội dung", "Add item")}
                  </Button>
                </>
              )}
            </Stack>
          </Tabs.Panel>
          <Tabs.Panel value="preview" pt="lg">
            <Stack>
              <ContentPreview doc={doc} />
              {initial.id && (
                <AuthoringReviewActions
                  key={initial.status}
                  kind={kind}
                  id={initial.id}
                  status={initial.status}
                  dirty={dirty}
                  refresh={async () => {
                    const updated = await queryClient.fetchQuery({
                      ...authoringQueries.document(api, kind, initial.id!),
                      staleTime: 0,
                      gcTime: 0,
                    });
                    saved(updated);
                  }}
                />
              )}
            </Stack>
          </Tabs.Panel>
        </Tabs>
        {/* The save bar belongs to editing: on the preview tab, or when the
            content is read-only, there is nothing to save. Going back is the
            "Back" at the top of the page. */}
        {tab === "edit" && !readonly && (
          <Group
            justify="space-between"
            style={{
              position: "sticky",
              bottom: 0,
              padding: "12px 0",
              background: "var(--mantine-color-body)",
              zIndex: 3,
            }}
          >
            <Stack gap={0} aria-live="polite">
              <Text size="sm">
                {dirty
                  ? t("Có thay đổi chưa lưu nháp", "Unsaved changes")
                  : t("Không có thay đổi chưa lưu", "No unsaved changes")}
              </Text>
              <Text size="xs" c="dimmed">
                {autosaveText}
              </Text>
            </Stack>
            <Button loading={busy} disabled={mediaPending > 0} onClick={save}>
              {t("Lưu nháp", "Save draft")}
            </Button>
          </Group>
        )}
      </Stack>
    </EditorFrame>
  );
}
/** One folded item of a list of cards or sentences, with the button that takes it out. */
function EntryItem({
  index,
  summary,
  removable,
  remove,
  children,
}: {
  index: number;
  summary: string;
  removable: boolean;
  remove: () => void;
  children: ReactNode;
}) {
  const { isVi } = useLanguage();
  return (
    <Accordion.Item value={String(index)}>
      <Accordion.Control>
        {index + 1}. {summary}
      </Accordion.Control>
      <Accordion.Panel>
        <Stack>
          {children}
          <Button
            variant="subtle"
            color="red"
            disabled={!removable}
            onClick={remove}
          >
            {isVi ? "Xóa mục" : "Remove item"}
          </Button>
        </Stack>
      </Accordion.Panel>
    </Accordion.Item>
  );
}
function ContentPreview({ doc }: { doc: AuthoringDocument }) {
  const { isVi } = useLanguage();
  const t = (vi: string, en: string) => (isVi ? vi : en);
  const block = (text?: string | null) =>
    text ? (
      <Text style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
        {text}
      </Text>
    ) : null;
  const media = (node: {
    audioObjectKey?: string | null;
    imageObjectKey?: string | null;
    audioUrl?: string;
    imageUrl?: string;
  }) => (
    <>
      {(node.audioUrl ||
        (node.audioObjectKey && doc.media?.[node.audioObjectKey])) && (
        <audio
          controls
          src={node.audioUrl ?? doc.media?.[node.audioObjectKey!]}
          style={{ width: "100%" }}
        />
      )}
      {(node.imageUrl ||
        (node.imageObjectKey && doc.media?.[node.imageObjectKey])) && (
        <Image
          alt={t("Ảnh trong đề", "Question image")}
          src={node.imageUrl ?? doc.media?.[node.imageObjectKey!]}
          fit="contain"
          mah={320}
        />
      )}
    </>
  );
  return (
    <Stack>
      <Card withBorder>
        <Text fw={700} size="xl">
          {isFlashcardDocument(doc) ? doc.metadata.name : doc.metadata.title}
        </Text>
        {!isDictationDocument(doc) && block(doc.metadata.description)}
      </Card>
      {isFlashcardDocument(doc) &&
        doc.content.cards.map((e, i) => (
          <Card key={i} withBorder>
            <Stack gap="sm">
              <Text fw={600}>
                {i + 1}. {e.lemma}
              </Text>
              {block(e.ipaUs)}
              {block(e.ipaUk)}
              {(e.audioUsUrl ||
                (e.audioUsObjectKey && doc.media?.[e.audioUsObjectKey])) && (
                <Stack gap="xs">
                  <Text size="sm">US</Text>
                  <audio
                    controls
                    src={e.audioUsUrl ?? doc.media?.[e.audioUsObjectKey!]}
                    style={{ width: "100%" }}
                  />
                </Stack>
              )}
              {(e.audioUkUrl ||
                (e.audioUkObjectKey && doc.media?.[e.audioUkObjectKey])) && (
                <Stack gap="xs">
                  <Text size="sm">UK</Text>
                  <audio
                    controls
                    src={e.audioUkUrl ?? doc.media?.[e.audioUkObjectKey!]}
                    style={{ width: "100%" }}
                  />
                </Stack>
              )}
              {block(e.definitionEn)}
              {block(e.definitionVi)}
              {block(e.exampleSentence)}
              {block(e.exampleTranslationVi)}
              {block(e.mnemonicTipVi)}
            </Stack>
          </Card>
        ))}
      {isDictationDocument(doc) &&
        doc.sentences.map((e, i) => (
          <Card key={i} withBorder>
            <Stack gap="sm">
              <Text fw={600}>
                {i + 1}. {e.text}
              </Text>
              {media(e)}
              {block(e.translationVi)}
            </Stack>
          </Card>
        ))}
      {isExamDocument(doc) &&
        doc.content.sections.map((s, si) => (
          <Card key={si} withBorder>
            <Stack>
              <Text fw={700}>
                {s.sectionType} · {s.maxRawScore} {t("điểm", "points")}
              </Text>
              {/* One fold per part: a long paper reads as a list of parts,
                  and the one opened is the one shown - no scrolling past the
                  rest. Clicking it again folds it. */}
              <Accordion multiple variant="separated">
                {s.parts.map((p, pi) => (
                  <Accordion.Item key={pi} value={String(pi)}>
                    <Accordion.Control>
                      <Text fw={600} span>
                        {p.title || `${t("Phần", "Part")} ${pi + 1}`}
                      </Text>
                      <Text c="dimmed" size="sm" span>
                        {" "}
                        ·{" "}
                        {p.questionSets.reduce(
                          (sum, set) => sum + set.questions.length,
                          0,
                        )}{" "}
                        {t("câu", "questions")}
                      </Text>
                    </Accordion.Control>
                    <Accordion.Panel>
                      <Stack>
                        {block(p.instruction)}
                        {block(p.content)}
                        {media(p)}
                        {p.questionSets.map((set, qi) => (
                          <Stack key={qi}>
                            <Text fw={600}>{set.title}</Text>
                            {block(set.instruction)}
                            {block(set.content)}
                            {media(set)}
                            {set.questions.map((q) => (
                              <Card key={q.orderNo} withBorder>
                                <Stack>
                                  <Text fw={600}>
                                    {q.orderNo}. {q.content}
                                  </Text>
                                  {q.options.map((o, oi) => (
                                    <Text
                                      key={oi}
                                      c={o.correct ? "teal" : "dimmed"}
                                    >
                                      {String.fromCharCode(65 + oi)}.{" "}
                                      {o.content} {o.correct ? "✓" : ""}
                                    </Text>
                                  ))}
                                  {block(q.explanation)}
                                </Stack>
                              </Card>
                            ))}
                          </Stack>
                        ))}
                      </Stack>
                    </Accordion.Panel>
                  </Accordion.Item>
                ))}
              </Accordion>
            </Stack>
          </Card>
        ))}
    </Stack>
  );
}
