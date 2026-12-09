import { mutationOptions, queryOptions } from "@tanstack/react-query";

import { unwrap, type ApiClient } from "./client";
import type { components } from "./generated/backend";
import { filePart, type UploadFile } from "./multipart";

type Schemas = components["schemas"];

/**
 * What an administrator can write: the two kinds of content that share the
 * review workflow, and exam papers, which have their own.
 */
export const AuthoringKind = {
  FLASHCARD_SET: "FLASHCARD_SET",
  DICTATION_LESSON: "DICTATION_LESSON",
  EXAM: "EXAM",
} as const;
export type AuthoringKind = (typeof AuthoringKind)[keyof typeof AuthoringKind];

/*
 * A piece of content as its author edits it: the whole tree in one document,
 * with the `version` the next save has to quote. Each kind has its own shape,
 * so the three are separate types and `Authoring` is whichever came back.
 */
export type FlashcardAuthoring =
  Schemas["com.englow3.flashcard.dto.response.AuthoringResponse"];
export type DictationAuthoring =
  Schemas["com.englow3.dictation.dto.response.AuthoringResponse"];
export type ExamAuthoring =
  Schemas["com.englow3.exam.dto.response.AuthoringResponse"];
export type Authoring = FlashcardAuthoring | DictationAuthoring | ExamAuthoring;

export type SaveFlashcardAuthoring =
  Schemas["com.englow3.flashcard.dto.request.SaveAuthoringRequest"];
export type SaveDictationAuthoring =
  Schemas["com.englow3.dictation.dto.request.SaveAuthoringRequest"];
export type SaveExamAuthoring =
  Schemas["com.englow3.exam.dto.request.SaveAuthoringRequest"];
export type SaveAuthoring =
  SaveFlashcardAuthoring | SaveDictationAuthoring | SaveExamAuthoring;

/**
 * `T` with every field the spec lets a client leave out also allowed to be
 * `null`.
 *
 * The backend reads a `null` and a missing field alike (its request records
 * have no rule against either), and the editor leaves a cleared field as
 * `null` rather than dropping the key. The spec only says `nullable` where a
 * DTO says so (an exam's `learningPurpose` does), so none of the other
 * optional fields admits it. Backend follow-up: mark each optional field of
 * the authoring requests `@Schema(nullable = true)`; this type and the three
 * casts below go once the spec says it.
 */
export type Nullish<T> = T extends readonly (infer Item)[]
  ? Nullish<Item>[]
  : T extends object
    ? {
        [Key in keyof T]: undefined extends T[Key]
          ? Nullish<Exclude<T[Key], undefined>> | null | undefined
          : Nullish<T[Key]>;
      }
    : T;

/** A save request as the editor sends it: the spec's, with `null` where a field was cleared. */
export type SaveFlashcardAuthoringBody = Nullish<SaveFlashcardAuthoring>;
export type SaveDictationAuthoringBody = Nullish<SaveDictationAuthoring>;
export type SaveExamAuthoringBody = Nullish<SaveExamAuthoring>;
export type SaveAuthoringBody =
  | SaveFlashcardAuthoringBody
  | SaveDictationAuthoringBody
  | SaveExamAuthoringBody;

/**
 * An upload that has been stored. `url` is where to read it back; an exam's
 * form upload answers with the key alone, so it is `""` there.
 */
export type UploadedMedia = { objectKey: string; url: string };

/** Where an exam's media goes to storage, from a ticket the backend signed. */
export type ExamMediaTicket =
  Schemas["com.englow3.exam.dto.response.ExamMediaTicketResponse"];
/** An exam's media once the backend has checked what reached storage. */
export type UploadedExamMedia =
  Schemas["com.englow3.exam.dto.response.UploadedExamMediaResponse"];

export type SaveAuthoringVariables = {
  kind: AuthoringKind;
  /** Left out, the document is created; given, it is saved over the one with that id. */
  id?: string;
  body: SaveAuthoringBody;
};

export type UploadMediaVariables = {
  kind: AuthoringKind;
  /** An exam's media is stored under the exam, so it is needed for `EXAM` and ignored for the rest. */
  id?: string;
  file: UploadFile;
};

export type StartExamMediaUploadVariables = {
  id: string;
  contentType: string;
  contentLength?: number;
};

/**
 * Query keys, shared by the web app and the phone. Everything starts with
 * `all`.
 */
export const authoringKeys = {
  all: ["authoring"] as const,
  document: (kind: AuthoringKind, id: string) =>
    [...authoringKeys.all, "document", kind, id] as const,
};

/**
 * Query options for each read. A document being edited is not a thing to keep
 * fresh behind the author's back, so a screen that holds one reads it with
 * `queryClient.fetchQuery({ ...options, staleTime: 0, gcTime: 0 })`.
 */
export const authoringQueries = {
  /** Staff and administrators only: the backend answers 403 to anyone else. */
  document: (api: ApiClient, kind: AuthoringKind, id: string) =>
    queryOptions({
      queryKey: authoringKeys.document(kind, id),
      queryFn: async ({ signal }): Promise<Authoring> => {
        const options = { params: { path: { id } }, signal };
        switch (kind) {
          case AuthoringKind.FLASHCARD_SET:
            return unwrap(
              api.GET("/api/admin/flashcards/sets/{id}/authoring", options),
            );
          case AuthoringKind.DICTATION_LESSON:
            return unwrap(
              api.GET("/api/admin/dictation/lessons/{id}/authoring", options),
            );
          case AuthoringKind.EXAM:
            return unwrap(api.GET("/api/admin/exams/{id}/authoring", options));
        }
      },
    }),
};

/*
 * `create`, `update` and `validateExam` take the body as the editor holds it
 * (`Nullish`, see above) and put it back to the spec's type with the cast
 * each of them carries: the one place a `null` crosses to a field the spec
 * calls optional, and the kind picks the member of the union.
 */
function create(
  api: ApiClient,
  kind: AuthoringKind,
  body: SaveAuthoringBody,
): Promise<Authoring> {
  switch (kind) {
    case AuthoringKind.FLASHCARD_SET:
      return unwrap(
        api.POST("/api/admin/flashcards/sets/authoring", {
          body: body as SaveFlashcardAuthoring,
        }),
      );
    case AuthoringKind.DICTATION_LESSON:
      return unwrap(
        api.POST("/api/admin/dictation/lessons/authoring", {
          body: body as SaveDictationAuthoring,
        }),
      );
    case AuthoringKind.EXAM:
      return unwrap(
        api.POST("/api/admin/exams/authoring", {
          body: body as SaveExamAuthoring,
        }),
      );
  }
}

function update(
  api: ApiClient,
  kind: AuthoringKind,
  id: string,
  body: SaveAuthoringBody,
): Promise<Authoring> {
  const params = { path: { id } };
  switch (kind) {
    case AuthoringKind.FLASHCARD_SET:
      return unwrap(
        api.PUT("/api/admin/flashcards/sets/{id}/authoring", {
          params,
          body: body as SaveFlashcardAuthoring,
        }),
      );
    case AuthoringKind.DICTATION_LESSON:
      return unwrap(
        api.PUT("/api/admin/dictation/lessons/{id}/authoring", {
          params,
          body: body as SaveDictationAuthoring,
        }),
      );
    case AuthoringKind.EXAM:
      return unwrap(
        api.PUT("/api/admin/exams/{id}/authoring", {
          params,
          body: body as SaveExamAuthoring,
        }),
      );
  }
}

/** The part of the spec's media answers that every kind shares, read as one thing. */
function uploaded(response: {
  objectKey: string;
  url?: string;
}): UploadedMedia {
  return { objectKey: response.objectKey, url: response.url ?? "" };
}

/**
 * None of them invalidates anything: a document is held by the screen that is
 * editing it, and what it saved comes back in the answer. The backend refuses
 * a save over a document someone else changed with `CONTENT_CHANGED` or
 * `CONCURRENT_UPDATE`, and a tree it cannot take with `fieldErrors`.
 */
export const authoringMutations = {
  /**
   * Creates the document (no `id`) or saves over it, and settles to the
   * document as stored, with its next `version`. Staff and administrators only.
   */
  save: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...authoringKeys.all, "save"],
      mutationFn: ({
        kind,
        id,
        body,
      }: SaveAuthoringVariables): Promise<Authoring> =>
        id === undefined
          ? create(api, kind, body)
          : update(api, kind, id, body),
    }),

  /**
   * Checks an exam tree the way a save would, and stores nothing. Settles to
   * nothing when it would be accepted; refused with the rule it breaks
   * otherwise.
   */
  validateExam: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...authoringKeys.all, "validate-exam"],
      mutationFn: async (body: SaveExamAuthoringBody): Promise<void> => {
        await unwrap(
          api.POST("/api/admin/exams/authoring/validate", {
            body: body as SaveExamAuthoring,
          }),
        );
      },
    }),

  /**
   * One audio file or image, sent to the backend as a form: the web app's
   * proxy takes up to 13 MiB of it and Spring up to 12 MiB of the file. Used
   * for flashcard and dictation media and for an exam's small files; a larger
   * exam file goes to storage directly (`startExamMediaUpload`).
   */
  uploadMedia: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...authoringKeys.all, "upload-media"],
      mutationFn: async ({
        kind,
        id,
        file,
      }: UploadMediaVariables): Promise<UploadedMedia> => {
        const part = filePart(file, "media");
        switch (kind) {
          case AuthoringKind.FLASHCARD_SET:
            return uploaded(
              await unwrap(api.POST("/api/admin/flashcards/media", part)),
            );
          case AuthoringKind.DICTATION_LESSON:
            return uploaded(
              await unwrap(api.POST("/api/admin/dictation/media", part)),
            );
          case AuthoringKind.EXAM: {
            if (id === undefined)
              throw new Error("An exam's media is stored under the exam");
            return uploaded(
              await unwrap(
                api.POST("/api/admin/exams/{id}/media", {
                  params: { path: { id } },
                  ...part,
                }),
              ),
            );
          }
        }
      },
    }),

  /**
   * The first of an exam file's three steps: a ticket naming where to put the
   * bytes. The caller then sends them there itself, and finishes with
   * `completeExamMediaUpload`. Nothing is kept until that last step.
   */
  startExamMediaUpload: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...authoringKeys.all, "start-exam-media-upload"],
      mutationFn: ({
        id,
        contentType,
        contentLength,
      }: StartExamMediaUploadVariables): Promise<ExamMediaTicket> =>
        unwrap(
          api.POST("/api/admin/exams/{id}/media/uploads", {
            params: { path: { id } },
            body: { contentType, contentLength },
          }),
        ),
    }),

  /** The last step: the backend checks what reached storage and seals it under the exam. */
  completeExamMediaUpload: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...authoringKeys.all, "complete-exam-media-upload"],
      mutationFn: ({
        id,
        objectKey,
      }: {
        id: string;
        objectKey: string;
      }): Promise<UploadedExamMedia> =>
        unwrap(
          api.POST("/api/admin/exams/{id}/media/uploads/complete", {
            params: { path: { id } },
            body: { objectKey },
          }),
        ),
    }),
};
