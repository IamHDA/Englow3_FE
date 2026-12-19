export type FileTableErrorFactory = (message: string) => Error;

export interface DelimitedTextOptions {
  /** Omit to accept the common Excel CSV delimiters: comma, semicolon or tab. */
  columnDelimiter?: string;
  /** `newline` recognizes LF, CRLF and CR. A literal delimiter is useful for Quizlet paste. */
  rowDelimiter?: "newline" | string;
  maxColumns?: number;
  maxRows?: number;
  error?: FileTableErrorFactory;
}

function fail(message: string, error?: FileTableErrorFactory): never {
  throw error ? error(message) : new Error(message);
}

function detectDelimiter(text: string) {
  const counts = new Map([
    [",", 0],
    [";", 0],
    ["\t", 0],
  ]);
  let quoted = false;
  let hasContent = false;
  const result = () => [...counts].sort((a, b) => b[1] - a[1])[0][0];
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (char === '"') {
      hasContent = true;
      if (quoted && text[i + 1] === '"') i++;
      else quoted = !quoted;
    } else if (!quoted) {
      if (char === "\n" || char === "\r") {
        if (hasContent) return result();
        counts.set(",", 0);
        counts.set(";", 0);
        counts.set("\t", 0);
        if (char === "\r" && text[i + 1] === "\n") i++;
        continue;
      }
      if (counts.has(char)) counts.set(char, counts.get(char)! + 1);
      else if (char.trim()) hasContent = true;
    } else if (char.trim()) hasContent = true;
  }
  return result();
}

/** Quote-aware CSV/TSV parsing shared by learner imports and exam tables. */
export function parseDelimitedText(
  raw: string,
  options: DelimitedTextOptions = {},
): string[][] {
  const text = raw.replace(/^\uFEFF/, "");
  const delimiter = options.columnDelimiter ?? detectDelimiter(text);
  const rowDelimiter = options.rowDelimiter ?? "newline";
  const rows: string[][] = [];
  const maxColumns = options.maxColumns ?? 64;
  const maxRows = options.maxRows ?? 2001;
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  let closed = false;

  const endCell = () => {
    row.push(cell);
    cell = "";
    closed = false;
    if (row.length > maxColumns)
      fail(
        `CSV: tối đa ${maxColumns} cột / at most ${maxColumns} columns`,
        options.error,
      );
  };
  const endRow = () => {
    endCell();
    rows.push(row);
    row = [];
    if (rows.length > maxRows)
      fail(
        `CSV: tối đa ${maxRows - 1} dòng dữ liệu / at most ${maxRows - 1} data rows`,
        options.error,
      );
  };

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (quoted) {
      if (char === '"') {
        if (text[i + 1] === '"') {
          cell += '"';
          i++;
        } else {
          quoted = false;
          closed = true;
        }
      } else cell += char;
      continue;
    }

    if (text.startsWith(delimiter, i)) {
      endCell();
      i += delimiter.length - 1;
    } else if (
      rowDelimiter === "newline"
        ? char === "\r" || char === "\n"
        : text.startsWith(rowDelimiter, i)
    ) {
      if (rowDelimiter === "newline" && char === "\r" && text[i + 1] === "\n")
        i++;
      else if (rowDelimiter !== "newline") i += rowDelimiter.length - 1;
      endRow();
    } else if (char === '"' && !cell && !closed) quoted = true;
    else if (closed && char.trim())
      fail(
        `CSV dòng ${rows.length + 1}: ký tự sau dấu đóng ngoặc kép / text after closing quote`,
        options.error,
      );
    else if (char === '"')
      fail(
        `CSV dòng ${rows.length + 1}: dấu ngoặc kép không hợp lệ / invalid quote`,
        options.error,
      );
    else if (!closed) cell += char;
  }

  if (quoted)
    fail(
      `CSV dòng ${rows.length + 1}: chưa đóng ngoặc kép / unterminated quoted field`,
      options.error,
    );
  if (cell || row.length || closed) endRow();
  return rows;
}

export async function readBrowserFile(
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

/** Reject invalid, encrypted, executable and oversized XLSX ZIP packages. */
export function checkXlsxWorkbook(
  buffer: ArrayBuffer,
  error?: FileTableErrorFactory,
) {
  const invalid = (message: string) => fail(message, error);
  const view = new DataView(buffer);
  let end = -1;
  for (
    let i = buffer.byteLength - 22;
    i >= Math.max(0, buffer.byteLength - 65557);
    i--
  )
    if (
      view.getUint32(i, true) === 0x06054b50 &&
      i + 22 + view.getUint16(i + 20, true) === buffer.byteLength
    ) {
      end = i;
      break;
    }
  if (end < 0)
    invalid("Excel: chọn file .xlsx hợp lệ / choose a valid .xlsx workbook");

  const entries = view.getUint16(end + 10, true);
  let offset = view.getUint32(end + 16, true);
  let total = 0;
  if (entries > 256 || entries < 1)
    invalid("Excel: quá nhiều thành phần / too many workbook entries");
  const seen = new Set<string>();
  for (let i = 0; i < entries; i++) {
    if (offset + 46 > end || view.getUint32(offset, true) !== 0x02014b50)
      invalid("Excel: cấu trúc file không hợp lệ / invalid archive");
    const nameLength = view.getUint16(offset + 28, true);
    const extraLength = view.getUint16(offset + 30, true);
    const commentLength = view.getUint16(offset + 32, true);
    const size = view.getUint32(offset + 24, true);
    if (offset + 46 + nameLength + extraLength + commentLength > end)
      invalid("Excel: cấu trúc file không hợp lệ / invalid archive");
    const name = new TextDecoder()
      .decode(new Uint8Array(buffer, offset + 46, nameLength))
      .toLowerCase();
    total += size;
    if (
      view.getUint16(offset + 8, true) & 1 ||
      size > 10 * 1024 * 1024 ||
      total > 20 * 1024 * 1024 ||
      seen.has(name) ||
      name.startsWith("/") ||
      name.includes("../") ||
      /vbaproject|externallinks|embeddings/.test(name)
    )
      invalid(
        "Excel: file được mã hóa, có nội dung ngoài mẫu hoặc quá lớn / encrypted, unsupported or oversized workbook",
      );
    seen.add(name);
    offset += 46 + nameLength + extraLength + commentLength;
  }
  if (!seen.has("xl/workbook.xml"))
    invalid("Excel: không tìm thấy workbook / workbook not found");
}
