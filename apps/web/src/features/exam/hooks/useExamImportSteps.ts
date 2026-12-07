"use client";
import {
  authoringMutations,
  type SaveAuthoring,
  type SaveExamAuthoring,
} from "@englow3/api";
import { useMutation } from "@tanstack/react-query";
import { useMemo } from "react";

import { useExamMediaUpload } from "@/features/content/hooks/useExamMediaUpload";
import type { AuthoringDocument } from "@/features/content/types/authoring";
import { api } from "@/lib/api/client";

import type { ExamImportSteps } from "../import/importExamFolder";

/**
 * The calls a folder import makes to the backend, as `importExamFolder` takes
 * them. The editor's working document is looser than the spec's types, so the
 * trees cross to and from them here and nowhere else.
 */
export function useExamImportSteps(): ExamImportSteps {
  const { mutateAsync: validate } = useMutation(
    authoringMutations.validateExam(api),
  );
  const { mutateAsync: save } = useMutation(authoringMutations.save(api));
  const uploadMedia = useExamMediaUpload();
  return useMemo(
    () => ({
      validate: (document) =>
        validate(document as unknown as SaveExamAuthoring),
      save: async (variables) =>
        (await save({
          ...variables,
          body: variables.body as unknown as SaveAuthoring,
        })) as AuthoringDocument,
      uploadMedia,
    }),
    [validate, save, uploadMedia],
  );
}
