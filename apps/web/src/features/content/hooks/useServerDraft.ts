"use client";
import {
  ApiError,
  authoringAutosaveMutations,
  authoringAutosaveQueries,
  toSaveAuthoring,
  type AuthoringDocument,
  type AuthoringKind,
  type SaveAuthoringBody,
} from "@englow3/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AuthContext } from "@/features/auth/context";
import { api } from "@/lib/api/client";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { backendCodeOf } from "@/shared/network/loadError";
import {
  deviceCopyKey,
  removeDeviceCopy,
  writeDeviceCopy,
  type EditorOpening,
} from "../autosaveRecovery";

/** How long the author has to stop typing before the document is sent. */
const AUTOSAVE_DELAY_MS = 1500;
/** How long to wait before sending again what an unreachable server did not take. */
const RETRY_DELAY_MS = 30_000;

export type ServerDraftStatus =
  "idle" | "saving" | "saved" | "error" | "conflict";

/** What the loop that sends the document keeps between requests. */
type Sync = {
  /** The version of the autosave the server holds; `null` when it holds none. */
  version: number | null;
  /** The document the server holds, as the JSON that was compared. */
  saved: string;
  /** The document to send next, and the JSON of it. */
  latest: SaveAuthoringBody;
  latestJson: string;
  /** Another tab wrote first: nothing is sent until the author chooses. */
  blocked: boolean;
  /** Every send waits for the one before it, so there is one request at a time. */
  queue: Promise<boolean>;
};

/**
 * No answer came (offline, timed out), or the proxy could not reach the
 * backend: the server did not refuse the document, it just did not see it.
 */
const isUnreachable = (error: unknown) =>
  !(error instanceof ApiError) || error.kind === "BACKEND_UNAVAILABLE";

/**
 * Keeps what the author is writing on the server, so that any browser can pick
 * it up again, without touching the content itself ("Save draft" does that).
 *
 * The document is sent `AUTOSAVE_DELAY_MS` after the last change, one request
 * at a time. When the server cannot be reached a copy goes to this device and
 * is sent again every `RETRY_DELAY_MS`, until it gets through. When another
 * tab has written first the server answers `CONTENT_CHANGED` and nothing more
 * is sent until `resolveConflict`.
 */
export function useServerDraft({
  kind,
  contentId,
  value,
  server,
  enabled,
  onReload,
}: {
  kind: AuthoringKind;
  /** `null` for a document that has not been saved yet. */
  contentId: string | null;
  /** The document as the editor holds it now. */
  value: AuthoringDocument;
  /** What the server holds when the editor opens; see `EditorOpening`. */
  server: EditorOpening["server"];
  /** `false` while the editor is read-only: nothing is sent. */
  enabled: boolean;
  /** The author chose to start over from what the server has: open the editor again. */
  onReload: () => void;
}) {
  const { isVi } = useLanguage();
  const queryClient = useQueryClient();
  const { mutateAsync: save } = useMutation(
    authoringAutosaveMutations.save(api),
  );
  const deviceKey = deviceCopyKey(
    useContext(AuthContext)?.session?.userId,
    kind,
    contentId,
  );
  // What a save would send for the document, and the text that is compared.
  const latest = useMemo(() => toSaveAuthoring(value), [value]);
  const latestJson = useMemo(() => JSON.stringify(latest), [latest]);
  // The same text as `sync.saved`, held where a render can see it.
  const [saved, setSaved] = useState(() => JSON.stringify(server.document));
  const [status, setStatus] = useState<ServerDraftStatus>("idle");
  const [savedAt, setSavedAt] = useState<Date | null>(null);
  // How many times the server was out of reach: each one starts the wait for the next try.
  const [outages, setOutages] = useState(0);
  const sync = useRef<Sync>({
    version: server.version,
    saved,
    latest,
    latestJson,
    blocked: false,
    queue: Promise.resolve(true),
  });
  const unsynced = latestJson !== saved;

  /** Sends what is newer than what the server holds. Settles to whether the server now holds it all. */
  const flush = useCallback((): Promise<boolean> => {
    const s = sync.current;
    s.queue = s.queue.then(async () => {
      try {
        while (!s.blocked && s.saved !== s.latestJson) {
          // ---------------- [1]. Send the newest document, quoting the version the server holds ----------------
          const sent = { body: s.latest, json: s.latestJson };
          setStatus("saving");
          const result = await save({
            kind,
            contentId,
            version: s.version,
            document: sent.body,
          });
          // ---------------- [2]. Note what the server now holds, and drop the copy on this device ----------------
          s.version = result.version;
          s.saved = sent.json;
          setSaved(sent.json);
          setSavedAt(new Date(result.savedAt));
          removeDeviceCopy(deviceKey);
        }
        setStatus(s.blocked ? "conflict" : "saved");
        return !s.blocked;
      } catch (error) {
        // ---------------- [3]. Another tab wrote first: stop. Anything else: keep a copy here and try again ----------------
        if (backendCodeOf(error) === "CONTENT_CHANGED") {
          s.blocked = true;
          setStatus("conflict");
        } else {
          if (isUnreachable(error)) {
            writeDeviceCopy(deviceKey, s.latest);
            setOutages((count) => count + 1);
          }
          setStatus("error");
        }
        return false;
      }
    });
    return s.queue;
  }, [save, kind, contentId, deviceKey]);

  // ---------------- [1]. Send the document once the author stops typing ----------------
  useEffect(() => {
    const s = sync.current;
    s.latest = latest;
    s.latestJson = latestJson;
    if (!enabled || s.blocked || latestJson === s.saved) return;
    const timer = setTimeout(() => void flush(), AUTOSAVE_DELAY_MS);
    return () => clearTimeout(timer);
  }, [latest, latestJson, enabled, flush]);

  // ---------------- [2]. While the server cannot be reached, try again every so often ----------------
  useEffect(() => {
    if (outages === 0) return;
    const timer = setTimeout(() => void flush(), RETRY_DELAY_MS);
    return () => clearTimeout(timer);
  }, [outages, flush]);

  // ---------------- [3]. Ask before leaving with changes the server has not got ----------------
  useEffect(() => {
    if (!unsynced) return;
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    const askAtLink = (event: MouseEvent) => {
      const link =
        event.target instanceof Element
          ? (event.target.closest("a[href]") as HTMLAnchorElement | null)
          : null;
      if (
        !link ||
        link.target === "_blank" ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        link.href === location.href
      )
        return;
      if (!window.confirm(leaveQuestion(isVi))) {
        event.preventDefault();
        event.stopPropagation();
      }
    };
    window.addEventListener("beforeunload", warn);
    document.addEventListener("click", askAtLink, true);
    return () => {
      window.removeEventListener("beforeunload", warn);
      document.removeEventListener("click", askAtLink, true);
    };
  }, [unsynced, isVi]);

  /** After "Save draft": the backend dropped the autosave with it, so there is none to quote. */
  const reset = useCallback(() => {
    const s = sync.current;
    s.version = null;
    s.blocked = false;
    s.saved = s.latestJson;
    setSaved(s.latestJson);
    setStatus("idle");
    removeDeviceCopy(deviceKey);
  }, [deviceKey]);

  /**
   * Another tab wrote first. "reload" opens the editor again on what the
   * server has, and this tab's changes are given up. "overwrite" reads the
   * version the other tab left and writes this tab's document over it; it
   * throws when that version cannot be read, and the conflict stands.
   */
  const resolveConflict = useCallback(
    async (choice: "reload" | "overwrite") => {
      if (choice === "reload") return onReload();
      const s = sync.current;
      const current = await queryClient.fetchQuery({
        ...authoringAutosaveQueries.get(api, kind, contentId),
        staleTime: 0,
        gcTime: 0,
      });
      s.version = current?.version ?? null;
      s.blocked = false;
      await flush();
    },
    [onReload, queryClient, kind, contentId, flush],
  );

  /** For a way out of the editor that is not a link: asks first when the server has not got everything. */
  const confirmClose = (close: () => void) => {
    if (!unsynced || window.confirm(leaveQuestion(isVi))) close();
  };

  return {
    status,
    savedAt,
    /** The editor holds changes the server does not. */
    unsynced,
    flush,
    reset,
    resolveConflict,
    confirmClose,
  };
}

const leaveQuestion = (isVi: boolean) =>
  isVi
    ? "Có thay đổi chưa được tự lưu lên máy chủ. Rời trang và bỏ chúng?"
    : "Some changes are not autosaved to the server yet. Leave and lose them?";
