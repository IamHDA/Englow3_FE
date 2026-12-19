/**
 * Reading a Writing/Speaking grading report on the learner's screens.
 *
 * `SectionSitting.answers[].report` is the stored report JSON string: four criteria
 * with a 0-9 score and feedback, a summary, strengths and improvements, plus the
 * overall the server computed. Nothing here trusts that shape: a missing, partial
 * or malformed report reads as "nothing to show" so a screen falls back to the mark.
 */
import type { ExamPaper, SectionAnswerResult } from "@englow3/api";

export type ReportLanguage = "vi" | "en";
export type WritingTask = "TASK_1" | "TASK_2";
export type ReportCriterion = {
  key: string;
  /** 0-9 in half bands, or null when the report carries no usable number. */
  score: number | null;
  feedback: string;
};
export type GradingReportView = {
  /** The report's own overall, else the mean of four scored criteria; null when neither exists. */
  overall: number | null;
  /** True while the band is the AI practice estimate rather than a teacher's mark. */
  estimated: boolean;
  criteria: ReportCriterion[];
  summary: string | null;
  strengths: string[];
  improvements: string[];
};

const TOP_BAND = 9;
const HALF_BAND_STEPS = 2;
const CRITERIA_PER_REPORT = 4;
/** IELTS numbers each section from 1, so the Writing question numbered 1 is Task 1. */
const FIRST_QUESTION_NUMBER = 1;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  !!value && typeof value === "object" && !Array.isArray(value);
const band = (value: unknown): number | null =>
  typeof value === "number" &&
  Number.isFinite(value) &&
  value >= 0 &&
  value <= TOP_BAND
    ? value
    : null;
const texts = (value: unknown): string[] =>
  Array.isArray(value)
    ? value.filter(
        (item): item is string => typeof item === "string" && !!item.trim(),
      )
    : [];

/** To the nearest half band, a .25 or .75 remainder rounding up: the rule IELTS (and the backend) use. */
export function roundToHalfBand(value: number): number {
  return Math.round(value * HALF_BAND_STEPS) / HALF_BAND_STEPS;
}

/** Null for a missing or malformed report, or one with nothing a learner could read. */
export function parseGradingReport(
  source: string | null | undefined,
): GradingReportView | null {
  if (!source) return null;
  let parsed: unknown;
  try {
    parsed = JSON.parse(source);
  } catch {
    return null;
  }
  if (!isRecord(parsed)) return null;
  const criteria: ReportCriterion[] = Array.isArray(parsed.criteria)
    ? parsed.criteria.flatMap((item): ReportCriterion[] =>
        isRecord(item) && typeof item.key === "string" && item.key
          ? [
              {
                key: item.key,
                score: band(item.score),
                feedback:
                  typeof item.feedback === "string" ? item.feedback : "",
              },
            ]
          : [],
      )
    : [];
  const scores = criteria.flatMap((c) => (c.score === null ? [] : [c.score]));
  const stated = band(parsed.overall);
  const overall =
    stated ??
    (criteria.length === CRITERIA_PER_REPORT &&
    scores.length === CRITERIA_PER_REPORT
      ? roundToHalfBand(scores.reduce((sum, s) => sum + s, 0) / scores.length)
      : null);
  const summary =
    typeof parsed.summary === "string" && parsed.summary.trim()
      ? parsed.summary
      : null;
  const strengths = texts(parsed.strengths);
  const improvements = texts(parsed.improvements);
  const readable = criteria.some((c) => c.feedback.trim() || c.score !== null);
  if (
    !readable &&
    summary === null &&
    !strengths.length &&
    !improvements.length &&
    overall === null
  )
    return null;
  return {
    overall,
    estimated: parsed.estimated === true,
    criteria,
    summary,
    strengths,
    improvements,
  };
}

/**
 * The band to show for one marked answer: the report's overall, else the mark read
 * back onto the 0-9 scale (the backend stores `band x maxRawScore / 9` as the mark).
 * An answer that earned nothing, or is not marked yet, has no band to show.
 */
export function answerBand(input: {
  report: GradingReportView | null;
  marked: boolean;
  rawScore: number;
  maxRawScore: number;
}): number | null {
  if (!input.marked) return null;
  if (input.report?.overall != null) return input.report.overall;
  return input.rawScore > 0 && input.maxRawScore > 0
    ? Math.min(
        TOP_BAND,
        roundToHalfBand((input.rawScore * TOP_BAND) / input.maxRawScore),
      )
    : null;
}

/**
 * Which Writing task a question is: the `taskType` the learner paper carries. Only a
 * question without one (null or absent, e.g. a paper served by an older backend)
 * falls back to its number, which the server assigns over the whole paper in paper
 * order and which restarts at 1 in each IELTS section (a practice of Task 2 alone
 * still shows 2). Task 1 comes first in every generated and authored IELTS paper.
 */
export function writingTaskOf(question: {
  taskType?: string | null;
  numberFrom: number;
}): WritingTask {
  if (question.taskType === "TASK_1" || question.taskType === "TASK_2")
    return question.taskType;
  return question.numberFrom === FIRST_QUESTION_NUMBER ? "TASK_1" : "TASK_2";
}

const CRITERION_LABELS: Record<string, Record<ReportLanguage, string>> = {
  COHERENCE_COHESION: {
    vi: "Mạch lạc và liên kết",
    en: "Coherence and Cohesion",
  },
  LEXICAL_RESOURCE: { vi: "Từ vựng", en: "Lexical Resource" },
  GRAMMATICAL_RANGE: {
    vi: "Ngữ pháp",
    en: "Grammatical Range and Accuracy",
  },
  FLUENCY_COHERENCE: {
    vi: "Trôi chảy và mạch lạc",
    en: "Fluency and Coherence",
  },
  PRONUNCIATION: { vi: "Phát âm", en: "Pronunciation" },
};

/**
 * The name shown for a criterion. TASK_RESPONSE is IELTS's "Task Achievement" on a
 * Writing Task 1 and "Task Response" on a Task 2 (in either language, as the exam
 * names them). An unknown key reads as itself rather than disappearing.
 */
export function criterionLabel(
  key: string,
  language: ReportLanguage,
  task: WritingTask | null,
): string {
  if (key === "TASK_RESPONSE")
    return task === "TASK_1" ? "Task Achievement" : "Task Response";
  return CRITERION_LABELS[key]?.[language] ?? key;
}

/**
 * `answers[].gradingStatus` of an answer still waiting for the AI or a teacher.
 * Checked against the spec's own two values, so a backend rename stops the build here.
 */
export const AWAITING_GRADE_STATUS =
  "AWAITING_GRADE" as const satisfies SectionAnswerResult["gradingStatus"];
/** `answers[].gradingStatus` of an answer whose mark is final. */
export const GRADED_STATUS =
  "GRADED" as const satisfies SectionAnswerResult["gradingStatus"];

type PaperSection = ExamPaper["sections"][number];
type PaperQuestion =
  PaperSection["parts"][number]["questionSets"][number]["questions"][number];

/**
 * The part of the attempt paper that says where a question sits. `taskType`
 * may be missing altogether, as on a paper served by an older backend, which
 * the spec calls required.
 */
export type PaperQuestions = {
  sections: (Pick<PaperSection, "sectionType"> & {
    parts: {
      questionSets: {
        questions: (Pick<PaperQuestion, "id" | "numberFrom"> &
          Partial<Pick<PaperQuestion, "taskType">>)[];
      }[];
    }[];
  })[];
};
export type AwaitingAnswer = {
  questionId: string;
  /** Where the answer sits; null while the paper (which loads on its own) is not there yet. */
  place: {
    sectionType: PaperSection["sectionType"];
    numberFrom: number;
    taskType: PaperQuestion["taskType"];
  } | null;
};

/** The answers still waiting for marks, each with the section and number of its question. */
export function awaitingAnswers(
  answers: Pick<SectionAnswerResult, "questionId" | "gradingStatus">[],
  paper: PaperQuestions | undefined,
): AwaitingAnswer[] {
  const places = new Map<string, NonNullable<AwaitingAnswer["place"]>>();
  for (const section of paper?.sections ?? [])
    for (const part of section.parts)
      for (const set of part.questionSets)
        for (const question of set.questions)
          places.set(question.id, {
            sectionType: section.sectionType,
            numberFrom: question.numberFrom,
            taskType: question.taskType ?? null,
          });
  return answers
    .filter((answer) => answer.gradingStatus === AWAITING_GRADE_STATUS)
    .map(({ questionId }) => ({
      questionId,
      place: places.get(questionId) ?? null,
    }));
}
