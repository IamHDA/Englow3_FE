import {
  EMPTY_PERSONAL_CARD,
  personalCardSchema,
  type PersonalCardValues,
} from "../personalSetSchema";
import {
  checkXlsxWorkbook,
  parseDelimitedText,
  readBrowserFile,
} from "@/shared/import/fileTables";

export const FLASHCARD_IMPORT_MAX_CARDS = 500;
const MAX_RAW_ROWS = 2000;
const MAX_COLUMNS = 64;
const MAX_CSV_BYTES = 1024 * 1024;
const MAX_XLSX_BYTES = 5 * 1024 * 1024;
const MAX_PASTE_CHARS = 1024 * 1024;

export type FlashcardImportPolicy = "KEEP" | "SKIP_EXACT";

export interface FlashcardImportSource {
  name: string;
  sheets: Array<{ name: string; rows: string[][] }>;
  kind: "csv" | "xlsx" | "paste";
}

export interface FlashcardImportRow {
  sourceRow: number;
  lemma: string;
  definitionVi: string;
  card?: PersonalCardValues;
  errors: string[];
  duplicate: boolean;
}

export interface FlashcardColumnOptions {
  hasHeader: boolean;
  termColumn: number;
  definitionColumn: number;
}

export interface QuizletPasteOptions {
  columnDelimiter: "\t" | "," | "-" | " - ";
  rowDelimiter: "newline" | ";";
}

export function assertFlashcardSheetBounds(
  sheets: Array<{ data: unknown[][] }>,
  isVi: boolean,
) {
  if (
    sheets.some((sheet) => sheet.data.some((row) => row.length > MAX_COLUMNS))
  )
    throw new Error(
      isVi
        ? "Một trang tính có hơn 64 cột."
        : "A worksheet has more than 64 columns.",
    );
  if (sheets.some((sheet) => sheet.data.length > MAX_RAW_ROWS + 1))
    throw new Error(
      isVi
        ? "Một trang tính có hơn 2.000 dòng dữ liệu."
        : "A worksheet has more than 2,000 raw rows.",
    );
}

export function parseQuizletPaste(
  text: string,
  options: QuizletPasteOptions,
  isVi: boolean,
): string[][] {
  if (new TextEncoder().encode(text).length > MAX_PASTE_CHARS)
    throw new Error(
      isVi
        ? "Văn bản dán vượt quá 1 MiB."
        : "Pasted text is larger than 1 MiB.",
    );
  const rows = parseDelimitedText(text, {
    columnDelimiter: options.columnDelimiter,
    rowDelimiter: options.rowDelimiter,
    maxColumns: MAX_COLUMNS,
    maxRows: MAX_RAW_ROWS + 1,
  });
  if (rows.some((row) => row.some((cell) => cell.trim()) && row.length !== 2))
    throw new Error(
      isVi
        ? "Một dòng có hơn hai trường. Chọn lại dấu ngăn cách từ/nghĩa; nội dung có dấu phân cách bên trong cần được đặt trong dấu ngoặc kép."
        : "A pasted card has other than two fields. Choose the correct term/meaning separator; quote any separator inside a field.",
    );
  return rows;
}

export async function readFlashcardImportFile(
  file: File,
  isVi: boolean,
): Promise<FlashcardImportSource> {
  const extension = file.name.split(".").pop()?.toLowerCase();
  if (extension === "csv") {
    if (file.size > MAX_CSV_BYTES)
      throw new Error(
        isVi ? "Tệp CSV vượt quá 1 MiB." : "CSV file is larger than 1 MiB.",
      );
    const buffer = (await readBrowserFile(file, true)) as ArrayBuffer;
    let raw: string;
    try {
      raw = new TextDecoder("utf-8", { fatal: true }).decode(buffer);
    } catch {
      throw new Error(
        isVi
          ? "CSV không phải UTF-8 hợp lệ. Hãy lưu tệp dưới dạng CSV UTF-8 rồi thử lại."
          : "This CSV is not valid UTF-8. Save it as CSV UTF-8 and retry.",
      );
    }
    return {
      kind: "csv",
      name: file.name,
      sheets: [{ name: file.name, rows: parseDelimitedText(raw) }],
    };
  }
  if (extension !== "xlsx")
    throw new Error(
      isVi
        ? "Chọn tệp .csv hoặc .xlsx phiên bản mới."
        : "Choose a .csv or modern .xlsx file.",
    );
  if (file.size > MAX_XLSX_BYTES)
    throw new Error(
      isVi ? "Tệp XLSX vượt quá 5 MiB." : "XLSX file is larger than 5 MiB.",
    );

  const buffer = (await readBrowserFile(file, true)) as ArrayBuffer;
  checkXlsxWorkbook(buffer);
  try {
    const { default: readExcelFile } = await import("read-excel-file/browser");
    const sheets = await readExcelFile(buffer);
    assertFlashcardSheetBounds(sheets, isVi);
    return {
      kind: "xlsx",
      name: file.name,
      sheets: sheets.map((sheet) => ({
        name: sheet.sheet,
        rows: sheet.data.map((row) => row.map((cell) => String(cell ?? ""))),
      })),
    };
  } catch (error) {
    if (
      error instanceof Error &&
      (error.message.includes("2,000 raw rows") ||
        error.message.includes("2.000 dòng") ||
        error.message.includes("64 columns") ||
        error.message.includes("64 cột"))
    )
      throw error;
    throw new Error(
      isVi
        ? "Không đọc được bảng tính này. Hãy chọn tệp .xlsx hợp lệ."
        : "Could not read this workbook. Choose a valid .xlsx file.",
    );
  }
}

export function rowsFromFlashcardSource(
  source: FlashcardImportSource,
  sheetName?: string,
) {
  return (
    source.sheets.find((sheet) => sheet.name === sheetName)?.rows ??
    source.sheets[0]?.rows ??
    []
  );
}

export function validateFlashcardRows(
  rows: string[][],
  columns: FlashcardColumnOptions,
  isVi: boolean,
): FlashcardImportRow[] {
  if (rows.length > MAX_RAW_ROWS + 1)
    throw new Error(
      isVi
        ? "Nguồn có hơn 2.000 dòng dữ liệu."
        : "This source has more than 2,000 raw rows.",
    );
  if (
    !Number.isInteger(columns.termColumn) ||
    !Number.isInteger(columns.definitionColumn) ||
    columns.termColumn < 0 ||
    columns.definitionColumn < 0 ||
    columns.termColumn === columns.definitionColumn
  )
    throw new Error(
      isVi
        ? "Chọn hai cột khác nhau cho từ và nghĩa."
        : "Choose two different columns for the word and meaning.",
    );

  const headerRow = columns.hasHeader
    ? rows.findIndex((row) => row.some((value) => String(value ?? "").trim()))
    : -1;
  const schema = personalCardSchema(isVi);
  return rows.flatMap((values, index) => {
    if (index === headerRow) return [];
    const sourceRow = index + 1;
    const lemma = String(values[columns.termColumn] ?? "");
    const definitionVi = String(values[columns.definitionColumn] ?? "");
    if (values.every((value) => !String(value ?? "").trim())) return [];
    if (lemma.includes("\0") || definitionVi.includes("\0")) {
      return [
        {
          sourceRow,
          lemma: lemma.trim(),
          definitionVi: definitionVi.trim(),
          errors: [
            isVi
              ? "Từ và nghĩa không được chứa ký tự NUL."
              : "Term and meaning cannot contain a NUL character.",
          ],
          duplicate: false,
        },
      ];
    }
    const parsed = schema.safeParse({
      ...EMPTY_PERSONAL_CARD,
      lemma,
      definitionVi,
    });
    if (!parsed.success) {
      return [
        {
          sourceRow,
          lemma: lemma.trim(),
          definitionVi: definitionVi.trim(),
          errors: parsed.error.issues.map((issue) => issue.message),
          duplicate: false,
        },
      ];
    }
    return [
      {
        sourceRow,
        lemma: parsed.data.lemma,
        definitionVi: parsed.data.definitionVi,
        card: parsed.data,
        errors: [],
        duplicate: false,
      },
    ];
  });
}

function canonicalDuplicateText(value: string) {
  return value.replace(/\r\n?/g, "\n").trim().normalize("NFC");
}

function duplicateKey(
  card: Pick<PersonalCardValues, "lemma" | "definitionVi">,
) {
  return JSON.stringify([
    canonicalDuplicateText(card.lemma),
    canonicalDuplicateText(card.definitionVi),
  ]);
}

export function markExactDuplicates(
  rows: FlashcardImportRow[],
  existingCards: Array<Pick<PersonalCardValues, "lemma" | "definitionVi">>,
) {
  const seen = new Set(existingCards.map(duplicateKey));
  let duplicateCount = 0;
  const marked = rows.map((row) => {
    if (!row.card) return row;
    const key = duplicateKey(row.card);
    const duplicate = seen.has(key);
    if (duplicate) duplicateCount++;
    else seen.add(key);
    return { ...row, duplicate };
  });
  return { rows: marked, duplicateCount };
}

export function cardsForFlashcardImport(
  rows: FlashcardImportRow[],
  options: {
    skipInvalid: boolean;
    skipExactLocally: boolean;
    maxCards: number;
  },
  isVi: boolean,
): PersonalCardValues[] {
  const invalidCount = rows.filter((row) => !row.card).length;
  if (invalidCount && !options.skipInvalid)
    throw new Error(
      isVi
        ? "Chọn rõ có bỏ qua các dòng không hợp lệ trước khi xác nhận hay không."
        : "Choose whether to skip invalid rows before confirming.",
    );
  const valid = rows.filter(
    (row): row is FlashcardImportRow & { card: PersonalCardValues } =>
      !!row.card && !(options.skipExactLocally && row.duplicate),
  );
  if (!valid.length)
    throw new Error(
      isVi
        ? "Không có thẻ hợp lệ để nhập."
        : "There are no valid cards to import.",
    );
  if (valid.length > options.maxCards)
    throw new Error(
      isVi
        ? `Mỗi lần chỉ nhập tối đa ${options.maxCards} thẻ. Hãy tách nguồn trước.`
        : `Import up to ${options.maxCards} cards at a time. Split this source first.`,
    );
  return valid.map((row) => row.card);
}
