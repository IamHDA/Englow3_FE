"use client";
import { authoringMutations } from "@englow3/api";
import { useMutation } from "@tanstack/react-query";
import { useCallback } from "react";

import { api } from "@/lib/api/client";

import { uploadExamMedia } from "../api/examMedia";

/**
 * Uploads one file of an exam to storage and has the backend seal it:
 * ticket, bytes, completion. Nothing is retried, and nothing is kept until the
 * last step succeeds.
 */
export function useExamMediaUpload() {
  const { mutateAsync: start } = useMutation(
    authoringMutations.startExamMediaUpload(api),
  );
  const { mutateAsync: complete } = useMutation(
    authoringMutations.completeExamMediaUpload(api),
  );
  return useCallback(
    (id: string, file: File) => uploadExamMedia(id, file, { start, complete }),
    [start, complete],
  );
}
