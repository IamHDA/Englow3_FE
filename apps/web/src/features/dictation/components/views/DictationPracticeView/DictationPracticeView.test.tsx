import { createQueryClient } from "@englow3/api";
import { MantineProvider } from "@mantine/core";
import { QueryClientProvider } from "@tanstack/react-query";
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { theme } from "@/lib/mantine/theme";
import { DictationPracticeView } from "./index";

const mocks = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  practice: vi.fn(),
  retrySaving: vi.fn(),
  addReplayCount: vi.fn(),
  startMistakeReview: vi.fn(),
  routerPush: vi.fn(),
  audioReplayCount: 0,
}));

vi.mock("@/lib/api/client", () => ({
  api: { GET: mocks.get, POST: mocks.post },
}));

/** The pair `api.GET` and `api.POST` settle to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

vi.mock("@/features/auth", () => ({
  useAuth: () => ({ session: { userId: "user-1" } }),
}));

vi.mock("@/shared/hooks/useLanguage", () => ({
  useLanguage: () => ({
    isVi: false,
    t: {
      dictation: {},
      common: {
        notFoundTitle: "{thing} not found",
        loadErrorTitle: "Could not load {thing}",
        notFoundDescription: "It does not exist.",
        loadErrorDescription: "Try again in a moment.",
        retry: "Retry",
      },
    },
  }),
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

let client = createQueryClient();

function view() {
  return (
    <QueryClientProvider client={client}>
      <MantineProvider theme={theme}>
        <DictationPracticeView lessonId="lesson-1" />
      </MantineProvider>
    </QueryClientProvider>
  );
}

/** Mounted, and waited for until the lesson has arrived and the summary is up. */
async function renderView() {
  const rendered = render(view());
  await screen.findByText("Completed summary");
  return rendered;
}

const LESSON = {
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
};

beforeEach(() => {
  vi.clearAllMocks();
  client = createQueryClient();
  mocks.audioReplayCount = 0;
  mocks.get.mockImplementation(async () =>
    answer(200, { lesson: LESSON, sentences: [] }),
  );
  mocks.post.mockImplementation(async () =>
    answer(200, { sentenceId: "s1", cleared: true }),
  );
  mocks.practice.mockReturnValue(summaryPractice());
});

describe("DictationPracticeView save status", () => {
  it("keeps the failed-save warning and retry button on the completed summary", async () => {
    await renderView();

    expect(screen.getByText("Completed summary")).toBeTruthy();
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Some answers are not saved",
    );
    fireEvent.click(screen.getByRole("button", { name: "Save again" }));
    expect(mocks.retrySaving).toHaveBeenCalledOnce();
  });

  it("shows nothing while answers are still saving in the background", async () => {
    mocks.practice.mockReturnValue(
      summaryPractice({ failedCount: 0, isSaving: true }),
    );

    await renderView();

    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.queryByRole("button", { name: "Save again" })).toBeNull();
  });

  it("starts local mistake review from the summary without navigating", async () => {
    await renderView();

    fireEvent.click(screen.getByRole("button", { name: "Review mistakes" }));

    expect(mocks.startMistakeReview).toHaveBeenCalledOnce();
    expect(mocks.routerPush).not.toHaveBeenCalled();
  });

  it("preserves restored replay totals and adds only new audio replays", async () => {
    const summaryData = { metrics: { replays: 7 } };
    const addReplayCount = vi.fn((delta: number) => {
      summaryData.metrics.replays += delta;
    });
    mocks.practice.mockReturnValue(
      summaryPractice({ summaryData, addReplayCount }),
    );

    const rendered = await renderView();

    expect(screen.getByText("Replay total: 7")).toBeTruthy();
    expect(addReplayCount).not.toHaveBeenCalled();

    mocks.audioReplayCount = 3;
    rendered.rerender(view());

    expect(addReplayCount).toHaveBeenCalledOnce();
    expect(addReplayCount).toHaveBeenCalledWith(3);
    expect(summaryData.metrics.replays).toBe(10);
  });

  it("shows draft storage failure on the completed summary", async () => {
    mocks.practice.mockReturnValue(
      summaryPractice({
        draftStorageFailed: true,
        unsavedCount: 0,
        failedCount: 0,
      }),
    );

    await renderView();

    expect(screen.getByRole("alert")).toHaveTextContent("Draft not saved");
  });
});

describe("DictationPracticeView lesson loading", () => {
  it("reads the lesson by id and gives the practice hook its sentences", async () => {
    const sentences = [{ id: "s1", orderNo: 1 }];
    mocks.get.mockImplementation(async () =>
      answer(200, { lesson: LESSON, sentences }),
    );

    await renderView();

    expect(mocks.get).toHaveBeenCalledOnce();
    expect(mocks.get).toHaveBeenCalledWith(
      "/api/dictation/lessons/{id}",
      expect.objectContaining({ params: { path: { id: "lesson-1" } } }),
    );
    const [lesson, given] = mocks.practice.mock.lastCall as unknown[];
    expect(lesson).toEqual(LESSON);
    expect(given).toEqual(sentences);
  });

  it("says the lesson does not exist when the backend says so", async () => {
    mocks.get.mockImplementation(async () =>
      answer(404, { code: "NOT_FOUND" }),
    );
    render(view());

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "lesson not found",
    );
    expect(screen.queryByRole("button", { name: "Retry" })).toBeNull();
    expect(screen.queryByText("Completed summary")).toBeNull();
  });

  it("offers Retry when the server failed, and shows the lesson once it answers", async () => {
    mocks.get.mockImplementationOnce(async () => answer(500));
    render(view());

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Could not load lesson",
    );

    fireEvent.click(screen.getByRole("button", { name: "Retry" }));

    await screen.findByText("Completed summary");
    expect(mocks.get).toHaveBeenCalledTimes(2);
  });
});

describe("DictationPracticeView recording an attempt", () => {
  async function recordAttempt() {
    await renderView();
    const record = mocks.practice.mock.lastCall?.[2] as (
      sentenceId: string,
      typed: string,
      submissionId: string,
    ) => Promise<boolean>;
    return record;
  }

  it("posts the answer with its submission id and reports it saved", async () => {
    const record = await recordAttempt();

    await expect(record("s1", "good morning", "submission-1")).resolves.toBe(
      true,
    );

    expect(mocks.post).toHaveBeenCalledWith(
      "/api/dictation/sentences/{id}/attempts",
      {
        params: { path: { id: "s1" } },
        body: { response: "good morning", submissionId: "submission-1" },
      },
    );
  });

  it("reports an answer the server refused as not saved, without throwing", async () => {
    const record = await recordAttempt();
    mocks.post.mockImplementation(async () => answer(503));

    await expect(record("s1", "good morning", "submission-1")).resolves.toBe(
      false,
    );
  });

  it("tells why the save failed when the server answered, not to check the connection", async () => {
    const record = await recordAttempt();
    mocks.post.mockImplementation(async () =>
      answer(409, { code: "DICTATION_SUBMISSION_ID_REUSED" }),
    );

    await act(async () => {
      await record("s1", "good morning", "submission-1");
    });

    const alert = screen.getByRole("alert");
    expect(alert).toHaveTextContent("already sent with different content");
    expect(alert).not.toHaveTextContent("connection");
  });

  it("asks to check the connection when no answer came", async () => {
    const record = await recordAttempt();
    mocks.post.mockRejectedValue(new TypeError("Failed to fetch"));

    await act(async () => {
      await record("s1", "good morning", "submission-1");
    });

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Check your connection",
    );
  });

  it("leaves the lesson as it is: nothing is refetched mid-practice", async () => {
    const record = await recordAttempt();

    await record("s1", "good morning", "submission-1");

    await waitFor(() => expect(mocks.post).toHaveBeenCalledOnce());
    expect(mocks.get).toHaveBeenCalledOnce();
  });
});
