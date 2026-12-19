import {
  ExamQuestionType,
  examMutations,
  examQueries,
  type ExamAnswerInput,
  type ExamSectionType,
  type SectionSitting,
  type SectionState,
} from "@englow3/api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Stack, router, useLocalSearchParams } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { Alert, View } from "react-native";
import { File } from "expo-file-system";
import {
  awaitingAnswers,
  closedBeforeHandIn,
  createSectionDraftWriter,
  isSubmittedAnswers,
  nextWrittenSection,
  sectionLock,
  writingTaskOf,
  type SectionLock,
} from "@englow3/contracts";
import { useAuth } from "@/features/auth/AuthProvider";
import { useCountdown } from "@/features/shared/useCountdown";
import { formatDuration } from "@/features/shared/labels";
import { api } from "@/lib/api/client";
import { errorMessage } from "@/lib/errors";
import { uploadToSignedUrl } from "@/lib/upload";
import { useDeviceDraft } from "@/lib/useDeviceDraft";
import { ExamQuestion, Stimulus } from "@/features/exam/ExamQuestion";
import { isTyped, type Paper, type ExamAnswer } from "@/features/exam/answers";
import { ProductiveAnswerResult } from "@/features/exam/ProductiveAnswerResult";
import {
  SECTION_LABELS,
  SECTION_STATUS_LABELS,
  SITTING_POLL_INTERVAL_MS,
  SITTING_STATUS_LABELS,
} from "@/features/exam/sectionLabels";
import {
  sectionErrorMessage,
  type SectionFailureContext,
} from "@/features/exam/sectionErrors";
import { SittingSummary } from "@/features/exam/SittingSummary";
import { useRecorder, ClipPlayer, type Recording } from "@/ui/audio";
import {
  AppText,
  Badge,
  Button,
  Card,
  Chip,
  ChipRow,
  LoadingState,
  Notice,
  Screen,
  Section,
  TextField,
} from "@/ui/components";
import { spacing } from "@/ui/theme";
const LOCK_REASONS: Record<SectionLock, string> = {
  CLOSED: "Lượt thi đã quá hạn nộp bài.",
  ANOTHER_RUNNING: "Nộp phần đang làm trước đã.",
  EARLIER_FIRST: "Làm lần lượt theo thứ tự của đề.",
  SPEAKING_BETWEEN:
    "Speaking làm trước hoặc sau cả Listening, Reading, Writing.",
};
/**
 * The sections of an attempt, read from the server every time it is asked: a
 * sitting changes under the learner (a clock runs out, a marking arrives), so
 * what an earlier read left in the cache is never the answer.
 */
function useSectionsReader(attemptId: string) {
  const client = useQueryClient();
  return useCallback(
    () =>
      client.fetchQuery({
        ...examQueries.sections(api, attemptId),
        staleTime: 0,
      }),
    [client, attemptId],
  );
}
/**
 * A sitting that is no longer open is read back on the result screen, which
 * shows the learner's answers and marks; this screen is only for sitting it.
 */
function showResult(attemptId: string) {
  router.replace({
    pathname: "/exams/result/[attemptId]",
    params: { attemptId },
  });
}
export default function SectionSittingScreen() {
  const { attemptId } = useLocalSearchParams<{ attemptId: string }>();
  const readSections = useSectionsReader(attemptId);
  const [initial, setInitial] = useState<SectionSitting | null>(null),
    [error, setError] = useState<{ failure: unknown } | null>(null);
  // A finished sitting never mounts the sitting UI, so it does not flash up
  // before the result replaces it.
  const open = useCallback(
    (v: SectionSitting) => {
      if (v.status === "IN_PROGRESS") setInitial(v);
      else showResult(attemptId);
    },
    [attemptId],
  );
  useEffect(() => {
    let active = true;
    readSections()
      .then((v) => {
        if (active) open(v);
      })
      .catch((failure) => {
        if (active) setError({ failure });
      });
    return () => {
      active = false;
    };
  }, [readSections, open]);
  return initial ? (
    <Loaded key={attemptId} initial={initial} />
  ) : (
    <Screen>
      <Stack.Screen options={{ title: "Lượt thi" }} />
      {error ? (
        <>
          <Notice
            message={errorMessage(
              error.failure,
              {},
              "Không mở được lượt thi. Kiểm tra mạng rồi thử lại.",
            )}
          />
          <Button
            title="Thử lại"
            onPress={() => {
              setError(null);
              void readSections()
                .then(open)
                .catch((failure) => setError({ failure }));
            }}
          />
        </>
      ) : (
        <LoadingState />
      )}
    </Screen>
  );
}
function Loaded({ initial }: { initial: SectionSitting }) {
  const { me } = useAuth();
  const [data, setData] = useState(initial),
    [selected, setSelected] = useState<ExamSectionType | null>(null),
    [busy, setBusy] = useState(false),
    [error, setError] = useState<{ message: string; save: boolean } | null>(
      null,
    );
  const pending = useRef(false),
    timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const attemptId = initial.attemptId;
  const readSections = useSectionsReader(attemptId);
  const { mutateAsync: saveSectionDraft } = useMutation(
    examMutations.saveSectionDraft(api),
  );
  const { mutateAsync: openSection } = useMutation(
    examMutations.openSection(api),
  );
  const { mutateAsync: submitSection } = useMutation(
    examMutations.submitSection(api),
  );
  const [writer] = useState(() =>
    createSectionDraftWriter(initial.draftVersion, (type, version, answers) =>
      saveSectionDraft({ attemptId, section: type, version, answers }),
    ),
  );
  // Read afresh on every visit, and not kept after it: the links to the
  // paper's audio and images are signed and expire.
  const paper = useQuery({
    ...examQueries.paper(api, attemptId),
    gcTime: 0,
  });
  const reload = () =>
    void readSections()
      .then(setData)
      .catch(() =>
        setError({
          message: "Chưa cập nhật được trạng thái hết giờ. Thử tải lại.",
          save: false,
        }),
      );
  const current = data.sections.find((s) => s.type === selected);
  // A sectioned paper carries the parts of opened sections only; the rest are bare outlines.
  const section = paper.data?.sections.find(
    (s) => s.sectionType === selected && s.parts.length > 0,
  );
  const seconds = useCountdown(
    current?.status === "IN_PROGRESS" ? current.expiresAt : null,
    // An open Editor hands its answers in itself (handInAtExpiry); without one there is only the state to refresh.
    () => {
      if (!section) reload();
    },
  );
  useEffect(() => {
    // A read that lands after the learner left must not move them on.
    let active = true;
    const tick = setInterval(() => {
      if (!pending.current)
        void readSections()
          .then((v) => {
            if (!active) return;
            // The last section was handed in (here or on another device, or its
            // clock ran out): the sitting is over, so read it on the result screen.
            if (v.status === "IN_PROGRESS") setData(v);
            else showResult(attemptId);
          })
          .catch(() => undefined);
    }, SITTING_POLL_INTERVAL_MS);
    return () => {
      active = false;
      clearInterval(tick);
    };
  }, [readSections, attemptId]);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  function explain(f: unknown, context: SectionFailureContext = "save") {
    return {
      message: sectionErrorMessage(f, context),
      // Only a failed save is helped by saving again.
      save: context === "save",
    };
  }
  async function flush() {
    if (timer.current) clearTimeout(timer.current);
    const result = await writer.flush();
    if (result) setData(result);
  }
  async function act(
    type: ExamSectionType,
    action: "open" | "submit",
    answers?: ExamAnswerInput[],
  ) {
    if (pending.current) return;
    pending.current = true;
    setBusy(true);
    setError(null);
    try {
      if (action !== "submit" || seconds === null || seconds > 0) await flush();
      if (
        action === "open" &&
        data.sections.find((s) => s.type === type)?.status !== "NOT_STARTED"
      ) {
        setSelected(type);
        // Opened on another device after the paper was read.
        if (
          !paper.data?.sections.some(
            (s) => s.sectionType === type && s.parts.length > 0,
          )
        )
          void paper.refetch();
        return;
      }
      const result =
        action === "submit"
          ? await submitSection({
              attemptId,
              section: type,
              answers: answers ?? [],
            })
          : await openSection({ attemptId, section: type });
      if (action === "submit") writer.close(type);
      setData(result);
      setSelected(type);
      if (action === "open") await paper.refetch();
      // A written skill follows back to back, as in the real IELTS.
      const next =
        action === "submit" ? nextWrittenSection(result, type) : null;
      if (next && !sectionLock(result, next)) {
        setData(await openSection({ attemptId, section: next }));
        setSelected(next);
        await paper.refetch();
      }
    } catch (f) {
      setError(explain(f, action === "open" ? "open" : "save"));
      // A refused open usually means the sitting moved on (a deadline passed): show where it stands.
      if (action === "open")
        void readSections()
          .then(setData)
          .catch(() => undefined);
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }
  const expiredHandIn = useRef<ExamSectionType | null>(null);
  /** The clock ran out: hand in the answers on screen once, unsaved edits included, then show where the section stands. */
  async function handInAtExpiry(
    type: ExamSectionType,
    answers: ExamAnswerInput[],
  ) {
    if (pending.current || expiredHandIn.current === type) return;
    expiredHandIn.current = type;
    if (timer.current) clearTimeout(timer.current);
    writer.close(type);
    pending.current = true;
    setBusy(true);
    setError(null);
    try {
      await submitSection({ attemptId, section: type, answers });
    } catch (f) {
      // Refused as closed: the server has already handed in its last draft.
      if (!closedBeforeHandIn(f))
        setError({ message: sectionErrorMessage(f, "save"), save: false });
    } finally {
      pending.current = false;
      setBusy(false);
    }
    reload();
  }
  function changed(type: ExamSectionType, answers: ExamAnswerInput[]) {
    writer.enqueue(type, answers);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      void flush()
        .then(() => setError(null))
        .catch((f) => setError(explain(f)));
    }, 600);
  }
  const awaiting = awaitingAnswers(data.answers, paper.data);
  return (
    <Screen>
      <Stack.Screen options={{ title: data.title }} />
      <AppText variant="heading">{data.title}</AppText>
      <Badge label={SITTING_STATUS_LABELS[data.status]} />
      <AppText tone="muted">
        Hạn nộp:{" "}
        {data.deadlineAt
          ? new Date(data.deadlineAt).toLocaleString("vi-VN")
          : "—"}
        .{" "}
        {data.mode === "PRACTICE"
          ? ""
          : "Như IELTS thật: Listening, Reading, Writing làm liền nhau theo thứ tự, nộp phần này là vào ngay phần sau; Speaking làm trước hoặc sau cả ba. "}
        Mỗi phần có đồng hồ riêng; rời trang không dừng đồng hồ. Hết giờ, phần
        đang mở được nộp với các câu trả lời đang có; nếu đã rời trang, hệ thống
        nộp nháp đã lưu cuối cùng.
      </AppText>
      <SittingSummary
        overallBand={data.overallBand}
        estimated={data.estimated}
        gradingDeadlineAt={data.gradingDeadlineAt}
        awaiting={awaiting}
      />
      <Notice message={error?.message} />
      {error?.save ? (
        <Button
          title="Lưu lại"
          disabled={busy}
          onPress={() =>
            void flush()
              .then(() => setError(null))
              .catch((f) => setError(explain(f)))
          }
        />
      ) : null}
      <ChipRow>
        {data.sections.map((s) => (
          <Chip
            key={s.id}
            label={`${SECTION_LABELS[s.type]} · ${SECTION_STATUS_LABELS[s.status]}${awaiting.some((a) => a.place?.sectionType === s.type) ? " · đang chấm" : ""}${s.band != null ? ` · Band ${s.band.toFixed(1)}` : ""}`}
            selected={s.type === selected}
            onPress={() => {
              if (busy) return;
              const lock = sectionLock(data, s.type);
              if (lock) setError({ message: LOCK_REASONS[lock], save: false });
              else void act(s.type, "open");
            }}
          />
        ))}
      </ChipRow>
      {paper.error ? (
        <>
          <Notice message="Không tải được đề bài." />
          <Button title="Thử lại" onPress={() => void paper.refetch()} />
        </>
      ) : null}
      {section && current ? (
        <Editor
          key={section.id}
          owner={me?.id}
          attemptId={initial.attemptId}
          section={section}
          state={current}
          initialAnswers={data.draftAnswers}
          results={data.answers}
          busy={busy}
          seconds={seconds}
          onChange={(v) => changed(current.type, v)}
          onSubmit={(v) => void act(current.type, "submit", v)}
          onExpire={(v) => void handInAtExpiry(current.type, v)}
          onBusy={setBusy}
        />
      ) : null}
    </Screen>
  );
}
function Editor({
  owner,
  attemptId,
  section,
  state,
  initialAnswers,
  results,
  busy,
  seconds,
  onChange,
  onSubmit,
  onExpire,
  onBusy,
}: {
  owner?: string;
  attemptId: string;
  section: Paper["sections"][number];
  state: SectionState;
  initialAnswers: ExamAnswerInput[];
  results: SectionSitting["answers"];
  busy: boolean;
  seconds: number | null;
  onChange: (v: ExamAnswerInput[]) => void;
  onSubmit: (v: ExamAnswerInput[]) => void;
  /** The clock ran out: hand these answers in without asking. Called again on later renders; the screen sends it once. */
  onExpire: (v: ExamAnswerInput[]) => void;
  onBusy: (v: boolean) => void;
}) {
  const ids = new Set(
    section.parts.flatMap((p) =>
      p.questionSets.flatMap((s) => s.questions.map((q) => q.id)),
    ),
  );
  const draft = useDeviceDraft(
    owner,
    `section:${attemptId}:${section.id}`,
    initialAnswers.filter((v) => ids.has(v.questionId)),
    isSubmittedAnswers,
  );
  const { markSaved } = draft;
  useEffect(() => {
    if (state.status !== "IN_PROGRESS" && state.status !== "NOT_STARTED")
      markSaved();
  }, [state.status, markSaved]);
  const answers = draft.value;
  const handedIn = state.status !== "IN_PROGRESS";
  // Time up: the answers on screen go in, not only the last saved draft. A
  // recording still in flight (busy) is waited for, as the submit button does.
  useEffect(() => {
    if (seconds === 0 && !handedIn && !busy && draft.ready) onExpire(answers);
  }, [seconds, handedIn, busy, draft.ready, answers, onExpire]);
  const locked = busy || !draft.ready || handedIn || seconds === 0;
  function change(id: string, value: Partial<ExamAnswerInput>) {
    if (locked) return;
    const old = answers.find((v) => v.questionId === id) ?? {
      questionId: id,
      selectedOptionIds: [],
    };
    const next = [
      ...answers.filter((v) => v.questionId !== id),
      { ...old, ...value },
    ];
    draft.setValue(next);
    onChange(next);
  }
  function choice(id: string, value: ExamAnswer | undefined) {
    change(id, {
      selectedOptionIds:
        typeof value === "string" ? [value] : Array.isArray(value) ? value : [],
      textAnswer: isTyped(value) ? value.text : null,
    });
  }
  return (
    <Section
      title={`${SECTION_LABELS[state.type]}${seconds != null ? ` · ${formatDuration(seconds)}` : ""}`}
    >
      {draft.restored ? (
        <Notice
          tone="info"
          message="Đã khôi phục bản nháp trên thiết bị. Bấm Lưu nháp để gửi nội dung khôi phục lên máy chủ."
        />
      ) : null}
      <Notice
        message={
          draft.storageError
            ? "Chưa lưu được nháp trên thiết bị. Hãy giữ màn hình mở và lưu lên máy chủ trước khi rời đi."
            : null
        }
      />
      {section.parts.map((part) => (
        <View key={part.id} style={{ marginBottom: spacing.lg }}>
          <AppText variant="heading">{part.title}</AppText>
          <AppText>{part.instruction}</AppText>
          <Stimulus
            content={part.content}
            audioUrl={part.audioUrl}
            imageUrl={part.imageUrl}
          />
          {part.questionSets.map((set) => (
            <View key={set.id}>
              <AppText variant="label">{set.title}</AppText>
              <AppText>{set.instruction}</AppText>
              <Stimulus
                content={set.content}
                audioUrl={set.audioUrl}
                imageUrl={set.imageUrl}
              />
              {set.questions.map((q) => {
                const answer = answers.find((a) => a.questionId === q.id),
                  result = results.find((r) => r.questionId === q.id);
                return (
                  <Card key={q.id} style={{ marginBottom: spacing.md }}>
                    <AppText variant="label">
                      {q.numberFrom}. {q.content}
                    </AppText>
                    {handedIn &&
                    (q.questionType === ExamQuestionType.WRITTEN_RESPONSE ||
                      q.questionType === ExamQuestionType.SPOKEN_RESPONSE) ? (
                      <ProductiveAnswerResult
                        kind={
                          q.questionType === ExamQuestionType.WRITTEN_RESPONSE
                            ? "WRITING"
                            : "SPEAKING"
                        }
                        task={
                          q.questionType === ExamQuestionType.WRITTEN_RESPONSE
                            ? writingTaskOf(q)
                            : null
                        }
                        result={result}
                        maxRawScore={q.maxRawScore}
                      />
                    ) : q.questionType === ExamQuestionType.WRITTEN_RESPONSE ? (
                      <>
                        <TextField
                          label="Bài viết"
                          value={answer?.textAnswer ?? result?.textAnswer ?? ""}
                          multiline
                          maxLength={30000}
                          editable={!locked}
                          onChangeText={(text) =>
                            change(q.id, { textAnswer: text })
                          }
                        />
                        <AppText tone="muted">
                          {
                            (answer?.textAnswer ?? "")
                              .trim()
                              .split(/\s+/)
                              .filter(Boolean).length
                          }{" "}
                          từ
                        </AppText>
                      </>
                    ) : q.questionType === ExamQuestionType.SPOKEN_RESPONSE ? (
                      <RecordingInput
                        attemptId={attemptId}
                        questionId={q.id}
                        limit={part.orderNo === 2 ? 120 : 180}
                        disabled={locked}
                        onBusy={onBusy}
                        accepted={!!answer?.audioUploadId}
                        existingUrl={result?.audioUrl ?? null}
                        onUploaded={(id) => {
                          if (state.status !== "IN_PROGRESS") return;
                          const next = [
                            ...answers.filter((v) => v.questionId !== q.id),
                            {
                              questionId: q.id,
                              selectedOptionIds: [],
                              audioUploadId: id,
                            },
                          ];
                          draft.setValue(next);
                          onChange(next);
                        }}
                      />
                    ) : (
                      <ExamQuestion
                        question={q}
                        set={set}
                        disabled={locked}
                        answer={
                          answer?.textAnswer != null
                            ? { text: answer.textAnswer }
                            : q.questionType === "MULTIPLE_CHOICE"
                              ? answer?.selectedOptionIds
                              : answer?.selectedOptionIds[0]
                        }
                        onChange={(v) => choice(q.id, v)}
                      />
                    )}
                  </Card>
                );
              })}
            </View>
          ))}
        </View>
      ))}
      {state.status === "IN_PROGRESS" ? (
        <>
          <Button
            title="Lưu nháp"
            disabled={locked}
            onPress={() => onChange(answers)}
          />
          <Button
            title="Nộp phần này"
            disabled={busy || !draft.ready}
            onPress={() =>
              Alert.alert(
                "Nộp phần này?",
                "Sau khi nộp bạn không thể sửa đáp án.",
                [
                  { text: "Làm tiếp", style: "cancel" },
                  { text: "Nộp bài", onPress: () => onSubmit(answers) },
                ],
              )
            }
          />
        </>
      ) : null}
    </Section>
  );
}
function RecordingInput({
  attemptId,
  questionId,
  limit,
  disabled,
  onBusy,
  onUploaded,
  accepted,
  existingUrl,
}: {
  attemptId: string;
  questionId: string;
  limit: number;
  disabled: boolean;
  onBusy: (v: boolean) => void;
  onUploaded: (id: string) => void;
  accepted: boolean;
  existingUrl: string | null;
}) {
  const [recording, setRecording] = useState<Recording | null>(null),
    [sending, setSending] = useState(false),
    [error, setError] = useState<string | null>(null);
  const flight = useRef(false);
  const { mutateAsync: recordingTicket } = useMutation(
    examMutations.recordingTicket(api),
  );
  const { mutateAsync: sealRecording } = useMutation(
    examMutations.sealRecording(api),
  );
  const recorder = useRecorder(limit, setRecording);
  useEffect(() => {
    onBusy(recorder.isRecording || sending);
    return () => onBusy(false);
  }, [recorder.isRecording, sending, onBusy]);
  async function upload() {
    if (!recording || flight.current) return;
    flight.current = true;
    setSending(true);
    setError(null);
    try {
      const ticket = await recordingTicket({
        attemptId,
        questionId,
        contentLength: recording.bytes.length,
      });
      await uploadToSignedUrl(
        ticket.uploadUrl,
        recording.bytes,
        recording.contentType,
      );
      await sealRecording({ attemptId, uploadId: ticket.uploadId });
      onUploaded(ticket.uploadId);
      try {
        const file = new File(recording.uri);
        if (file.exists) file.delete();
      } catch {
        /* Cache cleanup can be retried by the OS. */
      }
    } catch (failure) {
      // A refusal from storage (the signed address ran out) is no ApiError: keep the sentence.
      setError(
        errorMessage(
          failure,
          {},
          "Chưa lưu được bản ghi. Kiểm tra mạng và thời gian còn lại rồi thử lại.",
        ),
      );
    } finally {
      flight.current = false;
      setSending(false);
    }
  }
  return (
    <View>
      <AppText tone="muted">
        Tối đa {limit} giây · {recorder.seconds} giây{" "}
        {accepted ? "· Đã lưu bản ghi" : ""}
      </AppText>
      <Notice message={error ?? recorder.error} />
      {recording?.uri || existingUrl ? (
        <ClipPlayer url={recording?.uri ?? existingUrl ?? ""} />
      ) : null}
      <Button
        title={recorder.isRecording ? "Dừng ghi" : "Ghi âm"}
        disabled={(disabled && !recorder.isRecording) || sending}
        onPress={() => {
          if (recorder.isRecording) void recorder.stop().then(setRecording);
          else {
            setRecording(null);
            void recorder.start();
          }
        }}
      />
      <Button
        title="Lưu bản ghi"
        disabled={disabled || !recording || recorder.isRecording}
        loading={sending}
        onPress={() => void upload()}
      />
    </View>
  );
}
