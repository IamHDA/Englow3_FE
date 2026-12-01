import { ExamFolderError } from "./examImportError";

type Row = { cells: Record<string, string>; source: string };
type Tables = Record<string, Row[]>;
const SKILLS = ["LISTENING", "READING", "WRITING", "SPEAKING"];
const names = ["exam", "parts", "groups", "questions", "matching_options"];
const required: Record<string, string[]> = {
  exam: ["title", "description", "duration_seconds"],
  parts: ["section_type", "part_no", "title"],
  groups: ["section_type", "part_no", "group_no"],
  questions: ["section_type", "part_no", "group_no", "question_no", "content"],
  matching_options: ["section_type", "part_no", "group_no", "label", "content"],
};
async function readFile(
  file: File,
  binary = false,
): Promise<string | ArrayBuffer> {
  if (binary && typeof file.arrayBuffer === "function")
    return file.arrayBuffer();
  if (!binary && typeof file.text === "function") return file.text();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string | ArrayBuffer);
    reader.onerror = reject;
    if (binary) reader.readAsArrayBuffer(file);
    else reader.readAsText(file);
  });
}
/** Quoted fields, escaped quotes and multiline cells; Excel's comma/semicolon/tab exports are accepted. */
export function parseExamCsv(raw: string): string[][] {
  const text = raw.replace(/^\uFEFF/, "");
  const counts = new Map([
    [",", 0],
    [";", 0],
    ["\t", 0],
  ]);
  let inQuote = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '"') {
      if (inQuote && text[i + 1] === '"') i++;
      else inQuote = !inQuote;
    } else if (!inQuote) {
      if (c === "\n" || c === "\r") break;
      if (counts.has(c)) counts.set(c, counts.get(c)! + 1);
    }
  }
  const delimiter = [...counts].sort((a, b) => b[1] - a[1])[0][0];
  const rows: string[][] = [];
  let row: string[] = [],
    cell = "",
    quoted = false,
    closed = false;
  const endCell = () => {
    row.push(cell);
    cell = "";
    closed = false;
    if (row.length > 64)
      throw new ExamFolderError(["CSV: tối đa 64 cột / at most 64 columns"]);
  };
  const endRow = () => {
    endCell();
    rows.push(row);
    row = [];
    if (rows.length > 2001)
      throw new ExamFolderError([
        "CSV: tối đa 2000 dòng dữ liệu / at most 2000 data rows",
      ]);
  };
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          cell += '"';
          i++;
        } else {
          quoted = false;
          closed = true;
        }
      } else cell += c;
      continue;
    }
    if (c === delimiter) endCell();
    else if (c === "\r" || c === "\n") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      endRow();
    } else if (c === '"' && !cell && !closed) quoted = true;
    else if (closed && c.trim())
      throw new ExamFolderError([
        `CSV dòng ${rows.length + 1}: ký tự sau dấu đóng ngoặc kép / text after closing quote`,
      ]);
    else if (c === '"')
      throw new ExamFolderError([
        `CSV dòng ${rows.length + 1}: dấu ngoặc kép không hợp lệ / invalid quote`,
      ]);
    else if (!closed) cell += c;
  }
  if (quoted)
    throw new ExamFolderError([
      `CSV dòng ${rows.length + 1}: chưa đóng ngoặc kép / unterminated quoted field`,
    ]);
  if (cell || row.length || closed) endRow();
  return rows;
}

/** Reject oversized declared ZIP expansion and executable/external workbook packages before parsing Excel. */
export function checkExamWorkbook(buffer: ArrayBuffer) {
  const v = new DataView(buffer);
  let end = -1;
  for (
    let i = buffer.byteLength - 22;
    i >= Math.max(0, buffer.byteLength - 65557);
    i--
  )
    if (
      v.getUint32(i, true) === 0x06054b50 &&
      i + 22 + v.getUint16(i + 20, true) === buffer.byteLength
    ) {
      end = i;
      break;
    }
  if (end < 0)
    throw new ExamFolderError([
      "Excel: chọn file .xlsx hợp lệ / choose a valid .xlsx workbook",
    ]);
  const entries = v.getUint16(end + 10, true);
  let offset = v.getUint32(end + 16, true),
    total = 0;
  if (entries > 256 || entries < 1)
    throw new ExamFolderError([
      "Excel: quá nhiều thành phần / too many workbook entries",
    ]);
  const seen = new Set<string>();
  for (let i = 0; i < entries; i++) {
    if (offset + 46 > end || v.getUint32(offset, true) !== 0x02014b50)
      throw new ExamFolderError([
        "Excel: cấu trúc file không hợp lệ / invalid archive",
      ]);
    const length = v.getUint16(offset + 28, true),
      extra = v.getUint16(offset + 30, true),
      comment = v.getUint16(offset + 32, true);
    const size = v.getUint32(offset + 24, true);
    if (offset + 46 + length + extra + comment > end)
      throw new ExamFolderError([
        "Excel: cấu trúc file không hợp lệ / invalid archive",
      ]);
    const name = new TextDecoder()
      .decode(new Uint8Array(buffer, offset + 46, length))
      .toLowerCase();
    total += size;
    if (
      v.getUint16(offset + 8, true) & 1 ||
      size > 10 * 1024 * 1024 ||
      total > 20 * 1024 * 1024 ||
      seen.has(name) ||
      name.startsWith("/") ||
      name.includes("../") ||
      /vbaproject|externallinks|embeddings/.test(name)
    )
      throw new ExamFolderError([
        "Excel: file được mã hóa, có nội dung ngoài mẫu hoặc quá lớn / encrypted, unsupported or oversized workbook",
      ]);
    seen.add(name);
    offset += 46 + length + extra + comment;
  }
  if (!seen.has("xl/workbook.xml"))
    throw new ExamFolderError([
      "Excel: không tìm thấy workbook / workbook not found",
    ]);
}
function records(name: string, values: unknown[][], source: string): Row[] {
  if (!values.length || values.length > 2001)
    throw new ExamFolderError([
      `${source}: thiếu tiêu đề hoặc quá 2000 dòng / missing header or too many rows`,
    ]);
  const headers = values[0].map((v) =>
    String(v ?? "")
      .trim()
      .toLowerCase()
      .replaceAll(" ", "_"),
  );
  if (
    headers.length > 64 ||
    new Set(headers.filter(Boolean)).size !== headers.filter(Boolean).length ||
    headers.some((h) => ["__proto__", "constructor", "prototype"].includes(h))
  )
    throw new ExamFolderError([
      `${source}: tiêu đề cột trùng hoặc không hợp lệ / duplicate or invalid columns`,
    ]);
  const missing = required[name].filter((h) => !headers.includes(h));
  if (missing.length)
    throw new ExamFolderError([
      `${source}: thiếu cột / missing columns: ${missing.join(", ")}`,
    ]);
  return values.slice(1).flatMap((values, index) => {
    if (values.every((v) => v == null || String(v).trim() === "")) return [];
    if (
      values.some((v) => v instanceof Date) ||
      values.slice(headers.length).some((v) => v != null && String(v).trim())
    )
      throw new ExamFolderError([
        `${source} dòng ${index + 2}: dùng ô Text hoặc Number, không thêm dữ liệu ngoài cột / use Text or Number cells within the declared columns`,
      ]);
    const cells: Record<string, string> = Object.create(null);
    headers.forEach((h, i) => {
      if (h) cells[h] = String(values[i] ?? "").trim();
    });
    return [{ cells, source: `${source} dòng ${index + 2}` }];
  });
}
const fail = (row: Row, column: string, message: string): never => {
  throw new ExamFolderError([`${row.source} · ${column}: ${message}`]);
};
function number(row: Row, column: string, fallback?: number, max = 100000) {
  const value = row.cells[column];
  if (!value && fallback !== undefined) return fallback;
  if (
    !value ||
    !/^\d+(\.\d+)?$/.test(value) ||
    !Number.isFinite(Number(value)) ||
    Number(value) <= 0 ||
    Number(value) > max
  )
    return fail(
      row,
      column,
      "nhập số dương hợp lệ / enter a valid positive number",
    );
  return Number(value);
}
function integer(row: Row, column: string, fallback?: number, max = 100000) {
  const value = number(row, column, fallback, max);
  if (!Number.isInteger(value))
    return fail(row, column, "nhập số nguyên / enter an integer");
  return value;
}
function sectionKey(row: Row) {
  const value = row.cells.section_type?.toUpperCase();
  if (!SKILLS.includes(value))
    return fail(
      row,
      "section_type",
      "LISTENING / READING / WRITING / SPEAKING",
    );
  return value;
}
function partKey(row: Row) {
  return `${sectionKey(row)}:${integer(row, "part_no")}`;
}
function groupKey(row: Row) {
  return `${partKey(row)}:${integer(row, "group_no")}`;
}
function split(value = "") {
  return value
    .split("|")
    .map((v) => v.trim())
    .filter(Boolean);
}

export async function readExamTables(files: Map<string, File>) {
  const books = [...files.entries()].filter(
    ([p]) => !p.includes("/") && p.toLowerCase().endsWith(".xlsx"),
  );
  const csv = new Map(
    [...files.entries()]
      .filter(([p]) => !p.includes("/") && p.toLowerCase().endsWith(".csv"))
      .map(([p, f]) => [p.toLowerCase(), { path: p, file: f }]),
  );
  if (books.length > 1 || (books.length && csv.has("exam.csv")))
    throw new ExamFolderError([
      "Chọn một bộ Excel hoặc CSV, không chọn đồng thời cả hai / choose either one workbook or CSV tables",
    ]);
  const tables: Tables = {},
    used: string[] = [];
  if (books.length) {
    const [path, file] = books[0];
    if (file.size > 5 * 1024 * 1024)
      throw new ExamFolderError([
        `${path}: Excel tối đa 5 MiB / Excel limit is 5 MiB`,
      ]);
    const bytes = (await readFile(file, true)) as ArrayBuffer;
    checkExamWorkbook(bytes);
    try {
      const { default: readExcelFile } =
        await import("read-excel-file/browser");
      const sheets = await readExcelFile(bytes);
      for (const sheet of sheets) {
        const name = sheet.sheet.toLowerCase().trim();
        if (names.includes(name)) {
          if (tables[name])
            throw new ExamFolderError([
              `${path}: tên sheet trùng / duplicate sheet name: ${name}`,
            ]);
          tables[name] = records(name, sheet.data, `${path} [${sheet.sheet}]`);
        }
      }
    } catch (error) {
      if (error instanceof ExamFolderError) throw error;
      throw new ExamFolderError([
        `${path}: không đọc được Excel, dùng file .xlsx theo mẫu / cannot parse workbook; use the .xlsx template`,
      ]);
    }
    used.push(path);
  } else {
    for (const name of names) {
      const file = csv.get(name + ".csv");
      if (!file) continue;
      if (file.file.size > 1024 * 1024)
        throw new ExamFolderError([
          `${file.path}: CSV tối đa 1 MiB / CSV limit is 1 MiB`,
        ]);
      tables[name] = records(
        name,
        parseExamCsv((await readFile(file.file)) as string),
        file.path,
      );
      used.push(file.path);
    }
  }
  for (const name of names.slice(0, 4))
    if (!tables[name]?.length)
      throw new ExamFolderError([
        `Thiếu bảng ${name} / missing table ${name}. Chọn thư mục chứa exam.xlsx hoặc exam.csv, parts.csv, groups.csv, questions.csv.`,
      ]);
  return { ...buildExamTables(tables), used };
}

export function buildExamTables(tables: Tables) {
  if (tables.exam.length !== 1)
    throw new ExamFolderError([
      "Bảng exam cần đúng một dòng dữ liệu / exam table needs exactly one data row",
    ]);
  const meta = tables.exam[0],
    m = meta.cells;
  const locations: Record<string, string> = { metadata: meta.source };
  const partRows = new Map<string, Row>(),
    groupRows = new Map<string, Row>(),
    questions = new Map<string, Row[]>(),
    options = new Map<string, Row[]>();
  for (const row of tables.parts) {
    const key = partKey(row);
    if (partRows.has(key)) fail(row, "part_no", "phần trùng / duplicate part");
    partRows.set(key, row);
  }
  for (const row of tables.groups) {
    const key = groupKey(row);
    if (!partRows.has(partKey(row)))
      fail(
        row,
        "part_no",
        "không có phần tương ứng / referenced part is missing",
      );
    if (groupRows.has(key))
      fail(row, "group_no", "nhóm trùng / duplicate group");
    groupRows.set(key, row);
  }
  for (const row of tables.questions) {
    const key = groupKey(row);
    if (!groupRows.has(key))
      fail(
        row,
        "group_no",
        "không có nhóm tương ứng / referenced group is missing",
      );
    const rows = questions.get(key) ?? [];
    const index = integer(row, "question_no");
    if (rows.some((r) => integer(r, "question_no") === index))
      fail(
        row,
        "question_no",
        "câu trùng trong nhóm / duplicate question in group",
      );
    rows.push(row);
    questions.set(key, rows);
  }
  for (const row of tables.matching_options ?? []) {
    const key = groupKey(row);
    if (!groupRows.has(key))
      fail(
        row,
        "group_no",
        "không có nhóm tương ứng / referenced group is missing",
      );
    options.set(key, [...(options.get(key) ?? []), row]);
  }
  const sections = SKILLS.filter((s) =>
    [...partRows.values()].some((r) => sectionKey(r) === s),
  ).map((sectionType, si) => {
    const rows = [...partRows.values()]
      .filter((r) => sectionKey(r) === sectionType)
      .sort((a, b) => integer(a, "part_no") - integer(b, "part_no"));
    const times = new Set(rows.map((r) => r.cells.section_time_seconds || ""));
    if (times.size > 1)
      fail(
        rows[0],
        "section_time_seconds",
        "thời gian của một kỹ năng phải nhất quán ở mọi phần / section time must agree on every part",
      );
    return {
      sectionType,
      timeLimitSeconds: rows[0].cells.section_time_seconds
        ? integer(rows[0], "section_time_seconds", undefined, 86400)
        : null,
      parts: rows.map((row, pi) => {
        locations[`content.sections[${si}].parts[${pi}]`] = row.source;
        const groups = [...groupRows.values()]
          .filter((g) => partKey(g) === partKey(row))
          .sort((a, b) => integer(a, "group_no") - integer(b, "group_no"));
        if (!groups.length)
          fail(row, "part_no", "phần chưa có nhóm câu / part has no groups");
        return {
          title: row.cells.title,
          instruction: row.cells.instruction || undefined,
          content: row.cells.content || undefined,
          audioFile: row.cells.audio_file || undefined,
          imageFile: row.cells.image_file || undefined,
          questionSets: groups.map((group, gi) => {
            const key = groupKey(group),
              rows = questions
                .get(key)
                ?.sort(
                  (a, b) =>
                    integer(a, "question_no") - integer(b, "question_no"),
                );
            if (!rows?.length)
              fail(
                group,
                "group_no",
                "nhóm chưa có câu hỏi / group has no questions",
              );
            locations[
              `content.sections[${si}].parts[${pi}].questionSets[${gi}]`
            ] = group.source;
            return {
              title: group.cells.title || undefined,
              instruction: group.cells.instruction || undefined,
              content: group.cells.content || undefined,
              audioFile: group.cells.audio_file || undefined,
              imageFile: group.cells.image_file || undefined,
              setOptions: (options.get(key) ?? []).map((o) => ({
                label: o.cells.label,
                content: o.cells.content,
              })),
              questions: rows!.map((q, qi) => {
                locations[
                  `content.sections[${si}].parts[${pi}].questionSets[${gi}].questions[${qi}]`
                ] = q.source;
                if (
                  q.cells.case_sensitive &&
                  !["true", "false"].includes(
                    q.cells.case_sensitive.toLowerCase(),
                  )
                )
                  fail(
                    q,
                    "case_sensitive",
                    "nhập true hoặc false / enter true or false",
                  );
                const c = q.cells,
                  type =
                    c.question_type?.toUpperCase() ||
                    (sectionType === "WRITING"
                      ? "WRITTEN_RESPONSE"
                      : sectionType === "SPEAKING"
                        ? "SPOKEN_RESPONSE"
                        : "SINGLE_CHOICE");
                const correct = split(c.correct_answers).map((v) =>
                  v.toUpperCase(),
                );
                const answers = "ABCDEFGH"
                  .split("")
                  .filter((label) => !!c[`option_${label.toLowerCase()}`])
                  .map((label) => ({
                    label,
                    content: c[`option_${label.toLowerCase()}`],
                    correct: correct.includes(label),
                  }));
                if (
                  correct.some(
                    (label) => !answers.some((o) => o.label === label),
                  )
                )
                  fail(
                    q,
                    "correct_answers",
                    "đáp án không có nội dung lựa chọn / correct label has no option",
                  );
                return {
                  questionType: type,
                  content: c.content,
                  difficultyLevel: c.difficulty?.toUpperCase() || "MEDIUM",
                  maxRawScore: number(
                    q,
                    "points",
                    ["WRITTEN_RESPONSE", "SPOKEN_RESPONSE"].includes(type)
                      ? 9
                      : 1,
                    999999.99,
                  ),
                  explanation: c.explanation || undefined,
                  options: answers,
                  matchingLabels: split(c.matching_answers),
                  acceptedAnswers: split(c.accepted_answers).map((text) => ({
                    text,
                    caseSensitive: c.case_sensitive?.toLowerCase() === "true",
                  })),
                  rubricNotes: c.rubric_notes || undefined,
                  sampleAnswer: c.sample_answer || undefined,
                  minimumWords: c.minimum_words
                    ? integer(q, "minimum_words", undefined, 1000)
                    : undefined,
                };
              }),
            };
          }),
        };
      }),
    };
  });
  return {
    manifest: {
      formatVersion: 1,
      metadata: {
        title: m.title,
        description: m.description,
        examType: m.exam_type?.toUpperCase() || "MOCK",
        certificateType: m.certificate_type?.toUpperCase() || null,
        certificateVariant: m.certificate_variant?.toUpperCase() || null,
        targetLevel: m.target_level?.toUpperCase() || null,
        durationSeconds: integer(meta, "duration_seconds", undefined, 86400),
        passScore: m.pass_score
          ? /^\d+(\.\d+)?$/.test(m.pass_score)
            ? Number(m.pass_score)
            : fail(
                meta,
                "pass_score",
                "nhập số không âm / enter a nonnegative number",
              )
          : null,
      },
      content: { sections },
    },
    locations,
  };
}
