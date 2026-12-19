import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  attachFolderAsset,
  prepareExamFolder,
  folderPath,
  pathInFolder,
} from "./examFolder";
import { parseExamCsv, checkExamWorkbook } from "./examTables";

function fixture(mode: "csv" | "excel") {
  const root = join(
    process.cwd(),
    "public/templates",
    `exam-folder-${mode}-v1`,
  );
  function walk(dir: string): File[] {
    return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) return walk(path);
      const bytes = new Uint8Array(readFileSync(path));
      const file = new File([bytes], entry.name);
      Object.defineProperty(file, "webkitRelativePath", {
        value: "paper/" + path.slice(root.length + 1).replaceAll("\\", "/"),
      });
      return [file];
    });
  }
  return walk(root);
}
function replace(
  files: File[],
  name: string,
  change: (text: string) => string,
) {
  return files.map((file) => {
    if (file.name !== name) return file;
    const path = join(
      process.cwd(),
      "public/templates/exam-folder-csv-v1",
      name,
    );
    const next = new File([change(readFileSync(path, "utf8"))], name);
    Object.defineProperty(next, "webkitRelativePath", {
      value: file.webkitRelativePath,
    });
    return next;
  });
}
/** Rewrite one CSV table of the selected files through its parsed rows, by column name. */
async function editTable(
  files: File[],
  name: string,
  change: (rows: Record<string, string>[], header: string[]) => string[],
) {
  return Promise.all(
    files.map(async (file) => {
      if (file.name !== name) return file;
      const [header, ...body] = parseExamCsv(await file.text());
      const objects = body.map((row) =>
        Object.fromEntries(header.map((h, i) => [h, row[i] ?? ""])),
      );
      const columns = change(objects, header);
      const csv = [
        columns,
        ...objects.map((o) => columns.map((c) => o[c] ?? "")),
      ]
        .map((row) =>
          row.map((cell) => '"' + cell.replaceAll('"', '""') + '"').join(","),
        )
        .join("\n");
      const next = new File([csv], name);
      Object.defineProperty(next, "webkitRelativePath", {
        value: file.webkitRelativePath,
      });
      return next;
    }),
  );
}
const without = (column: string) => (_: unknown, header: string[]) =>
  header.filter((h) => h !== column);
const setColumn =
  (column: string, value: (row: Record<string, string>) => string) =>
  (rows: Record<string, string>[], header: string[]) => {
    rows.forEach((row) => (row[column] = value(row)));
    return header.includes(column) ? header : [...header, column];
  };

describe("exam folders from CSV and Excel", () => {
  it("rejects passing scores that storage would silently round", async () => {
    const files = replace(fixture("csv"), "exam.csv", (text) => {
      const rows = parseExamCsv(text);
      rows[1][rows[0].indexOf("pass_score")] = "1.25";
      return rows
        .map((row) =>
          row.map((cell) => '"' + cell.replaceAll('"', '""') + '"').join(","),
        )
        .join("\n");
    });
    await expect(prepareExamFolder(files)).rejects.toThrow();
  });

  it.each(["csv", "excel"] as const)(
    "reads the shipped %s template into the same five-question draft",
    async (mode) => {
      const result = await prepareExamFolder(fixture(mode));
      expect(result.questionCount).toBe(5);
      expect(
        result.document.content?.sections?.map((s) => s.sectionType),
      ).toEqual(["LISTENING", "READING", "WRITING", "SPEAKING"]);
      expect(result.document.metadata.maxRawScore).toBe(21);
      expect(result.assets.map((a) => a.path)).toEqual(["media/sample.wav"]);
      expect(result.warnings).toEqual([]);
      const writing =
        result.document.content!.sections![2].parts[0].questionSets[0]
          .questions[0];
      expect(writing.minimumWords).toBe(20);
      expect(writing.taskType).toBe("TASK_2");
      expect(
        result.document.content!.sections![3].parts[0].questionSets[0]
          .questions[0].taskType,
      ).toBe("PART_1");
      expect(
        result.document.content!.sections!.map((s) => s.timeLimitSeconds),
      ).toEqual([120, 180, 300, 180]);
      expect(writing.rubricNotes).toContain("coherence");
      expect(result.document.id).toBeUndefined();
      expect(result.document.status).toBeUndefined();
    },
  );
  it("still reads a file in the old layout, every section on its default clock", async () => {
    let files = await editTable(
      fixture("csv"),
      "parts.csv",
      without("section_time_seconds"),
    );
    files = await editTable(
      files,
      "exam.csv",
      (rows: Record<string, string>[], header: string[]) => {
        rows.forEach((row) => {
          row.duration_seconds = "900";
          row.submission_window_seconds = "604800";
        });
        return [...header, "duration_seconds", "submission_window_seconds"];
      },
    );
    const result = await prepareExamFolder(files);
    expect(
      result.document.content!.sections!.map((s) => s.timeLimitSeconds),
    ).toEqual([1800, 3600, 3600, 720]);
    expect(result.document.metadata).not.toHaveProperty("durationSeconds");
  });
  it("asks a written or spoken question for its task type", async () => {
    const files = await editTable(
      fixture("csv"),
      "questions.csv",
      without("task_type"),
    );
    await expect(prepareExamFolder(files)).rejects.toThrow(
      /questions\.csv dòng \d.*(Task 1 hoặc Task 2|Part 1, 2 hoặc 3)/,
    );
  });
  it("refuses a task type of the wrong kind for the question", async () => {
    const files = await editTable(
      fixture("csv"),
      "questions.csv",
      setColumn("task_type", (row) =>
        row.question_type === "SPOKEN_RESPONSE"
          ? "TASK_1"
          : row.question_type === "WRITTEN_RESPONSE"
            ? "TASK_2"
            : "",
      ),
    );
    await expect(prepareExamFolder(files)).rejects.toThrow(/Part 1, 2 hoặc 3/);
  });
  it("refuses a task type that does not exist or sits on another question", async () => {
    await expect(
      prepareExamFolder(
        await editTable(
          fixture("csv"),
          "questions.csv",
          setColumn("task_type", (row) =>
            row.question_type === "WRITTEN_RESPONSE" ? "TASK_3" : row.task_type,
          ),
        ),
      ),
    ).rejects.toThrow(/taskType/);
    await expect(
      prepareExamFolder(
        await editTable(
          fixture("csv"),
          "questions.csv",
          setColumn("task_type", (row) =>
            row.question_type === "SINGLE_CHOICE" ? "TASK_1" : row.task_type,
          ),
        ),
      ),
    ).rejects.toThrow(/Chỉ câu viết hoặc ghi âm/);
  });
  it("gives a section left blank its skill's default clock", async () => {
    const files = await editTable(
      fixture("csv"),
      "parts.csv",
      setColumn("section_time_seconds", (row) =>
        row.section_type === "READING" ? "" : row.section_time_seconds,
      ),
    );
    const result = await prepareExamFolder(files);
    expect(
      result.document.content!.sections!.map((s) => s.timeLimitSeconds),
    ).toEqual([120, 3600, 300, 180]);
  });
  it("holds an IELTS mock to the Writing and Speaking blueprint", async () => {
    const files = await editTable(
      fixture("csv"),
      "exam.csv",
      setColumn("certificate_type", () => "IELTS"),
    );
    const academic = await editTable(
      files,
      "exam.csv",
      setColumn("certificate_variant", () => "ACADEMIC"),
    );
    // The shipped sample has a 300 s Writing clock and one question per section.
    await expect(prepareExamFolder(academic)).rejects.toThrow(/3600/);
  });
  it("keeps Writing and Speaking out of a TOEIC paper", async () => {
    let files = await editTable(
      fixture("csv"),
      "exam.csv",
      setColumn("certificate_type", () => "TOEIC"),
    );
    files = await editTable(
      files,
      "exam.csv",
      setColumn("certificate_variant", () => "LR"),
    );
    await expect(prepareExamFolder(files)).rejects.toThrow(/TOEIC/);
  });
  it("reports missing media before any request or draft creation", async () => {
    await expect(
      prepareExamFolder(fixture("csv").filter((f) => !f.name.endsWith(".wav"))),
    ).rejects.toThrow("media/sample.wav");
  });
  it("reports a broken group reference with its CSV row", async () => {
    const files = replace(fixture("csv"), "questions.csv", (t) =>
      t.replace("LISTENING,1,1,1", "LISTENING,1,99,1"),
    );
    await expect(prepareExamFolder(files)).rejects.toThrow(
      /questions.csv dòng 2.*group_no/,
    );
  });
  it("reports an incorrect answer label with its row", async () => {
    const files = replace(fixture("csv"), "questions.csv", (t) =>
      t.replace(/,A,,,,/g, ",Z,,,,"),
    );
    // Mutate through the parsed CSV to avoid depending on optional-column spacing.
    const questionFile = files.find((f) => f.name === "questions.csv")!;
    const source = readFileSync(
      join(process.cwd(), "public/templates/exam-folder-csv-v1/questions.csv"),
      "utf8",
    );
    const rows = parseExamCsv(source);
    rows[1][rows[0].indexOf("correct_answers")] = "Z";
    const csv = rows
      .map((row) =>
        row.map((cell) => '"' + cell.replaceAll('"', '""') + '"').join(","),
      )
      .join("\n");
    const bad = new File([csv], "questions.csv");
    Object.defineProperty(bad, "webkitRelativePath", {
      value: questionFile.webkitRelativePath,
    });
    await expect(
      prepareExamFolder(files.map((f) => (f === questionFile ? bad : f))),
    ).rejects.toThrow(/questions.csv dòng 2.*correct_answers/);
  });
  it("reports duplicate parts rather than silently merging them", async () => {
    const files = replace(
      fixture("csv"),
      "parts.csv",
      (t) => t + t.split(/\r?\n/)[1] + "\n",
    );
    await expect(prepareExamFolder(files)).rejects.toThrow(/duplicate part/);
  });
  it("checks the media field against the real extension and image limit", async () => {
    const files = replace(fixture("csv"), "groups.csv", (t) =>
      t.replace("media/sample.wav", "media/sample.png"),
    );
    const fake = new File([new Uint8Array(16)], "sample.png");
    Object.defineProperty(fake, "webkitRelativePath", {
      value: "paper/media/sample.png",
    });
    await expect(prepareExamFolder([...files, fake])).rejects.toThrow(
      "Wrong media type",
    );
  });
  it("rejects duplicate selected paths", async () => {
    const files = fixture("csv");
    await expect(prepareExamFolder([...files, files[0]])).rejects.toThrow(
      "Duplicate path",
    );
  });
  it("links one upload to every reference to the same file", async () => {
    const result = await prepareExamFolder(fixture("csv"));
    const asset = result.assets[0];
    asset.slots.push({ section: 0, part: 0, field: "audioObjectKey" });
    attachFolderAsset(result.document, asset, "exam/audios/sealed.wav");
    const part = result.document.content!.sections![0].parts[0];
    expect(part.audioObjectKey).toBe("exam/audios/sealed.wav");
    expect(part.questionSets[0].audioObjectKey).toBe(part.audioObjectKey);
  });
  it.each([
    "../audio.mp3",
    "C:\\audio.mp3",
    "/audio.mp3",
    "https://example.com/a.mp3",
    "a//b.wav",
  ])("rejects unsafe path %s", (value) => {
    expect(() => folderPath(value)).toThrow();
  });
  it("rejects binary XLS or invalid XLSX before the Excel library runs", () => {
    expect(() => checkExamWorkbook(new ArrayBuffer(24))).toThrow("valid .xlsx");
  });
});
describe("CSV text", () => {
  it("preserves BOM, quoted commas, newlines, Unicode and escaped quotes", () => {
    expect(
      parseExamCsv('\uFEFFtitle,content\r\n"Tiếng Việt","a,b\n""quoted"""\r\n'),
    ).toEqual([
      ["title", "content"],
      ["Tiếng Việt", 'a,b\n"quoted"'],
    ]);
  });
  it("accepts semicolon exports from Excel", () => {
    expect(parseExamCsv('a;b\n"x;y";z')).toEqual([
      ["a", "b"],
      ["x;y", "z"],
    ]);
  });
  it.each(['a,b\n"unfinished,b', 'a,b\n"quoted"suffix,b', 'a,b\npar"t,b'])(
    "rejects malformed CSV",
    (value) => {
      expect(() => parseExamCsv(value)).toThrow();
    },
  );
});

describe("pathInFolder", () => {
  function withPath(key: string, value: string) {
    const file = new File(["x"], "parts.csv");
    Object.defineProperty(file, key, { value });
    return file;
  }
  it("reads the picker's path first", () => {
    expect(pathInFolder(withPath("webkitRelativePath", "exam/parts.csv"))).toBe(
      "exam/parts.csv",
    );
  });
  it("reads the path of a dragged-in folder without its leading slash", () => {
    expect(pathInFolder(withPath("relativePath", "/exam/parts.csv"))).toBe(
      "exam/parts.csv",
    );
    expect(pathInFolder(withPath("relativePath", "./parts.csv"))).toBe(
      "parts.csv",
    );
  });
  it("falls back to the name", () => {
    expect(pathInFolder(new File(["x"], "parts.csv"))).toBe("parts.csv");
  });
});
