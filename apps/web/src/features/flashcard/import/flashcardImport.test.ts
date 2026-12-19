import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseDelimitedText } from "@/shared/import/fileTables";
import {
  assertFlashcardSheetBounds,
  cardsForFlashcardImport,
  markExactDuplicates,
  parseQuizletPaste,
  readFlashcardImportFile,
  validateFlashcardRows,
} from "./flashcardImport";

describe("flashcard import tables", () => {
  it("detects the delimiter after leading blank lines and preserves quoted content", () => {
    expect(
      parseDelimitedText(
        '\uFEFF\r\nword;meaning\r\n"café;au lait";"Dòng một\nDòng hai ""đậm"""',
      ),
    ).toEqual([
      [""],
      ["word", "meaning"],
      ["café;au lait", 'Dòng một\nDòng hai "đậm"'],
    ]);
  });

  it("uses explicit Quizlet row and column delimiters and rejects ambiguous rows", () => {
    expect(
      parseQuizletPaste(
        "look after\ttake care;turn up\tappear",
        { columnDelimiter: "\t", rowDelimiter: ";" },
        false,
      ),
    ).toEqual([
      ["look after", "take care"],
      ["turn up", "appear"],
    ]);
    expect(() =>
      parseQuizletPaste(
        "look after,chăm sóc, trông nom",
        { columnDelimiter: ",", rowDelimiter: "newline" },
        false,
      ),
    ).toThrow(/other than two fields/);
    expect(() =>
      parseQuizletPaste(
        "well-being - sức khỏe",
        { columnDelimiter: "-", rowDelimiter: "newline" },
        false,
      ),
    ).toThrow(/other than two fields/);
  });

  it("reads UTF-8 BOM CSV and rejects invalid UTF-8 bytes", async () => {
    const csv = new File(["\uFEFFWord,Meaning\r\ncafé,cà phê"], "words.csv");
    const source = await readFlashcardImportFile(csv, false);
    expect(source.sheets[0].rows).toEqual([
      ["Word", "Meaning"],
      ["café", "cà phê"],
    ]);

    const invalid = new File([new Uint8Array([0xc3, 0x28])], "invalid.csv");
    await expect(readFlashcardImportFile(invalid, false)).rejects.toThrow(
      /not valid UTF-8/,
    );
  });

  it("reads a real bundled modern XLSX workbook with selectable sheets", async () => {
    const bytes = readFileSync(
      "public/templates/exam-folder-excel-v1/exam.xlsx",
    );
    const workbook = new File([new Uint8Array(bytes)], "flashcards.xlsx");
    const source = await readFlashcardImportFile(workbook, false);
    expect(source.kind).toBe("xlsx");
    expect(source.sheets.length).toBeGreaterThan(0);
    expect(source.sheets.every((sheet) => sheet.rows.length > 0)).toBe(true);
  });

  it("uses the first nonblank record for an explicit header and retains original row numbers", () => {
    const rows = parseDelimitedText(
      "\nWord;Meaning\n  café  ;  món cà phê  \n\nbook;cuốn sách\norphan;\n",
    );
    const parsed = validateFlashcardRows(
      rows,
      { hasHeader: true, termColumn: 0, definitionColumn: 1 },
      false,
    );
    expect(parsed.map(({ sourceRow }) => sourceRow)).toEqual([3, 5, 6]);
    expect(parsed[0].card).toMatchObject({
      lemma: "café",
      definitionVi: "món cà phê",
    });
    expect(parsed[1].card?.lemma).toBe("book");
    expect(parsed[2].card).toBeUndefined();
  });

  it("preserves internal newlines, flags NUL and validates card limits with the personal-card schema", () => {
    const rows = validateFlashcardRows(
      [
        ["newline", "dòng một\ndòng hai"],
        ["bad\0term", "meaning"],
        ["x".repeat(121), "meaning"],
      ],
      { hasHeader: false, termColumn: 0, definitionColumn: 1 },
      false,
    );
    expect(rows[0].card?.definitionVi).toBe("dòng một\ndòng hai");
    expect(rows[1].errors).toContain(
      "Term and meaning cannot contain a NUL character.",
    );
    expect(rows[2].card).toBeUndefined();
  });

  it("marks canonical exact duplicates but keeps case and meaning differences", () => {
    const rows = validateFlashcardRows(
      [
        ["café", "line one\nline two"],
        ["book", "cuốn sách"],
        ["BOOK", "cuốn sách"],
        ["book", "đặt trước"],
      ],
      { hasHeader: false, termColumn: 0, definitionColumn: 1 },
      false,
    );
    const marked = markExactDuplicates(rows, [
      { lemma: "\u00a0cafe\u0301\u00a0", definitionVi: "line one\r\nline two" },
      { lemma: "book", definitionVi: "cuốn sách" },
    ]);
    expect(marked.duplicateCount).toBe(2);
    expect(marked.rows.map((row) => row.duplicate)).toEqual([
      true,
      true,
      false,
      false,
    ]);
  });

  it("requires an explicit invalid-row choice and refuses to truncate over-limit batches", () => {
    const rows = validateFlashcardRows(
      [
        ["valid", "meaning"],
        ["orphan", ""],
        ["", ""],
      ],
      { hasHeader: false, termColumn: 0, definitionColumn: 1 },
      false,
    );
    expect(rows).toHaveLength(2);
    expect(() =>
      cardsForFlashcardImport(
        rows,
        { skipInvalid: false, skipExactLocally: false, maxCards: 500 },
        false,
      ),
    ).toThrow(/skip invalid rows/);
    expect(
      cardsForFlashcardImport(
        rows,
        { skipInvalid: true, skipExactLocally: false, maxCards: 500 },
        false,
      ),
    ).toHaveLength(1);

    const tooMany = validateFlashcardRows(
      Array.from({ length: 2 }, (_, index) => [`word${index}`, "meaning"]),
      { hasHeader: false, termColumn: 0, definitionColumn: 1 },
      false,
    );
    expect(() =>
      cardsForFlashcardImport(
        tooMany,
        { skipInvalid: false, skipExactLocally: false, maxCards: 1 },
        false,
      ),
    ).toThrow(/up to 1 cards/);
  });

  it("rejects oversized XLSX worksheets before mapping creates a large select", () => {
    expect(() =>
      assertFlashcardSheetBounds(
        [{ data: [Array.from({ length: 65 }, () => "x")] }],
        false,
      ),
    ).toThrow(/more than 64 columns/);
  });
});
