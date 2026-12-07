import { ApiError, type SaveAuthoringVariables } from "@englow3/api";
import type { AuthoringDocument } from "@/features/content/types/authoring";
import { attachFolderAsset, type PreparedExamFolder } from "./examFolder";

/** The calls an import makes to the backend, which the view hands in as mutations. */
export type ExamImportSteps = {
  /** Checks the tree the way a save would, and stores nothing. */
  validate: (document: AuthoringDocument) => Promise<void>;
  /** Creates the draft, or saves over it. Settles to the document as stored. */
  save: (
    variables: Omit<SaveAuthoringVariables, "body"> & {
      body: AuthoringDocument;
    },
  ) => Promise<AuthoringDocument>;
  /** Sends one file to storage and seals it under the draft. */
  uploadMedia: (id: string, file: File) => Promise<{ objectKey: string }>;
};

export type FolderImportSession = {
  draft?: AuthoringDocument;
  uploaded: Map<string, string>;
  uncertain?: boolean;
  running?: boolean;
};
export type ImportProgress = {
  stage: "validate" | "create" | "upload" | "save" | "done";
  current: number;
  total: number;
  file?: string;
};
export const newFolderImportSession = (): FolderImportSession => ({
  uploaded: new Map(),
});

/** One explicit attempt. Resume uses the same draft and already finalized media; mutations are never auto-replayed. */
export async function importExamFolder(
  folder: PreparedExamFolder,
  session: FolderImportSession,
  progress: (value: ImportProgress) => void,
  steps: ExamImportSteps,
) {
  if (session.running || session.uncertain)
    throw new Error("IMPORT_CONFIRM_DRAFT_FIRST");
  session.running = true;
  const total = folder.assets.length;
  try {
    progress({ stage: "validate", current: session.uploaded.size, total });
    await steps.validate(folder.document);
    if (!session.draft) {
      progress({ stage: "create", current: 0, total });
      session.uncertain = true;
      try {
        session.draft = await steps.save({
          kind: "EXAM",
          body: { ...folder.document, content: { sections: [] } },
        });
        if (!session.draft.id) throw new Error("INVALID_DRAFT_RESPONSE");
        session.uncertain = false;
      } catch (error) {
        // The backend answered, and refused: nothing was created. Anything
        // else - a dropped connection, a server error - may have been.
        if (
          error instanceof ApiError &&
          (error.kind === "UNAUTHENTICATED" ||
            error.kind === "FORBIDDEN" ||
            ["VALIDATION_FAILED", "INVALID_REQUEST"].includes(error.code))
        )
          session.uncertain = false;
        throw error;
      }
    }
    const draft = session.draft;
    const document = structuredClone(folder.document);
    for (const asset of folder.assets) {
      let key = session.uploaded.get(asset.path);
      if (!key) {
        progress({
          stage: "upload",
          current: session.uploaded.size,
          total,
          file: asset.path,
        });
        key = (await steps.uploadMedia(draft.id!, asset.file)).objectKey;
        session.uploaded.set(asset.path, key);
      }
      attachFolderAsset(document, asset, key);
    }
    progress({ stage: "save", current: total, total });
    session.uncertain = true;
    const saved = await steps.save({
      kind: "EXAM",
      id: draft.id,
      body: { ...document, version: draft.version },
    });
    session.draft = saved;
    session.uncertain = false;
    progress({ stage: "done", current: total, total });
    return saved;
  } finally {
    session.running = false;
  }
}
