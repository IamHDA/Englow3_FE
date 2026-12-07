import { ApiError, type ExamAuthoringDocument } from "@englow3/api";
import { beforeEach, expect, it, vi } from "vitest";
import {
  importExamFolder as run,
  newFolderImportSession,
  type FolderImportSession,
  type ImportProgress,
} from "./importExamFolder";
import type { PreparedExamFolder } from "./examFolder";
const mocks = vi.hoisted(() => ({
  validate: vi.fn(),
  save: vi.fn(),
  upload: vi.fn(),
}));
const steps = {
  validate: mocks.validate,
  save: mocks.save,
  uploadMedia: mocks.upload,
};
const importExamFolder = (
  folder: PreparedExamFolder,
  session: FolderImportSession,
  progress: (value: ImportProgress) => void,
) => run(folder, session, progress, steps);
const document: ExamAuthoringDocument = {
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
const created = (variables: { id?: string }) =>
  variables.id === undefined
    ? { ...document, id: "draft", version: 1 }
    : { ...document, id: "draft", version: 2, status: "DRAFT" };
const creates = () =>
  mocks.save.mock.calls.filter(([variables]) => variables.id === undefined);
beforeEach(() => {
  mocks.validate.mockReset();
  mocks.save.mockReset();
  mocks.upload.mockReset();
  mocks.validate.mockResolvedValue(undefined);
  mocks.save.mockImplementation(async (variables) => created(variables));
  mocks.upload.mockResolvedValue({ objectKey: "draft/audios/sealed.wav" });
});
it("validates before creating, uploads once, then saves one draft without publishing", async () => {
  const session = newFolderImportSession();
  const result = await importExamFolder(folder, session, vi.fn());
  expect(result.status).toBe("DRAFT");
  expect(mocks.validate).toHaveBeenCalledOnce();
  expect(mocks.save.mock.calls.map(([v]) => v.id)).toEqual([
    undefined,
    "draft",
  ]);
  expect(mocks.upload).toHaveBeenCalledOnce();
  expect(mocks.upload).toHaveBeenCalledWith("draft", folder.assets[0].file);
  expect(mocks.save.mock.calls[1][0].body.version).toBe(1);
});
it("creates the draft with no content, which the save after the uploads fills in", async () => {
  await importExamFolder(folder, newFolderImportSession(), vi.fn());
  expect(mocks.save.mock.calls[0][0].body.content).toEqual({ sections: [] });
});
it("does not create or upload when server validation refuses the tree", async () => {
  mocks.validate.mockRejectedValueOnce(
    new ApiError({ status: 400, code: "QUESTION_TYPE_NOT_IN_SECTION" }),
  );
  await expect(
    importExamFolder(folder, newFolderImportSession(), vi.fn()),
  ).rejects.toMatchObject({ code: "QUESTION_TYPE_NOT_IN_SECTION" });
  expect(mocks.validate).toHaveBeenCalledOnce();
  expect(mocks.save).not.toHaveBeenCalled();
  expect(mocks.upload).not.toHaveBeenCalled();
});
it("resumes uploads into the same draft after a failed upload", async () => {
  const session = newFolderImportSession();
  mocks.upload.mockRejectedValueOnce(new Error("Storage offline"));
  await expect(importExamFolder(folder, session, vi.fn())).rejects.toThrow();
  expect(session.draft?.id).toBe("draft");
  await importExamFolder(folder, session, vi.fn());
  expect(creates()).toHaveLength(1);
});
it("does not replay an uncertain create or save", async () => {
  const session = newFolderImportSession();
  mocks.save.mockRejectedValue(new TypeError("Failed to fetch"));
  await expect(importExamFolder(folder, session, vi.fn())).rejects.toThrow();
  expect(session.uncertain).toBe(true);
  const calls = mocks.save.mock.calls.length;
  await expect(importExamFolder(folder, session, vi.fn())).rejects.toThrow(
    "IMPORT_CONFIRM_DRAFT_FIRST",
  );
  expect(mocks.save).toHaveBeenCalledTimes(calls);
});
it.each([
  [401, "UNAUTHENTICATED"],
  [403, "ACCESS_DENIED"],
  [400, "VALIDATION_FAILED"],
  [400, "INVALID_REQUEST"],
])(
  "knows nothing was created when the backend refused the create with %s %s",
  async (status, code) => {
    const session = newFolderImportSession();
    mocks.save.mockRejectedValueOnce(new ApiError({ status, code }));
    await expect(importExamFolder(folder, session, vi.fn())).rejects.toThrow();
    expect(session.uncertain).toBe(false);
    expect(session.draft).toBeUndefined();
    await importExamFolder(folder, session, vi.fn());
    expect(creates()).toHaveLength(2);
  },
);
it.each([
  [500, "INTERNAL_ERROR"],
  [409, "EXAM_SLUG_TAKEN"],
])(
  "cannot tell whether the draft was created after %s %s",
  async (status, code) => {
    const session = newFolderImportSession();
    mocks.save.mockRejectedValueOnce(new ApiError({ status, code }));
    await expect(importExamFolder(folder, session, vi.fn())).rejects.toThrow();
    expect(session.uncertain).toBe(true);
  },
);
it("refuses simultaneous imports in one session", async () => {
  const session = newFolderImportSession();
  let finish!: () => void;
  mocks.validate.mockImplementationOnce(
    () =>
      new Promise<void>((resolve) => {
        finish = resolve;
      }),
  );
  const first = importExamFolder(folder, session, vi.fn());
  await expect(importExamFolder(folder, session, vi.fn())).rejects.toThrow();
  finish();
  await first;
  expect(creates()).toHaveLength(1);
});
it("sends the submission window and task types in the validate, create and save requests", async () => {
  const paper: ExamAuthoringDocument = {
    ...document,
    metadata: { ...document.metadata, submissionWindowSeconds: 604800 },
    content: {
      sections: [
        {
          sectionType: "WRITING",
          timeLimitSeconds: 3600,
          orderNo: 1,
          maxRawScore: 9,
          scoredByCriteria: true,
          parts: [
            {
              title: "Writing",
              orderNo: 1,
              questionSets: [
                {
                  orderNo: 1,
                  questions: [
                    {
                      questionType: "WRITTEN_RESPONSE",
                      taskType: "TASK_1",
                      content: "Describe the chart",
                      difficultyLevel: "MEDIUM",
                      skillType: "WRITING",
                      orderNo: 1,
                      maxRawScore: 9,
                      options: [],
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  };
  await importExamFolder(
    { ...folder, document: paper },
    newFolderImportSession(),
    vi.fn(),
  );
  const validate = mocks.validate.mock.calls[0][0];
  const [create, save] = mocks.save.mock.calls.map(([v]) => v.body);
  for (const body of [validate, create, save])
    expect(body.metadata.submissionWindowSeconds).toBe(604800);
  expect(
    validate.content.sections[0].parts[0].questionSets[0].questions[0].taskType,
  ).toBe("TASK_1");
  expect(save.content.sections[0].timeLimitSeconds).toBe(3600);
});
