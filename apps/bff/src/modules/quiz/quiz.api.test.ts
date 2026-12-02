import { describe, expect, it, vi } from "vitest";

import { QuizApi } from "./quiz.api.js";
import type { BackendClient } from "../../shared/http/backendClient.js";

describe("QuizApi summary and attempt history", () => {
  it("requests safe quiz metadata with an encoded id", async () => {
    const get = vi.fn().mockResolvedValue({ id: "quiz/id" });
    const api = new QuizApi({ get } as unknown as BackendClient);

    await api.getQuizSummary("quiz/id");

    expect(get).toHaveBeenCalledWith("/api/quizzes/quiz%2Fid");
  });

  it("requests one page of scored history for the quiz", async () => {
    const get = vi.fn().mockResolvedValue({ items: [], page: 2, size: 10 });
    const api = new QuizApi({ get } as unknown as BackendClient);

    await api.getQuizAttemptHistory("quiz-1", 2, 10);

    expect(get).toHaveBeenCalledWith(
      "/api/quizzes/quiz-1/attempts?page=2&size=10",
    );
  });
});
