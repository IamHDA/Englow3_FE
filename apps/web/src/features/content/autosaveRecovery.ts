import {
  toSaveAuthoring,
  type AuthoringAutosave,
  type AuthoringDocument,
  type AuthoringKind,
  type SaveAuthoringBody,
} from "@englow3/api";
import { FORM_DRAFT_PREFIX } from "@/shared/storage/browserDrafts";
import { isAuthoringDraft } from "./types/authoringDraft";

/*
 * Where an author picks up: the content as the server has it, the autosave the
 * server keeps of what they were writing, and the copy this device keeps while
 * the server cannot be reached.
 */

/** What the editor opens on, and what it starts out knowing the server holds. */
export type EditorOpening = {
  content: AuthoringDocument;
  /** The autosave's `version`, `null` when there is none, and the document the server holds: the autosave's, or the content's own when there is no usable one. */
  server: { version: number | null; document: SaveAuthoringBody };
  /** The editing to open on instead of the content: the autosave, or a newer copy this device kept. */
  restore: { document: AuthoringDocument; savedAt: Date } | null;
  /** The restore was made on another version of the content: the author says what becomes of it. */
  stale: boolean;
};

type DeviceCopy = { at: number; document: SaveAuthoringBody };

/**
 * The copy of a document's editing that this device keeps. It sits under the
 * prefix of the other drafts, so signing out wipes it with them. `null` when
 * nobody is signed in to own it.
 */
export function deviceCopyKey(
  owner: string | undefined,
  kind: AuthoringKind,
  contentId: string | null,
) {
  return owner
    ? `${FORM_DRAFT_PREFIX}${owner}:autosave:${kind}:${contentId ?? "new"}`
    : null;
}

export function writeDeviceCopy(
  key: string | null,
  document: SaveAuthoringBody,
) {
  if (!key) return;
  try {
    localStorage.setItem(key, JSON.stringify({ at: Date.now(), document }));
  } catch {
    /* Storage can be restricted; the server is tried again all the same. */
  }
}

export function removeDeviceCopy(key: string | null) {
  if (!key) return;
  try {
    localStorage.removeItem(key);
  } catch {
    /* Do not turn a successful save into an error. */
  }
}

function readDeviceCopy(key: string): DeviceCopy | null {
  try {
    const copy = JSON.parse(localStorage.getItem(key) ?? "null");
    return typeof copy?.at === "number" && isAuthoringDraft(copy.document)
      ? copy
      : null;
  } catch {
    return null;
  }
}

/** Decides what the editor opens on from the three places an author's work can be. */
export function openingOf(
  content: AuthoringDocument,
  autosave: AuthoringAutosave | null,
  deviceKey: string | null,
): EditorOpening {
  // What was saved is the request body: the content's own state (`id`, `status`, `media`) goes back around it.
  const opened = (saved: unknown) =>
    ({ ...content, ...(saved as object) }) as AuthoringDocument;
  // ---------------- [1]. The server's autosave, when it is one the editor can open ----------------
  const onServer =
    autosave && isAuthoringDraft(autosave.document)
      ? {
          document: opened(autosave.document),
          savedAt: new Date(autosave.savedAt),
        }
      : null;
  // ---------------- [2]. The device's copy, when it is newer than the server's ----------------
  const copy = deviceKey ? readDeviceCopy(deviceKey) : null;
  const onDevice =
    copy && (!onServer || copy.at > onServer.savedAt.getTime())
      ? { document: opened(copy.document), savedAt: new Date(copy.at) }
      : null;
  // ---------------- [3]. Open on the newest, and note whether the content has moved on since ----------------
  const restore = onDevice ?? onServer;
  return {
    content,
    // Written the way the editor writes what it holds, so that the two compare equal when nothing was changed.
    server: {
      version: autosave?.version ?? null,
      document: toSaveAuthoring(onServer?.document ?? content),
    },
    restore,
    stale: restore !== null && restore.document.version !== content.version,
  };
}
