import {
  CertificateVariant,
  ExamSectionType,
  type IeltsConversionRow,
} from "@englow3/api";
import {
  checkXlsxWorkbook,
  parseDelimitedText,
  readBrowserFile,
} from "@/shared/import/fileTables";

/**
 * Turns a score conversion table from a CSV or Excel file (or the JSON the
 * endpoint takes) into rows to publish, and says what is wrong with it before
 * anything is sent. A {@link ScoreTableSpec} says what one certificate's table
 * holds; the checks mirror the backend's `ToeicScoring` and `IeltsScoring`,
 * which stay the final word.
 */

/** A section, with the variant it is for when the certificate has variants. */
export interface ScoreTrack {
  sectionType:
    typeof ExamSectionType.LISTENING | typeof ExamSectionType.READING;
  certificateVariant: CertificateVariant | null;
  label: string;
}

export interface ScoreTableSpec {
  certificate: "TOEIC" | "IELTS";
  /** Correct answers per section; every count 0..questions must be covered. */
  questions: number;
  minScore: number;
  maxScore: number;
  scoreStep: number;
  tracks: readonly ScoreTrack[];
  /** Every track must be in the table (TOEIC); else any non-empty subset (IELTS). */
  allTracks: boolean;
  templateXlsx: string;
  templateCsv: string;
}

export const TOEIC_TABLE: ScoreTableSpec = {
  certificate: "TOEIC",
  questions: 100,
  minScore: 5,
  maxScore: 495,
  scoreStep: 5,
  tracks: [
    {
      sectionType: ExamSectionType.LISTENING,
      certificateVariant: null,
      label: "Listening",
    },
    {
      sectionType: ExamSectionType.READING,
      certificateVariant: null,
      label: "Reading",
    },
  ],
  allTracks: true,
  templateXlsx: "/templates/toeic-score-conversion-v1.xlsx",
  templateCsv: "/templates/toeic-score-conversion-v1.csv",
};

export const IELTS_TABLE: ScoreTableSpec = {
  certificate: "IELTS",
  questions: 40,
  minScore: 0,
  maxScore: 9,
  scoreStep: 0.5,
  tracks: [
    {
      sectionType: ExamSectionType.LISTENING,
      certificateVariant: null,
      label: "Listening",
    },
    {
      sectionType: ExamSectionType.READING,
      certificateVariant: CertificateVariant.ACADEMIC,
      label: "Reading Academic",
    },
    {
      sectionType: ExamSectionType.READING,
      certificateVariant: CertificateVariant.GENERAL,
      label: "Reading General Training",
    },
  ],
  allTracks: false,
  templateXlsx: "/templates/ielts-score-conversion-v1.xlsx",
  templateCsv: "/templates/ielts-score-conversion-v1.csv",
};

/** Whether the certificate's rows name a variant (and its file has that column). */
export const hasVariants = (spec: ScoreTableSpec) =>
  spec.tracks.some((t) => t.certificateVariant);

const maxRows = (spec: ScoreTableSpec) =>
  spec.tracks.length * (spec.questions + 1);
const minRows = (spec: ScoreTableSpec) =>
  spec.allTracks ? spec.tracks.length : 1;

const MAX_RAW_ROWS = 1000;
const MAX_COLUMNS = 32;
const MAX_CSV_BYTES = 1024 * 1024;
const MAX_XLSX_BYTES = 5 * 1024 * 1024;
const MAX_JSON_CHARS = 64000;
/** Enough to fix the file without burying the screen. */
const MAX_TABLE_ERRORS = 8;

type Skill = ScoreTrack["sectionType"];

type Field =
  | "sectionType"
  | "certificateVariant"
  | "rawScoreFrom"
  | "rawScoreTo"
  | "convertedScore";
const FIELDS: readonly Field[] = [
  "sectionType",
  "certificateVariant",
  "rawScoreFrom",
  "rawScoreTo",
  "convertedScore",
];

/** Header names accepted per column, compared without case, spaces or accents. */
const HEADER_ALIASES: Record<Field, readonly string[]> = {
  sectionType: ["sectiontype", "section", "skill", "kynang"],
  certificateVariant: [
    "certificatevariant",
    "variant",
    "bienthe",
    "dangde",
    "loai",
  ],
  rawScoreFrom: ["rawscorefrom", "from", "tu", "caudungtu", "socaudungtu"],
  rawScoreTo: ["rawscoreto", "to", "den", "caudungden", "socaudungden"],
  convertedScore: ["convertedscore", "score", "band", "diem", "diemquydoi"],
};

const SKILL_ALIASES: Record<string, Skill> = {
  listening: ExamSectionType.LISTENING,
  l: ExamSectionType.LISTENING,
  nghe: ExamSectionType.LISTENING,
  reading: ExamSectionType.READING,
  r: ExamSectionType.READING,
  doc: ExamSectionType.READING,
};

const VARIANT_ALIASES: Record<string, CertificateVariant> = {
  academic: CertificateVariant.ACADEMIC,
  ac: CertificateVariant.ACADEMIC,
  hocthuat: CertificateVariant.ACADEMIC,
  general: CertificateVariant.GENERAL,
  generaltraining: CertificateVariant.GENERAL,
  gt: CertificateVariant.GENERAL,
  tongquat: CertificateVariant.GENERAL,
};

/** A row to publish; TOEIC rows carry no variant. */
export type ScoreTableRow = IeltsConversionRow;

/** The track a row belongs to, or undefined when no track takes it. */
export function trackOf(
  spec: ScoreTableSpec,
  row: { sectionType: string; certificateVariant?: string | null },
) {
  return spec.tracks.find(
    (t) =>
      t.sectionType === row.sectionType &&
      t.certificateVariant === (row.certificateVariant ?? null),
  );
}

export interface ScorePreviewRow {
  /** Line in the file (1-based, header included), or position in the JSON array. */
  line: number;
  cells: Record<Field, string>;
  row?: ScoreTableRow;
  errors: string[];
}

export interface ScorePreview {
  rows: ScorePreviewRow[];
  /** Problems of the table as a whole: count, coverage, overlap, order. */
  tableErrors: string[];
  /** The rows to send, only when there is nothing wrong. */
  valid: ScoreTableRow[] | null;
}

export class ScoreTableError extends Error {}

function fold(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[đĐ]/g, "d")
    .toLowerCase()
    .replace(/[\s_\-/.()]/g, "");
}

/** Reads the first sheet of an .xlsx, or a UTF-8 .csv, as rows of text cells. */
export async function readScoreTableFile(
  file: File,
  isVi: boolean,
): Promise<string[][]> {
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const extension = file.name.split(".").pop()?.toLowerCase();
  if (extension === "csv") {
    if (file.size > MAX_CSV_BYTES)
      throw new ScoreTableError(
        tr("Tệp CSV vượt quá 1 MiB.", "The CSV file is larger than 1 MiB."),
      );
    const buffer = (await readBrowserFile(file, true)) as ArrayBuffer;
    let text: string;
    try {
      text = new TextDecoder("utf-8", { fatal: true }).decode(buffer);
    } catch {
      throw new ScoreTableError(
        tr(
          "CSV không phải UTF-8. Trong Excel, chọn Lưu thành → CSV UTF-8 rồi thử lại.",
          "This CSV is not UTF-8. In Excel, use Save As → CSV UTF-8 and retry.",
        ),
      );
    }
    return parseDelimitedText(text, {
      maxColumns: MAX_COLUMNS,
      maxRows: MAX_RAW_ROWS + 1,
      error: (message) => new ScoreTableError(message),
    });
  }
  if (extension !== "xlsx")
    throw new ScoreTableError(
      tr(
        "Chọn tệp Excel (.xlsx) hoặc CSV (.csv).",
        "Choose an Excel (.xlsx) or CSV (.csv) file.",
      ),
    );
  if (file.size > MAX_XLSX_BYTES)
    throw new ScoreTableError(
      tr("Tệp Excel vượt quá 5 MiB.", "The Excel file is larger than 5 MiB."),
    );
  const buffer = (await readBrowserFile(file, true)) as ArrayBuffer;
  checkXlsxWorkbook(buffer, (message) => new ScoreTableError(message));
  let sheets: Array<{ data: unknown[][] }>;
  try {
    const { default: readExcelFile } = await import("read-excel-file/browser");
    sheets = await readExcelFile(buffer);
  } catch {
    throw new ScoreTableError(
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
    throw new ScoreTableError(
      tr(
        `Trang tính đầu tiên quá lớn (tối đa ${MAX_RAW_ROWS} dòng, ${MAX_COLUMNS} cột).`,
        `The first sheet is too large (at most ${MAX_RAW_ROWS} rows and ${MAX_COLUMNS} columns).`,
      ),
    );
  return data.map((row) => row.map((cell) => String(cell ?? "")));
}

/** Rows from a sheet whose first non-empty row names the columns. */
export function previewScoreCells(
  spec: ScoreTableSpec,
  cells: string[][],
  isVi: boolean,
): ScorePreview {
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const headerIndex = cells.findIndex((row) => row.some((c) => c.trim()));
  if (headerIndex < 0)
    throw new ScoreTableError(
      tr("Tệp không có dữ liệu.", "The file is empty."),
    );
  const header = cells[headerIndex].map(fold);
  const columns = {} as Record<Field, number>;
  const missing: Field[] = [];
  for (const field of FIELDS) {
    const index = header.findIndex((name) =>
      HEADER_ALIASES[field].includes(name),
    );
    // The variant column is optional: Listening rows leave it empty anyway.
    if (field === "certificateVariant") {
      if (index >= 0 && hasVariants(spec)) columns[field] = index;
    } else if (index < 0) missing.push(field);
    else columns[field] = index;
  }
  if (missing.length)
    throw new ScoreTableError(
      tr(
        `Dòng tiêu đề thiếu cột: ${missing.join(", ")}. Dòng đầu tiên phải là sectionType, rawScoreFrom, rawScoreTo, convertedScore như trong tệp mẫu.`,
        `The header row is missing: ${missing.join(", ")}. The first row must be sectionType, rawScoreFrom, rawScoreTo, convertedScore as in the template.`,
      ),
    );
  const raw = cells.flatMap((row, index) => {
    if (index <= headerIndex || row.every((c) => !c.trim())) return [];
    const picked = {} as Record<Field, string>;
    for (const field of FIELDS)
      picked[field] =
        columns[field] === undefined ? "" : (row[columns[field]] ?? "").trim();
    return [{ line: index + 1, cells: picked }];
  });
  return checkRows(spec, raw, isVi, (line) =>
    tr(`Dòng ${line}`, `Row ${line}`),
  );
}

/** Rows from the JSON array the endpoint takes, for those who still prefer it. */
export function previewScoreJson(
  spec: ScoreTableSpec,
  text: string,
  isVi: boolean,
): ScorePreview {
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  if (text.length > MAX_JSON_CHARS)
    throw new ScoreTableError(tr("JSON quá dài.", "The JSON is too long."));
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new ScoreTableError(
      tr("Mảng JSON chưa hợp lệ.", "Enter a valid JSON array."),
    );
  }
  if (!Array.isArray(parsed))
    throw new ScoreTableError(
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
  return checkRows(spec, raw, isVi, (line) =>
    tr(`Phần tử ${line}`, `Item ${line}`),
  );
}

function checkRows(
  spec: ScoreTableSpec,
  raw: Array<{ line: number; cells: Record<Field, string> }>,
  isVi: boolean,
  where: (line: number) => string,
): ScorePreview {
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const rows: ScorePreviewRow[] = raw.map(({ line, cells }) => {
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
    const variantText = cells.certificateVariant ?? "";
    const variant = variantText ? VARIANT_ALIASES[fold(variantText)] : null;
    if (variantText && !variant)
      errors.push(
        tr(
          `Biến thể "${variantText}" không hợp lệ; dùng ACADEMIC hoặc GENERAL.`,
          `Variant "${variantText}" is not valid; use ACADEMIC or GENERAL.`,
        ),
      );
    else if (
      skill &&
      !trackOf(spec, { sectionType: skill, certificateVariant: variant })
    )
      errors.push(
        skill === ExamSectionType.LISTENING
          ? tr(
              "Listening không có biến thể; để trống cột certificateVariant.",
              "Listening has no variant; leave certificateVariant empty.",
            )
          : tr(
              "Reading cần biến thể ACADEMIC hoặc GENERAL.",
              "Reading needs the variant ACADEMIC or GENERAL.",
            ),
      );
    const whole = (value: string, label: [string, string]) => {
      if (!value) {
        errors.push(tr(`Thiếu ${label[0]}.`, `${label[1]} is missing.`));
        return undefined;
      }
      const n = Number(value);
      if (!Number.isInteger(n) || n < 0 || n > spec.questions) {
        errors.push(
          tr(
            `${label[0]} phải là số nguyên 0–${spec.questions} (đang là "${value}").`,
            `${label[1]} must be a whole number 0–${spec.questions} (got "${value}").`,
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
        n < spec.minScore ||
        n > spec.maxScore ||
        n % spec.scoreStep !== 0
      )
        errors.push(
          tr(
            `Điểm quy đổi phải từ ${spec.minScore} đến ${spec.maxScore}, bước ${spec.scoreStep} (đang là "${cells.convertedScore}").`,
            `Converted score must be ${spec.minScore}–${spec.maxScore} in steps of ${spec.scoreStep} (got "${cells.convertedScore}").`,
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
              ...(hasVariants(spec)
                ? { certificateVariant: variant ?? undefined }
                : {}),
              rawScoreFrom: from,
              rawScoreTo: to,
              convertedScore: score,
            },
    };
  });

  const tableErrors: string[] = [];
  if (rows.length < minRows(spec) || rows.length > maxRows(spec))
    tableErrors.push(
      tr(
        `Bảng cần từ ${minRows(spec)} đến ${maxRows(spec)} dải điểm (đang có ${rows.length}).`,
        `A table needs ${minRows(spec)}–${maxRows(spec)} score ranges (found ${rows.length}).`,
      ),
    );
  const ready = rows.every((r) => r.row);
  if (ready) tableErrors.push(...coverageErrors(spec, rows, isVi, where));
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
        ? rows.map((r) => r.row as ScoreTableRow)
        : null,
  };
}

/** Every correct count in exactly one range per track, scores never falling. */
function coverageErrors(
  spec: ScoreTableSpec,
  rows: ScorePreviewRow[],
  isVi: boolean,
  where: (line: number) => string,
) {
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const errors: string[] = [];
  for (const track of spec.tracks) {
    const label = track.label;
    const own = rows.filter((r) => trackOf(spec, r.row!) === track);
    if (!own.length && !spec.allTracks) continue;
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
    for (let raw = 0; raw <= spec.questions; raw++) {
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
