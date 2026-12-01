import {
  authoringRequest,
  AuthoringError,
} from "@/features/content/api/authoring";
import { uploadExamMedia } from "@/features/content/api/examMedia";
import type { AuthoringDocument } from "@/features/content/types/authoring";
import { attachFolderAsset, type PreparedExamFolder } from "./examFolder";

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
) {
  if (session.running || session.uncertain)
    throw new AuthoringError("IMPORT_CONFIRM_DRAFT_FIRST");
  session.running = true;
  const total = folder.assets.length;
  try {
    progress({ stage: "validate", current: session.uploaded.size, total });
    await authoringRequest<void>("EXAM/validate", "POST", folder.document);
    if (!session.draft) {
      progress({ stage: "create", current: 0, total });
      session.uncertain = true;
      try {
        session.draft = await authoringRequest<AuthoringDocument>(
          "EXAM",
          "POST",
          { ...folder.document, content: { sections: [] } },
        );
        if (!session.draft.id)
          throw new AuthoringError("INVALID_DRAFT_RESPONSE");
        session.uncertain = false;
      } catch (error) {
        if (
          error instanceof AuthoringError &&
          [
            "UNAUTHENTICATED",
            "FORBIDDEN",
            "VALIDATION_FAILED",
            "INVALID_REQUEST",
          ].includes(error.code)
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
        key = (await uploadExamMedia(draft.id!, asset.file)).objectKey;
        session.uploaded.set(asset.path, key);
      }
      attachFolderAsset(document, asset, key);
    }
    progress({ stage: "save", current: total, total });
    session.uncertain = true;
    const saved = await authoringRequest<AuthoringDocument>(
      `EXAM/${draft.id}`,
      "PUT",
      { ...document, version: draft.version },
    );
    session.draft = saved;
    session.uncertain = false;
    progress({ stage: "done", current: total, total });
    return saved;
  } finally {
    session.running = false;
  }
}
