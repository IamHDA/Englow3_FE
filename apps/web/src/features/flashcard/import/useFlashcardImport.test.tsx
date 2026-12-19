import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  useFlashcardImport,
  type UseFlashcardImportOptions,
} from "./useFlashcardImport";
import type { FlashcardImportSource } from "./flashcardImport";

const { readFileMock } = vi.hoisted(() => ({ readFileMock: vi.fn() }));

vi.mock("./flashcardImport", async (importOriginal) => {
  const actual = await importOriginal<typeof import("./flashcardImport")>();
  return { ...actual, readFlashcardImportFile: readFileMock };
});

function source(name: string): FlashcardImportSource {
  return {
    name,
    kind: "csv",
    sheets: [{ name, rows: [["river bank", "bờ sông"]] }],
  };
}

function deferred<T>() {
  let resolve!: (value: T) => void;
  let reject!: (reason?: unknown) => void;
  const promise = new Promise<T>((done, fail) => {
    resolve = done;
    reject = fail;
  });
  return { promise, resolve, reject };
}

function renderImporter(
  onConfirm: UseFlashcardImportOptions["onConfirm"] = async () => ({
    importedCount: 1,
    skippedCount: 0,
  }),
) {
  return renderHook(() =>
    useFlashcardImport({
      mode: "append",
      isVi: false,
      existingCards: [],
      onConfirm,
    }),
  );
}

beforeEach(() => {
  readFileMock.mockReset();
});

describe("useFlashcardImport", () => {
  it("keeps the newest selected file when an earlier parse resolves late", async () => {
    const first = deferred<FlashcardImportSource>();
    const second = deferred<FlashcardImportSource>();
    readFileMock.mockImplementation((file?: File) =>
      file?.name === "first.csv" ? first.promise : second.promise,
    );
    const { result } = renderImporter();
    let firstTask!: Promise<void>;
    let secondTask!: Promise<void>;

    act(() => {
      firstTask = result.current.selectFile(new File([""], "first.csv"));
    });
    act(() => {
      secondTask = result.current.selectFile(new File([""], "second.csv"));
    });
    await act(async () => {
      second.resolve(source("second.csv"));
      await secondTask;
    });
    await act(async () => {
      first.resolve(source("first.csv"));
      await firstTask;
    });

    expect(result.current.source?.name).toBe("second.csv");
    expect(result.current.step).toBe("options");
    expect(result.current.parsing).toBe(false);
  });

  it("preserves the previous preview and source after a later file read fails", async () => {
    const { result } = renderImporter();
    act(() => result.current.parsePaste("river bank\tbờ sông"));
    act(() => result.current.preview());
    const preview = result.current.rows;
    readFileMock.mockImplementation(() => {
      throw new Error("Could not read this workbook");
    });

    await act(async () => {
      await result.current.selectFile(new File([""], "broken.xlsx"));
    });

    expect(result.current.step).toBe("preview");
    expect(result.current.rows).toEqual(preview);
    expect(result.current.source?.kind).toBe("paste");
    expect(result.current.error).toMatch(/Could not read/);
  });

  it("guards duplicate confirm clicks while a save is pending", async () => {
    const save = deferred<{ importedCount: number; skippedCount: number }>();
    const onConfirm = vi.fn(() => save.promise);
    const { result } = renderImporter(onConfirm);
    act(() => result.current.parsePaste("river bank\tbờ sông"));
    act(() => result.current.preview());
    let pending!: Promise<void>;
    act(() => {
      pending = result.current.confirm();
      void result.current.confirm();
    });

    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(result.current.saving).toBe(true);
    await act(async () => {
      save.resolve({ importedCount: 1, skippedCount: 0 });
      await pending;
    });
    expect(result.current.result).toEqual({
      importedCount: 1,
      skippedCount: 0,
    });
    await act(async () => result.current.confirm());
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it("leaves preview intact after a save error and permits an explicit retry", async () => {
    const onConfirm = vi
      .fn()
      .mockRejectedValueOnce(new Error("Conflict"))
      .mockResolvedValueOnce({ importedCount: 1, skippedCount: 0 });
    const { result } = renderImporter(onConfirm);
    act(() => result.current.parsePaste("river bank\tbờ sông"));
    act(() => result.current.preview());

    await act(async () => result.current.confirm());
    expect(result.current.error).toBe("Conflict");
    expect(result.current.rows).toHaveLength(1);
    expect(result.current.step).toBe("preview");

    await act(async () => result.current.confirm());
    expect(onConfirm).toHaveBeenCalledTimes(2);
    expect(result.current.result).toEqual({
      importedCount: 1,
      skippedCount: 0,
    });
  });

  it("accepts a full 500-card create and keeps its success after capacity reaches zero", async () => {
    const onConfirm = vi.fn().mockResolvedValue({
      importedCount: 500,
      skippedCount: 0,
    });
    const pasted = Array.from(
      { length: 500 },
      (_, index) => `term${index}\tmeaning${index}`,
    ).join("\n");
    const { result, rerender } = renderHook(
      ({ maxCards }) =>
        useFlashcardImport({
          mode: "create",
          isVi: false,
          existingCards: [],
          maxCards,
          onConfirm,
        }),
      { initialProps: { maxCards: 500 } },
    );

    act(() => result.current.parsePaste(pasted));
    act(() => result.current.preview());
    expect(result.current.tooMany).toBe(false);
    expect(result.current.validCount).toBe(500);
    await act(async () => result.current.confirm());
    rerender({ maxCards: 0 });

    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(onConfirm.mock.calls[0][0]).toHaveLength(500);
    expect(result.current.result).toEqual({
      importedCount: 500,
      skippedCount: 0,
    });
    expect(result.current.tooMany).toBe(false);
  });

  it("resets source and options without touching any caller-owned cards", async () => {
    readFileMock.mockResolvedValue(source("words.csv"));
    const { result } = renderImporter();
    await act(async () => {
      await result.current.selectFile(new File([""], "words.csv"));
    });
    act(() => result.current.reset());

    expect(result.current.source).toBeNull();
    expect(result.current.step).toBe("source");
    expect(result.current.rows).toEqual([]);
    expect(result.current.policy).toBe("KEEP");
  });
});
