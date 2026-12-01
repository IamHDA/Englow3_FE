import { act, renderHook } from "@testing-library/react-native";
import { useExamAutosave } from "../useExamSession";
import type { Paper } from "../answers";

const mockSave = jest.fn();
jest.mock("@/lib/graphql/generated", () => ({
  ExamAttemptMode: { FULL: "FULL" },
  useSaveExamDraftMutation: () => [mockSave],
}));
jest.mock("@/lib/errors", () => ({
  backendCodeOf: (e: { code?: string }) => e.code,
}));
jest.mock("../answers", () => ({
  toSubmitInput: (_: unknown, a: unknown) => a,
}));
const paper = { sections: [] } as unknown as Paper;
const saved = (version: number) => ({
  data: { saveExamDraft: { version, savedAt: "now" } },
});

beforeEach(() => {
  mockSave.mockReset();
  jest.useFakeTimers();
});
afterEach(() => {
  jest.useRealTimers();
});

it("serializes overlapping edits, then uses the acknowledged version for the latest answers", async () => {
  let resolve!: (value: unknown) => void;
  mockSave
    .mockImplementationOnce(
      () =>
        new Promise((r) => {
          resolve = r;
        }),
    )
    .mockResolvedValueOnce(saved(2));
  const { result, unmount } = await renderHook(() =>
    useExamAutosave("attempt", paper, 0),
  );
  await act(async () => result.current.schedule({ q: "a" }));
  await act(async () => jest.advanceTimersByTimeAsync(600));
  await act(async () => result.current.schedule({ q: "b" }));
  await act(async () => jest.advanceTimersByTimeAsync(600));
  expect(mockSave).toHaveBeenCalledTimes(1);
  await act(async () => resolve(saved(1)));
  expect(mockSave.mock.calls.map((c) => c[0].variables.version)).toEqual([
    0, 1,
  ]);
  expect(mockSave.mock.calls[1][0].variables.answers).toEqual({ q: "b" });
  expect(result.current.blocked).toBe(false);
  await unmount();
});

it("retries a failed network save and blocks only genuine cross-device conflicts", async () => {
  mockSave
    .mockRejectedValueOnce(new Error("offline"))
    .mockResolvedValueOnce(saved(1))
    .mockRejectedValueOnce({ code: "EXAM_DRAFT_CHANGED" });
  const { result } = await renderHook(() =>
    useExamAutosave("attempt", paper, 0),
  );
  await act(async () => {
    expect(await result.current.flush({ q: "a" })).toBe(false);
  });
  expect(result.current.blocked).toBe(false);
  expect(result.current.saveError).toBe(true);
  await act(async () => {
    expect(await result.current.flush()).toBe(true);
  });
  expect(result.current.saveError).toBe(false);
  await act(async () => {
    expect(await result.current.flush({ q: "b" })).toBe(false);
  });
  expect(result.current.blocked).toBe(true);
  await act(async () => {
    expect(await result.current.flush()).toBe(false);
  });
  expect(mockSave).toHaveBeenCalledTimes(3);
});

it("submit's flush waits for the in-flight save and latest edit", async () => {
  let resolve!: (value: unknown) => void;
  mockSave
    .mockImplementationOnce(
      () =>
        new Promise((r) => {
          resolve = r;
        }),
    )
    .mockResolvedValueOnce(saved(2));
  const { result } = await renderHook(() =>
    useExamAutosave("attempt", paper, 0),
  );
  let first!: Promise<boolean>, final!: Promise<boolean>;
  await act(async () => {
    first = result.current.flush({ q: "a" });
  });
  await act(async () => {
    final = result.current.flush({ q: "b" });
  });
  await act(async () => {
    resolve(saved(1));
    expect(await first).toBe(true);
    expect(await final).toBe(true);
  });
  expect(mockSave.mock.calls.map((c) => c[0].variables.version)).toEqual([
    0, 1,
  ]);
});
