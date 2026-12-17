"use client";
import { authoringMutations, type AuthoringKind } from "@englow3/api";
import {
  CONTENT_ERROR_MESSAGES,
  requestErrorWords,
  type Words,
} from "@englow3/contracts";
import { Alert, Image, Stack, Text } from "@mantine/core";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { api } from "@/lib/api/client";
import { FileDropzone } from "@/shared/components/FileDropzone";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { mediaFile } from "../../api/mediaFile";
import { useExamMediaUpload } from "../../hooks/useExamMediaUpload";
const IMAGE_TYPES = {
  "image/png": [".png"],
  "image/jpeg": [".jpg", ".jpeg"],
};
const AUDIO_TYPES = {
  "audio/mpeg": [".mp3"],
  "audio/wav": [".wav"],
};
export function AuthoringMedia({
  kind,
  id,
  label,
  onUploaded,
  url,
  image = false,
  disabled = false,
  onBusyChange,
}: {
  kind: AuthoringKind;
  id?: string;
  label?: string;
  onUploaded: (key: string, url: string, seconds?: number) => void;
  url?: string;
  image?: boolean;
  disabled?: boolean;
  onBusyChange?: (busy: boolean) => void;
}) {
  const { isVi } = useLanguage();
  const [busy, setBusy] = useState(false);
  const limit = kind === "EXAM" ? (image ? 10 : 50) : 12;
  const [error, setError] = useState<Words | null>(null);
  const uploadExam = useExamMediaUpload();
  const { mutateAsync: uploadMedia } = useMutation(
    authoringMutations.uploadMedia(api),
  );
  // Type and size are checked by the drop area before this runs.
  async function upload(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    onBusyChange?.(true);
    setError(null);
    try {
      let seconds: number | undefined;
      if (!image) {
        const temp = URL.createObjectURL(file);
        try {
          seconds = await new Promise<number>((resolve, reject) => {
            const audio = new Audio(temp);
            const timer = setTimeout(() => {
              audio.src = "";
              reject(new Error("Audio timeout"));
            }, 10000);
            audio.onloadedmetadata = () => {
              clearTimeout(timer);
              const duration = audio.duration;
              audio.src = "";
              if (Number.isFinite(duration) && duration > 0)
                resolve(Math.ceil(duration));
              else reject(new Error("Invalid duration"));
            };
            audio.onerror = () => {
              clearTimeout(timer);
              audio.src = "";
              reject(new Error("Audio invalid"));
            };
          });
        } finally {
          URL.revokeObjectURL(temp);
        }
      }
      const result =
        kind === "EXAM" && id
          ? await uploadExam(id, file)
          : await uploadMedia({ kind, id, file: await mediaFile(file) });
      onUploaded(
        result.objectKey,
        "mediaUrl" in result ? result.mediaUrl : result.url,
        seconds,
      );
    } catch (failure) {
      // Chỉ khi máy chủ không trả lời (hoặc file âm thanh không đọc được) mới nhắc kiểm tra kết nối.
      setError(
        requestErrorWords(failure, CONTENT_ERROR_MESSAGES, {
          vi: `Không tải được file. Kiểm tra kết nối và định dạng; tối đa ${limit} MiB.`,
          en: `Upload failed. Check connection and format; limit ${limit} MiB.`,
        }),
      );
    } finally {
      setBusy(false);
      onBusyChange?.(false);
    }
  }
  return (
    <Stack gap="xs">
      <FileDropzone
        compact
        label={
          label ??
          (isVi
            ? image
              ? "Tải ảnh"
              : "Tải audio"
            : "Upload " + (image ? "image" : "audio"))
        }
        description={
          isVi
            ? `${image ? "PNG/JPG" : "MP3/WAV"}, tối đa ${limit} MiB`
            : `${image ? "PNG/JPG" : "MP3/WAV"}, up to ${limit} MiB`
        }
        accept={image ? IMAGE_TYPES : AUDIO_TYPES}
        maxSizeMb={limit}
        loading={busy}
        disabled={busy || disabled || (kind === "EXAM" && !id)}
        onFiles={(files) => void upload(files[0])}
      />
      {kind === "EXAM" && !id && (
        <Text size="sm" c="dimmed">
          {isVi
            ? "Lưu nháp đề trước khi thêm media."
            : "Save the draft before adding media."}
        </Text>
      )}
      {url &&
        (image ? (
          <Image
            src={url}
            alt={isVi ? "Ảnh trong đề" : "Question image"}
            fit="contain"
            mah={320}
          />
        ) : (
          <audio controls src={url} style={{ width: "100%" }} />
        ))}
      {error && <Alert color="orange">{isVi ? error.vi : error.en}</Alert>}
    </Stack>
  );
}
