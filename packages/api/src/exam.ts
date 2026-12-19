import { mutationOptions, queryOptions } from "@tanstack/react-query";

import { unwrap, type ApiClient } from "./client";
import type { components, paths } from "./generated/backend";
import { filePart, type UploadFile } from "./multipart";

type Schemas = components["schemas"];

/** `T` with some of its fields replaced: how a plain `string` becomes the set of values it can hold, or a field the spec calls required is allowed to be `null`. */
type With<T, Fields> = Omit<T, keyof Fields> & Fields;

/*
 * Fixed sets. Spring's spec spells most of them out already; each is repeated
 * here as a value and a type of the same name, so a screen can both read
 * `ExamType.PLACEMENT` and type a prop as an `ExamType`.
 */

export const ExamStatus = {
  DRAFT: "DRAFT",
  PENDING_REVIEW: "PENDING_REVIEW",
  REJECTED: "REJECTED",
  PUBLISHED: "PUBLISHED",
  ARCHIVED: "ARCHIVED",
} as const;
export type ExamStatus = (typeof ExamStatus)[keyof typeof ExamStatus];

export const ExamType = {
  PLACEMENT: "PLACEMENT",
  MOCK: "MOCK",
  /** The written part of the roadmap's level check. Taken in full only, and kept out of the learner catalogue. */
  LEVEL_CHECK: "LEVEL_CHECK",
} as const;
export type ExamType = (typeof ExamType)[keyof typeof ExamType];

export const CertificateType = {
  IELTS: "IELTS",
  TOEIC: "TOEIC",
} as const;
export type CertificateType =
  (typeof CertificateType)[keyof typeof CertificateType];

export const CertificateVariant = {
  LR: "LR",
  ACADEMIC: "ACADEMIC",
  GENERAL: "GENERAL",
} as const;
export type CertificateVariant =
  (typeof CertificateVariant)[keyof typeof CertificateVariant];

/** The CEFR band a paper is aimed at. Apart from `CefrLevel`, which is a learner's own level. */
export const TargetLevel = {
  A1: "A1",
  A2: "A2",
  B1: "B1",
  B2: "B2",
  C1: "C1",
  C2: "C2",
} as const;
export type TargetLevel = (typeof TargetLevel)[keyof typeof TargetLevel];

/** How the learner catalogue is ordered, over the whole catalogue before it is cut into pages. */
export const ExamSortBy = {
  NEWEST: "NEWEST",
  LEVEL_ASC: "LEVEL_ASC",
  LEVEL_DESC: "LEVEL_DESC",
  SCORE_DESC: "SCORE_DESC",
} as const;
export type ExamSortBy = (typeof ExamSortBy)[keyof typeof ExamSortBy];

/**
 * Spring computes a catalogue row's status from the learner's attempts, so the
 * spec carries a plain `string`: the three values it can produce.
 */
export const LearnerAttemptStatus = {
  NOT_STARTED: "NOT_STARTED",
  IN_PROGRESS: "IN_PROGRESS",
  COMPLETED: "COMPLETED",
} as const;
export type LearnerAttemptStatus =
  (typeof LearnerAttemptStatus)[keyof typeof LearnerAttemptStatus];

export const ExamAttemptStatus = {
  IN_PROGRESS: "IN_PROGRESS",
  AWAITING_GRADES: "AWAITING_GRADES",
  SCORED: "SCORED",
  EXPIRED: "EXPIRED",
} as const;
export type ExamAttemptStatus =
  (typeof ExamAttemptStatus)[keyof typeof ExamAttemptStatus];

export const ExamAttemptMode = {
  FULL: "FULL",
  PRACTICE: "PRACTICE",
} as const;
export type ExamAttemptMode =
  (typeof ExamAttemptMode)[keyof typeof ExamAttemptMode];

/** What to do with an attempt that is still open when another is asked for. */
export const OpenAttemptChoice = {
  /** Keep the open attempt and return it. */
  RESUME: "RESUME",
  /** Finalize the open attempt from its saved answers, then start the new one. */
  REPLACE: "REPLACE",
} as const;
export type OpenAttemptChoice =
  (typeof OpenAttemptChoice)[keyof typeof OpenAttemptChoice];

export const ExamQuestionType = {
  WRITTEN_RESPONSE: "WRITTEN_RESPONSE",
  SPOKEN_RESPONSE: "SPOKEN_RESPONSE",
  SINGLE_CHOICE: "SINGLE_CHOICE",
  MULTIPLE_CHOICE: "MULTIPLE_CHOICE",
  TEXT_ENTRY: "TEXT_ENTRY",
  MATCHING: "MATCHING",
} as const;
export type ExamQuestionType =
  (typeof ExamQuestionType)[keyof typeof ExamQuestionType];

export const ExamSectionType = {
  LISTENING: "LISTENING",
  READING: "READING",
  WRITING: "WRITING",
  SPEAKING: "SPEAKING",
} as const;
export type ExamSectionType =
  (typeof ExamSectionType)[keyof typeof ExamSectionType];

/** A learner's catalogue row, and a paper's summary before an attempt is opened. */
export type LearnerExam = With<
  Schemas["com.englow3.exam.dto.response.LearnerExamResponse"],
  { attemptStatus: LearnerAttemptStatus }
>;
export type LearnerExamPage = With<
  Schemas["com.englow3.shared.page.PageResponseCom.englow3.exam.dto.response.LearnerExamResponse"],
  { items: LearnerExam[] }
>;
/** A paper's skills and parts with how many questions each holds: what a practice is picked from. */
export type ExamOutline =
  Schemas["com.englow3.exam.dto.response.ExamOutlineResponse"];
export type ExamOutlineSection = ExamOutline["sections"][number];
export type ExamOutlinePart = ExamOutlineSection["parts"][number];

/**
 * The paper to sit, as an attempt opens it: no `correct` flag and no
 * explanation, so the answer key never reaches the browser mid-attempt. The
 * links to its audio and images are signed and expire on their own.
 */
export type ExamPaper =
  Schemas["com.englow3.exam.dto.response.LearnerExamPaperResponse"];

/**
 * An attempt: as it is opened or resumed, handed in, or read afterwards. The
 * scoring fields stay `null` while it is `IN_PROGRESS`, and `questions` (the
 * review, with the answer key) is empty until it is scored.
 */
export type ExamAttempt =
  Schemas["com.englow3.exam.dto.response.ExamAttemptResponse"];
export type ExamAttemptQuestionReview = ExamAttempt["questions"][number];
export type ExamAttemptSectionScore = ExamAttempt["sections"][number];
export type ExamAttemptPage =
  Schemas["com.englow3.shared.page.PageResponseCom.englow3.exam.dto.response.ExamAttemptResponse"];

/** What was saved so far on an attempt. Send `version` back with the next save. */
export type ExamDraft =
  Schemas["com.englow3.exam.dto.response.ExamDraftResponse"];

/**
 * One answer as it is sent, and as a screen holds it while it is written. The
 * spec has the text and the recording optional as a plain `string`; a screen
 * has them `null` when there is none, and `answersBody` leaves a `null` out of
 * the request.
 */
export type ExamAnswerInput = With<
  Schemas["com.englow3.exam.dto.request.SubmitExamAttemptRequest.AnswerRequest"],
  { textAnswer?: string | null; audioUploadId?: string | null }
>;

/** The paper's own words for an admin's list row. */
export type AdminExamListItem =
  Schemas["com.englow3.exam.dto.response.ExamListItemResponse"];
export type AdminExamPage =
  Schemas["com.englow3.shared.page.PageResponseCom.englow3.exam.dto.response.ExamListItemResponse"];
/** The paper's shell, as the review actions answer with it. */
export type Exam = Schemas["com.englow3.exam.dto.response.ExamResponse"];

/**
 * The sections of one sitting. Spring's spec does not mark which of these may
 * be `null`; they are the ones that are empty until a section is opened,
 * handed in or graded.
 */
export type SectionState = With<
  Schemas["com.englow3.exam.dto.response.SectionSittingResponse.SectionState"],
  {
    startedAt: string | null;
    expiresAt: string | null;
    submittedAt: string | null;
    rawScore: number | null;
    band: number | null;
  }
>;
export type SectionDraftAnswer = With<
  Schemas["com.englow3.exam.dto.response.SectionSittingResponse.DraftAnswer"],
  { textAnswer: string | null; audioUploadId: string | null }
>;
export type SectionAnswerResult = With<
  Schemas["com.englow3.exam.dto.response.SectionSittingResponse.AnswerResult"],
  {
    textAnswer: string | null;
    audioUrl: string | null;
    report: string | null;
  }
>;
export type SectionSitting = With<
  Schemas["com.englow3.exam.dto.response.SectionSittingResponse"],
  {
    deadlineAt: string | null;
    gradingDeadlineAt: string | null;
    overallBand: number | null;
    draftAnswers: SectionDraftAnswer[];
    sections: SectionState[];
    answers: SectionAnswerResult[];
  }
>;
/** Where to PUT a recording, and the id to hand in with the answer. */
export type RecordingTicket =
  Schemas["com.englow3.exam.dto.response.RecordingTicketResponse"];

export type ExamLibraryParams = {
  examType?: ExamType | null;
  certificateType?: CertificateType | null;
  certificateVariant?: CertificateVariant | null;
  targetLevel?: TargetLevel | null;
  title?: string | null;
  sortBy?: ExamSortBy | null;
  page?: number | null;
  size?: number | null;
};
export type AdminExamsParams = {
  status?: ExamStatus | null;
  examType?: ExamType | null;
  title?: string | null;
  page?: number | null;
  size?: number | null;
};
/**
 * One row of a conversion table: how many answers right in a section earn
 * which scaled score, from the date it takes effect. A table is every row that
 * shares an `effectiveFrom`.
 */
export type ScoreConversion =
  Schemas["com.englow3.exam.dto.response.ScoreConversionResponse"];

/**
 * A new TOEIC table. `rows` is what an administrator typed, so it is sent as
 * it stands and the backend says what is wrong with it
 * (`TOEIC_CONVERSION_INVALID`).
 */
/**
 * One range of a TOEIC table as an administrator publishes it. The web screen
 * builds these from a CSV or Excel file and checks them before sending.
 */
export type ToeicConversionRow = With<
  Schemas["com.englow3.exam.dto.request.ConfigureToeicScoresRequest.Row"],
  { rawScoreFrom: number; rawScoreTo: number }
>;

export type ConfigureToeicScoresInput = {
  /** `YYYY-MM-DD`. Results already recorded keep the score they had. */
  effectiveFrom: string;
  sourceReference: string;
  rows: readonly unknown[];
};
/** A TOEIC table as an .xlsx or UTF-8 .csv file, read and checked by the backend. */
export type ImportToeicScoresInput = {
  effectiveFrom: string;
  sourceReference: string;
  file: UploadFile;
  /** Its name; the backend tells .xlsx from .csv by the extension. */
  filename: string;
};

/**
 * One range of an IELTS table as an administrator publishes it: Listening
 * without a variant, Reading with `ACADEMIC` or `GENERAL`, correct answers
 * 0-40 to a band 0-9 in halves.
 */
export type IeltsConversionRow = With<
  Schemas["com.englow3.exam.dto.request.ConfigureIeltsScoresRequest.Row"],
  { rawScoreFrom: number; rawScoreTo: number }
>;

/** The certificates whose conversion tables an administrator publishes. */
export type ScoreCertificate = "TOEIC" | "IELTS";

export type ConfigureIeltsScoresInput = ConfigureToeicScoresInput;
export type ImportIeltsScoresInput = ImportToeicScoresInput;

export type ExamAttemptsParams = {
  page?: number | null;
  size?: number | null;
};

/** What starting an attempt may say. Without it, a full attempt is opened. */
export type StartExamAttemptInput = {
  mode?: ExamAttemptMode | null;
  /** Parts a practice covers. Ignored for a full attempt. */
  partIds?: string[] | null;
  /** A practice's clock, 1-300 minutes; `null` for none. Ignored for a full attempt. */
  timeLimitMinutes?: number | null;
  /** Without it, an open attempt that is not the one asked for is refused with `ATTEMPT_IN_PROGRESS`. */
  onOpen?: OpenAttemptChoice | null;
};

/** Pages the lists show when a screen does not say. */
const DEFAULT_PAGE_SIZE = 20;
/** The cap the BFF put on every list, kept here: a client cannot ask for the whole table. */
const MAX_PAGE_SIZE = 100;

type Paging = { page?: number | null; size?: number | null };

/** The page as it is asked for: the defaults filled in and the size capped. Requests and cache keys are built from it. */
function pageOf({ page, size }: Paging) {
  return {
    page: page ?? 0,
    size: Math.min(size ?? DEFAULT_PAGE_SIZE, MAX_PAGE_SIZE),
  };
}

/** An unset filter - `null` or "" - is not sent at all. */
function present<T>(value: T | null | undefined): value is T {
  return value != null && (value as unknown) !== "";
}

type LibraryQuery = NonNullable<
  paths["/api/exams"]["get"]["parameters"]["query"]
>;
type AdminQuery = NonNullable<
  paths["/api/admin/exams"]["get"]["parameters"]["query"]
>;

/** The catalogue's query as it is sent, in the order the cache key lists it. */
function libraryQuery(params: ExamLibraryParams): LibraryQuery {
  const query: LibraryQuery = {
    sortBy: params.sortBy ?? ExamSortBy.NEWEST,
    ...pageOf(params),
  };
  if (present(params.examType)) query.examType = params.examType;
  if (present(params.certificateType))
    query.certificateType = params.certificateType;
  if (present(params.certificateVariant))
    query.certificateVariant = params.certificateVariant;
  if (present(params.targetLevel)) query.targetLevel = params.targetLevel;
  if (present(params.title)) query.title = params.title;
  return query;
}

function adminQuery(params: AdminExamsParams): AdminQuery {
  const query: AdminQuery = pageOf(params);
  if (present(params.status)) query.status = params.status;
  if (present(params.examType)) query.examType = params.examType;
  if (present(params.title)) query.title = params.title;
  return query;
}

/** The answers as the spec has them: a `null` text answer is left out, as the BFF did. */
function answersBody(answers: readonly ExamAnswerInput[]) {
  return answers.map((answer) => ({
    questionId: answer.questionId,
    selectedOptionIds: answer.selectedOptionIds,
    textAnswer: answer.textAnswer ?? undefined,
    audioUploadId: answer.audioUploadId ?? undefined,
  }));
}

function startBody(input: StartExamAttemptInput) {
  return {
    mode: input.mode ?? undefined,
    partIds: input.partIds ?? undefined,
    timeLimitMinutes: input.timeLimitMinutes ?? undefined,
    onOpen: input.onOpen ?? undefined,
  };
}

/**
 * Query keys, shared by the web app and the phone. Everything starts with
 * `all`; a plural is the prefix of every read of that kind.
 */
export const examKeys = {
  all: ["exam"] as const,
  /** Every page of the catalogue, whatever its filters. */
  libraries: () => [...examKeys.all, "library"] as const,
  library: (params: ExamLibraryParams = {}) =>
    [...examKeys.libraries(), libraryQuery(params)] as const,
  /** Every paper's summary. */
  details: () => [...examKeys.all, "detail"] as const,
  detail: (id: string) => [...examKeys.details(), id] as const,
  placement: () => [...examKeys.all, "placement"] as const,
  outline: (examId: string) => [...examKeys.all, "outline", examId] as const,
  /** The paper an attempt is sat on. */
  paper: (attemptId: string) => [...examKeys.all, "paper", attemptId] as const,
  draft: (attemptId: string) => [...examKeys.all, "draft", attemptId] as const,
  /** An attempt as it is read afterwards, with its review. */
  result: (attemptId: string) =>
    [...examKeys.all, "result", attemptId] as const,
  /** Every page of the learner's own sittings. */
  attemptLists: () => [...examKeys.all, "attempt-list"] as const,
  attemptList: (params: ExamAttemptsParams = {}) =>
    [...examKeys.attemptLists(), pageOf(params)] as const,
  /** The attempt open on a paper in a mode, if there is one. */
  activeAttempt: (examId: string, mode: ExamAttemptMode) =>
    [...examKeys.all, "active-attempt", examId, mode] as const,
  /** Every page of the administrators' catalogue, whatever its filters. */
  adminLists: () => [...examKeys.all, "admin-list"] as const,
  adminList: (params: AdminExamsParams = {}) =>
    [...examKeys.adminLists(), adminQuery(params)] as const,
  /** Every row of every conversion table of a certificate. */
  scoreConversions: (certificate: ScoreCertificate = "TOEIC") =>
    [...examKeys.all, "score-conversions", certificate] as const,
  /** The sections of an attempt that is sat one section at a time. */
  sections: (attemptId: string) =>
    [...examKeys.all, "sections", attemptId] as const,
};

export const examQueries = {
  /** The published papers, narrowed and ordered as asked, each with the learner's own best score and status. */
  library: (api: ApiClient, params: ExamLibraryParams = {}) =>
    queryOptions({
      queryKey: examKeys.library(params),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/exams", {
            params: { query: libraryQuery(params) },
            signal,
          }),
        ) as Promise<LearnerExamPage>,
    }),

  /** A paper's summary, readable before an attempt is opened. `NOT_FOUND` for one that is not published. */
  detail: (api: ApiClient, id: string) =>
    queryOptions({
      queryKey: examKeys.detail(id),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/exams/{id}", { params: { path: { id } }, signal }),
        ) as Promise<LearnerExam>,
    }),

  /** The placement paper, for a learner who does not know their level. `NOT_FOUND` when none is published, which is a normal state. */
  placement: (api: ApiClient) =>
    queryOptions({
      queryKey: examKeys.placement(),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/exams/placement", { signal }),
        ) as Promise<LearnerExam>,
    }),

  outline: (api: ApiClient, examId: string) =>
    queryOptions({
      queryKey: examKeys.outline(examId),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/exams/{id}/outline", {
            params: { path: { id: examId } },
            signal,
          }),
        ),
    }),

  /** The paper of an attempt. It is reachable only through one: the answer key is stripped per attempt. */
  paper: (api: ApiClient, attemptId: string) =>
    queryOptions({
      queryKey: examKeys.paper(attemptId),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/exam-attempts/{id}/paper", {
            params: { path: { id: attemptId } },
            signal,
          }),
        ) as Promise<ExamPaper>,
    }),

  draft: (api: ApiClient, attemptId: string) =>
    queryOptions({
      queryKey: examKeys.draft(attemptId),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/exam-attempts/{id}/draft", {
            params: { path: { id: attemptId } },
            signal,
          }),
        ),
    }),

  /** The attempt as scored, with its review. The review is the answer key: it is worth reading once the attempt has left `IN_PROGRESS`. */
  result: (api: ApiClient, attemptId: string) =>
    queryOptions({
      queryKey: examKeys.result(attemptId),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/exam-attempts/{id}/result", {
            params: { path: { id: attemptId } },
            signal,
          }),
        ),
    }),

  /** The learner's own sittings, newest first. A row carries no review. */
  attemptList: (api: ApiClient, params: ExamAttemptsParams = {}) =>
    queryOptions({
      queryKey: examKeys.attemptList(params),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/exam-attempts", {
            params: { query: pageOf(params) },
            signal,
          }),
        ),
    }),

  /** The attempt that is open on a paper in a mode, or `null`. Spring answers with the list of them; there is at most one. */
  activeAttempt: (api: ApiClient, examId: string, mode: ExamAttemptMode) =>
    queryOptions({
      queryKey: examKeys.activeAttempt(examId, mode),
      queryFn: async ({ signal }) => {
        const attempts = await unwrap(
          api.GET("/api/exams/{id}/active-attempts", {
            params: { path: { id: examId }, query: { mode } },
            signal,
          }),
        );
        return attempts[0] ?? null;
      },
    }),

  /** Every paper whatever its state, for administrators and content staff. */
  adminList: (api: ApiClient, params: AdminExamsParams = {}) =>
    queryOptions({
      queryKey: examKeys.adminList(params),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/admin/exams", {
            params: { query: adminQuery(params) },
            signal,
          }),
        ) as Promise<AdminExamPage>,
    }),

  /**
   * Every version of a certificate's conversion tables: TOEIC, or the IELTS
   * Listening and Reading bands scoring reads. Administrators only: the
   * backend answers 403 to anyone else.
   */
  scoreConversions: (api: ApiClient, certificate: ScoreCertificate = "TOEIC") =>
    queryOptions({
      queryKey: examKeys.scoreConversions(certificate),
      queryFn: ({ signal }) =>
        unwrap(
          certificate === "IELTS"
            ? api.GET("/api/admin/exam-score-conversions/ielts", { signal })
            : api.GET("/api/admin/exam-score-conversions/toeic", { signal }),
        ) as Promise<ScoreConversion[]>,
    }),

  /** The sections of an attempt that is sat one section at a time, with the state of each. */
  sections: (api: ApiClient, attemptId: string) =>
    queryOptions({
      queryKey: examKeys.sections(attemptId),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/exam-attempts/{id}/sections", {
            params: { path: { id: attemptId } },
            signal,
          }),
        ) as Promise<SectionSitting>,
    }),
};

export const examMutations = {
  /**
   * Opens an attempt, or answers with the one already open (`resumed: true`):
   * only one is open per learner, paper and mode. Refused with
   * `ATTEMPT_IN_PROGRESS` when another is open and `onOpen` is not said.
   */
  startAttempt: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...examKeys.all, "start-attempt"],
      mutationFn: async ({
        examId,
        input,
      }: {
        examId: string;
        input?: StartExamAttemptInput | null;
      }) =>
        unwrap(
          api.POST("/api/exams/{id}/attempts", {
            params: { path: { id: examId } },
            body: input ? startBody(input) : undefined,
          }),
        ),
    }),

  /** Refused with `EXAM_DRAFT_CHANGED` when `version` is not the draft's current one. */
  saveDraft: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...examKeys.all, "save-draft"],
      mutationFn: ({
        attemptId,
        version,
        answers,
      }: {
        attemptId: string;
        version: number;
        answers: readonly ExamAnswerInput[];
      }) =>
        unwrap(
          api.PUT("/api/exam-attempts/{id}/draft", {
            params: { path: { id: attemptId } },
            body: { version, answers: answersBody(answers) },
          }),
        ),
    }),

  /**
   * The browser is still on a full sitting. Settles to whether it is still
   * open: one nobody has reported on for a couple of minutes is ended by the
   * backend, and a screen that was away learns that here.
   */
  heartbeat: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...examKeys.all, "heartbeat"],
      mutationFn: async ({ attemptId }: { attemptId: string }) =>
        (
          await unwrap(
            api.POST("/api/exam-attempts/{id}/heartbeat", {
              params: { path: { id: attemptId } },
            }),
          )
        ).open,
    }),

  /**
   * Hands in the answers and scores them in the same step; the backend refuses
   * them after `expiresAt`. Refused with `ATTEMPT_ALREADY_FINALIZED` or
   * `ATTEMPT_EXPIRED` once the attempt is over.
   */
  submitAttempt: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...examKeys.all, "submit-attempt"],
      mutationFn: ({
        attemptId,
        answers,
      }: {
        attemptId: string;
        answers: readonly ExamAnswerInput[];
      }) =>
        unwrap(
          api.POST("/api/exam-attempts/{id}/submit", {
            params: { path: { id: attemptId } },
            body: { answers: answersBody(answers) },
          }),
        ),
    }),

  /** Starts a section's clock. Refused with `GRADING_DAILY_LIMIT_REACHED` for a Writing or Speaking section once the day's marking is used up. */
  openSection: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...examKeys.all, "open-section"],
      mutationFn: ({
        attemptId,
        section,
      }: {
        attemptId: string;
        section: ExamSectionType;
      }) =>
        unwrap(
          api.POST("/api/exam-attempts/{id}/sections/{sectionType}/open", {
            params: { path: { id: attemptId, sectionType: section } },
          }),
        ) as Promise<SectionSitting>,
    }),

  submitSection: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...examKeys.all, "submit-section"],
      mutationFn: ({
        attemptId,
        section,
        answers,
      }: {
        attemptId: string;
        section: ExamSectionType;
        answers: readonly ExamAnswerInput[];
      }) =>
        unwrap(
          api.POST("/api/exam-attempts/{id}/sections/{sectionType}/submit", {
            params: { path: { id: attemptId, sectionType: section } },
            body: { answers: answersBody(answers) },
          }),
        ) as Promise<SectionSitting>,
    }),

  /** Gives a section up without answering it. */
  skipSection: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...examKeys.all, "skip-section"],
      mutationFn: ({
        attemptId,
        section,
      }: {
        attemptId: string;
        section: ExamSectionType;
      }) =>
        unwrap(
          api.POST("/api/exam-attempts/{id}/sections/{sectionType}/skip", {
            params: { path: { id: attemptId, sectionType: section } },
          }),
        ) as Promise<SectionSitting>,
    }),

  /** One draft is kept for the whole attempt: `version` is the one the writer last saw. Refused with `EXAM_DRAFT_CHANGED` when another device saved first. */
  saveSectionDraft: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...examKeys.all, "save-section-draft"],
      mutationFn: ({
        attemptId,
        section,
        version,
        answers,
      }: {
        attemptId: string;
        section: ExamSectionType;
        version: number;
        answers: readonly ExamAnswerInput[];
      }) =>
        unwrap(
          api.PUT("/api/exam-attempts/{id}/sections/{sectionType}/draft", {
            params: { path: { id: attemptId, sectionType: section } },
            body: { version, answers: answersBody(answers) },
          }),
        ) as Promise<SectionSitting>,
    }),

  /** Asks for an address to PUT a recording to. The type and the size are bound into it. */
  recordingTicket: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...examKeys.all, "recording-ticket"],
      mutationFn: ({
        attemptId,
        questionId,
        contentLength,
      }: {
        attemptId: string;
        questionId: string;
        contentLength?: number;
      }) =>
        unwrap(
          api.POST("/api/exam-attempts/{id}/recordings", {
            params: { path: { id: attemptId } },
            body: { questionId, contentLength },
          }),
        ) as Promise<RecordingTicket>,
    }),

  /** Tells the backend the recording is uploaded, so it checks and keeps it. */
  sealRecording: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...examKeys.all, "seal-recording"],
      mutationFn: ({
        attemptId,
        uploadId,
      }: {
        attemptId: string;
        uploadId: string;
      }) =>
        unwrap(
          api.POST("/api/exam-attempts/{id}/recordings/{uploadId}/seal", {
            params: { path: { id: attemptId, uploadId } },
          }),
        ),
    }),

  /** Draft or rejected to pending review. Refused with the publication rules' own codes (`EXAM_HAS_NO_QUESTION`, ...). */
  submitForReview: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...examKeys.all, "submit-for-review"],
      mutationFn: ({ id }: { id: string }) =>
        unwrap(
          api.POST("/api/admin/exams/{id}/submit-for-review", {
            params: { path: { id } },
          }),
        ) as Promise<Exam>,
    }),

  /** Pending review to published, administrators only. */
  approve: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...examKeys.all, "approve"],
      mutationFn: ({ id }: { id: string }) =>
        unwrap(
          api.POST("/api/admin/exams/{id}/approve", {
            params: { path: { id } },
          }),
        ) as Promise<Exam>,
    }),

  /** Pending review back to the author. The note is required and is sent as it stands: a blank one is the backend's to refuse (`EXAM_REVIEW_NOTE_REQUIRED`). */
  reject: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...examKeys.all, "reject"],
      mutationFn: ({ id, note }: { id: string; note: string }) =>
        unwrap(
          api.POST("/api/admin/exams/{id}/reject", {
            params: { path: { id } },
            body: { note },
          }),
        ) as Promise<Exam>,
    }),

  /** Draft to published, administrators only. Refused when the paper is not ready (`EXAM_SCORE_MISMATCH`, ...). */
  publish: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...examKeys.all, "publish"],
      mutationFn: ({ id }: { id: string }) =>
        unwrap(
          api.POST("/api/admin/exams/{id}/publish", {
            params: { path: { id } },
          }),
        ) as Promise<Exam>,
    }),

  /** Retires a paper; there is no delete. Refused with `EXAM_ALREADY_ARCHIVED`. */
  archive: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...examKeys.all, "archive"],
      mutationFn: ({ id }: { id: string }) =>
        unwrap(
          api.POST("/api/admin/exams/{id}/archive", {
            params: { path: { id } },
          }),
        ) as Promise<Exam>,
    }),

  /** Archived back to published if it had been, to draft otherwise. Refused with `EXAM_NOT_ARCHIVED`. */
  restore: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...examKeys.all, "restore"],
      mutationFn: ({ id }: { id: string }) =>
        unwrap(
          api.POST("/api/admin/exams/{id}/restore", {
            params: { path: { id } },
          }),
        ) as Promise<Exam>,
    }),

  /**
   * Publishes a new version of the TOEIC table from `effectiveFrom`, and
   * settles to every row of every table, so a screen can put it in the cache as
   * the new list. Administrators only. Refused with `SCORE_TABLE_EXISTS` when
   * that date has a table already and `TOEIC_CONVERSION_INVALID` when the rows
   * do not cover 0-100 answers per skill.
   */
  configureToeicScores: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...examKeys.all, "configure-toeic-scores"],
      mutationFn: ({
        effectiveFrom,
        sourceReference,
        rows,
      }: ConfigureToeicScoresInput) =>
        unwrap(
          api.POST("/api/admin/exam-score-conversions/toeic", {
            body: {
              effectiveFrom,
              sourceReference,
              rows: rows as Schemas["com.englow3.exam.dto.request.ConfigureToeicScoresRequest.Row"][],
            },
          }),
        ) as Promise<ScoreConversion[]>,
    }),

  /**
   * The same as `configureToeicScores`, from a spreadsheet. Refused with
   * `TOEIC_FILE_INVALID` when a row cannot be read (the message names the
   * rows), then as `configureToeicScores` is.
   */
  importToeicScores: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...examKeys.all, "import-toeic-scores"],
      mutationFn: ({
        effectiveFrom,
        sourceReference,
        file,
        filename,
      }: ImportToeicScoresInput) =>
        unwrap(
          api.POST("/api/admin/exam-score-conversions/toeic/import", {
            params: { query: { effectiveFrom, sourceReference } },
            ...filePart(file, filename),
          }),
        ) as Promise<ScoreConversion[]>,
    }),

  configureIeltsScores: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...examKeys.all, "configure-ielts-scores"],
      mutationFn: ({
        effectiveFrom,
        sourceReference,
        rows,
      }: ConfigureIeltsScoresInput) =>
        unwrap(
          api.POST("/api/admin/exam-score-conversions/ielts", {
            body: {
              effectiveFrom,
              sourceReference,
              rows: rows as Schemas["com.englow3.exam.dto.request.ConfigureIeltsScoresRequest.Row"][],
            },
          }),
        ) as Promise<ScoreConversion[]>,
    }),

  /**
   * The same as `configureIeltsScores`, from a spreadsheet. Refused with
   * `IELTS_FILE_INVALID` when a row cannot be read (the message names the
   * rows), then as `configureIeltsScores` is.
   */
  importIeltsScores: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...examKeys.all, "import-ielts-scores"],
      mutationFn: ({
        effectiveFrom,
        sourceReference,
        file,
        filename,
      }: ImportIeltsScoresInput) =>
        unwrap(
          api.POST("/api/admin/exam-score-conversions/ielts/import", {
            params: { query: { effectiveFrom, sourceReference } },
            ...filePart(file, filename),
          }),
        ) as Promise<ScoreConversion[]>,
    }),
};
