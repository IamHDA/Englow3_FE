import { QueryClient, type MutationOptions } from "@tanstack/react-query";
import { describe, expect, it, vi } from "vitest";

import { createApiClient } from "./client";
import { ApiError } from "./error";
import {
  ExamAttemptMode,
  ExamSortBy,
  ExamType,
  OpenAttemptChoice,
  examKeys,
  examMutations,
  examQueries,
} from "./exam";

type Responder = (request: Request) => Response | Promise<Response>;

function setup(respond: Responder = () => Response.json({ ok: true })) {
  const fetchMock = vi.fn<(request: Request) => Promise<Response>>(
    async (request) => respond(request),
  );
  const api = createApiClient({ baseUrl: "http://api.test", fetch: fetchMock });
  const client = new QueryClient();
  const sent = (call = 0) => {
    const request = fetchMock.mock.calls[call]?.[0];
    if (!request) throw new Error(`no request #${call}`);
    return request;
  };
  const paths = () =>
    fetchMock.mock.calls.map(([request]) => new URL(request.url).pathname);
  const params = (call = 0) =>
    Object.fromEntries(new URL(sent(call).url).searchParams);
  const text = async (call = 0) => sent(call).clone().text();
  const body = async (call = 0) => JSON.parse(await text(call));
  return { api, client, sent, paths, params, text, body };
}

type Context = ReturnType<typeof setup>;

/** Runs a mutation the way `useMutation` would, without React. */
function run<Data, Variables>(
  context: Context,
  options: MutationOptions<Data, Error, Variables>,
  variables: Variables,
) {
  return context.client
    .getMutationCache()
    .build(context.client, options)
    .execute(variables);
}

const refuse = (status: number, code?: string) =>
  Response.json(code ? { code } : {}, { status });

const ATTEMPT = "11111111-1111-4111-8111-111111111111";
const EXAM = "22222222-2222-4222-8222-222222222222";
const PAGE = { items: [], page: 0, size: 20, totalItems: 0, totalPages: 0 };

describe("the learner's catalogue", () => {
  it("asks for the first 20, newest first, and sends no filter that is not set", async () => {
    const context = setup(() => Response.json(PAGE));

    await context.client.fetchQuery(examQueries.library(context.api));

    expect(context.paths()).toEqual(["/api/exams"]);
    expect(context.params()).toEqual({
      sortBy: "NEWEST",
      page: "0",
      size: "20",
    });
  });

  it("sends the filters it is given and leaves out a null one and an empty one", async () => {
    const context = setup(() => Response.json(PAGE));

    await context.client.fetchQuery(
      examQueries.library(context.api, {
        examType: ExamType.MOCK,
        certificateType: "IELTS",
        certificateVariant: null,
        targetLevel: "B2",
        title: "",
        sortBy: ExamSortBy.LEVEL_DESC,
        page: 2,
        size: 8,
      }),
    );

    expect(context.params()).toEqual({
      examType: "MOCK",
      certificateType: "IELTS",
      targetLevel: "B2",
      sortBy: "LEVEL_DESC",
      page: "2",
      size: "8",
    });
  });

  it("caps a page at 100 as the BFF did", async () => {
    const context = setup(() => Response.json(PAGE));

    await context.client.fetchQuery(
      examQueries.library(context.api, { size: 5000 }),
    );

    expect(context.params().size).toBe("100");
  });

  it("keys a read by what is sent, so the defaults and an explicit default are one read", () => {
    expect(examKeys.library({})).toEqual(
      examKeys.library({ sortBy: "NEWEST", page: 0, size: 20, title: "" }),
    );
    expect(examKeys.library({ page: 1 })).not.toEqual(examKeys.library({}));
    expect(examKeys.library({ page: 1 }).slice(0, 2)).toEqual(
      examKeys.libraries(),
    );
  });

  it("reads a paper's summary and its outline by id", async () => {
    const context = setup();

    await context.client.fetchQuery(examQueries.detail(context.api, EXAM));
    await context.client.fetchQuery(examQueries.outline(context.api, EXAM));

    expect(context.paths()).toEqual([
      `/api/exams/${EXAM}`,
      `/api/exams/${EXAM}/outline`,
    ]);
  });

  it("surfaces a missing placement paper as a refusal the caller can read", async () => {
    const context = setup(() => refuse(404, "NOT_FOUND"));

    const failure = await context.client
      .fetchQuery(examQueries.placement(context.api))
      .catch((error: unknown) => error);

    expect(failure).toBeInstanceOf(ApiError);
    expect(failure).toMatchObject({
      kind: "NOT_FOUND",
      code: "NOT_FOUND",
    });
  });
});

describe("an attempt's reads", () => {
  it("reads the paper, the draft and the result of an attempt", async () => {
    const context = setup();

    await context.client.fetchQuery(examQueries.paper(context.api, ATTEMPT));
    await context.client.fetchQuery(examQueries.draft(context.api, ATTEMPT));
    await context.client.fetchQuery(examQueries.result(context.api, ATTEMPT));
    await context.client.fetchQuery(examQueries.sections(context.api, ATTEMPT));

    expect(context.paths()).toEqual([
      `/api/exam-attempts/${ATTEMPT}/paper`,
      `/api/exam-attempts/${ATTEMPT}/draft`,
      `/api/exam-attempts/${ATTEMPT}/result`,
      `/api/exam-attempts/${ATTEMPT}/sections`,
    ]);
  });

  it("lists the learner's sittings from the first page of 20", async () => {
    const context = setup(() => Response.json(PAGE));

    await context.client.fetchQuery(examQueries.attemptList(context.api));
    await context.client.fetchQuery(
      examQueries.attemptList(context.api, { page: 3, size: 500 }),
    );

    expect(context.params(0)).toEqual({ page: "0", size: "20" });
    expect(context.params(1)).toEqual({ page: "3", size: "100" });
  });

  it("answers with the attempt that is open, or null when none is", async () => {
    const open = { id: ATTEMPT };
    const context = setup((request) =>
      new URL(request.url).searchParams.get("mode") === "PRACTICE"
        ? Response.json([open])
        : Response.json([]),
    );

    await expect(
      context.client.fetchQuery(
        examQueries.activeAttempt(context.api, EXAM, ExamAttemptMode.PRACTICE),
      ),
    ).resolves.toEqual(open);
    await expect(
      context.client.fetchQuery(
        examQueries.activeAttempt(context.api, EXAM, ExamAttemptMode.FULL),
      ),
    ).resolves.toBeNull();
    expect(context.paths()).toEqual([
      `/api/exams/${EXAM}/active-attempts`,
      `/api/exams/${EXAM}/active-attempts`,
    ]);
  });
});

describe("the administrators' catalogue", () => {
  it("asks for the first 20 and sends only the filters that are set", async () => {
    const context = setup(() => Response.json(PAGE));

    await context.client.fetchQuery(examQueries.adminList(context.api));
    await context.client.fetchQuery(
      examQueries.adminList(context.api, {
        status: "PENDING_REVIEW",
        examType: null,
        title: "ielts",
        page: 1,
      }),
    );

    expect(context.paths()).toEqual(["/api/admin/exams", "/api/admin/exams"]);
    expect(context.params(0)).toEqual({ page: "0", size: "20" });
    expect(context.params(1)).toEqual({
      status: "PENDING_REVIEW",
      title: "ielts",
      page: "1",
      size: "20",
    });
  });
});

describe("starting an attempt", () => {
  it("sends no body to open a full attempt, and says what it is given otherwise", async () => {
    const context = setup();

    await run(context, examMutations.startAttempt(context.api), {
      examId: EXAM,
    });
    await run(context, examMutations.startAttempt(context.api), {
      examId: EXAM,
      input: {
        mode: ExamAttemptMode.PRACTICE,
        partIds: ["p1"],
        timeLimitMinutes: null,
        onOpen: OpenAttemptChoice.REPLACE,
      },
    });

    expect(context.sent(0).method).toBe("POST");
    expect(context.paths()).toEqual([
      `/api/exams/${EXAM}/attempts`,
      `/api/exams/${EXAM}/attempts`,
    ]);
    expect(await context.text(0)).toBe("");
    expect(await context.body(1)).toEqual({
      mode: "PRACTICE",
      partIds: ["p1"],
      onOpen: "REPLACE",
    });
  });

  it("is refused with the code that tells the learner another attempt is open", async () => {
    const context = setup(() => refuse(409, "ATTEMPT_IN_PROGRESS"));

    const failure = await run(
      context,
      examMutations.startAttempt(context.api),
      {
        examId: EXAM,
      },
    ).catch((error: unknown) => error);

    expect(failure).toMatchObject({
      kind: "CONFLICT",
      code: "ATTEMPT_IN_PROGRESS",
    });
  });
});

describe("answers", () => {
  const answers = [
    { questionId: "q1", selectedOptionIds: ["a"], textAnswer: null },
    { questionId: "q2", selectedOptionIds: [], textAnswer: "went" },
    {
      questionId: "q3",
      selectedOptionIds: [],
      audioUploadId: "u1",
    },
  ];
  const sent = [
    { questionId: "q1", selectedOptionIds: ["a"] },
    { questionId: "q2", selectedOptionIds: [], textAnswer: "went" },
    { questionId: "q3", selectedOptionIds: [], audioUploadId: "u1" },
  ];

  it("leaves a null text answer out of a draft, as the BFF did", async () => {
    const context = setup();

    await run(context, examMutations.saveDraft(context.api), {
      attemptId: ATTEMPT,
      version: 4,
      answers,
    });

    expect(context.sent().method).toBe("PUT");
    expect(context.paths()).toEqual([`/api/exam-attempts/${ATTEMPT}/draft`]);
    expect(await context.body()).toEqual({ version: 4, answers: sent });
  });

  it("hands the same answers in for scoring", async () => {
    const context = setup();

    await run(context, examMutations.submitAttempt(context.api), {
      attemptId: ATTEMPT,
      answers,
    });

    expect(context.paths()).toEqual([`/api/exam-attempts/${ATTEMPT}/submit`]);
    expect(await context.body()).toEqual({ answers: sent });
  });

  it("is refused with the code that says the attempt is already over", async () => {
    const context = setup(() => refuse(409, "ATTEMPT_ALREADY_FINALIZED"));

    const failure = await run(
      context,
      examMutations.submitAttempt(context.api),
      {
        attemptId: ATTEMPT,
        answers: [],
      },
    ).catch((error: unknown) => error);

    expect(failure).toMatchObject({ code: "ATTEMPT_ALREADY_FINALIZED" });
  });

  it("reports whether the sitting is still open", async () => {
    const context = setup((request) =>
      Response.json({ open: new URL(request.url).pathname.includes(ATTEMPT) }),
    );

    await expect(
      run(context, examMutations.heartbeat(context.api), {
        attemptId: ATTEMPT,
      }),
    ).resolves.toBe(true);
    await expect(
      run(context, examMutations.heartbeat(context.api), {
        attemptId: "33333333-3333-4333-8333-333333333333",
      }),
    ).resolves.toBe(false);
    expect(context.sent().method).toBe("POST");
    expect(context.paths()[0]).toBe(`/api/exam-attempts/${ATTEMPT}/heartbeat`);
  });
});

describe("sitting an attempt a section at a time", () => {
  it("opens, hands in and skips a section by its name", async () => {
    const context = setup();

    await run(context, examMutations.openSection(context.api), {
      attemptId: ATTEMPT,
      section: "LISTENING",
    });
    await run(context, examMutations.submitSection(context.api), {
      attemptId: ATTEMPT,
      section: "READING",
      answers: [{ questionId: "q1", selectedOptionIds: ["a"] }],
    });
    await run(context, examMutations.skipSection(context.api), {
      attemptId: ATTEMPT,
      section: "SPEAKING",
    });

    expect(context.paths()).toEqual([
      `/api/exam-attempts/${ATTEMPT}/sections/LISTENING/open`,
      `/api/exam-attempts/${ATTEMPT}/sections/READING/submit`,
      `/api/exam-attempts/${ATTEMPT}/sections/SPEAKING/skip`,
    ]);
    expect(context.sent(0).method).toBe("POST");
    expect(await context.text(0)).toBe("");
    expect(await context.body(1)).toEqual({
      answers: [{ questionId: "q1", selectedOptionIds: ["a"] }],
    });
  });

  it("saves a section's draft against the revision the writer last saw", async () => {
    const context = setup();

    await run(context, examMutations.saveSectionDraft(context.api), {
      attemptId: ATTEMPT,
      section: "WRITING",
      version: 7,
      answers: [{ questionId: "q1", selectedOptionIds: [], textAnswer: "Hi" }],
    });

    expect(context.sent().method).toBe("PUT");
    expect(context.paths()).toEqual([
      `/api/exam-attempts/${ATTEMPT}/sections/WRITING/draft`,
    ]);
    expect(await context.body()).toEqual({
      version: 7,
      answers: [{ questionId: "q1", selectedOptionIds: [], textAnswer: "Hi" }],
    });
  });

  it("surfaces the codes the screen words: a draft changed elsewhere, a day's marking used up", async () => {
    const changed = setup(() => refuse(409, "CONTENT_CHANGED"));
    const limited = setup(() => refuse(429, "GRADING_DAILY_LIMIT_REACHED"));

    await expect(
      run(changed, examMutations.saveSectionDraft(changed.api), {
        attemptId: ATTEMPT,
        section: "WRITING",
        version: 1,
        answers: [],
      }),
    ).rejects.toMatchObject({ code: "CONTENT_CHANGED" });
    await expect(
      run(limited, examMutations.openSection(limited.api), {
        attemptId: ATTEMPT,
        section: "SPEAKING",
      }),
    ).rejects.toMatchObject({
      kind: "TOO_MANY_REQUESTS",
      code: "GRADING_DAILY_LIMIT_REACHED",
    });
  });

  it("asks for a recording's address with its size, then seals it once uploaded", async () => {
    const context = setup();

    await run(context, examMutations.recordingTicket(context.api), {
      attemptId: ATTEMPT,
      questionId: "q1",
      contentLength: 2048,
    });
    await run(context, examMutations.sealRecording(context.api), {
      attemptId: ATTEMPT,
      uploadId: "u1",
    });

    expect(context.paths()).toEqual([
      `/api/exam-attempts/${ATTEMPT}/recordings`,
      `/api/exam-attempts/${ATTEMPT}/recordings/u1/seal`,
    ]);
    expect(await context.body(0)).toEqual({
      questionId: "q1",
      contentLength: 2048,
    });
    expect(context.sent(1).method).toBe("POST");
  });
});

describe("an administrator's changes to a paper", () => {
  it.each([
    ["publish", "publish"],
    ["archive", "archive"],
    ["restore", "restore"],
    ["submitForReview", "submit-for-review"],
    ["approve", "approve"],
  ] as const)("%s posts to the paper's %s", async (name, segment) => {
    const context = setup();

    await run(context, examMutations[name](context.api), { id: EXAM });

    expect(context.sent().method).toBe("POST");
    expect(context.paths()).toEqual([`/api/admin/exams/${EXAM}/${segment}`]);
  });

  it("sends a rejection's note as it stands, blank or not", async () => {
    const context = setup();

    await run(context, examMutations.reject(context.api), {
      id: EXAM,
      note: "  ",
    });

    expect(context.paths()).toEqual([`/api/admin/exams/${EXAM}/reject`]);
    expect(await context.body()).toEqual({ note: "  " });
  });

  it("surfaces why a paper was refused", async () => {
    const context = setup(() => refuse(409, "EXAM_SCORE_MISMATCH"));

    await expect(
      run(context, examMutations.publish(context.api), { id: EXAM }),
    ).rejects.toMatchObject({ code: "EXAM_SCORE_MISMATCH" });
  });
});

describe("the TOEIC score conversions", () => {
  const ROW = {
    id: 1,
    sectionType: "LISTENING",
    rawScoreFrom: 0,
    rawScoreTo: 5,
    convertedScore: 5,
    effectiveFrom: "2026-01-01",
    sourceReference: "ETS 2026",
  };

  it("reads every version of the table", async () => {
    const context = setup(() => Response.json([ROW]));

    await expect(
      context.client.fetchQuery(examQueries.scoreConversions(context.api)),
    ).resolves.toEqual([ROW]);

    expect(context.sent().method).toBe("GET");
    expect(context.paths()).toEqual([
      "/api/admin/exam-score-conversions/toeic",
    ]);
  });

  it("keys the read under the exam module", () => {
    expect(examKeys.scoreConversions().slice(0, 1)).toEqual(examKeys.all);
  });

  it("publishes a table with the rows exactly as they were typed, and settles to every row", async () => {
    const context = setup(() => Response.json([ROW]));
    const rows = [{ sectionType: "LISTENING", rawScoreFrom: 0, extra: true }];

    await expect(
      run(context, examMutations.configureToeicScores(context.api), {
        effectiveFrom: "2026-02-01",
        sourceReference: "ETS 2026",
        rows,
      }),
    ).resolves.toEqual([ROW]);

    expect(context.sent().method).toBe("POST");
    expect(context.paths()).toEqual([
      "/api/admin/exam-score-conversions/toeic",
    ]);
    expect(await context.body()).toEqual({
      effectiveFrom: "2026-02-01",
      sourceReference: "ETS 2026",
      rows,
    });
  });

  it.each(["SCORE_TABLE_EXISTS", "TOEIC_CONVERSION_INVALID"])(
    "surfaces %s, which the screen answers in its own words",
    async (code) => {
      const context = setup(() => refuse(409, code));

      await expect(
        run(context, examMutations.configureToeicScores(context.api), {
          effectiveFrom: "2026-02-01",
          sourceReference: "x",
          rows: [],
        }),
      ).rejects.toMatchObject({ code });
    },
  );

  it("uploads a spreadsheet as the file part, with the date and source in the query", async () => {
    const context = setup(() => Response.json([ROW]));
    const bytes = new TextEncoder().encode("sectionType,rawScoreFrom\n");

    await expect(
      run(context, examMutations.importToeicScores(context.api), {
        effectiveFrom: "2026-02-01",
        sourceReference: "ETS 2026",
        file: { contentType: "text/csv", bytes },
        filename: "toeic.csv",
      }),
    ).resolves.toEqual([ROW]);

    expect(context.sent().method).toBe("POST");
    expect(context.paths()).toEqual([
      "/api/admin/exam-score-conversions/toeic/import",
    ]);
    expect(context.params()).toEqual({
      effectiveFrom: "2026-02-01",
      sourceReference: "ETS 2026",
    });
    expect(context.sent().headers.get("content-type")).toMatch(
      /^multipart\/form-data; boundary=/,
    );
    expect(await context.text()).toContain('name="file"; filename="toeic.csv"');
    expect(await context.text()).toContain("sectionType,rawScoreFrom");
  });

  it("fails with FORBIDDEN for anyone who is not an administrator", async () => {
    const context = setup(() => refuse(403, "ACCESS_DENIED"));

    await expect(
      context.client.fetchQuery(examQueries.scoreConversions(context.api)),
    ).rejects.toMatchObject({ kind: "FORBIDDEN" });
  });
});
