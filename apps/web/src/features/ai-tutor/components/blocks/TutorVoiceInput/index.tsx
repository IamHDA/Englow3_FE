"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Alert,
  Button,
  Card,
  Group,
  Select,
  Stack,
  Text,
  Textarea,
} from "@mantine/core";
import { IconMicrophone, IconPlayerStop, IconTrash } from "@tabler/icons-react";
import {
  ApiError,
  tutorMutations,
  tutorQueries,
  type TutorRecording,
} from "@englow3/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api/client";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { useAudioRecorder } from "@/shared/audio/useAudioRecorder";

/** How long one call about a recording may take: a little under the minute the proxy gives Spring. */
const CALL_TIMEOUT_MS = 55_000;
const deadline = () => AbortSignal.timeout(CALL_TIMEOUT_MS);

/** Spring knows nothing of it: no question was sent under that request id yet, or its recording is already gone. */
const isMissing = (failure: unknown) =>
  failure instanceof ApiError && failure.status === 404;

/** Recording never sends a chat message. The learner reviews and explicitly confirms the transcript. */
export function TutorVoiceInput({
  account,
  disabled,
  onConfirm,
  acceptedDelivery,
}: {
  account: string;
  disabled: boolean;
  onConfirm: (text: string) => Promise<boolean>;
  acceptedDelivery?: { key: string; message: string } | null;
}) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const audio = useAudioRecorder(`englow:tutor:voice:${account}`, 60);
  const client = useQueryClient();
  const { mutateAsync: uploadRecording } = useMutation(
    tutorMutations.uploadRecording(api),
  );
  const { mutateAsync: discardRecording } = useMutation(
    tutorMutations.discardRecording(api),
  );
  /** What Spring says of a question now, never of what was read before: a transcript is only worth reading while it is changing. */
  const readRecording = useCallback(
    (clientMessageId: string) =>
      client.fetchQuery({
        ...tutorQueries.recording(api, clientMessageId, {
          signal: deadline(),
        }),
        staleTime: 0,
      }),
    [client],
  );
  const [expanded, setExpanded] = useState(false);
  const [locale, setLocale] = useState("en-US");
  const [receipt, setReceipt] = useState<TutorRecording | null>(null);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [uncertain, setUncertain] = useState(false);
  const [error, setError] = useState(false);
  const [cleanupError, setCleanupError] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const generation = useRef(0);
  const locked = useRef(false);
  const attempted = useRef<{
    recordingKey: string | null;
    text: string;
    previousDeliveryKey?: string;
  } | null>(null);
  const languageKey = `englow:tutor:voice-locale:${account}`;

  // Restore only an existing transcription. Opening the page cannot spend an AI request.
  useEffect(() => {
    const key = audio.clientKey.current;
    if (!audio.blob || !key) return;
    const current = ++generation.current;
    let active = true;
    void Promise.resolve().then(() => {
      if (!active) return;
      setReceipt(null);
      setText("");
      setSubmitted(false);
      setError(false);
      setUncertain(false);
      try {
        const saved = JSON.parse(sessionStorage.getItem(languageKey) ?? "null");
        if (saved?.key === key && ["en-US", "vi-VN"].includes(saved.locale))
          setLocale(saved.locale);
      } catch {
        /* Browser storage is optional. */
      }
      void readRecording(key)
        .then((result) => {
          if (!active || current !== generation.current) return;
          if (result) {
            setReceipt(result);
            if (result.transcript) setText(result.transcript);
          }
        })
        .catch((failure) => {
          if (active && current === generation.current && !isMissing(failure)) {
            setUncertain(true);
            setError(true);
          }
        });
    });
    return () => {
      active = false;
    };
  }, [audio.blob, audio.clientKey, languageKey, readRecording]);

  useEffect(() => {
    if (receipt?.status !== "QUEUED" && receipt?.status !== "UPLOADING") return;
    const key = audio.clientKey.current;
    if (!key) return;
    let active = true;
    let timer: ReturnType<typeof setTimeout>;
    const until = Date.now() + 180_000;
    const poll = async () => {
      try {
        const next = await readRecording(key);
        if (!active) return;
        if (next) {
          setReceipt(next);
          if (next.status === "READY") {
            setText(next.transcript ?? "");
            return;
          }
          if (["FAILED", "DELETED"].includes(next.status)) return;
        }
        if (Date.now() < until) timer = setTimeout(poll, 2000);
        else setError(true);
      } catch {
        if (active) setError(true);
      }
    };
    timer = setTimeout(poll, 1500);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [receipt?.id, receipt?.status, audio.clientKey, readRecording]);

  async function transcribe() {
    const key = audio.clientKey.current;
    if (!key || !audio.blob || locked.current) return;
    locked.current = true;
    setBusy(true);
    setError(false);
    const current = generation.current;
    try {
      let existing: TutorRecording | null = null;
      try {
        existing = await readRecording(key);
      } catch (failure) {
        if (!isMissing(failure)) throw failure;
      }
      if (!existing) {
        try {
          sessionStorage.setItem(languageKey, JSON.stringify({ key, locale }));
        } catch {
          /* memory fallback */
        }
        existing = await uploadRecording({
          clientMessageId: key,
          locale,
          recording: audio.blob,
          signal: deadline(),
        });
      }
      if (current !== generation.current) return;
      setReceipt(existing);
      setUncertain(false);
      if (existing?.transcript) setText(existing.transcript);
    } catch {
      if (current === generation.current) {
        setError(true);
        setUncertain(true);
      }
    } finally {
      locked.current = false;
      setBusy(false);
    }
  }

  const recordingId = receipt?.id;
  const recordingClientKey = audio.clientKey;
  const discardLocal = audio.discard;
  const remove = useCallback(async () => {
    if (recordingId)
      await discardRecording({ id: recordingId, signal: deadline() });
    else if (recordingClientKey.current) {
      try {
        const existing = await readRecording(recordingClientKey.current);
        if (existing)
          await discardRecording({ id: existing.id, signal: deadline() });
      } catch (failure) {
        if (!isMissing(failure)) throw failure;
      }
    }
    if (!(await discardLocal()))
      throw new Error("Local recording could not be removed");
    try {
      sessionStorage.removeItem(languageKey);
    } catch {
      /* Storage is optional. */
    }
    setReceipt(null);
    setText("");
    setUncertain(false);
    setCleanupError(false);
    setSubmitted(false);
    attempted.current = null;
  }, [
    recordingId,
    recordingClientKey,
    discardLocal,
    languageKey,
    readRecording,
    discardRecording,
  ]);

  useEffect(() => {
    if (
      !acceptedDelivery ||
      !attempted.current ||
      locked.current ||
      acceptedDelivery.key === attempted.current.previousDeliveryKey ||
      acceptedDelivery.message !== attempted.current.text ||
      audio.clientKey.current !== attempted.current.recordingKey
    )
      return;
    // Receipt recovery may confirm a send after the original HTTP response was lost.
    locked.current = true;
    void remove()
      .catch(() => setCleanupError(true))
      .finally(() => {
        locked.current = false;
      });
  }, [acceptedDelivery, audio.clientKey, remove]);

  async function discard() {
    if (locked.current) return;
    locked.current = true;
    setBusy(true);
    try {
      await remove();
    } catch {
      setCleanupError(true);
    } finally {
      locked.current = false;
      setBusy(false);
    }
  }

  async function retryTranscription() {
    if (locked.current || receipt?.status !== "FAILED" || disabled) return;
    locked.current = true;
    setBusy(true);
    setError(false);
    let renewed = false;
    try {
      await discardRecording({ id: receipt.id, signal: deadline() });
      renewed = !!(await audio.renewClientKey());
      if (renewed) {
        setReceipt(null);
        setText("");
        setUncertain(false);
      }
    } catch {
      setError(true);
    } finally {
      locked.current = false;
      setBusy(false);
    }
    if (renewed) await transcribe();
  }
  async function confirm() {
    if (
      locked.current ||
      disabled ||
      submitted ||
      !text.trim() ||
      text.length > 4000
    )
      return;
    locked.current = true;
    setBusy(true);
    setError(false);
    try {
      attempted.current = {
        recordingKey: audio.clientKey.current,
        text: text.trim(),
        previousDeliveryKey: acceptedDelivery?.key,
      };
      if (await onConfirm(text.trim())) {
        setSubmitted(true);
        try {
          await remove();
        } catch {
          setCleanupError(true);
        }
      }
    } catch {
      setError(true);
    } finally {
      locked.current = false;
      setBusy(false);
    }
  }
  const queued =
    receipt?.status === "QUEUED" || receipt?.status === "UPLOADING";
  return (
    <Stack gap="xs">
      {/* A small button under the box, not a full-width bar: the panel it opens says the rest. */}
      <Button
        variant="subtle"
        size="compact-sm"
        color="gray"
        leftSection={<IconMicrophone size={16} />}
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
        style={{ alignSelf: "flex-start" }}
      >
        {tr("Hỏi bằng giọng nói", "Ask by voice")}
      </Button>
      {(expanded || audio.blob || audio.recording) && (
        <Card withBorder radius="md" p="md">
          <Stack gap="sm">
            <Text size="sm">
              {tr(
                "Ghi âm tối đa 1 phút. Nghe lại và kiểm tra bản phiên âm trước khi gửi. Một lượt phiên âm sử dụng một lượt AI; đây không phải chấm điểm phát âm.",
                "Record up to 1 minute. Review your recording and transcript before sending. Transcription uses one AI request; it does not grade pronunciation.",
              )}
            </Text>
            <Group align="flex-end">
              <Select
                label={tr("Ngôn ngữ nói", "Spoken language")}
                value={locale}
                onChange={(value) => setLocale(value ?? "en-US")}
                data={[
                  { value: "en-US", label: "English" },
                  { value: "vi-VN", label: "Tiếng Việt" },
                ]}
                allowDeselect={false}
                disabled={
                  busy ||
                  queued ||
                  !!receipt ||
                  uncertain ||
                  audio.recording ||
                  audio.preparing
                }
              />
              {audio.recording ? (
                <Button
                  color="red"
                  mih={44}
                  leftSection={<IconPlayerStop size={18} />}
                  onClick={audio.stop}
                >
                  {tr("Dừng ghi âm", "Stop recording")} · {audio.seconds}/60s
                </Button>
              ) : (
                <Button
                  variant="light"
                  mih={44}
                  loading={audio.preparing}
                  disabled={disabled || busy || !!audio.blob}
                  onClick={() => void audio.start()}
                  leftSection={<IconMicrophone size={18} />}
                >
                  {tr("Bắt đầu ghi âm", "Start recording")}
                </Button>
              )}
            </Group>
            {audio.url && (
              <audio
                controls
                src={audio.url}
                aria-label={tr(
                  "Nghe lại câu hỏi đã ghi",
                  "Review recorded question",
                )}
                style={{ width: "100%" }}
              />
            )}
            {audio.error && (
              <Alert color="orange" role="alert">
                {audio.error}
              </Alert>
            )}
            {audio.storageError && (
              <Alert color="orange">
                {tr(
                  "Không lưu được bản ghi trên thiết bị. Giữ trang mở đến khi hoàn tất.",
                  "Your browser could not save this recording. Keep this page open until you finish.",
                )}
              </Alert>
            )}
            {queued && (
              <Text role="status" size="sm">
                {tr(
                  "Đang phiên âm. Bạn có thể chờ tại đây; bản ghi vẫn được giữ.",
                  "Transcribing. Your recording is retained while you wait.",
                )}
              </Text>
            )}
            {receipt?.status === "FAILED" && (
              <Alert color="orange">
                {tr(
                  "Chưa nhận dạng được bản ghi. Bạn có thể thử phiên âm lại bản đang giữ, ghi lại hoặc nhập câu hỏi.",
                  "Transcription failed. Retry the retained recording, record again, or type your question.",
                )}
              </Alert>
            )}
            {error && (
              <Alert color="orange" role="alert">
                {tr(
                  "Chưa xác nhận được kết quả. Bản ghi được giữ; kiểm tra lại sẽ dùng cùng mã yêu cầu.",
                  "Could not confirm the result. Your recording is retained; checking again uses the same request ID.",
                )}
              </Alert>
            )}
            {cleanupError && (
              <Alert color="orange" role="alert">
                {tr(
                  "Chưa xóa xong bản ghi. Bấm Xóa bản ghi để thử lại. Nếu đã gửi câu hỏi, không cần gửi lần nữa.",
                  "Recording cleanup failed. Use Discard recording to retry. If your question was sent, do not send it again.",
                )}
              </Alert>
            )}
            {receipt?.status === "READY" && !submitted && (
              <>
                <Textarea
                  label={tr(
                    "Kiểm tra và sửa bản phiên âm",
                    "Review and edit transcript",
                  )}
                  value={text}
                  onChange={(event) => setText(event.currentTarget.value)}
                  autosize
                  minRows={2}
                  maxRows={6}
                  maxLength={4000}
                  disabled={busy}
                />
                <Button
                  mih={44}
                  disabled={disabled || !text.trim()}
                  loading={busy}
                  onClick={() => void confirm()}
                >
                  {tr("Xác nhận và gửi cho Tutor", "Confirm and send to Tutor")}
                </Button>
              </>
            )}
            {audio.blob && (
              <Group>
                {receipt?.status === "FAILED" && (
                  <Button
                    variant="light"
                    mih={44}
                    loading={busy}
                    disabled={disabled}
                    onClick={() => void retryTranscription()}
                  >
                    {tr(
                      "Phiên âm lại · một lượt AI mới",
                      "Retry transcription · one new AI request",
                    )}
                  </Button>
                )}
                {!submitted &&
                  !["READY", "FAILED", "DELETED"].includes(
                    receipt?.status ?? "",
                  ) && (
                    <Button
                      variant="light"
                      mih={44}
                      loading={busy}
                      disabled={disabled || audio.preparing}
                      onClick={() => void transcribe()}
                    >
                      {queued || uncertain
                        ? tr("Kiểm tra kết quả", "Check result")
                        : tr("Phiên âm bản ghi", "Transcribe recording")}
                    </Button>
                  )}
                <Button
                  variant="subtle"
                  color="red"
                  mih={44}
                  leftSection={<IconTrash size={18} />}
                  disabled={busy || audio.recording || audio.preparing}
                  onClick={() => void discard()}
                >
                  {tr("Xóa bản ghi", "Discard recording")}
                </Button>
              </Group>
            )}
          </Stack>
        </Card>
      )}
    </Stack>
  );
}
