"use client";

import { useEffect, useRef, useState } from "react";
import { Alert, Badge, Button, Group, Stack, Text } from "@mantine/core";
import { Mic, Square, Upload } from "lucide-react";
import { requestErrorWords, type Words } from "@englow3/contracts";

import { useAudioRecorder } from "@/shared/audio/useAudioRecorder";
import { StableAudio } from "@/shared/components/StableAudio";
import { useLanguage } from "@/shared/hooks/useLanguage";

/** No answer from the server: the connection, or the time left, may be why. */
const OFFLINE_WORDS: Words = {
  vi: "Chưa lưu được bản ghi. Kiểm tra mạng và thời gian còn lại rồi thử lại.",
  en: "The recording could not be saved. Check the connection and the time left, then retry.",
};

export interface ResponseRecorderProps {
  /** Where the recording in progress is kept on this device. */
  storageKey: string;
  /** The longest recording the question accepts, in seconds. */
  limitSeconds: number;
  disabled: boolean;
  /** The server already holds a recording for this question. */
  accepted: boolean;
  /** The recording already handed in, to play back. */
  savedAudioUrl: string | null;
  /** Sends the recording and resolves with the upload's id. */
  upload: (recording: Blob) => Promise<string>;
  onUploaded: (uploadId: string) => void;
  /** Recording or uploading: the sitting holds its hand-in until it settles. */
  onBusy: (busy: boolean) => void;
}

/**
 * The answer to a spoken question: record, listen back, then save. Saving is
 * explicit - the recording leaves the device only when the learner keeps it.
 */
export function ResponseRecorder({
  storageKey,
  limitSeconds,
  disabled,
  accepted,
  savedAudioUrl,
  upload,
  onUploaded,
  onBusy,
}: ResponseRecorderProps) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const audio = useAudioRecorder(storageKey, limitSeconds);
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const flight = useRef(false);

  useEffect(() => {
    onBusy(audio.recording || audio.preparing || sending);
    return () => onBusy(false);
  }, [audio.recording, audio.preparing, sending, onBusy]);

  async function save() {
    if (!audio.blob || flight.current) return;
    flight.current = true;
    setSending(true);
    setError(null);
    try {
      onUploaded(await upload(audio.blob));
    } catch (failure) {
      const words = requestErrorWords(failure, {}, OFFLINE_WORDS);
      setError(isVi ? words.vi : words.en);
    } finally {
      flight.current = false;
      setSending(false);
    }
  }

  return (
    <Stack gap="xs">
      <Group gap="xs">
        <Text size="sm" c="ink.6">
          {tr(
            `${audio.seconds} / ${limitSeconds} giây`,
            `${audio.seconds} / ${limitSeconds} seconds`,
          )}
        </Text>
        {audio.recording ? (
          <Badge color="red" variant="light">
            {tr("Đang ghi âm", "Recording")}
          </Badge>
        ) : null}
        {accepted ? (
          <Badge color="green" variant="light">
            {tr("Đã lưu bản ghi", "Recording saved")}
          </Badge>
        ) : null}
      </Group>
      {audio.error || error ? (
        <Alert color="red">{audio.error ?? error}</Alert>
      ) : null}
      {audio.url || savedAudioUrl ? (
        <StableAudio
          src={audio.url ?? savedAudioUrl}
          label={tr("Bản ghi của bạn", "Your recording")}
        />
      ) : null}
      <Group gap="xs">
        <Button
          radius="xl"
          variant={audio.recording ? "filled" : "light"}
          color={audio.recording ? "red" : undefined}
          leftSection={
            audio.recording ? <Square size={14} /> : <Mic size={14} />
          }
          disabled={
            (disabled && !audio.recording) || sending || audio.preparing
          }
          onClick={() => (audio.recording ? audio.stop() : void audio.start())}
        >
          {audio.recording ? tr("Dừng ghi", "Stop") : tr("Ghi âm", "Record")}
        </Button>
        <Button
          radius="xl"
          leftSection={<Upload size={14} />}
          disabled={disabled || audio.recording || !audio.blob}
          loading={sending}
          onClick={() => void save()}
        >
          {tr("Lưu bản ghi", "Save recording")}
        </Button>
      </Group>
    </Stack>
  );
}
