import { describe, expect, it, vi } from "vitest";

import { examResolvers } from "./exam.resolvers.js";
import { makeContext } from "../../test/makeContext.js";

describe("Query.activeExamAttempt", () => {
  it.each(["FULL", "PRACTICE"] as const)(
    "looks up only the requested %s mode",
    async (mode) => {
      const activeAttempt = vi.fn().mockResolvedValue(null);
      const ctx = makeContext({ apis: { examApi: { activeAttempt } } });
      const result = await examResolvers.Query.activeExamAttempt(
        {},
        { examId: "exam", mode },
        ctx,
      );
      expect(activeAttempt).toHaveBeenCalledWith("exam", mode);
      expect(result).toBeNull();
    },
  );
});
describe("Query.adminExams", () => {
  it("fails before calling the backend when there is no token", () => {
    const searchAsAdmin = vi.fn();
    const ctx = makeContext({
      token: null,
      apis: { examApi: { searchAsAdmin } },
    });

    expect(() =>
      examResolvers.Query.adminExams({}, { page: 0, size: 20 }, ctx),
    ).toThrow("Missing or invalid access token");
    expect(searchAsAdmin).not.toHaveBeenCalled();
  });

  it("forwards the filters and pagination as given", async () => {
    const searchAsAdmin = vi.fn().mockResolvedValue({ items: [] });
    const ctx = makeContext({ apis: { examApi: { searchAsAdmin } } });

    await examResolvers.Query.adminExams(
      {},
      { status: "DRAFT", examType: "MOCK", title: "toeic", page: 2, size: 50 },
      ctx,
    );

    expect(searchAsAdmin).toHaveBeenCalledWith({
      status: "DRAFT",
      examType: "MOCK",
      title: "toeic",
      page: 2,
      size: 50,
    });
  });

  it("caps the page size so a client cannot ask for the whole table", async () => {
    const searchAsAdmin = vi.fn().mockResolvedValue({ items: [] });
    const ctx = makeContext({ apis: { examApi: { searchAsAdmin } } });

    await examResolvers.Query.adminExams({}, { page: 0, size: 5000 }, ctx);

    expect(searchAsAdmin).toHaveBeenCalledWith({ page: 0, size: 100 });
  });
});

describe("Mutation.publishExam", () => {
  it("fails before calling the backend when there is no token", () => {
    const publishAsAdmin = vi.fn();
    const ctx = makeContext({
      token: null,
      apis: { examApi: { publishAsAdmin } },
    });

    expect(() =>
      examResolvers.Mutation.publishExam({}, { id: "exam-1" }, ctx),
    ).toThrow("Missing or invalid access token");
    expect(publishAsAdmin).not.toHaveBeenCalled();
  });

  it("forwards the id to the backend", async () => {
    const publishAsAdmin = vi.fn().mockResolvedValue({ id: "exam-1" });
    const ctx = makeContext({ apis: { examApi: { publishAsAdmin } } });

    await examResolvers.Mutation.publishExam({}, { id: "exam-1" }, ctx);

    expect(publishAsAdmin).toHaveBeenCalledWith("exam-1");
  });
});

describe("Mutation.archiveExam", () => {
  it("fails before calling the backend when there is no token", () => {
    const archiveAsAdmin = vi.fn();
    const ctx = makeContext({
      token: null,
      apis: { examApi: { archiveAsAdmin } },
    });

    expect(() =>
      examResolvers.Mutation.archiveExam({}, { id: "exam-1" }, ctx),
    ).toThrow("Missing or invalid access token");
    expect(archiveAsAdmin).not.toHaveBeenCalled();
  });

  it("forwards the id to the backend", async () => {
    const archiveAsAdmin = vi.fn().mockResolvedValue({ id: "exam-1" });
    const ctx = makeContext({ apis: { examApi: { archiveAsAdmin } } });

    await examResolvers.Mutation.archiveExam({}, { id: "exam-1" }, ctx);

    expect(archiveAsAdmin).toHaveBeenCalledWith("exam-1");
  });
});

describe("Query.exams", () => {
  it("fails before calling the backend when there is no token", async () => {
    const searchAsLearner = vi.fn();
    const ctx = makeContext({
      token: null,
      apis: { examApi: { searchAsLearner } },
    });

    await expect(
      examResolvers.Query.exams(
        {},
        { page: 0, size: 20, sortBy: "NEWEST" },
        ctx,
      ),
    ).rejects.toThrow("Missing or invalid access token");
    expect(searchAsLearner).not.toHaveBeenCalled();
  });

  /**
   * The per-learner figures used to be invented here - null and NOT_STARTED for
   * everyone. They come from the backend now, so this asserts the page is
   * passed through rather than rewritten.
   */
  it("forwards filters and passes the learner's own figures through untouched", async () => {
    const searchAsLearner = vi.fn().mockResolvedValue({
      items: [
        {
          id: "exam-1",
          title: "Test 1",
          bestScorePercentage: 82.5,
          attemptStatus: "COMPLETED",
        },
      ],
      page: 0,
      size: 20,
      totalItems: 1,
      totalPages: 1,
    });
    const ctx = makeContext({ apis: { examApi: { searchAsLearner } } });

    const res = await examResolvers.Query.exams(
      {},
      {
        certificateType: "TOEIC",
        targetLevel: "B1",
        sortBy: "LEVEL_DESC",
        page: 0,
        size: 20,
      },
      ctx,
    );

    // sortBy goes to the backend, which orders the whole catalogue before cutting the page.
    expect(searchAsLearner).toHaveBeenCalledWith({
      certificateType: "TOEIC",
      targetLevel: "B1",
      sortBy: "LEVEL_DESC",
      page: 0,
      size: 20,
    });
    expect(res.items[0]).toEqual({
      id: "exam-1",
      title: "Test 1",
      bestScorePercentage: 82.5,
      attemptStatus: "COMPLETED",
    });
  });
});

describe("Query.exam", () => {
  it("fails before calling the backend when there is no token", () => {
    const getByIdAsLearner = vi.fn();
    const ctx = makeContext({
      token: null,
      apis: { examApi: { getByIdAsLearner } },
    });

    expect(() => examResolvers.Query.exam({}, { id: "exam-1" }, ctx)).toThrow(
      "Missing or invalid access token",
    );
    expect(getByIdAsLearner).not.toHaveBeenCalled();
  });

  it("forwards id to getByIdAsLearner", async () => {
    const getByIdAsLearner = vi
      .fn()
      .mockResolvedValue({ id: "exam-1", title: "Detail" });
    const ctx = makeContext({ apis: { examApi: { getByIdAsLearner } } });

    const res = await examResolvers.Query.exam({}, { id: "exam-1" }, ctx);

    expect(getByIdAsLearner).toHaveBeenCalledWith("exam-1");
    expect(res).toEqual({ id: "exam-1", title: "Detail" });
  });
});

describe("Query.attemptPaper", () => {
  it("fails before calling the backend when there is no token", () => {
    const getAttemptPaper = vi.fn();
    const ctx = makeContext({
      token: null,
      apis: { examApi: { getAttemptPaper } },
    });

    expect(() =>
      examResolvers.Query.attemptPaper({}, { attemptId: "attempt-1" }, ctx),
    ).toThrow("Missing or invalid access token");
    expect(getAttemptPaper).not.toHaveBeenCalled();
  });

  it("reads the paper by attempt id, never by exam id", async () => {
    const getAttemptPaper = vi
      .fn()
      .mockResolvedValue({ id: "exam-1", sections: [] });
    const ctx = makeContext({ apis: { examApi: { getAttemptPaper } } });

    const res = await examResolvers.Query.attemptPaper(
      {},
      { attemptId: "attempt-1" },
      ctx,
    );

    expect(getAttemptPaper).toHaveBeenCalledWith("attempt-1");
    expect(res).toEqual({ id: "exam-1", sections: [] });
  });
});

describe("Mutation.startExamAttempt", () => {
  it("fails before calling the backend when there is no token", () => {
    const startAttempt = vi.fn();
    const ctx = makeContext({
      token: null,
      apis: { examApi: { startAttempt } },
    });

    expect(() =>
      examResolvers.Mutation.startExamAttempt({}, { examId: "exam-1" }, ctx),
    ).toThrow("Missing or invalid access token");
    expect(startAttempt).not.toHaveBeenCalled();
  });

  it("passes the resumed attempt through rather than starting a second one", async () => {
    const startAttempt = vi
      .fn()
      .mockResolvedValue({ id: "attempt-1", resumed: true });
    const ctx = makeContext({ apis: { examApi: { startAttempt } } });

    const res = await examResolvers.Mutation.startExamAttempt(
      {},
      { examId: "exam-1" },
      ctx,
    );

    expect(startAttempt).toHaveBeenCalledTimes(1);
    expect(startAttempt).toHaveBeenCalledWith("exam-1", undefined);
    expect(res).toEqual({ id: "attempt-1", resumed: true });
  });

  it("forwards a practice request as the backend body, dropping unset fields", async () => {
    const startAttempt = vi
      .fn()
      .mockResolvedValue({ id: "attempt-2", mode: "PRACTICE" });
    const ctx = makeContext({ apis: { examApi: { startAttempt } } });

    await examResolvers.Mutation.startExamAttempt(
      {},
      {
        examId: "exam-1",
        input: {
          mode: "PRACTICE",
          partIds: ["part-1", "part-5"],
          timeLimitMinutes: null,
          onOpen: "REPLACE",
        },
      },
      ctx,
    );

    expect(startAttempt).toHaveBeenCalledWith("exam-1", {
      mode: "PRACTICE",
      partIds: ["part-1", "part-5"],
      timeLimitMinutes: undefined,
      onOpen: "REPLACE",
    });
  });
});

describe("Query.examOutline", () => {
  it("reads the outline for the exam asked about", async () => {
    const getOutline = vi
      .fn()
      .mockResolvedValue({ examId: "exam-1", sections: [] });
    const ctx = makeContext({ apis: { examApi: { getOutline } } });

    const res = await examResolvers.Query.examOutline(
      {},
      { examId: "exam-1" },
      ctx,
    );

    expect(getOutline).toHaveBeenCalledWith("exam-1");
    expect(res).toEqual({ examId: "exam-1", sections: [] });
  });
});

describe("Mutation.submitExamAttempt", () => {
  it("forwards the answers untouched - scoring is the backend's call", async () => {
    const submitAttempt = vi
      .fn()
      .mockResolvedValue({ id: "attempt-1", status: "SCORED" });
    const ctx = makeContext({ apis: { examApi: { submitAttempt } } });
    const answers = [{ questionId: "q-1", selectedOptionIds: ["o-1"] }];

    const res = await examResolvers.Mutation.submitExamAttempt(
      {},
      { attemptId: "attempt-1", answers },
      ctx,
    );

    expect(submitAttempt).toHaveBeenCalledWith("attempt-1", answers);
    expect(res).toEqual({ id: "attempt-1", status: "SCORED" });
  });
});

describe("typed answers", () => {
  /** GraphQL gives an omitted textAnswer as null; the backend must not see one on a choice question. */
  it("leaves textAnswer out of the body when it was not given", async () => {
    const submitAttempt = vi.fn().mockResolvedValue({ id: "a" });
    const ctx = makeContext({ apis: { examApi: { submitAttempt } } });

    await examResolvers.Mutation.submitExamAttempt(
      {},
      {
        attemptId: "a",
        answers: [
          { questionId: "q-1", selectedOptionIds: ["o-1"], textAnswer: null },
          { questionId: "q-2", selectedOptionIds: [], textAnswer: "museum" },
        ],
      },
      ctx,
    );

    const sent = submitAttempt.mock.calls[0][1];
    expect(sent[0]).not.toHaveProperty("textAnswer", null);
    expect(sent[0].textAnswer).toBeUndefined();
    expect(sent[1].textAnswer).toBe("museum");
  });
});

describe("Mutation.rejectExam", () => {
  it("fails before calling the backend when there is no token", () => {
    const rejectAsAdmin = vi.fn();
    const ctx = makeContext({
      token: null,
      apis: { examApi: { rejectAsAdmin } },
    });

    expect(() =>
      examResolvers.Mutation.rejectExam({}, { id: "e-1", note: "no" }, ctx),
    ).toThrow("Missing or invalid access token");
    expect(rejectAsAdmin).not.toHaveBeenCalled();
  });

  /**
   * The rule that a rejection must say why lives in the backend entity. Trimming
   * or defaulting the note here would hide a blank one from the only check that
   * enforces it.
   */
  it("forwards a blank note rather than short-circuiting it", async () => {
    const rejectAsAdmin = vi.fn().mockResolvedValue({ status: "REJECTED" });
    const ctx = makeContext({ apis: { examApi: { rejectAsAdmin } } });

    await examResolvers.Mutation.rejectExam(
      {},
      { id: "e-1", note: "   " },
      ctx,
    );

    expect(rejectAsAdmin).toHaveBeenCalledWith("e-1", "   ");
  });
});

describe("Mutation.submitExamForReview", () => {
  it("fails before calling the backend when there is no token", () => {
    const submitForReviewAsAdmin = vi.fn();
    const ctx = makeContext({
      token: null,
      apis: { examApi: { submitForReviewAsAdmin } },
    });

    expect(() =>
      examResolvers.Mutation.submitExamForReview({}, { id: "e-1" }, ctx),
    ).toThrow("Missing or invalid access token");
    expect(submitForReviewAsAdmin).not.toHaveBeenCalled();
  });

  it("asks the backend to move the paper into the queue", async () => {
    const submitForReviewAsAdmin = vi
      .fn()
      .mockResolvedValue({ status: "PENDING_REVIEW" });
    const ctx = makeContext({ apis: { examApi: { submitForReviewAsAdmin } } });

    await examResolvers.Mutation.submitExamForReview({}, { id: "e-1" }, ctx);

    expect(submitForReviewAsAdmin).toHaveBeenCalledWith("e-1");
  });
});

describe("Mutation.heartbeatExamAttempt", () => {
  it("reports the sitting as seen and returns whether it is still open", async () => {
    const heartbeat = vi.fn().mockResolvedValue(true);
    const ctx = makeContext({ apis: { examApi: { heartbeat } } });

    const open = await examResolvers.Mutation.heartbeatExamAttempt(
      {},
      { attemptId: "attempt-1" },
      ctx,
    );

    expect(heartbeat).toHaveBeenCalledWith("attempt-1");
    expect(open).toBe(true);
  });

  it("needs a signed-in caller", () => {
    const heartbeat = vi.fn();
    const ctx = makeContext({ token: null, apis: { examApi: { heartbeat } } });

    expect(() =>
      examResolvers.Mutation.heartbeatExamAttempt(
        {},
        { attemptId: "attempt-1" },
        ctx,
      ),
    ).toThrow();
    expect(heartbeat).not.toHaveBeenCalled();
  });
});

describe("versionNumber", () => {
  // The backend stopped sending it; installed app builds still select it.
  it.each(["ExamListItem", "Exam", "ExamPaper"] as const)(
    "answers 1 on %s without asking the backend",
    (type) => {
      expect(examResolvers[type].versionNumber()).toBe(1);
    },
  );
});
