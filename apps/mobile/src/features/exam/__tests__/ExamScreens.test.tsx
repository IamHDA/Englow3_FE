import { createQueryClient } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react-native";
import { Alert } from "react-native";

import ExamDetailScreen from "@/app/(app)/exams/[id]";
import ExamHistoryScreen from "@/app/(app)/exams/history";
import ExamSittingScreen from "@/app/(app)/exams/sitting/[attemptId]";

const mockGet = jest.fn(),
  mockPost = jest.fn(),
  mockPush = jest.fn(),
  mockReplace = jest.fn();
let mockParams: Record<string, string> = {};
jest.mock("@/lib/api/client", () => ({
  api: {
    GET: (...args: unknown[]) => mockGet(...args),
    POST: (...args: unknown[]) => mockPost(...args),
    PUT: jest.fn(),
  },
}));
jest.mock("expo-router", () => ({
  Stack: { Screen: () => null },
  router: {
    push: (...args: unknown[]) => mockPush(...args),
    replace: (...args: unknown[]) => mockReplace(...args),
  },
  useLocalSearchParams: () => mockParams,
}));
jest.mock("@/ui/audio", () => ({ ClipPlayer: () => null }));

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

let client = createQueryClient();
async function renderScreen(element: React.ReactElement) {
  return await render(
    <QueryClientProvider client={client}>{element}</QueryClientProvider>,
  );
}
/** The next task: where a cache entry with no observer is freed. */
const nextTask = () =>
  act(async () => new Promise<void>((done) => setTimeout(done, 0)));

beforeEach(() => {
  mockGet.mockReset();
  mockPost.mockReset();
  mockPush.mockReset();
  mockReplace.mockReset();
  mockParams = {};
  client = createQueryClient();
});
afterEach(() => {
  jest.restoreAllMocks();
  client.clear();
});

const exam = {
  id: "e1",
  title: "IELTS Reading 1",
  description: null,
  examType: "MOCK",
  certificateType: "IELTS",
  certificateVariant: "ACADEMIC",
  questionCount: 40,
  durationSeconds: 3600,
  bestScorePercentage: null,
  attemptStatus: "NOT_STARTED",
};
const outline = {
  examId: "e1",
  sections: [
    {
      id: "s1",
      orderNo: 1,
      sectionType: "READING",
      parts: [{ id: "p1", orderNo: 1, title: "Passage 1", questionCount: 13 }],
    },
  ],
};

describe("exam detail", () => {
  beforeEach(() => {
    mockGet.mockImplementation(async (path: string) =>
      path === "/api/exams/{id}/outline"
        ? answer(200, outline)
        : answer(200, exam),
    );
  });

  it("starts a practice on the chosen part and opens the sitting", async () => {
    mockParams = { id: "e1", part: "p1" };
    mockPost.mockResolvedValue(answer(200, { id: "att-1" }));
    await renderScreen(<ExamDetailScreen />);

    await fireEvent.press(await screen.findByText("Bắt đầu làm bài"));

    await waitFor(() =>
      expect(mockPush).toHaveBeenCalledWith({
        pathname: "/exams/sitting/[attemptId]",
        params: { attemptId: "att-1" },
      }),
    );
    expect(mockPost).toHaveBeenCalledWith(
      "/api/exams/{id}/attempts",
      expect.objectContaining({
        params: { path: { id: "e1" } },
        body: expect.objectContaining({ mode: "PRACTICE", partIds: ["p1"] }),
      }),
    );
  });

  it("asks what to do with an attempt left open, and resumes it when told to", async () => {
    mockParams = { id: "e1" };
    const alert = jest.spyOn(Alert, "alert").mockImplementation(() => {});
    mockPost
      .mockResolvedValueOnce(answer(409, { code: "ATTEMPT_IN_PROGRESS" }))
      .mockResolvedValueOnce(answer(200, { id: "att-0" }));
    await renderScreen(<ExamDetailScreen />);

    await fireEvent.press(await screen.findByText("Bắt đầu làm bài"));
    await waitFor(() => expect(alert).toHaveBeenCalledTimes(1));
    expect(mockPush).not.toHaveBeenCalled();
    expect(mockPost.mock.calls[0]![1].body.onOpen).toBeUndefined();

    const buttons = alert.mock.calls[0]![2]!;
    await act(async () =>
      buttons.find((b) => b.text === "Tiếp tục")!.onPress!(),
    );

    await waitFor(() =>
      expect(mockPush).toHaveBeenCalledWith({
        pathname: "/exams/sitting/[attemptId]",
        params: { attemptId: "att-0" },
      }),
    );
    expect(mockPost.mock.calls[1]![1].body).toMatchObject({
      mode: "FULL",
      onOpen: "RESUME",
    });
  });

  it("says why an unpublished paper cannot be started", async () => {
    mockParams = { id: "e1" };
    mockPost.mockResolvedValue(answer(404, { code: "NOT_FOUND" }));
    await renderScreen(<ExamDetailScreen />);

    await fireEvent.press(await screen.findByText("Bắt đầu làm bài"));

    expect(
      await screen.findByText("Đề này chưa được xuất bản hoặc không còn nữa."),
    ).toBeTruthy();
    expect(mockPush).not.toHaveBeenCalled();
  });
});

describe("exam history", () => {
  it("lists the sittings, an open one back into the sitting and a finished one to its result", async () => {
    const attempt = (id: string, status: string, deadlineAt?: string) => ({
      id,
      deadlineAt: deadlineAt ?? null,
      examId: "e1",
      examTitle: `Đề ${id}`,
      status,
      mode: "FULL",
      startedAt: "2026-12-01T10:00:00Z",
      submittedAt: status === "IN_PROGRESS" ? null : "2026-12-01T11:00:00Z",
      scorePercentage: 80,
      convertedScore: null,
    });
    mockGet.mockResolvedValue(
      answer(200, {
        items: [
          attempt("open", "IN_PROGRESS"),
          attempt("done", "SCORED"),
          attempt("ielts", "AWAITING_GRADES", "2026-12-02T10:00:00Z"),
        ],
        page: 0,
        size: 20,
        totalItems: 3,
        totalPages: 1,
      }),
    );
    await renderScreen(<ExamHistoryScreen />);

    await fireEvent.press(await screen.findByText("Đề open"));
    expect(mockPush).toHaveBeenLastCalledWith({
      pathname: "/exams/sitting/[attemptId]",
      params: { attemptId: "open" },
    });
    await fireEvent.press(screen.getByText("Đề done"));
    expect(mockPush).toHaveBeenLastCalledWith({
      pathname: "/exams/result/[attemptId]",
      params: { attemptId: "done" },
    });
    // A sectioned sitting is read back on its sections, not bounced there from the result.
    await fireEvent.press(screen.getByText("Đề ielts"));
    expect(mockPush).toHaveBeenLastCalledWith({
      pathname: "/exams/sections/[attemptId]",
      params: { attemptId: "ielts" },
    });
    expect(mockGet).toHaveBeenCalledWith(
      "/api/exam-attempts",
      expect.objectContaining({ params: { query: { page: 0, size: 20 } } }),
    );
  });
});

describe("exam sitting", () => {
  const inProgress = {
    id: "att-1",
    examId: "e1",
    status: "IN_PROGRESS",
    mode: "PRACTICE",
    expiresAt: "2999-01-01T00:00:00Z",
    deadlineAt: null,
    questions: [],
    sections: [],
  };
  const paper = {
    id: "e1",
    title: "IELTS Reading 1",
    sections: [
      {
        id: "s1",
        orderNo: 1,
        sectionType: "READING",
        parts: [
          {
            id: "p1",
            orderNo: 1,
            title: "Passage 1",
            instruction: null,
            content: null,
            audioUrl: null,
            imageUrl: null,
            questionSets: [
              {
                id: "set1",
                orderNo: 1,
                title: null,
                instruction: null,
                content: null,
                audioUrl: null,
                imageUrl: null,
                setOptions: [],
                questions: [
                  {
                    id: "q1",
                    orderNo: 1,
                    numberFrom: 1,
                    numberTo: 1,
                    questionType: "SINGLE_CHOICE",
                    content: "Where?",
                    imageUrl: null,
                    options: [{ id: "o1", label: "A", content: "Here" }],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  };
  const SITTING_READY = "Câu trả lời được lưu tự động";

  function serve(
    draft: () => Promise<unknown> = async () =>
      answer(200, { version: 3, savedAt: "now", answers: [] }),
    attempt: unknown = inProgress,
  ) {
    mockGet.mockImplementation(async (path: string) =>
      path === "/api/exam-attempts/{id}/result"
        ? answer(200, attempt)
        : path === "/api/exam-attempts/{id}/paper"
          ? answer(200, paper)
          : draft(),
    );
  }
  const reads = (path: string) =>
    mockGet.mock.calls.filter(([called]) => called === path).length;

  beforeEach(() => {
    mockParams = { attemptId: "att-1" };
    mockPost.mockResolvedValue(answer(200, { open: true }));
  });

  it("opens the paper once the attempt, the paper and the saved draft are in hand", async () => {
    serve();
    await renderScreen(<ExamSittingScreen />);

    expect(await screen.findByText(SITTING_READY)).toBeTruthy();
    expect(screen.getByText("Passage 1")).toBeTruthy();
  });

  it("sends a learner whose attempt is sat section by section to the sections", async () => {
    mockGet.mockImplementation(async (path: string) =>
      path === "/api/exam-attempts/{id}/result"
        ? answer(200, { ...inProgress, deadlineAt: "2999-01-01T00:00:00Z" })
        : path === "/api/exam-attempts/{id}/paper"
          ? answer(200, paper)
          : answer(200, { version: 0, savedAt: "now", answers: [] }),
    );
    await renderScreen(<ExamSittingScreen />);

    await waitFor(() =>
      expect(mockReplace).toHaveBeenCalledWith({
        pathname: "/exams/sections/[attemptId]",
        params: { attemptId: "att-1" },
      }),
    );
    expect(screen.queryByText(SITTING_READY)).toBeNull();
  });

  it("sends a finished attempt to its result", async () => {
    mockGet.mockImplementation(async (path: string) =>
      path === "/api/exam-attempts/{id}/result"
        ? answer(200, { ...inProgress, status: "SCORED" })
        : path === "/api/exam-attempts/{id}/paper"
          ? answer(200, paper)
          : answer(200, { version: 0, savedAt: "now", answers: [] }),
    );
    await renderScreen(<ExamSittingScreen />);

    await waitFor(() =>
      expect(mockReplace).toHaveBeenCalledWith({
        pathname: "/exams/result/[attemptId]",
        params: { attemptId: "att-1" },
      }),
    );
  });

  describe("when the time is up and the paper is sent", () => {
    // An attempt past its deadline is handed in as soon as the screen opens.
    const overdue = { ...inProgress, expiresAt: "2000-01-01T00:00:00Z" };
    const readyToSend = async () => {
      serve(undefined, overdue);
      await renderScreen(<ExamSittingScreen />);
    };

    it("goes to the result when the server says the attempt is already closed", async () => {
      mockPost.mockResolvedValue(
        answer(409, { code: "ATTEMPT_ALREADY_FINALIZED" }),
      );
      await readyToSend();

      await waitFor(() =>
        expect(mockReplace).toHaveBeenCalledWith({
          pathname: "/exams/result/[attemptId]",
          params: { attemptId: "att-1" },
        }),
      );
      expect(screen.queryByText(/Chưa nộp được bài/)).toBeNull();
    });

    it("says what the server answered instead of blaming the network", async () => {
      mockPost.mockResolvedValue(answer(500, {}));
      await readyToSend();

      expect(await screen.findByText(/Máy chủ gặp lỗi/)).toBeTruthy();
      expect(mockReplace).not.toHaveBeenCalled();
      expect(screen.queryByText(/Kiểm tra mạng/)).toBeNull();
    });

    it("keeps the network sentence when the server never answered", async () => {
      mockPost.mockRejectedValue(new TypeError("Network request failed"));
      await readyToSend();

      expect(
        await screen.findByText(
          "Chưa nộp được bài. Kiểm tra mạng rồi thử lại.",
        ),
      ).toBeTruthy();
    });
  });

  it("reads the attempt and its draft again each time it is opened, and does not sit on an earlier draft meanwhile", async () => {
    serve();
    const first = await renderScreen(<ExamSittingScreen />);
    expect(await screen.findByText(SITTING_READY)).toBeTruthy();
    await first.unmount();
    await nextTask();

    let release!: () => void;
    serve(
      () =>
        new Promise((done) => {
          release = () =>
            done(answer(200, { version: 7, savedAt: "now", answers: [] }));
        }),
    );
    await renderScreen(<ExamSittingScreen />);
    await waitFor(() => expect(reads("/api/exam-attempts/{id}/draft")).toBe(2));

    // The paper and the attempt are back, the draft is not: the draft that was
    // read before is one save behind, and is not the one to sit on.
    await nextTask();
    expect(screen.queryByText(SITTING_READY)).toBeNull();
    expect(reads("/api/exam-attempts/{id}/result")).toBe(2);

    await act(async () => release());
    expect(await screen.findByText(SITTING_READY)).toBeTruthy();
  });
});
