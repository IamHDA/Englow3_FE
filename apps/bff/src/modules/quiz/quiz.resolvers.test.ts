import { describe, expect, it, vi } from "vitest";

import { quizResolvers } from "./quiz.resolvers.js";
import { makeContext } from "../../test/makeContext.js";

describe("Query.quizzes", () => {
  it("caps the page size so a client cannot ask for the whole table", async () => {
    const searchQuizzes = vi.fn().mockResolvedValue({ items: [] });
    const ctx = makeContext({ apis: { quizApi: { searchQuizzes } } });

    await quizResolvers.Query.quizzes({}, { page: 0, size: 5000 }, ctx);

    expect(searchQuizzes).toHaveBeenCalledWith({ page: 0, size: 100 });
  });
});

describe("Query.quizSummary", () => {
  it("requires authentication before reading a published summary", () => {
    const getQuizSummary = vi.fn();
    const ctx = makeContext({
      token: null,
      apis: { quizApi: { getQuizSummary } },
    });

    expect(() =>
      quizResolvers.Query.quizSummary({}, { id: "quiz-1" }, ctx),
    ).toThrow("Missing or invalid access token");
    expect(getQuizSummary).not.toHaveBeenCalled();
  });

  it("passes the quiz id through unchanged", async () => {
    const summary = { id: "quiz-1", title: "Review" };
    const getQuizSummary = vi.fn().mockResolvedValue(summary);
    const ctx = makeContext({ apis: { quizApi: { getQuizSummary } } });

    await expect(
      quizResolvers.Query.quizSummary({}, { id: "quiz-1" }, ctx),
    ).resolves.toBe(summary);
    expect(getQuizSummary).toHaveBeenCalledWith("quiz-1");
  });
});

describe("Query.quizAttemptHistory", () => {
  it("requires authentication and caps pages at 50 rows", async () => {
    const getQuizAttemptHistory = vi.fn().mockResolvedValue({ items: [] });
    const ctx = makeContext({ apis: { quizApi: { getQuizAttemptHistory } } });

    await quizResolvers.Query.quizAttemptHistory(
      {},
      { quizId: "quiz-1", page: -2, size: 500 },
      ctx,
    );

    expect(getQuizAttemptHistory).toHaveBeenCalledWith("quiz-1", 0, 50);
  });

  it("rejects a missing token before calling the backend", () => {
    const getQuizAttemptHistory = vi.fn();
    const ctx = makeContext({
      token: null,
      apis: { quizApi: { getQuizAttemptHistory } },
    });

    expect(() =>
      quizResolvers.Query.quizAttemptHistory(
        {},
        { quizId: "quiz-1", page: 0, size: 10 },
        ctx,
      ),
    ).toThrow("Missing or invalid access token");
    expect(getQuizAttemptHistory).not.toHaveBeenCalled();
  });
});

describe("Query.quizPaper", () => {
  it("fails before calling the backend when there is no token", () => {
    const getQuizPaper = vi.fn();
    const ctx = makeContext({
      token: null,
      apis: { quizApi: { getQuizPaper } },
    });

    expect(() =>
      quizResolvers.Query.quizPaper({}, { attemptId: "attempt-1" }, ctx),
    ).toThrow("Missing or invalid access token");
    expect(getQuizPaper).not.toHaveBeenCalled();
  });

  /** The shuffle is the backend's, seeded per attempt. Reordering here would deal a new puzzle on every load. */
  it("passes the question order and the shuffled halves through untouched", async () => {
    const paper = {
      questions: [
        { id: "q1", rightTexts: ["so we left", "because it rained"] },
      ],
    };
    const getQuizPaper = vi.fn().mockResolvedValue(paper);
    const ctx = makeContext({ apis: { quizApi: { getQuizPaper } } });

    const result = await quizResolvers.Query.quizPaper(
      {},
      { attemptId: "attempt-1" },
      ctx,
    );

    expect(getQuizPaper).toHaveBeenCalledWith("attempt-1");
    expect(result).toBe(paper);
  });
});

describe("Mutation.submitQuizAttempt", () => {
  it("splits the attempt id from the body the backend expects", async () => {
    const submitQuizAttempt = vi
      .fn()
      .mockResolvedValue({ id: "attempt-1", status: "SCORED" });
    const ctx = makeContext({ apis: { quizApi: { submitQuizAttempt } } });
    const answers = [{ questionId: "q1", response: "opt-b" }];

    await quizResolvers.Mutation.submitQuizAttempt(
      {},
      { attemptId: "attempt-1", answers },
      ctx,
    );

    expect(submitQuizAttempt).toHaveBeenCalledWith("attempt-1", { answers });
  });
});
