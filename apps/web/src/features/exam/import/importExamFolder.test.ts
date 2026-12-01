import { beforeEach, expect, it, vi } from "vitest";
import { importExamFolder, newFolderImportSession } from "./importExamFolder";
import type { PreparedExamFolder } from "./examFolder";
import { AuthoringError } from "@/features/content/api/authoring";
const mocks = vi.hoisted(() => ({ request: vi.fn(), upload: vi.fn() }));
vi.mock("@/features/content/api/authoring", async (original) => ({
  ...(await original<typeof import("@/features/content/api/authoring")>()),
  authoringRequest: mocks.request,
}));
vi.mock("@/features/content/api/examMedia", () => ({
  uploadExamMedia: mocks.upload,
}));
const document = {
  version: 0,
  metadata: {
    title: "Paper",
    description: "A paper",
    examType: "MOCK",
    durationSeconds: 600,
    maxRawScore: 1,
  },
  content: { sections: [] },
};
const folder: PreparedExamFolder = {
  document,
  assets: [
    {
      path: "audio.wav",
      file: new File([new Uint8Array(20)], "audio.wav"),
      type: "audio/wav",
      slots: [],
    },
  ],
  warnings: [],
  questionCount: 1,
};
beforeEach(() => {
  mocks.request.mockReset();
  mocks.upload.mockReset();
  mocks.request.mockImplementation(async (path, method) => {
    if (path === "EXAM/validate") return;
    if (path === "EXAM" && method === "POST")
      return { ...document, id: "draft", version: 1 };
    return { ...document, id: "draft", version: 2, status: "DRAFT" };
  });
  mocks.upload.mockResolvedValue({ objectKey: "draft/audios/sealed.wav" });
});
it("validates before creating, uploads once, then saves one draft without publishing", async () => {
  const session = newFolderImportSession();
  const result = await importExamFolder(folder, session, vi.fn());
  expect(result.status).toBe("DRAFT");
  expect(mocks.request.mock.calls.map((call) => [call[0], call[1]])).toEqual([
    ["EXAM/validate", "POST"],
    ["EXAM", "POST"],
    ["EXAM/draft", "PUT"],
  ]);
  expect(mocks.upload).toHaveBeenCalledOnce();
  expect(mocks.request.mock.calls[2][2].version).toBe(1);
});
it("does not create or upload when server validation refuses the tree", async () => {
  mocks.request.mockRejectedValueOnce(
    new AuthoringError("QUESTION_TYPE_NOT_IN_SECTION"),
  );
  await expect(
    importExamFolder(folder, newFolderImportSession(), vi.fn()),
  ).rejects.toThrow();
  expect(mocks.request).toHaveBeenCalledOnce();
  expect(mocks.upload).not.toHaveBeenCalled();
});
it("resumes uploads into the same draft after a failed upload", async () => {
  const session = newFolderImportSession();
  mocks.upload.mockRejectedValueOnce(new Error("Storage offline"));
  await expect(importExamFolder(folder, session, vi.fn())).rejects.toThrow();
  expect(session.draft?.id).toBe("draft");
  await importExamFolder(folder, session, vi.fn());
  expect(
    mocks.request.mock.calls.filter((c) => c[0] === "EXAM" && c[1] === "POST"),
  ).toHaveLength(1);
});
it("does not replay an uncertain create or save", async () => {
  const session = newFolderImportSession();
  mocks.request.mockImplementation(async (path) => {
    if (path === "EXAM/validate") return;
    throw new AuthoringError("BACKEND_UNREACHABLE");
  });
  await expect(importExamFolder(folder, session, vi.fn())).rejects.toThrow();
  expect(session.uncertain).toBe(true);
  const calls = mocks.request.mock.calls.length;
  await expect(importExamFolder(folder, session, vi.fn())).rejects.toThrow(
    "IMPORT_CONFIRM_DRAFT_FIRST",
  );
  expect(mocks.request).toHaveBeenCalledTimes(calls);
});
it("refuses simultaneous imports in one session", async () => {
  const session = newFolderImportSession();
  let finish!: () => void;
  mocks.request.mockImplementationOnce(
    () =>
      new Promise<void>((resolve) => {
        finish = resolve;
      }),
  );
  const first = importExamFolder(folder, session, vi.fn());
  await expect(importExamFolder(folder, session, vi.fn())).rejects.toThrow();
  finish();
  await first;
  expect(
    mocks.request.mock.calls.filter((c) => c[0] === "EXAM" && c[1] === "POST"),
  ).toHaveLength(1);
});
