import type { FlatQuestionItem } from "./components/blocks/QuestionPalette";
import { questionAnchorId, questionSetAnchorId } from "./constants/examSitting";
import {
  isExamAnswerPresent,
  questionNumberLabel,
  type ExamAnswers,
} from "./examAnswers";
import type {
  ExamPaper,
  ExamPaperQuestion,
  ExamPaperQuestionSet,
} from "./types";

/** One part of the paper, as the part tabs and the palette list it. */
export type ExamPartEntry = {
  /** Stable for the paper: section and part position. */
  key: string;
  sectionIndex: number;
  partIndex: number;
  sectionType: string;
  title: string;
  /** Position of its first question in the paper's flat question list. */
  firstIndex: number;
  questions: FlatQuestionItem[];
};

/** The paper's questions, flattened in paper order, with the two lookups on them. */
export type FlatPaper = {
  flatQuestions: FlatQuestionItem[];
  questionById: Map<string, ExamPaperQuestion>;
  /** Where a question sits in `flatQuestions`. */
  indexByQuestionId: Map<string, number>;
};

/**
 * Every question of the paper, section by section, part by part, set by set,
 * numbered by its position in that order - the order the learner moves through
 * it, and the one the palette lists.
 */
export function flattenPaper(paper: ExamPaper | null | undefined): FlatPaper {
  const flatQuestions: FlatQuestionItem[] = [];
  const questionById = new Map<string, ExamPaperQuestion>();
  const indexByQuestionId = new Map<string, number>();
  paper?.sections.forEach((section, sectionIndex) => {
    section.parts.forEach((part, partIndex) => {
      part.questionSets.forEach((set, questionSetIndex) => {
        set.questions.forEach((question) => {
          const globalIndex = flatQuestions.length;
          flatQuestions.push({
            globalIndex,
            sectionIndex,
            partIndex,
            questionSetIndex,
            questionId: question.id,
            sectionType: section.sectionType,
            partTitle: part.title,
            label: questionNumberLabel(question),
          });
          questionById.set(question.id, question);
          indexByQuestionId.set(question.id, globalIndex);
        });
      });
    });
  });
  return { flatQuestions, questionById, indexByQuestionId };
}

/**
 * The paper's questions grouped by the part they belong to, in paper order. A
 * part with no question has nothing to answer and is left out, as it is from
 * the flat list.
 */
export function partsOf(
  questions: readonly FlatQuestionItem[],
): ExamPartEntry[] {
  const parts: ExamPartEntry[] = [];
  for (const question of questions) {
    const key = `${question.sectionIndex}:${question.partIndex}`;
    const last = parts.at(-1);
    if (last?.key === key) {
      last.questions.push(question);
    } else {
      parts.push({
        key,
        sectionIndex: question.sectionIndex,
        partIndex: question.partIndex,
        sectionType: question.sectionType,
        title: question.partTitle,
        firstIndex: question.globalIndex,
        questions: [question],
      });
    }
  }
  return parts;
}

/** The part a question of the flat list belongs to, by its position. */
export function partIndexOf(
  parts: readonly ExamPartEntry[],
  questionIndex: number,
): number {
  return parts.findIndex(
    (part) =>
      questionIndex >= part.firstIndex &&
      questionIndex < part.firstIndex + part.questions.length,
  );
}

/**
 * What a part is called on screen: its title, after the name of its section
 * ("Listening · Part 1") when the paper has more than one section, so the two
 * "Part 1"s of a listening and reading paper are told apart.
 */
export function partLabel(
  part: Pick<ExamPartEntry, "sectionIndex" | "sectionType" | "title">,
  parts: readonly Pick<ExamPartEntry, "sectionIndex">[],
): string {
  const multiSection = parts.some(
    (other) => other.sectionIndex !== part.sectionIndex,
  );
  if (!multiSection) return part.title;
  const section =
    part.sectionType.charAt(0).toUpperCase() +
    part.sectionType.slice(1).toLowerCase();
  return `${section} · ${part.title}`;
}

/**
 * Whether a question set brings material of its own - a passage, a picture, a
 * recording, or the words that introduce it - shown once above its questions.
 */
export function hasSetMaterial(set: ExamPaperQuestionSet): boolean {
  return Boolean(
    set.content || set.audioUrl || set.imageUrl || set.instruction || set.title,
  );
}

/**
 * Where to scroll to bring a question into view. The first question of a set
 * with material is read with it - the picture or the recording comes before it
 * - so the set's block is brought to the top, not the question below it; any
 * other question is brought up itself.
 */
export function questionScrollAnchorId(
  set: ExamPaperQuestionSet,
  questionId: string,
): string {
  return hasSetMaterial(set) && set.questions[0]?.id === questionId
    ? questionSetAnchorId(set.id)
    : questionAnchorId(questionId);
}

/** How far a learner got through one part of the paper. */
export type PartProgress = {
  id: string;
  /** "Listening · Part 1" on a paper of more sections, else the part's title. */
  label: string;
  answered: number;
  total: number;
};

/**
 * Each part of the paper with how many of its questions have an answer, in
 * paper order. A question counts once, as it does on the palette and in the
 * submit dialog - "21–22", choose two, is one question. A part with no
 * question is left out.
 */
export function progressByPart(
  paper: ExamPaper,
  answers: ExamAnswers,
): PartProgress[] {
  const entries = paper.sections.flatMap((section, sectionIndex) =>
    section.parts.map((part) => {
      const questions = part.questionSets.flatMap((set) => set.questions);
      return {
        id: part.id,
        sectionIndex,
        sectionType: section.sectionType,
        title: part.title,
        answered: questions.filter((question) =>
          isExamAnswerPresent(answers[question.id]),
        ).length,
        total: questions.length,
      };
    }),
  );
  return entries
    .filter((entry) => entry.total > 0)
    .map((entry) => ({
      id: entry.id,
      label: partLabel(entry, entries),
      answered: entry.answered,
      total: entry.total,
    }));
}
