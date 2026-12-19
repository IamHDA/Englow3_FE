import { mutationOptions, queryOptions } from "@tanstack/react-query";

import type { AuthoringKind, SaveAuthoringBody } from "./authoring";
import { unwrap, type ApiClient } from "./client";
import type { components } from "./generated/backend";

type Schemas = components["schemas"];

/*
 * An autosave is what an author was in the middle of writing: the document the
 * editor would send to "Save draft", kept on the server so that any browser
 * can pick it up again. It is private to its author and is not content: it is
 * not validated, and nothing reads it but the editor.
 */

/**
 * What the server holds: the `document` as it was last sent (`unknown` to the
 * spec, so a screen checks its shape before it opens it), and the `version`
 * the next write has to quote.
 */
export type AuthoringAutosave =
  Schemas["com.englow3.authoringdraft.dto.response.AuthoringDraftResponse"];

/** Where an autosave stands after a write: the `version` to quote next. */
export type SavedAuthoringAutosave =
  Schemas["com.englow3.authoringdraft.dto.response.SavedAuthoringDraftResponse"];

/** The id the backend takes for a document that has no id yet. */
const NEW_CONTENT = "new";

export type AuthoringAutosaveVariables = {
  kind: AuthoringKind;
  /** `null` for a document that has not been saved yet and so has no id. */
  contentId: string | null;
};

export type SaveAuthoringAutosaveVariables = AuthoringAutosaveVariables & {
  /** The version the server holds, `null` when it holds no autosave of this document yet. */
  version: number | null;
  document: SaveAuthoringBody;
};

const params = ({ kind, contentId }: AuthoringAutosaveVariables) => ({
  path: { type: kind, contentId: contentId ?? NEW_CONTENT },
});

/** Query keys, shared by the web app and the phone. Everything starts with `all`. */
export const authoringAutosaveKeys = {
  all: ["authoring-autosave"] as const,
  document: (kind: AuthoringKind, contentId: string | null) =>
    [...authoringAutosaveKeys.all, kind, contentId ?? NEW_CONTENT] as const,
};

/**
 * Staff and administrators only. A screen that is about to edit reads it with
 * `queryClient.fetchQuery({ ...options, staleTime: 0, gcTime: 0 })`, as it does
 * the document itself.
 */
export const authoringAutosaveQueries = {
  /** Settles to `null` when the author has no autosave of this document. */
  get: (api: ApiClient, kind: AuthoringKind, contentId: string | null) =>
    queryOptions({
      queryKey: authoringAutosaveKeys.document(kind, contentId),
      queryFn: async ({ signal }): Promise<AuthoringAutosave | null> =>
        (await unwrap(
          api.GET("/api/admin/authoring-drafts/{type}/{contentId}", {
            params: params({ kind, contentId }),
            signal,
          }),
        )) ?? null,
    }),
};

/**
 * None of them invalidates anything: the editor holds the version that came
 * back, and what it last read is not kept in the cache.
 */
export const authoringAutosaveMutations = {
  /**
   * Creates the autosave (`version` `null`) or writes over it. Refused with
   * `CONTENT_CHANGED` when `version` is not the one the server holds: another
   * tab wrote first, or the autosave is gone. Also refused with
   * `AUTHORING_DRAFT_TOO_LARGE` and `AUTHORING_DRAFT_LIMIT`.
   */
  save: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...authoringAutosaveKeys.all, "save"],
      mutationFn: ({
        version,
        document,
        ...target
      }: SaveAuthoringAutosaveVariables): Promise<SavedAuthoringAutosave> =>
        unwrap(
          api.PUT("/api/admin/authoring-drafts/{type}/{contentId}", {
            params: params(target),
            body: { version: version ?? undefined, document },
          }),
        ),
    }),

  /** Throws the autosave away. Settles the same when there is none. */
  discard: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...authoringAutosaveKeys.all, "discard"],
      mutationFn: async (target: AuthoringAutosaveVariables): Promise<void> => {
        await unwrap(
          api.DELETE("/api/admin/authoring-drafts/{type}/{contentId}", {
            params: params(target),
          }),
        );
      },
    }),
};
