"use client";
import {
  Dropzone,
  type FileRejection,
  type FileWithPath,
} from "@mantine/dropzone";
import { CloseButton, Group, Stack, Text } from "@mantine/core";
import { FileCheck, FileUp, FolderUp, Upload, X } from "lucide-react";
import { useState, type InputHTMLAttributes } from "react";
import { FILE_DROPZONE_COPY } from "@/shared/constants/fileDropzone";
import { useLanguage } from "@/shared/hooks/useLanguage";

const BYTES_PER_MIB = 1024 * 1024;
const ICON_SIZE = { compact: 24, regular: 36 } as const;
const MIN_HEIGHT = { compact: 64, regular: 120 } as const;

/** Lets the picker choose a whole folder; dropped folders are walked by the dropzone itself. */
const FOLDER_INPUT = {
  webkitdirectory: "",
  directory: "",
} as InputHTMLAttributes<HTMLInputElement>;

export interface FileDropzoneProps {
  /** What the area is for - its heading and accessible name. */
  label: string;
  /** Formats and limits, in the caller's words. */
  description?: string;
  /** MIME type to extensions, read by both the picker and the drop check. Omit to take any file. */
  accept?: Record<string, string[]>;
  /** Largest file accepted, in MiB. */
  maxSizeMb?: number;
  multiple?: boolean;
  maxFiles?: number;
  /** Take a whole folder, keeping each file's path inside it (`relativePath`). */
  directory?: boolean;
  onFiles: (files: FileWithPath[]) => void;
  /** The file already chosen, shown under the area with a way to remove it. */
  value?: File | null;
  onClear?: () => void;
  disabled?: boolean;
  loading?: boolean;
  /** A message the caller owns, such as a form error. */
  error?: string;
  /** A short area for tight places such as a question's media slot. */
  compact?: boolean;
}

/**
 * The one drop area for uploads: drag files or a folder in, or click / press
 * Enter or Space to open the picker. Files that break `accept`, `maxSizeMb` or
 * `maxFiles` are turned away here, with the reason, before anyone reads them.
 */
export function FileDropzone({
  label,
  description,
  accept,
  maxSizeMb,
  multiple = false,
  maxFiles,
  directory = false,
  onFiles,
  value,
  onClear,
  disabled = false,
  loading = false,
  error,
  compact = false,
}: FileDropzoneProps) {
  const { isVi } = useLanguage();
  const copy = FILE_DROPZONE_COPY[isVi ? "vi" : "en"];
  const [rejection, setRejection] = useState<string | null>(null);
  const size = compact ? "compact" : "regular";
  const IdleIcon = directory ? FolderUp : FileUp;

  function reasonFor({ file, errors }: FileRejection) {
    const reason = (() => {
      switch (errors[0]?.code) {
        case "file-too-large":
          return copy.tooLarge.replace("{max}", String(maxSizeMb));
        case "too-many-files":
          return copy.tooMany.replace("{count}", String(maxFiles ?? 1));
        case "file-invalid-type":
          return copy.wrongType;
        default:
          return errors[0]?.message ?? copy.wrongType;
      }
    })();
    return copy.rejected
      .replace("{name}", file.name)
      .replace("{reason}", reason);
  }

  const message = rejection ?? error;

  return (
    <Stack gap={6}>
      <Dropzone
        role="button"
        aria-label={label}
        aria-disabled={disabled || undefined}
        // Every drop or pick replaces the last refusal: one past the file limit
        // is refused while the files before it are still taken.
        onDropAny={(_, rejections) =>
          setRejection(rejections.length ? reasonFor(rejections[0]) : null)
        }
        onDrop={(files) => {
          if (files.length) onFiles(files);
        }}
        accept={directory ? undefined : accept}
        maxSize={maxSizeMb ? maxSizeMb * BYTES_PER_MIB : undefined}
        multiple={directory || multiple}
        maxFiles={maxFiles}
        disabled={disabled}
        loading={loading}
        inputProps={directory ? FOLDER_INPUT : undefined}
        p={compact ? "sm" : "md"}
      >
        <Group justify="center" gap="md" wrap="nowrap" mih={MIN_HEIGHT[size]}>
          <Dropzone.Accept>
            <Upload size={ICON_SIZE[size]} aria-hidden="true" />
          </Dropzone.Accept>
          <Dropzone.Reject>
            <X size={ICON_SIZE[size]} aria-hidden="true" />
          </Dropzone.Reject>
          <Dropzone.Idle>
            <IdleIcon size={ICON_SIZE[size]} aria-hidden="true" />
          </Dropzone.Idle>
          <Stack gap={2}>
            <Text fw={600} size={compact ? "sm" : "md"}>
              {label}
            </Text>
            <Text size="sm" c="dimmed">
              <Dropzone.Accept>{copy.dropHere}</Dropzone.Accept>
              <Dropzone.Reject>{copy.wrongType}</Dropzone.Reject>
              <Dropzone.Idle>
                {directory ? copy.folderHint : copy.hint}
              </Dropzone.Idle>
            </Text>
            {description && !compact && (
              <Text size="xs" c="dimmed">
                {description}
              </Text>
            )}
          </Stack>
        </Group>
      </Dropzone>
      {description && compact && (
        <Text size="xs" c="dimmed">
          {description}
        </Text>
      )}
      {value && (
        <Group gap="xs" wrap="nowrap">
          <FileCheck size={16} aria-hidden="true" />
          <Text size="sm" truncate="end" title={value.name}>
            {copy.selected}: {value.name}
          </Text>
          {onClear && (
            <CloseButton
              size="sm"
              aria-label={copy.remove}
              disabled={disabled}
              onClick={() => {
                setRejection(null);
                onClear();
              }}
            />
          )}
        </Group>
      )}
      {message && (
        <Text size="sm" c="red.7" role="alert">
          {message}
        </Text>
      )}
    </Stack>
  );
}
