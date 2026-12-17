import { ExamSectionType, type ToeicConversionRow } from "@englow3/api";
import {
  checkXlsxWorkbook,
  parseDelimitedText,
  readBrowserFile,
} from "@/shared/import/fileTables";

/**
 * Turns a TOEIC conversion table from a CSV or Excel file (or the JSON the
 * endpoint takes) into rows for `configureToeicScores`, and says what is wrong
 * with it before anything is sent. The checks mirror the backend's
 * `ToeicScoring.requireCompleteTable`, which stays the final word.
 */

export const TOEIC_TEMPLATE_XLSX = "/templates/toeic-score-conversion-v1.xlsx";
export const TOEIC_TEMPLATE_CSV = "/templates/toeic-score-conversion-v1.csv";

const MIN_ROWS = 2;
const MAX_ROWS = 202;
const MAX_RAW_ROWS = 1000;
const MAX_COLUMNS = 32;
const MAX_CSV_BYTES = 1024 * 1024;
const MAX_XLSX_BYTES = 5 * 1024 * 1024;
const MAX_JSON_CHARS = 64000;
const QUESTIONS_PER_SKILL = 100;
const MIN_SCORE = 5;
const MAX_SCORE = 495;
const SCORE_STEP = 5;
/** Enough to fix the file without burying the screen. */
const MAX_TABLE_ERRORS = 8;

const SKILLS = [ExamSectionType.LISTENING, ExamSectionType.READING] as const;
type Skill = (typeof SKILLS)[number];

type Field = "sectionType" | "rawScoreFrom" | "rawScoreTo" | "convertedScore";
const FIELDS: readonly Field[] = [
  "sectionType",
  "rawScoreFrom",
  "rawScoreTo",
  "convertedScore",
];

/** Header names accepted per column, compared without case, spaces or accents. */
const HEADER_ALIASES: Record<Field, readonly string[]> = {
  sectionType: ["sectiontype", "section", "skill", "kynang"],
  rawScoreFrom: ["rawscorefrom", "from", "tu", "caudungtu", "socaudungtu"],
  rawScoreTo: ["rawscoreto", "to", "den", "caudungden", "socaudungden"],
  convertedScore: ["convertedscore", "score", "diem", "diemquydoi"],
};

const SKILL_ALIASES: Record<string, Skill> = {
  listening: ExamSectionType.LISTENING,
  l: ExamSectionType.LISTENING,
  nghe: ExamSectionType.LISTENING,
  reading: ExamSectionType.READING,
  r: ExamSectionType.READING,
  doc: ExamSectionType.READING,
};

const SKILL_LABEL: Record<Skill, string> = {
  LISTENING: "Listening",
  READING: "Reading",
};

export interface ToeicPreviewRow {
  /** Line in the file (1-based, header included), or position in the JSON array. */
  line: number;
  cells: Record<Field, string>;
  row?: ToeicConversionRow;
  errors: string[];
}

export interface ToeicPreview {
  rows: ToeicPreviewRow[];
  /** Problems of the table as a whole: count, coverage, overlap, order. */
  tableErrors: string[];
  /** The rows to send, only when there is nothing wrong. */
  valid: ToeicConversionRow[] | null;
}

export class ToeicTableError extends Error {}

function fold(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[đĐ]/g, "d")
    .toLowerCase()
    .replace(/[\s_\-/.()]/g, "");
}

/** Reads the first sheet of an .xlsx, or a UTF-8 .csv, as rows of text cells. */
export async function readToeicTableFile(
  file: File,
  isVi: boolean,
): Promise<string[][]> {
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const extension = file.name.split(".").pop()?.toLowerCase();
  if (extension === "csv") {
    if (file.size > MAX_CSV_BYTES)
      throw new ToeicTableError(
        tr("Tệp CSV vượt quá 1 MiB.", "The CSV file is larger than 1 MiB."),
      );
    const buffer = (await readBrowserFile(file, true)) as ArrayBuffer;
    let text: string;
    try {
      text = new TextDecoder("utf-8", { fatal: true }).decode(buffer);
    } catch {
      throw new ToeicTableError(
        tr(
          "CSV không phải UTF-8. Trong Excel, chọn Lưu thành → CSV UTF-8 rồi thử lại.",
          "This CSV is not UTF-8. In Excel, use Save As → CSV UTF-8 and retry.",
        ),
      );
    }
    return parseDelimitedText(text, {
      maxColumns: MAX_COLUMNS,
      maxRows: MAX_RAW_ROWS + 1,
      error: (message) => new ToeicTableError(message),
    });
  }
  if (extension !== "xlsx")
    throw new ToeicTableError(
      tr(
        "Chọn tệp Excel (.xlsx) hoặc CSV (.csv).",
        "Choose an Excel (.xlsx) or CSV (.csv) file.",
      ),
    );
  if (file.size > MAX_XLSX_BYTES)
    throw new ToeicTableError(
      tr("Tệp Excel vượt quá 5 MiB.", "The Excel file is larger than 5 MiB."),
    );
  const buffer = (await readBrowserFile(file, true)) as ArrayBuffer;
  checkXlsxWorkbook(buffer, (message) => new ToeicTableError(message));
  let sheets: Array<{ data: unknown[][] }>;
  try {
    const { default: readExcelFile } = await import("read-excel-file/browser");
    sheets = await readExcelFile(buffer);
  } catch {
    throw new ToeicTableError(
      tr(
        "Không đọc được tệp Excel này. Hãy dùng tệp .xlsx theo mẫu.",
        "Could not read this workbook. Use an .xlsx file based on the template.",
      ),
    );
  }
  const data = sheets[0]?.data ?? [];
  if (
    data.length > MAX_RAW_ROWS + 1 ||
    data.some((row) => row.length > MAX_COLUMNS)
  )
    throw new ToeicTableError(
      tr(
        "Trang tính đầu tiên quá lớn. Bảng quy đổi chỉ cần 4 cột và tối đa 202 dòng.",
        "The first sheet is too large. A conversion table needs 4 columns and at most 202 rows.",
      ),
    );
  return data.map((row) => row.map((cell) => String(cell ?? "")));
}

/** Rows from a sheet whose first non-empty row names the four columns. */
export function previewToeicCells(
  cells: string[][],
  isVi: boolean,
): ToeicPreview {
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const headerIndex = cells.findIndex((row) => row.some((c) => c.trim()));
  if (headerIndex < 0)
    throw new ToeicTableError(
      tr("Tệp không có dữ liệu.", "The file is empty."),
    );
  const header = cells[headerIndex].map(fold);
  const columns = {} as Record<Field, number>;
  const missing: Field[] = [];
  for (const field of FIELDS) {
    const index = header.findIndex((name) =>
      HEADER_ALIASES[field].includes(name),
    );
    if (index < 0) missing.push(field);
    else columns[field] = index;
  }
  if (missing.length)
    throw new ToeicTableError(
      tr(
        `Dòng tiêu đề thiếu cột: ${missing.join(", ")}. Dòng đầu tiên phải là sectionType, rawScoreFrom, rawScoreTo, convertedScore như trong tệp mẫu.`,
        `The header row is missing: ${missing.join(", ")}. The first row must be sectionType, rawScoreFrom, rawScoreTo, convertedScore as in the template.`,
      ),
    );
  const raw = cells.flatMap((row, index) => {
    if (index <= headerIndex || row.every((c) => !c.trim())) return [];
    const picked = {} as Record<Field, string>;
    for (const field of FIELDS)
      picked[field] = (row[columns[field]] ?? "").trim();
    return [{ line: index + 1, cells: picked }];
  });
  return checkRows(raw, isVi, (line) => tr(`Dòng ${line}`, `Row ${line}`));
}

/** Rows from the JSON array the endpoint takes, for those who still prefer it. */
export function previewToeicJson(text: string, isVi: boolean): ToeicPreview {
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  if (text.length > MAX_JSON_CHARS)
    throw new ToeicTableError(tr("JSON quá dài.", "The JSON is too long."));
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new ToeicTableError(
      tr("Mảng JSON chưa hợp lệ.", "Enter a valid JSON array."),
    );
  }
  if (!Array.isArray(parsed))
    throw new ToeicTableError(
      tr("Mảng JSON chưa hợp lệ.", "Enter a valid JSON array."),
    );
  const raw = parsed.map((item, index) => {
    const record =
      item && typeof item === "object" ? (item as Record<string, unknown>) : {};
    const picked = {} as Record<Field, string>;
    for (const field of FIELDS)
      picked[field] =
        record[field] === undefined || record[field] === null
          ? ""
          : String(record[field]).trim();
    return { line: index + 1, cells: picked };
  });
  return checkRows(raw, isVi, (line) => tr(`Phần tử ${line}`, `Item ${line}`));
}

function checkRows(
  raw: Array<{ line: number; cells: Record<Field, string> }>,
  isVi: boolean,
  where: (line: number) => string,
): ToeicPreview {
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const rows: ToeicPreviewRow[] = raw.map(({ line, cells }) => {
    const errors: string[] = [];
    const skill = SKILL_ALIASES[fold(cells.sectionType)];
    if (!skill)
      errors.push(
        cells.sectionType
          ? tr(
              `Kỹ năng "${cells.sectionType}" không hợp lệ; dùng LISTENING hoặc READING.`,
              `Skill "${cells.sectionType}" is not valid; use LISTENING or READING.`,
            )
          : tr("Thiếu kỹ năng.", "Skill is missing."),
      );
    const whole = (value: string, label: [string, string]) => {
      if (!value) {
        errors.push(tr(`Thiếu ${label[0]}.`, `${label[1]} is missing.`));
        return undefined;
      }
      const n = Number(value);
      if (!Number.isInteger(n) || n < 0 || n > QUESTIONS_PER_SKILL) {
        errors.push(
          tr(
            `${label[0]} phải là số nguyên 0–${QUESTIONS_PER_SKILL} (đang là "${value}").`,
            `${label[1]} must be a whole number 0–${QUESTIONS_PER_SKILL} (got "${value}").`,
          ),
        );
        return undefined;
      }
      return n;
    };
    const from = whole(cells.rawScoreFrom, ["số câu đúng từ", "From"]);
    const to = whole(cells.rawScoreTo, ["số câu đúng đến", "To"]);
    if (from !== undefined && to !== undefined && from > to)
      errors.push(
        tr(
          `"Từ" (${from}) lớn hơn "đến" (${to}).`,
          `"From" (${from}) is greater than "To" (${to}).`,
        ),
      );
    let score: number | undefined;
    if (!cells.convertedScore)
      errors.push(tr("Thiếu điểm quy đổi.", "Converted score is missing."));
    else {
      const n = Number(cells.convertedScore);
      if (
        !Number.isFinite(n) ||
        n < MIN_SCORE ||
        n > MAX_SCORE ||
        n % SCORE_STEP !== 0
      )
        errors.push(
          tr(
            `Điểm quy đổi phải từ ${MIN_SCORE} đến ${MAX_SCORE}, bước ${SCORE_STEP} (đang là "${cells.convertedScore}").`,
            `Converted score must be ${MIN_SCORE}–${MAX_SCORE} in steps of ${SCORE_STEP} (got "${cells.convertedScore}").`,
          ),
        );
      else score = n;
    }
    return {
      line,
      cells,
      errors,
      row:
        errors.length ||
        !skill ||
        from === undefined ||
        to === undefined ||
        score === undefined
          ? undefined
          : {
              sectionType: skill,
              rawScoreFrom: from,
              rawScoreTo: to,
              convertedScore: score,
            },
    };
  });

  const tableErrors: string[] = [];
  if (rows.length < MIN_ROWS || rows.length > MAX_ROWS)
    tableErrors.push(
      tr(
        `Bảng cần từ ${MIN_ROWS} đến ${MAX_ROWS} dải điểm (đang có ${rows.length}).`,
        `A table needs ${MIN_ROWS}–${MAX_ROWS} score ranges (found ${rows.length}).`,
      ),
    );
  const ready = rows.every((r) => r.row);
  if (ready) tableErrors.push(...coverageErrors(rows, isVi, where));
  if (tableErrors.length > MAX_TABLE_ERRORS) {
    const more = tableErrors.length - MAX_TABLE_ERRORS;
    tableErrors.splice(
      MAX_TABLE_ERRORS,
      more,
      tr(`… và ${more} lỗi khác.`, `… and ${more} more.`),
    );
  }
  return {
    rows,
    tableErrors,
    valid:
      ready && !tableErrors.length
        ? rows.map((r) => r.row as ToeicConversionRow)
        : null,
  };
}

/** Every correct count 0..100 in exactly one range per skill, scores never falling. */
function coverageErrors(
  rows: ToeicPreviewRow[],
  isVi: boolean,
  where: (line: number) => string,
) {
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const errors: string[] = [];
  for (const skill of SKILLS) {
    const label = SKILL_LABEL[skill];
    const own = rows.filter((r) => r.row!.sectionType === skill);
    if (!own.length) {
      errors.push(
        tr(
          `Chưa có dải nào cho ${label}.`,
          `There are no ranges for ${label}.`,
        ),
      );
      continue;
    }
    const gaps: Array<[number, number]> = [];
    let overlapped = false;
    for (let raw = 0; raw <= QUESTIONS_PER_SKILL; raw++) {
      const hits = own.filter(
        (r) => r.row!.rawScoreFrom <= raw && raw <= r.row!.rawScoreTo,
      );
      if (!hits.length) {
        const last = gaps.at(-1);
        if (last && last[1] === raw - 1) last[1] = raw;
        else gaps.push([raw, raw]);
      } else if (hits.length > 1) {
        overlapped = true;
        errors.push(
          tr(
            `${label}: ${raw} câu đúng nằm trong nhiều dải (${hits.map((h) => where(h.line)).join(", ")}).`,
            `${label}: ${raw} correct answers fall in more than one range (${hits.map((h) => where(h.line)).join(", ")}).`,
          ),
        );
        // One message per overlap is enough; skip to the end of the shorter range.
        raw = Math.min(...hits.map((h) => h.row!.rawScoreTo));
      }
    }
    for (const [a, b] of gaps)
      errors.push(
        tr(
          `${label}: chưa có dải cho ${a === b ? `${a}` : `${a}–${b}`} câu đúng.`,
          `${label}: no range covers ${a === b ? `${a}` : `${a}–${b}`} correct answers.`,
        ),
      );
    if (overlapped) continue;
    const ordered = [...own].sort(
      (a, b) => a.row!.rawScoreFrom - b.row!.rawScoreFrom,
    );
    for (let i = 1; i < ordered.length; i++) {
      const before = ordered[i - 1];
      const after = ordered[i];
      if (after.row!.convertedScore < before.row!.convertedScore)
        errors.push(
          tr(
            `${label}: điểm giảm từ ${before.row!.convertedScore} (${where(before.line)}) xuống ${after.row!.convertedScore} (${where(after.line)}); nhiều câu đúng hơn không được ít điểm hơn.`,
            `${label}: the score drops from ${before.row!.convertedScore} (${where(before.line)}) to ${after.row!.convertedScore} (${where(after.line)}); more correct answers cannot score less.`,
          ),
        );
    }
  }
  return errors;
}
