import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  IELTS_TABLE,
  previewScoreCells,
  previewScoreJson,
  readScoreTableFile,
} from "./scoreTable";

const HEADER = [
  "sectionType",
  "certificateVariant",
  "rawScoreFrom",
  "rawScoreTo",
  "convertedScore",
];

function file(path: string, name: string) {
  return new File([new Uint8Array(readFileSync(path))], name);
}

describe("reading an IELTS table", () => {
  it("accepts any complete tracks and sends Reading with its variant", () => {
    const preview = previewScoreCells(
      IELTS_TABLE,
      [
        HEADER,
        ["LISTENING", "", "0", "29", "5"],
        ["LISTENING", "", "30", "40", "8.5"],
        ["Đọc", "General Training", "0", "40", "6.5"],
      ],
      false,
    );
    expect(preview.tableErrors).toEqual([]);
    expect(preview.valid).toEqual([
      {
        sectionType: "LISTENING",
        certificateVariant: undefined,
        rawScoreFrom: 0,
        rawScoreTo: 29,
        convertedScore: 5,
      },
      {
        sectionType: "LISTENING",
        certificateVariant: undefined,
        rawScoreFrom: 30,
        rawScoreTo: 40,
        convertedScore: 8.5,
      },
      {
        sectionType: "READING",
        certificateVariant: "GENERAL",
        rawScoreFrom: 0,
        rawScoreTo: 40,
        convertedScore: 6.5,
      },
    ]);
  });

  it("refuses Reading without a variant, a variant on Listening, and bands off the half-band scale", () => {
    const preview = previewScoreCells(
      IELTS_TABLE,
      [
        HEADER,
        ["READING", "", "0", "40", "6"],
        ["LISTENING", "ACADEMIC", "0", "40", "6"],
        ["READING", "ACADEMIC", "0", "40", "6.25"],
        ["READING", "BUSINESS", "0", "40", "6"],
      ],
      false,
    );
    expect(preview.valid).toBeNull();
    expect(preview.rows.map((r) => r.errors.join(" "))).toEqual([
      "Reading needs the variant ACADEMIC or GENERAL.",
      "Listening has no variant; leave certificateVariant empty.",
      'Converted score must be 0–9 in steps of 0.5 (got "6.25").',
      'Variant "BUSINESS" is not valid; use ACADEMIC or GENERAL.',
    ]);
  });

  it("says which correct counts of a track are missing", () => {
    const preview = previewScoreJson(
      IELTS_TABLE,
      JSON.stringify([
        {
          sectionType: "READING",
          certificateVariant: "ACADEMIC",
          rawScoreFrom: 0,
          rawScoreTo: 30,
          convertedScore: 5,
        },
      ]),
      false,
    );
    expect(preview.tableErrors).toEqual([
      "Reading Academic: no range covers 31–40 correct answers.",
    ]);
  });

  for (const [name, path] of [
    ["ielts.xlsx", "public/templates/ielts-score-conversion-v1.xlsx"],
    ["ielts.csv", "public/templates/ielts-score-conversion-v1.csv"],
  ])
    it(`the ${name} template has a row per correct count of each table, and is valid once filled in`, async () => {
      const cells = await readScoreTableFile(file(path, name), false);
      const preview = previewScoreCells(IELTS_TABLE, cells, false);
      expect(preview.rows).toHaveLength(123);
      expect(
        preview.rows.every(
          (r) => r.errors.join() === "Converted score is missing.",
        ),
      ).toBe(true);
      const filled = cells.map((row, i) =>
        i === 0
          ? row
          : [...row.slice(0, 4), String(Math.floor(Number(row[2]) / 5))],
      );
      expect(previewScoreCells(IELTS_TABLE, filled, false).valid).toHaveLength(
        123,
      );
    });
});
