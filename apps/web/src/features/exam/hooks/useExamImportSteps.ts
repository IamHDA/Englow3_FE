"use client";
import {
  authoringMutations,
  AuthoringKind,
  isExamDocument,
  toAuthoringDocument,
  toSaveAuthoring,
} from "@englow3/api";
import { useMutation } from "@tanstack/react-query";
import { useMemo } from "react";

import { useExamMediaUpload } from "@/features/content/hooks/useExamMediaUpload";
import { api } from "@/lib/api/client";

import type { ExamImportSteps } from "../import/importExamFolder";

/**
 * The calls a folder import makes to the backend, as `importExamFolder` takes
 * them. The import holds the editor's document; a save request is taken from
 * it on the way out and the document is rebuilt from the answer on the way in.
 */
export function useExamImportSteps(): ExamImportSteps {
  const { mutateAsync: validate } = useMutation(
    authoringMutations.validateExam(api),
  );
  const { mutateAsync: save } = useMutation(authoringMutations.save(api));
  const uploadMedia = useExamMediaUpload();
  return useMemo(
    () => ({
      validate: (document) => validate(toSaveAuthoring(document)),
      save: async ({ id, body }) => {
        const saved = toAuthoringDocument(
          await save({
            kind: AuthoringKind.EXAM,
            id,
            body: toSaveAuthoring(body),
          }),
        );
        if (!isExamDocument(saved)) throw new Error("INVALID_DRAFT_RESPONSE");
        return saved;
      },
      uploadMedia,
    }),
    [validate, save, uploadMedia],
  );
}
