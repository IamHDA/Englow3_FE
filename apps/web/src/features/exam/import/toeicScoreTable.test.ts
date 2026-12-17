import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  previewToeicCells,
  previewToeicJson,
  readToeicTableFile,
} from "./toeicScoreTable";

const HEADER = ["sectionType", "rawScoreFrom", "rawScoreTo", "convertedScore"];

/** A complete table: per skill, ten-answer bands whose score rises by 45. */
function bands(): string[][] {
  const rows: string[][] = [];
  for (const skill of ["LISTENING", "READING"])
    for (let i = 0; i <= 10; i++) {
      const from = i * 10;
      const to = i === 10 ? 100 : from + 9;
      rows.push([skill, String(from), String(to), String(5 + i * 45)]);
    }
  return rows.filter(([, from]) => Number(from) <= 100);
}

function table(rows = bands()) {
  return [HEADER, ...rows];
}

function file(path: string, name: string) {
  return new File([new Uint8Array(readFileSync(path))], name);
}

describe("reading a conversion table", () => {
  it("accepts a complete table and gives the rows to send", () => {
    const preview = previewToeicCells(table(), false);
    expect(preview.tableErrors).toEqual([]);
    expect(preview.valid).toHaveLength(22);
    expect(preview.valid?.[0]).toEqual({
      sectionType: "LISTENING",
      rawScoreFrom: 0,
      rawScoreTo: 9,
      convertedScore: 5,
    });
  });

  it("finds the columns by Vietnamese headers in any order, and reads skill names loosely", () => {
    const cells = [
      ["Điểm quy đổi", "Kỹ năng", "Từ", "Đến"],
      ...bands().map(([s, f, t, c]) => [
        c,
        s === "LISTENING" ? "Nghe" : "đọc",
        f,
        t,
      ]),
    ];
    const preview = previewToeicCells(cells, true);
    expect(preview.valid).toHaveLength(22);
    expect(preview.valid?.at(-1)?.sectionType).toBe("READING");
  });

  it("names the missing header columns", () => {
    expect(() =>
      previewToeicCells(
        [
          ["skill", "from", "to"],
          ["L", "0", "100"],
        ],
        false,
      ),
    ).toThrow(/missing: convertedScore/);
  });

  it("reports each bad cell on its own row number, keeping blank lines in the count", () => {
    const rows = bands();
    rows[0] = ["SPEAKING", "0", "9", "5"];
    rows[1] = ["LISTENING", "19", "10", "7"];
    rows[2] = ["LISTENING", "20", "29", ""];
    const preview = previewToeicCells([HEADER, [""], ...rows], false);
    expect(preview.valid).toBeNull();
    const byLine = Object.fromEntries(
      preview.rows
        .filter((r) => r.errors.length)
        .map((r) => [r.line, r.errors]),
    );
    expect(byLine[3]).toEqual([
      'Skill "SPEAKING" is not valid; use LISTENING or READING.',
    ]);
    expect(byLine[4]).toEqual([
      '"From" (19) is greater than "To" (10).',
      'Converted score must be 5–495 in steps of 5 (got "7").',
    ]);
    expect(byLine[5]).toEqual(["Converted score is missing."]);
  });

  it("says which correct counts are missing or covered twice", () => {
    const rows = bands();
    rows.splice(3, 1); // LISTENING 30–39
    rows[11] = ["READING", "5", "19", "50"]; // overlaps READING 0–9
    const preview = previewToeicCells(table(rows), false);
    expect(preview.valid).toBeNull();
    expect(preview.tableErrors).toContain(
      "Listening: no range covers 30–39 correct answers.",
    );
    expect(preview.tableErrors).toContain(
      "Reading: 5 correct answers fall in more than one range (Row 12, Row 13).",
    );
  });

  it("refuses a score that falls as correct answers rise", () => {
    const rows = bands();
    rows[5] = ["LISTENING", "50", "59", "100"];
    const preview = previewToeicCells(table(rows), false);
    expect(preview.tableErrors).toEqual([
      "Listening: the score drops from 185 (Row 6) to 100 (Row 7); more correct answers cannot score less.",
    ]);
  });

  it("still takes the JSON the endpoint takes, with the same checks", () => {
    const json = JSON.stringify(
      bands().map(([sectionType, f, t, c]) => ({
        sectionType,
        rawScoreFrom: Number(f),
        rawScoreTo: Number(t),
        convertedScore: Number(c),
      })),
    );
    expect(previewToeicJson(json, false).valid).toHaveLength(22);
    expect(() => previewToeicJson("not json", false)).toThrow(
      "Enter a valid JSON array.",
    );
    expect(previewToeicJson("[]", false).tableErrors[0]).toBe(
      "A table needs 2–202 score ranges (found 0).",
    );
  });
});

describe("the templates", () => {
  for (const [name, path] of [
    ["toeic.xlsx", "public/templates/toeic-score-conversion-v1.xlsx"],
    ["toeic.csv", "public/templates/toeic-score-conversion-v1.csv"],
  ])
    it(`${name} has one row per correct count, waiting for its score`, async () => {
      const cells = await readToeicTableFile(file(path, name), false);
      const preview = previewToeicCells(cells, false);
      expect(preview.rows).toHaveLength(202);
      expect(
        preview.rows.every(
          (r) =>
            r.cells.rawScoreFrom === r.cells.rawScoreTo &&
            r.errors.join() === "Converted score is missing.",
        ),
      ).toBe(true);
    });

  it("a filled-in template is valid", async () => {
    const cells = await readToeicTableFile(
      file("public/templates/toeic-score-conversion-v1.csv", "t.csv"),
      false,
    );
    const filled = cells.map((row, i) =>
      i === 0
        ? row
        : [
            ...row.slice(0, 3),
            String(5 + Math.floor((Number(row[1]) * 4.9) / 5) * 5),
          ],
    );
    expect(previewToeicCells(filled, false).valid).toHaveLength(202);
  });

  it("refuses other file types", async () => {
    await expect(
      readToeicTableFile(new File(["x"], "table.xls"), false),
    ).rejects.toThrow("Choose an Excel (.xlsx) or CSV (.csv) file.");
  });
});
