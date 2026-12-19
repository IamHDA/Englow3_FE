import { mutationOptions, queryOptions } from "@tanstack/react-query";

import { unwrap, type ApiClient } from "./client";
import type { components } from "./generated/backend";
import { filePart, jsonFile } from "./multipart";

type Schemas = components["schemas"];

/**
 * The two kinds of authored content. They share one review workflow, so one
 * set of reads and actions serves both; each is a separate backend resource.
 */
export const ContentKind = {
  FLASHCARD_SET: "FLASHCARD_SET",
  DICTATION_LESSON: "DICTATION_LESSON",
} as const;
export type ContentKind = (typeof ContentKind)[keyof typeof ContentKind];

/**
 * DRAFT, then PENDING_REVIEW, then PUBLISHED, with REJECTED as the way back.
 * The backend keeps one enum per content type and sends the value as a plain
 * string; the values are the same by construction.
 */
export const ContentStatus = {
  DRAFT: "DRAFT",
  PENDING_REVIEW: "PENDING_REVIEW",
  REJECTED: "REJECTED",
  PUBLISHED: "PUBLISHED",
  ARCHIVED: "ARCHIVED",
} as const;
export type ContentStatus = (typeof ContentStatus)[keyof typeof ContentStatus];

type RawReview =
  Schemas["com.englow3.dictation.dto.response.ContentReviewResponse"];
type RawReviewPage =
  Schemas["com.englow3.shared.page.PageResponseCom.englow3.dictation.dto.response.ContentReviewResponse"];

/**
 * A piece of content as its author and reviewer see it. It carries the
 * rejection note, so it is never sent to a learner. `itemCount` counts cards or
 * sentences, whichever the kind is made of. The flashcard and dictation
 * records are identical; dictation's stands in for both.
 */
export type ContentReview = Omit<RawReview, "status"> & {
  status: ContentStatus;
};
export type ContentReviewPage = Omit<RawReviewPage, "items"> & {
  items: ContentReview[];
};

export type ContentReviewParams = {
  kind: ContentKind;
  /** Left out, it asks for every status: the full list as well as the review queue. */
  status?: ContentStatus | null;
  title?: string | null;
  page?: number | null;
  size?: number | null;
};

/** What the BFF capped a page at: the backend trusts the size it is given. */
const MAX_PAGE_SIZE = 100;
const DEFAULT_PAGE_SIZE = 20;

type ListQuery = {
  status?: ContentStatus;
  title?: string;
  page: number;
  size: number;
};

/** The query as it is sent, in the order the cache key lists it. An unset filter is not sent. */
function listQuery(params: ContentReviewParams): ListQuery {
  const query: ListQuery = {
    page: params.page ?? 0,
    size: Math.min(params.size ?? DEFAULT_PAGE_SIZE, MAX_PAGE_SIZE),
  };
  if (params.status) query.status = params.status;
  if (params.title) query.title = params.title;
  return query;
}

type FlashcardImportResult =
  Schemas["com.englow3.flashcard.dto.result.FlashcardImportResult"];
type DictationImportResult =
  Schemas["com.englow3.dictation.dto.result.DictationImportResult"];

/**
 * What a file would do, or did. A card batch and a dictation batch answer in
 * the same shape, so one type serves both: a rejected row is named by its
 * `lemma` for cards and by its `clipId` for dictation, and only dictation
 * counts `sentenceCount` (lines across every lesson in the batch).
 */
export type ImportReport = Omit<
  DictationImportResult,
  "sentenceCount" | "rejections"
> & {
  sentenceCount?: number;
  rejections: (Pick<
    DictationImportResult["rejections"][number],
    "index" | "reason"
  > &
    Partial<Pick<FlashcardImportResult["rejections"][number], "lemma">> &
    Partial<Pick<DictationImportResult["rejections"][number], "clipId">>)[];
};

/** Where each kind lives on the backend: adding a third is one line here. */
const BASE_PATH = {
  [ContentKind.FLASHCARD_SET]: "/api/admin/flashcards/sets",
  [ContentKind.DICTATION_LESSON]: "/api/admin/dictation/lessons",
} as const;

type Action =
  "submit-for-review" | "approve" | "publish" | "archive" | "restore";

/**
 * Query keys, shared by the web app and the phone. Everything starts with
 * `all`; `lists` is the prefix of every page of the authoring list.
 */
export const contentKeys = {
  all: ["admin-content"] as const,
  lists: () => [...contentKeys.all, "list"] as const,
  list: (params: ContentReviewParams) =>
    [...contentKeys.lists(), params.kind, listQuery(params)] as const,
};

/**
 * Query options for each read. Spread them into `useQuery`, with whatever the
 * screen adds (`enabled`, `refetchInterval`, `gcTime`).
 */
export const contentQueries = {
  /**
   * The authoring list for one kind, at every status. Staff and administrators
   * only: the backend answers 403 to anyone else.
   */
  list: (api: ApiClient, params: ContentReviewParams) =>
    queryOptions({
      queryKey: contentKeys.list(params),
      queryFn: async ({ signal }): Promise<ContentReviewPage> => {
        const query = listQuery(params);
        return params.kind === ContentKind.FLASHCARD_SET
          ? ((await unwrap(
              api.GET("/api/admin/flashcards/sets", {
                params: { query },
                signal,
              }),
            )) as ContentReviewPage)
          : ((await unwrap(
              api.GET("/api/admin/dictation/lessons", {
                params: { query },
                signal,
              }),
            )) as ContentReviewPage);
      },
    }),
};

function act(
  api: ApiClient,
  { kind, id }: { kind: ContentKind; id: string },
  action: Action,
) {
  const path = `${BASE_PATH[kind]}/{id}/${action}` as const;
  return unwrap(
    api.POST(path, { params: { path: { id } } }),
  ) as Promise<ContentReview>;
}

type Target = { kind: ContentKind; id: string };

/**
 * None of them invalidates anything: the list says what to refresh after an
 * action, as the GraphQL screens did with `refetch()`. The backend refuses an
 * action the status does not allow with the kind's own code
 * (`FLASHCARD_SET_NOT_SUBMITTABLE`, `DICTATION_LESSON_NOT_ARCHIVED`, ...).
 */
export const contentMutations = {
  /** Draft or rejected to pending review. Staff as well as administrators. */
  submitForReview: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...contentKeys.all, "submit-for-review"],
      mutationFn: (target: Target) => act(api, target, "submit-for-review"),
    }),

  /** Pending review to published, administrators only: approving publishes in the same step. */
  approve: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...contentKeys.all, "approve"],
      mutationFn: (target: Target) => act(api, target, "approve"),
    }),

  /**
   * Pending review back to the author, administrators only. The note is sent as
   * it stands: a blank one is the backend's to refuse (`REVIEW_NOTE_REQUIRED`).
   */
  reject: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...contentKeys.all, "reject"],
      mutationFn: ({ kind, id, note }: Target & { note: string }) => {
        const body = { note };
        return (
          kind === ContentKind.FLASHCARD_SET
            ? unwrap(
                api.POST("/api/admin/flashcards/sets/{id}/reject", {
                  params: { path: { id } },
                  body,
                }),
              )
            : unwrap(
                api.POST("/api/admin/dictation/lessons/{id}/reject", {
                  params: { path: { id } },
                  body,
                }),
              )
        ) as Promise<ContentReview>;
      },
    }),

  /** Draft to published, skipping review. Administrators only. */
  publish: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...contentKeys.all, "publish"],
      mutationFn: (target: Target) => act(api, target, "publish"),
    }),

  /** Anything to archived, administrators only. There is no delete. */
  archive: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...contentKeys.all, "archive"],
      mutationFn: (target: Target) => act(api, target, "archive"),
    }),

  /**
   * Archived back to published if it had been (it is never edited, so it needs
   * no second review), to draft otherwise. Administrators only.
   */
  restore: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...contentKeys.all, "restore"],
      mutationFn: (target: Target) => act(api, target, "restore"),
    }),
};

/**
 * A batch is sent as a file, in the part Spring reads it from; the web app's
 * proxy allows it 8 MiB and Spring's own ceiling is five thousand cards. A
 * `validate` call reports what an import would do and keeps nothing; the
 * import itself answers with the same report, `committed: true`. A file the
 * backend refuses outright answers with a message naming the row or the
 * reason, in `ApiError.serverMessage`.
 */
export const contentImportMutations = {
  /** Staff and administrators only, like every import. */
  validateFlashcardImport: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...contentKeys.all, "validate-flashcard-import"],
      mutationFn: async (json: string) =>
        (await unwrap(
          api.POST(
            "/api/admin/flashcards/import/validate",
            filePart(jsonFile(json), "import.json"),
          ),
        )) as ImportReport,
    }),

  /** Adds the batch's cards to an existing set. */
  importFlashcards: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...contentKeys.all, "import-flashcards"],
      mutationFn: async ({ setId, json }: { setId: string; json: string }) =>
        (await unwrap(
          api.POST("/api/admin/flashcards/sets/{id}/import", {
            params: { path: { id: setId } },
            ...filePart(jsonFile(json), "import.json"),
          }),
        )) as ImportReport,
    }),

  /** A shadowing batch creates its own lessons, one per clip. */
  validateDictationImport: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...contentKeys.all, "validate-dictation-import"],
      mutationFn: async (json: string) =>
        (await unwrap(
          api.POST(
            "/api/admin/dictation/import/validate",
            filePart(jsonFile(json), "import.json"),
          ),
        )) as ImportReport,
    }),

  importDictation: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...contentKeys.all, "import-dictation"],
      mutationFn: async (json: string) =>
        (await unwrap(
          api.POST(
            "/api/admin/dictation/import",
            filePart(jsonFile(json), "import.json"),
          ),
        )) as ImportReport,
    }),
};
