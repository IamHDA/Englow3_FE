"use client";
import { useVisiblePolling } from "@/shared/hooks/useVisiblePolling";
import { useEffect, useRef, useState } from "react";
import {
  Alert,
  Badge,
  Button,
  Card,
  Checkbox,
  Group,
  Select,
  Stack,
  Text,
  Textarea,
  TextInput,
  Title,
  Image,
} from "@mantine/core";
import {
  awaitingAnswers,
  createSectionDraftWriter,
  isSubmittedAnswers,
  writingTaskOf,
  type RecordingTicket,
  type SectionSitting,
  type SectionType,
  type SubmittedAnswer,
} from "@englow3/contracts";
import { useAttemptPaperQuery } from "@/lib/graphql/generated/hooks";
import { ExamQuestionType } from "@/lib/graphql/generated/schemaTypes";
import { useAuth } from "@/features/auth";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { useAudioRecorder } from "@/shared/audio/useAudioRecorder";
import { rest } from "@/shared/network/rest";
import { Page } from "@/shared/components/Page";
import { StableAudio } from "@/shared/components/StableAudio";
import {
  SECTION_STATUS_LABELS,
  SECTION_TYPE_LABELS,
  SITTING_POLL_INTERVAL_MS,
  SITTING_STATUS_LABELS,
} from "../../../constants/sectionSitting";
import { useExamTimer } from "../../../hooks/useExamTimer";
import { sectionErrorMessage } from "../../../sectionErrors";
import { ProductiveAnswerResult } from "../../blocks/ProductiveAnswerResult";
import { SittingResultSummary } from "../../blocks/SittingResultSummary";
import { SectionSittingSkeleton } from "./SectionSittingSkeleton";
export function SectionSittingView({ attemptId }: { attemptId: string }) {
  const { isVi } = useLanguage();
  const [initial, setInitial] = useState<SectionSitting | null>(null),
    [error, setError] = useState(false);
  useEffect(() => {
    let active = true;
    rest<SectionSitting>(`/exam-attempts/${attemptId}/sections`)
      .then((v) => {
        if (active) setInitial(v);
      })
      .catch(() => {
        if (active) setError(true);
      });
    return () => {
      active = false;
    };
  }, [attemptId]);
  return (
    <Page>
      {initial ? (
        <Loaded key={attemptId} initial={initial} />
      ) : error ? (
        <Alert color="red">
          {isVi ? "Không mở được lượt thi." : "Could not open this attempt."}{" "}
          <Button onClick={() => window.location.reload()}>
            {isVi ? "Thử lại" : "Try again"}
          </Button>
        </Alert>
      ) : (
        <SectionSittingSkeleton />
      )}
    </Page>
  );
}
function Loaded({ initial }: { initial: SectionSitting }) {
  const { session } = useAuth();
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const [data, setData] = useState(initial),
    [selected, setSelected] = useState<SectionType | null>(null),
    [busy, setBusy] = useState(false),
    [error, setError] = useState<{ message: string; save: boolean } | null>(
      null,
    );
  const pending = useRef(false),
    timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prefix = `/exam-attempts/${data.attemptId}`;
  const [writer] = useState(() =>
    createSectionDraftWriter(initial.draftVersion, (type, revision, answers) =>
      rest<SectionSitting>(
        `/exam-attempts/${initial.attemptId}/sections/${type}/draft`,
        { method: "PUT", body: { version: revision, answers } },
      ),
    ),
  );
  const paper = useAttemptPaperQuery({
    variables: { attemptId: data.attemptId },
    fetchPolicy: "network-only",
  });
  const load = () => rest<SectionSitting>(`${prefix}/sections`).then(setData);
  const current = data.sections.find((s) => s.type === selected);
  const remaining = useExamTimer({
    expiresAt: current?.expiresAt ?? null,
    isActive: current?.status === "IN_PROGRESS",
    onExpire: () => {
      void load().catch(() =>
        setError({
          message: tr(
            "Chưa cập nhật được trạng thái hết giờ. Thử tải lại.",
            "Could not refresh the expired section. Retry.",
          ),
          save: false,
        }),
      );
    },
  });
  useVisiblePolling(
    async () => {
      if (!pending.current)
        setData(
          await rest<SectionSitting>(
            `/exam-attempts/${initial.attemptId}/sections`,
          ),
        );
    },
    ["IN_PROGRESS", "AWAITING_GRADES"].includes(data.status),
    SITTING_POLL_INTERVAL_MS,
  );
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  function explain(failure: unknown, context: "save" | "open" = "save") {
    return {
      message: sectionErrorMessage(failure, isVi, context),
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
    type: SectionType,
    action: "open" | "submit" | "skip",
    answers?: SubmittedAnswer[],
  ) {
    if (
      action === "open" &&
      data.sections.find((s) => s.type === type)?.status !== "NOT_STARTED"
    ) {
      try {
        await flush();
        setSelected(type);
      } catch (f) {
        setError(explain(f));
      }
      return;
    }
    if (pending.current) return;
    if (
      action === "submit" &&
      !window.confirm(
        tr(
          "Nộp phần này? Sau khi nộp bạn không thể sửa đáp án.",
          "Submit this section? Its answers will be locked.",
        ),
      )
    )
      return;
    pending.current = true;
    setBusy(true);
    setError(null);
    try {
      // At expiry the server finalizes its last accepted draft; a failed late save must not block reading that result.
      if (action !== "submit" || remaining.remainingSeconds > 0) await flush();
      const next = await rest<SectionSitting>(
        `${prefix}/sections/${type}/${action}`,
        {
          method: "POST",
          ...(action === "submit" ? { body: { answers: answers ?? [] } } : {}),
        },
      );
      setData(next);
      setSelected(type);
    } catch (failure) {
      setError(explain(failure, action === "open" ? "open" : "save"));
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }
  function changed(type: SectionType, answers: SubmittedAnswer[]) {
    writer.enqueue(type, answers);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      void flush()
        .then(() => setError(null))
        .catch((f) => setError(explain(f)));
    }, 600);
  }
  const section = paper.data?.attemptPaper.sections.find(
    (s) => s.sectionType === selected,
  );
  const awaiting = awaitingAnswers(data.answers, paper.data?.attemptPaper);
  return (
    <Stack gap="lg">
      <Title order={1}>{data.title}</Title>
      <Group>
        <Badge>
          {tr(
            SITTING_STATUS_LABELS[data.status].vi,
            SITTING_STATUS_LABELS[data.status].en,
          )}
        </Badge>
        <Text size="sm">
          {tr("Hạn nộp", "Submission deadline")}:{" "}
          {data.deadlineAt
            ? new Date(data.deadlineAt).toLocaleString(isVi ? "vi-VN" : "en-US")
            : "—"}
        </Text>
      </Group>
      <Text c="dimmed">
        {tr(
          "Mỗi phần có đồng hồ riêng. Đã mở thì đồng hồ vẫn chạy khi bạn rời trang. Hết giờ, hệ thống nộp bản nháp đã lưu cuối cùng.",
          "Each section has its own clock. Leaving the page does not pause it. At expiry the last accepted draft is submitted.",
        )}
      </Text>
      <SittingResultSummary
        overallBand={data.overallBand}
        estimated={data.estimated}
        gradingDeadlineAt={data.gradingDeadlineAt}
        awaiting={awaiting}
      />
      {error ? (
        <Alert color="red">
          {error.message}
          <Group mt="sm">
            {error.save ? (
              <Button
                variant="light"
                onClick={() => void flush().catch((f) => setError(explain(f)))}
              >
                {tr("Lưu lại", "Retry save")}
              </Button>
            ) : null}
            <Button variant="subtle" onClick={() => window.location.reload()}>
              {tr("Tải lại", "Reload")}
            </Button>
          </Group>
        </Alert>
      ) : null}
      <Group align="stretch" grow>
        {data.sections.map((s) => (
          <Card withBorder key={s.id}>
            <Stack gap="xs">
              <Text fw={600}>
                {tr(
                  SECTION_TYPE_LABELS[s.type].vi,
                  SECTION_TYPE_LABELS[s.type].en,
                )}
              </Text>
              <Group gap="xs">
                <Text size="sm">
                  {tr(
                    SECTION_STATUS_LABELS[s.status].vi,
                    SECTION_STATUS_LABELS[s.status].en,
                  )}
                </Text>
                {awaiting.some((a) => a.place?.sectionType === s.type) ? (
                  <Badge variant="light" color="yellow">
                    {tr("Đang chấm", "Marking")}
                  </Badge>
                ) : null}
              </Group>
              {s.band != null ? <Text>Band: {s.band.toFixed(1)}</Text> : null}
              <Button
                disabled={busy}
                variant={selected === s.type ? "filled" : "light"}
                onClick={() => void act(s.type, "open")}
              >
                {s.status === "NOT_STARTED"
                  ? tr("Bắt đầu phần này", "Start section")
                  : s.status === "IN_PROGRESS"
                    ? tr("Tiếp tục", "Continue")
                    : tr("Xem bài", "View response")}
              </Button>
            </Stack>
          </Card>
        ))}
      </Group>
      {paper.error ? (
        <Alert color="red">
          {tr("Không tải được đề bài.", "Could not load the paper.")}
          <Button onClick={() => void paper.refetch()}>
            {tr("Thử lại", "Retry")}
          </Button>
        </Alert>
      ) : null}
      {section && current ? (
        <SectionEditor
          key={section.id}
          owner={session?.userId ?? ""}
          attemptId={data.attemptId}
          section={section}
          state={current}
          initialAnswers={data.draftAnswers}
          serverRevision={data.draftVersion}
          results={data.answers}
          busy={busy}
          remaining={remaining.remainingSeconds}
          onChange={(answers) => changed(current.type, answers)}
          onSubmit={(answers) => void act(current.type, "submit", answers)}
          onBusy={setBusy}
        />
      ) : null}
    </Stack>
  );
}
type Paper = NonNullable<
  ReturnType<typeof useAttemptPaperQuery>["data"]
>["attemptPaper"];
function SectionEditor({
  owner,
  attemptId,
  section,
  state,
  initialAnswers,
  serverRevision,
  results,
  busy,
  remaining,
  onChange,
  onSubmit,
  onBusy,
}: {
  owner: string;
  attemptId: string;
  section: Paper["sections"][number];
  state: SectionSitting["sections"][number];
  initialAnswers: SubmittedAnswer[];
  serverRevision: number;
  results: SectionSitting["answers"];
  busy: boolean;
  remaining: number;
  onChange: (a: SubmittedAnswer[]) => void;
  onSubmit: (a: SubmittedAnswer[]) => void;
  onBusy: (v: boolean) => void;
}) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const ids = new Set(
    section.parts.flatMap((p) =>
      p.questionSets.flatMap((s) => s.questions.map((q) => q.id)),
    ),
  );
  const key = `englow3:section:${owner}:${attemptId}:${section.id}`;
  const [answers, setAnswers] = useState(() =>
    initialAnswers.filter((a) => ids.has(a.questionId)),
  );
  const [recovery, setRecovery] = useState<SubmittedAnswer[] | null>(null),
    [storageError, setStorageError] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const saved = JSON.parse(raw);
        if (
          saved.at <= Date.now() &&
          Date.now() - saved.at < 86400000 &&
          isSubmittedAnswers(saved.answers)
        )
          queueMicrotask(() =>
            setRecovery(
              saved.answers.filter((a: SubmittedAnswer) =>
                ids.has(a.questionId),
              ),
            ),
          );
      }
    } catch {
      queueMicrotask(() => setStorageError(true));
    }
    // One recovery read for this section; background polling never replaces a local edit.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  const handedIn = state.status !== "IN_PROGRESS";
  const locked = busy || handedIn || remaining <= 0;
  function update(next: SubmittedAnswer[]) {
    setAnswers(next);
    onChange(next);
    try {
      localStorage.setItem(
        key,
        JSON.stringify({
          // Imperative draft write called only by input/upload handlers, never by render.
          // eslint-disable-next-line react-hooks/purity
          at: Date.now(),
          version: serverRevision,
          answers: next,
        }),
      );
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }
  function change(questionId: string, patch: Partial<SubmittedAnswer>) {
    if (locked) return;
    const old = answers.find((a) => a.questionId === questionId) ?? {
      questionId,
      selectedOptionIds: [],
    };
    update([
      ...answers.filter((a) => a.questionId !== questionId),
      { ...old, ...patch },
    ]);
  }
  return (
    <Stack>
      <Title order={2}>
        {tr(
          SECTION_TYPE_LABELS[state.type].vi,
          SECTION_TYPE_LABELS[state.type].en,
        )}
        {state.status === "IN_PROGRESS"
          ? ` · ${Math.floor(Math.max(0, remaining) / 60)}:${String(Math.max(0, remaining) % 60).padStart(2, "0")}`
          : ""}
      </Title>
      {recovery && state.status === "IN_PROGRESS" ? (
        <Alert>
          <Text>
            {tr(
              "Có bản nháp trên thiết bị. Khôi phục có thể thay thế câu trả lời đã lưu trên máy chủ.",
              "A recovery draft is available. Restoring it may replace the server's saved answers.",
            )}
          </Text>
          <Group mt="sm">
            <Button
              disabled={locked}
              onClick={() => {
                update(recovery);
                setRecovery(null);
              }}
            >
              {tr("Khôi phục nháp", "Restore draft")}
            </Button>
            <Button
              variant="subtle"
              onClick={() => {
                setRecovery(null);
                localStorage.removeItem(key);
              }}
            >
              {tr("Dùng bản máy chủ", "Use server draft")}
            </Button>
          </Group>
        </Alert>
      ) : null}
      {storageError ? (
        <Alert color="orange">
          {tr(
            "Chưa lưu được nháp trên thiết bị. Hãy lưu lên máy chủ trước khi rời đi.",
            "Device recovery is unavailable. Save to the server before leaving.",
          )}
        </Alert>
      ) : null}
      {section.parts.map((part) => (
        <Card key={part.id} withBorder>
          <Stack>
            <Title order={3}>{part.title}</Title>
            <Text style={{ whiteSpace: "pre-wrap" }}>{part.instruction}</Text>
            {part.imageUrl ? (
              <Image
                src={part.imageUrl}
                alt={part.title}
                fit="contain"
                mah={360}
              />
            ) : null}
            {part.audioUrl ? (
              <audio controls src={part.audioUrl} preload="none" />
            ) : null}
            <Text style={{ whiteSpace: "pre-wrap" }}>{part.content}</Text>
            {part.questionSets.map((set) => (
              <Stack key={set.id}>
                <Text fw={600}>{set.title}</Text>
                <Text>{set.instruction}</Text>
                <Text style={{ whiteSpace: "pre-wrap" }}>{set.content}</Text>
                {set.imageUrl ? (
                  <Image
                    src={set.imageUrl}
                    alt={set.title ?? ""}
                    mah={360}
                    fit="contain"
                  />
                ) : null}
                {set.audioUrl ? (
                  <audio controls src={set.audioUrl} preload="none" />
                ) : null}
                {set.questions.map((q) => {
                  const answer = answers.find((a) => a.questionId === q.id),
                    result = results.find((r) => r.questionId === q.id);
                  return (
                    <Stack key={q.id} gap="xs">
                      <Text fw={500}>
                        {q.numberFrom}. {q.content}
                      </Text>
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
                      ) : q.questionType ===
                        ExamQuestionType.WRITTEN_RESPONSE ? (
                        <>
                          <Textarea
                            aria-label={tr("Bài viết", "Written answer")}
                            value={
                              answer?.textAnswer ?? result?.textAnswer ?? ""
                            }
                            disabled={locked}
                            maxLength={30000}
                            autosize
                            minRows={8}
                            onChange={(e) =>
                              change(q.id, {
                                textAnswer: e.currentTarget.value,
                              })
                            }
                          />
                          <Text size="sm" c="dimmed">
                            {
                              (answer?.textAnswer ?? "")
                                .trim()
                                .split(/\s+/)
                                .filter(Boolean).length
                            }{" "}
                            {tr("từ", "words")}
                          </Text>
                        </>
                      ) : q.questionType ===
                        ExamQuestionType.SPOKEN_RESPONSE ? (
                        <SectionRecorder
                          storageKey={`${key}:${q.id}`}
                          limit={part.orderNo === 2 ? 120 : 180}
                          disabled={locked}
                          accepted={!!answer?.audioUploadId}
                          audioUrl={result?.audioUrl ?? null}
                          onBusy={onBusy}
                          onUploaded={(id) => {
                            if (state.status === "IN_PROGRESS" && remaining > 0)
                              update([
                                ...answers.filter((a) => a.questionId !== q.id),
                                {
                                  questionId: q.id,
                                  selectedOptionIds: [],
                                  audioUploadId: id,
                                },
                              ]);
                          }}
                          attemptId={attemptId}
                          questionId={q.id}
                        />
                      ) : q.questionType === ExamQuestionType.TEXT_ENTRY ? (
                        <TextInput
                          aria-label={`${q.numberFrom}`}
                          maxLength={200}
                          disabled={locked}
                          value={answer?.textAnswer ?? ""}
                          onChange={(e) =>
                            change(q.id, { textAnswer: e.currentTarget.value })
                          }
                        />
                      ) : q.questionType === ExamQuestionType.MATCHING ? (
                        <Select
                          label={tr("Chọn đáp án", "Answer")}
                          value={answer?.selectedOptionIds[0] ?? null}
                          disabled={locked}
                          data={set.setOptions.map((o) => ({
                            value: o.id,
                            label: `${o.label}. ${o.content}`,
                          }))}
                          onChange={(v) =>
                            change(q.id, { selectedOptionIds: v ? [v] : [] })
                          }
                        />
                      ) : (
                        q.options.map((option) => (
                          <Checkbox
                            key={option.id}
                            label={option.content}
                            disabled={locked}
                            checked={
                              answer?.selectedOptionIds.includes(option.id) ??
                              false
                            }
                            onChange={() => {
                              const chosen = answer?.selectedOptionIds ?? [];
                              change(q.id, {
                                selectedOptionIds:
                                  q.questionType ===
                                  ExamQuestionType.SINGLE_CHOICE
                                    ? [option.id]
                                    : chosen.includes(option.id)
                                      ? chosen.filter((id) => id !== option.id)
                                      : chosen.length < q.choiceLimit
                                        ? [...chosen, option.id]
                                        : chosen,
                              });
                            }}
                          />
                        ))
                      )}
                    </Stack>
                  );
                })}
              </Stack>
            ))}
          </Stack>
        </Card>
      ))}
      {state.status === "IN_PROGRESS" ? (
        <Button disabled={busy} onClick={() => onSubmit(answers)}>
          {tr("Nộp phần này", "Submit section")}
        </Button>
      ) : null}
    </Stack>
  );
}
function SectionRecorder({
  storageKey,
  limit,
  disabled,
  accepted,
  audioUrl,
  onUploaded,
  onBusy,
  attemptId,
  questionId,
}: {
  storageKey: string;
  limit: number;
  disabled: boolean;
  accepted: boolean;
  audioUrl: string | null;
  onUploaded: (id: string) => void;
  onBusy: (busy: boolean) => void;
  attemptId: string;
  questionId: string;
}) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const audio = useAudioRecorder(storageKey, limit);
  const [error, setError] = useState<string | null>(null),
    [sending, setSending] = useState(false);
  const flight = useRef(false);
  useEffect(() => {
    onBusy(audio.recording || audio.preparing || sending);
    return () => onBusy(false);
  }, [audio.recording, audio.preparing, sending, onBusy]);
  async function upload() {
    if (!audio.blob || flight.current) return;
    flight.current = true;
    setSending(true);
    setError(null);
    try {
      const ticket = await rest<RecordingTicket>(
        `/exam-attempts/${attemptId}/recordings`,
        {
          method: "POST",
          body: { questionId, contentLength: audio.blob.size },
        },
      );
      const response = await fetch(ticket.uploadUrl, {
        method: "PUT",
        headers: { "content-type": "audio/wav" },
        body: audio.blob,
      });
      if (!response.ok) throw new Error("upload");
      await rest(
        `/exam-attempts/${attemptId}/recordings/${ticket.uploadId}/seal`,
        { method: "POST" },
      );
      onUploaded(ticket.uploadId);
    } catch {
      setError(
        tr(
          "Chưa lưu được bản ghi. Kiểm tra mạng và thời gian còn lại rồi thử lại.",
          "The recording could not be saved. Check the connection and the time left, then retry.",
        ),
      );
    } finally {
      flight.current = false;
      setSending(false);
    }
  }
  return (
    <Stack gap="xs">
      <Text size="sm">
        {tr("Tối đa", "Up to")} {limit} {tr("giây", "seconds")} ·{" "}
        {audio.seconds} {tr("giây", "seconds")}{" "}
        {accepted ? `· ${tr("Đã lưu bản ghi", "Recording saved")}` : ""}
      </Text>
      {audio.error || error ? (
        <Alert color="red">{audio.error ?? error}</Alert>
      ) : null}
      {audio.url || audioUrl ? (
        <StableAudio
          src={audio.url ?? audioUrl}
          label={tr("Bản ghi của bạn", "Your recording")}
        />
      ) : null}
      <Group>
        <Button
          disabled={
            (disabled && !audio.recording) || sending || audio.preparing
          }
          onClick={() => (audio.recording ? audio.stop() : void audio.start())}
        >
          {audio.recording ? tr("Dừng ghi", "Stop") : tr("Ghi âm", "Record")}
        </Button>
        <Button
          disabled={disabled || audio.recording || !audio.blob}
          loading={sending}
          onClick={() => void upload()}
        >
          {tr("Lưu bản ghi", "Save recording")}
        </Button>
      </Group>
    </Stack>
  );
}
