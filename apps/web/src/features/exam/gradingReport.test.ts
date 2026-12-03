// The report reading, label rule and audio-source policy live in
// packages/contracts so web and mobile share them; the packages have no test
// runner of their own, so the web suite pins them.
import {
  answerBand,
  AUDIO_URL_REFRESH_AFTER_MS,
  criterionLabel,
  nextAudioSource,
  parseGradingReport,
  roundToHalfBand,
  writingTaskOf,
} from "@englow3/contracts";
import { describe, expect, it } from "vitest";

const writingReport = (overrides: Record<string, unknown> = {}) =>
  JSON.stringify({
    criteria: [
      { key: "TASK_RESPONSE", score: 6, feedback: "Answers the task." },
      { key: "COHERENCE_COHESION", score: 6.5, feedback: "Clear order." },
      { key: "LEXICAL_RESOURCE", score: 7, feedback: "Good range." },
      { key: "GRAMMATICAL_RANGE", score: 6.5, feedback: "Few slips." },
    ],
    summary: "A solid answer.",
    strengths: ["Clear position"],
    improvements: ["Check articles"],
    ...overrides,
  });

describe("parseGradingReport", () => {
  it("reads four criteria, summary, strengths and improvements", () => {
    const report = parseGradingReport(writingReport());
    expect(report?.criteria.map((c) => [c.key, c.score])).toEqual([
      ["TASK_RESPONSE", 6],
      ["COHERENCE_COHESION", 6.5],
      ["LEXICAL_RESOURCE", 7],
      ["GRAMMATICAL_RANGE", 6.5],
    ]);
    expect(report?.summary).toBe("A solid answer.");
    expect(report?.strengths).toEqual(["Clear position"]);
    expect(report?.improvements).toEqual(["Check articles"]);
    expect(report?.estimated).toBe(false);
  });

  it("takes the overall the server stored, and flags an estimate", () => {
    const report = parseGradingReport(
      writingReport({ overall: 6.5, estimated: true }),
    );
    expect(report?.overall).toBe(6.5);
    expect(report?.estimated).toBe(true);
  });

  it("computes the overall from four scores when none is stored, half bands rounding up", () => {
    // (6 + 6.5 + 7 + 6.5) / 4 = 6.5
    expect(parseGradingReport(writingReport())?.overall).toBe(6.5);
    const high = parseGradingReport(
      writingReport({
        criteria: [6, 6, 6, 7].map((score, i) => ({
          key: `K${i}`,
          score,
          feedback: "x",
        })),
      }),
    );
    // 25 / 4 = 6.25 -> 6.5
    expect(high?.overall).toBe(6.5);
  });

  it("does not invent an overall from fewer than four scored criteria", () => {
    const report = parseGradingReport(
      writingReport({
        criteria: [{ key: "TASK_RESPONSE", score: 6, feedback: "x" }],
      }),
    );
    expect(report?.overall).toBeNull();
  });

  it.each([
    ["null", null],
    ["empty", ""],
    ["not JSON", "{oops"],
    ["a JSON string", '"report"'],
    ["a JSON array", "[1,2]"],
    ["an object with nothing to read", "{}"],
    ["wrong types throughout", '{"criteria":"x","summary":4,"strengths":{}}'],
  ])(
    "returns null for %s so the screen falls back to the mark",
    (_, source) => {
      expect(parseGradingReport(source)).toBeNull();
    },
  );

  it("drops malformed pieces and keeps the rest", () => {
    const report = parseGradingReport(
      JSON.stringify({
        criteria: [
          null,
          { key: 3, score: 5, feedback: "bad key" },
          { key: "LEXICAL_RESOURCE", score: "7", feedback: 42 },
          { key: "PRONUNCIATION", score: 12, feedback: "Out of range" },
          { key: "FLUENCY_COHERENCE", score: 5.5, feedback: "Hesitant." },
        ],
        summary: "  ",
        strengths: ["ok", 5, "", null],
        improvements: "none",
        overall: 11,
      }),
    );
    expect(report?.criteria).toEqual([
      { key: "LEXICAL_RESOURCE", score: null, feedback: "" },
      { key: "PRONUNCIATION", score: null, feedback: "Out of range" },
      { key: "FLUENCY_COHERENCE", score: 5.5, feedback: "Hesitant." },
    ]);
    expect(report?.summary).toBeNull();
    expect(report?.strengths).toEqual(["ok"]);
    expect(report?.improvements).toEqual([]);
    expect(report?.overall).toBeNull();
  });
});

describe("answerBand", () => {
  const report = parseGradingReport(writingReport({ overall: 7 }));
  it("prefers the report's overall", () => {
    expect(
      answerBand({ report, marked: true, rawScore: 5, maxRawScore: 10 }),
    ).toBe(7);
  });
  it("reads the mark back onto the 0-9 scale when there is no usable report", () => {
    // 10 marks x 6.5 / 9 = 7.22 stored; back: 7.22 * 9 / 10 = 6.5
    expect(
      answerBand({
        report: null,
        marked: true,
        rawScore: 7.22,
        maxRawScore: 10,
      }),
    ).toBe(6.5);
  });
  it("shows no band for an answer awaiting marks or one that earned nothing", () => {
    expect(
      answerBand({ report: null, marked: false, rawScore: 0, maxRawScore: 10 }),
    ).toBeNull();
    expect(
      answerBand({ report: null, marked: true, rawScore: 0, maxRawScore: 10 }),
    ).toBeNull();
    expect(
      answerBand({ report: null, marked: true, rawScore: 3, maxRawScore: 0 }),
    ).toBeNull();
  });
});

describe("roundToHalfBand", () => {
  it.each([
    [6.24, 6],
    [6.25, 6.5],
    [6.74, 6.5],
    [6.75, 7],
  ])("%s -> %s", (value, expected) => {
    expect(roundToHalfBand(value)).toBe(expected);
  });
});

describe("criterionLabel", () => {
  it("names TASK_RESPONSE Task Achievement on a Writing Task 1", () => {
    expect(criterionLabel("TASK_RESPONSE", "en", "TASK_1")).toBe(
      "Task Achievement",
    );
    expect(criterionLabel("TASK_RESPONSE", "vi", "TASK_1")).toBe(
      "Task Achievement",
    );
  });
  it("names TASK_RESPONSE Task Response on a Task 2, and when the task is unknown", () => {
    expect(criterionLabel("TASK_RESPONSE", "en", "TASK_2")).toBe(
      "Task Response",
    );
    expect(criterionLabel("TASK_RESPONSE", "vi", null)).toBe("Task Response");
  });
  it("labels the other criteria in both languages and keeps an unknown key readable", () => {
    expect(criterionLabel("LEXICAL_RESOURCE", "vi", null)).toBe("Từ vựng");
    expect(criterionLabel("LEXICAL_RESOURCE", "en", "TASK_1")).toBe(
      "Lexical Resource",
    );
    expect(criterionLabel("PRONUNCIATION", "en", null)).toBe("Pronunciation");
    expect(criterionLabel("FLUENCY_COHERENCE", "vi", null)).toBe(
      "Trôi chảy và mạch lạc",
    );
    expect(criterionLabel("SOMETHING_NEW", "en", null)).toBe("SOMETHING_NEW");
  });
});

describe("writingTaskOf", () => {
  it("reads the task type the paper carries, whatever the question number", () => {
    expect(writingTaskOf({ taskType: "TASK_1", numberFrom: 2 })).toBe("TASK_1");
    expect(writingTaskOf({ taskType: "TASK_2", numberFrom: 1 })).toBe("TASK_2");
  });
  it("falls back to the number only when the question has no task type", () => {
    expect(writingTaskOf({ taskType: null, numberFrom: 1 })).toBe("TASK_1");
    expect(writingTaskOf({ taskType: null, numberFrom: 2 })).toBe("TASK_2");
    expect(writingTaskOf({ numberFrom: 1 })).toBe("TASK_1");
    expect(writingTaskOf({ taskType: "PART_1", numberFrom: 2 })).toBe("TASK_2");
  });
});

describe("nextAudioSource", () => {
  const first = "https://files.example/rec/q1.wav?X-Sig=aaa";
  const resigned = "https://files.example/rec/q1.wav?X-Sig=bbb";
  const held = { url: first, since: 1_000 };

  it("takes the first link", () => {
    expect(nextAudioSource(null, first, 1_000, false)).toEqual(held);
  });
  it("keeps the held link when the same recording is signed again", () => {
    expect(nextAudioSource(held, resigned, 2_000, true)).toBe(held);
    expect(nextAudioSource(held, resigned, 2_000, false)).toBe(held);
  });
  it("takes a different recording at once, even while playing", () => {
    const other = "https://files.example/rec/q1-again.wav?X-Sig=ccc";
    expect(nextAudioSource(held, other, 2_000, true)).toEqual({
      url: other,
      since: 2_000,
    });
  });
  it("refreshes an old link only when nothing is playing", () => {
    const late = held.since + AUDIO_URL_REFRESH_AFTER_MS;
    expect(nextAudioSource(held, resigned, late, true)).toBe(held);
    expect(nextAudioSource(held, resigned, late, false)).toEqual({
      url: resigned,
      since: late,
    });
  });
  it("lets go of the source when the recording is gone", () => {
    expect(nextAudioSource(held, null, 2_000, false)).toBeNull();
  });
});
