import { MantineProvider } from "@mantine/core";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { theme } from "@/lib/mantine/theme";
import { DictationPracticeView } from "./index";

const mocks = vi.hoisted(() => ({
  lessonQuery: vi.fn(),
  submitMutation: vi.fn(),
  practice: vi.fn(),
  retrySaving: vi.fn(),
  addReplayCount: vi.fn(),
  startMistakeReview: vi.fn(),
  routerPush: vi.fn(),
  audioReplayCount: 0,
}));

vi.mock("@/lib/graphql/generated/hooks", () => ({
  useDictationLessonDetailQuery: mocks.lessonQuery,
  useSubmitDictationMutation: () => [mocks.submitMutation],
}));

vi.mock("@/features/auth", () => ({
  useAuth: () => ({ session: { userId: "user-1" } }),
}));

vi.mock("@/shared/hooks/useLanguage", () => ({
  useLanguage: () => ({ isVi: false, t: { dictation: {} } }),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: mocks.routerPush }),
}));

vi.mock("../../../hooks/useDictationPractice", () => ({
  useDictationPractice: mocks.practice,
}));

vi.mock("../../../hooks/useDictationAudio", () => ({
  useDictationAudio: () => ({
    replayCount: mocks.audioReplayCount,
    resetReplayCount: vi.fn(),
  }),
}));

vi.mock("../../blocks/DictationSessionSummary", () => ({
  DictationSessionSummary: ({
    summary,
    onReviewMistakes,
  }: {
    summary: { metrics: { replays: number } };
    onReviewMistakes: () => void;
  }) => (
    <div>
      <div>Completed summary</div>
      <div>Replay total: {summary.metrics.replays}</div>
      <button onClick={onReviewMistakes}>Review mistakes</button>
    </div>
  ),
}));

const summaryPractice = (overrides: Record<string, unknown> = {}) => ({
  addReplayCount: mocks.addReplayCount,
  startMistakeReview: mocks.startMistakeReview,
  draftStorageFailed: false,
  restartPractice: vi.fn(),
  unsavedCount: 1,
  failedCount: 1,
  isSaving: false,
  retrySaving: mocks.retrySaving,
  isCompleted: true,
  summaryData: { metrics: { replays: 0 } },
  ...overrides,
});

function view() {
  return (
    <MantineProvider theme={theme}>
      <DictationPracticeView lessonId="lesson-1" />
    </MantineProvider>
  );
}

function renderView() {
  return render(view());
}

beforeEach(() => {
  vi.clearAllMocks();
  mocks.audioReplayCount = 0;
  mocks.lessonQuery.mockReturnValue({
    data: {
      dictationLesson: {
        lesson: {
          id: "lesson-1",
          slug: "lesson-1",
          title: "Everyday English",
          topic: "Daily Conversation",
          targetLevel: "A2",
          sentenceCount: 1,
          completedSentenceCount: 0,
          totalDurationSeconds: 4,
          lastPractisedAt: null,
          publishedAt: null,
        },
        sentences: [],
      },
    },
    loading: false,
    error: undefined,
    refetch: vi.fn(),
  });
  mocks.practice.mockReturnValue(summaryPractice());
});

describe("DictationPracticeView save status", () => {
  it("keeps the failed-save warning and retry button on the completed summary", () => {
    renderView();

    expect(screen.getByText("Completed summary")).toBeTruthy();
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Some answers are not saved",
    );
    fireEvent.click(screen.getByRole("button", { name: "Save again" }));
    expect(mocks.retrySaving).toHaveBeenCalledOnce();
  });

  it("shows a pending save on the completed summary", () => {
    mocks.practice.mockReturnValue(
      summaryPractice({ failedCount: 0, isSaving: true }),
    );

    renderView();

    expect(screen.getByRole("alert")).toHaveTextContent("Saving answers");
    expect(screen.queryByRole("button", { name: "Save again" })).toBeNull();
  });

  it("starts local mistake review from the summary without navigating", () => {
    renderView();

    fireEvent.click(screen.getByRole("button", { name: "Review mistakes" }));

    expect(mocks.startMistakeReview).toHaveBeenCalledOnce();
    expect(mocks.routerPush).not.toHaveBeenCalled();
  });

  it("preserves restored replay totals and adds only new audio replays", () => {
    const summaryData = { metrics: { replays: 7 } };
    const addReplayCount = vi.fn((delta: number) => {
      summaryData.metrics.replays += delta;
    });
    mocks.practice.mockReturnValue(
      summaryPractice({ summaryData, addReplayCount }),
    );

    const rendered = renderView();

    expect(screen.getByText("Replay total: 7")).toBeTruthy();
    expect(addReplayCount).not.toHaveBeenCalled();

    mocks.audioReplayCount = 3;
    rendered.rerender(view());

    expect(addReplayCount).toHaveBeenCalledOnce();
    expect(addReplayCount).toHaveBeenCalledWith(3);
    expect(summaryData.metrics.replays).toBe(10);
  });

  it("shows draft storage failure on the completed summary", () => {
    mocks.practice.mockReturnValue(
      summaryPractice({ draftStorageFailed: true, unsavedCount: 0 }),
    );

    renderView();

    expect(screen.getByRole("alert")).toHaveTextContent("Draft not saved");
  });
});
