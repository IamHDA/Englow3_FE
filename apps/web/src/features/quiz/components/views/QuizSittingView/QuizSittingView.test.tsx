import { MantineProvider } from "@mantine/core";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { QuizSittingView } from "./index";

const { start, submit, reset, apollo, router, quizId } = vi.hoisted(() => ({
  start: vi.fn(),
  submit: vi.fn(),
  reset: vi.fn(),
  apollo: {
    query: vi.fn(),
    refetchQueries: vi.fn(),
    getObservableQueries: vi.fn(),
  },
  router: { replace: vi.fn(), push: vi.fn() },
  quizId: "11111111-1111-1111-1111-111111111111",
}));
const paper = {
  quizId,
  title: "Grammar",
  timeLimitSeconds: 600,
  questions: [
    {
      id: "q1",
      questionType: "MULTIPLE_CHOICE",
      title: "Choose",
      prompt: "Choose A",
      points: 1,
      options: [{ id: "a", label: "A", content: "Answer A" }],
      wordBank: [],
      scrambledWords: [],
      leftTexts: [],
      rightTexts: [],
    },
  ],
};

vi.mock("@/lib/graphql/generated/hooks", () => ({
  useQuizSummaryQuery: () => ({
    data: {
      quizSummary: {
        id: quizId,
        slug: "grammar",
        title: "Grammar",
        description: "A grammar quiz.",
        category: "GRAMMAR",
        targetLevel: "B1",
        timeLimitSeconds: 600,
        passingScorePercent: 70,
        questionCount: 1,
        bestScorePercent: null,
        attemptCount: 0,
      },
    },
    loading: false,
  }),
  useQuizAttemptHistoryQuery: () => ({
    data: {
      quizAttemptHistory: {
        items: [],
        page: 0,
        size: 10,
        totalItems: 0,
        totalPages: 0,
      },
    },
    loading: false,
  }),
  useStartQuizAttemptMutation: () => [start, { loading: false }],
  useSubmitQuizAttemptMutation: () => [submit, { loading: false, reset }],
  useQuizPaperQuery: ({
    skip,
    variables,
  }: {
    skip: boolean;
    variables: { attemptId: string };
  }) => ({
    data: skip
      ? undefined
      : { quizPaper: { ...paper, attemptId: variables.attemptId } },
    loading: false,
    refetch: vi.fn(),
  }),
}));
vi.mock("@apollo/client/react", () => ({
  useApolloClient: () => apollo,
}));
vi.mock("next/navigation", () => ({ useRouter: () => router }));
vi.mock("@/shared/hooks/useLanguage", async () => {
  const { en } = await vi.importActual<
    typeof import("@/shared/constants/translations/en")
  >("@/shared/constants/translations/en");
  return { useLanguage: () => ({ isVi: false, t: en }) };
});
vi.mock("@/shared/components/Page", () => ({
  Page: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));
vi.mock("../../blocks/MultipleChoiceQuestion", () => ({
  MultipleChoiceQuestion: ({
    selectedOptionId,
    onSelectOption,
  }: {
    selectedOptionId?: string;
    onSelectOption: (id: string) => void;
  }) => (
    <button onClick={() => onSelectOption("a")}>
      {selectedOptionId ? "Selected A" : "Choose A"}
    </button>
  ),
}));
vi.mock("../../blocks/QuizResultSummary", () => ({
  QuizResultSummary: ({ onRestart }: { onRestart: () => void }) => (
    <button onClick={onRestart}>Retake</button>
  ),
}));
vi.mock("../../blocks/QuizTimerPalette", () => ({
  QuizTimerPalette: ({
    onSubmit,
    timeRemainingSeconds,
  }: {
    onSubmit: () => void;
    timeRemainingSeconds: number;
  }) => (
    <>
      <span data-testid="time">{timeRemainingSeconds}</span>
      <button onClick={onSubmit}>Submit test</button>
    </>
  ),
}));

beforeEach(() => {
  vi.clearAllMocks();
  sessionStorage.clear();
  apollo.query.mockResolvedValue({ data: {} });
  apollo.refetchQueries.mockResolvedValue([]);
  apollo.getObservableQueries.mockReturnValue(new Map());
  start.mockResolvedValue({
    data: {
      startQuizAttempt: {
        id: "attempt",
        expiresAt: new Date(Date.now() + 600_000).toISOString(),
        resumed: false,
      },
    },
  });
  submit.mockResolvedValue({
    data: {
      submitQuizAttempt: {
        quizId: paper.quizId,
        id: "attempt",
        quizTitle: "Grammar",
        score: 1,
        maxScore: 1,
        scorePercentage: 100,
        passed: true,
        startedAt: new Date().toISOString(),
        reviews: [],
      },
    },
  });
});

function show() {
  return render(
    <MantineProvider>
      <QuizSittingView quizId={quizId} />
    </MantineProvider>,
  );
}

describe("quiz attempt UX", () => {
  it("starts with the server deadline and opens a fresh attempt on retake", async () => {
    const user = userEvent.setup();
    show();
    await user.click(screen.getByRole("button", { name: "Start" }));
    await screen.findByTestId("time");
    expect(Number(screen.getByTestId("time").textContent)).toBeGreaterThan(590);
    await user.click(screen.getByRole("button", { name: "Choose A" }));
    await user.click(screen.getByRole("button", { name: "Submit test" }));
    await user.click(await screen.findByRole("button", { name: "Retake" }));
    await waitFor(() => expect(start).toHaveBeenCalledTimes(2));
    expect(
      screen.getByRole("button", { name: "Choose A" }),
    ).toBeInTheDocument();
  });

  it("sends the paper itself when the clock runs out", async () => {
    start.mockResolvedValueOnce({
      data: {
        startQuizAttempt: {
          id: "attempt",
          expiresAt: new Date(Date.now() + 1500).toISOString(),
        },
      },
    });
    const user = userEvent.setup();
    show();
    await user.click(screen.getByRole("button", { name: "Start" }));
    await user.click(await screen.findByRole("button", { name: "Choose A" }));
    await waitFor(() => expect(submit).toHaveBeenCalledTimes(1), {
      timeout: 4000,
    });
    expect(submit.mock.calls[0][0].variables.answers).toEqual([
      { questionId: "q1", response: "a" },
    ]);
    expect(
      await screen.findByRole("button", { name: "Retake" }),
    ).toBeInTheDocument();
  });

  it("offers to send again when the paper could not be sent at the deadline", async () => {
    start.mockResolvedValueOnce({
      data: {
        startQuizAttempt: {
          id: "attempt",
          expiresAt: new Date(Date.now() + 1000).toISOString(),
        },
      },
    });
    submit.mockRejectedValueOnce(new Error("offline"));
    const user = userEvent.setup();
    show();
    await user.click(screen.getByRole("button", { name: "Start" }));
    const again = await screen.findByRole(
      "button",
      { name: "Send again" },
      { timeout: 4000 },
    );
    await user.click(again);
    await waitFor(() => expect(submit).toHaveBeenCalledTimes(2));
  });

  it("keeps selected answers when submission fails and permits retry", async () => {
    submit.mockRejectedValueOnce(new Error("offline"));
    const user = userEvent.setup();
    show();
    await user.click(screen.getByRole("button", { name: "Start" }));
    await user.click(await screen.findByRole("button", { name: "Choose A" }));
    await user.click(
      await screen.findByRole("button", { name: "Submit test" }),
    );
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Submission failed",
    );
    expect(
      screen.getByRole("button", { name: "Selected A" }),
    ).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Submit test" }));
    await waitFor(() => expect(submit).toHaveBeenCalledTimes(2));
    expect(submit.mock.calls[1][0].variables.answers).toEqual([
      { questionId: "q1", response: "a" },
    ]);
  });

  it("restores the saved answer after reload when the server resumes the attempt", async () => {
    const user = userEvent.setup();
    const firstRun = show();
    await user.click(screen.getByRole("button", { name: "Start" }));
    await user.click(await screen.findByRole("button", { name: "Choose A" }));
    await waitFor(() =>
      expect(sessionStorage.getItem("englow3:quiz-progress:attempt")).toContain(
        '"q1":"a"',
      ),
    );
    firstRun.unmount();

    start.mockResolvedValueOnce({
      data: {
        startQuizAttempt: {
          id: "attempt",
          expiresAt: new Date(Date.now() + 500_000).toISOString(),
          resumed: true,
        },
      },
    });
    show();
    await user.click(screen.getByRole("button", { name: "Start" }));

    expect(
      await screen.findByRole("button", { name: "Selected A" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(
      "Your in-progress attempt was restored",
    );
  });

  it("keeps submit successful when catalogue and progress refreshes fail", async () => {
    apollo.query.mockRejectedValue(new Error("refresh failed"));
    apollo.refetchQueries.mockRejectedValue(new Error("refresh failed"));
    apollo.getObservableQueries.mockReturnValue(
      new Map([
        ["quizzes:page2", { queryName: "Quizzes" }],
        ["history:page3", { queryName: "QuizAttemptHistory" }],
      ]),
    );
    const user = userEvent.setup();
    show();
    await user.click(screen.getByRole("button", { name: "Start" }));
    await user.click(
      await screen.findByRole("button", { name: "Submit test" }),
    );

    await waitFor(() =>
      expect(router.replace).toHaveBeenCalledWith(
        "/study/quiz/results/attempt",
      ),
    );
    expect(submit).toHaveBeenCalledOnce();
    expect(apollo.query).toHaveBeenCalledTimes(3);
    const refreshOptions = apollo.refetchQueries.mock.calls[0][0];
    expect(refreshOptions.include).toEqual([
      "Quizzes",
      "QuizSummary",
      "QuizAttemptHistory",
      "DailyPath",
      "LearnerRoadmap",
    ]);
    expect(refreshOptions.onQueryUpdated({ queryName: "Quizzes" })).toBe(true);
    expect(refreshOptions.onQueryUpdated({ queryName: "Unrelated" })).toBe(
      false,
    );
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});
