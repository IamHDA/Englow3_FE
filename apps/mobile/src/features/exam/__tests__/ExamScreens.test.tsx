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
import ExamResultScreen from "@/app/(app)/exams/result/[attemptId]";
import SectionSittingScreen from "@/app/(app)/exams/sections/[attemptId]";
import ExamSittingScreen from "@/app/(app)/exams/sitting/[attemptId]";

const mockGet = jest.fn(),
  mockPost = jest.fn(),
  mockPush = jest.fn(),
  mockReplace = jest.fn(),
  mockDismissTo = jest.fn();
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
    dismissTo: (...args: unknown[]) => mockDismissTo(...args),
  },
  useLocalSearchParams: () => mockParams,
}));
jest.mock("@/ui/audio", () => ({ ClipPlayer: () => null }));
jest.mock("@/features/auth/AuthProvider", () => ({
  useAuth: () => ({ me: { id: "u1" } }),
}));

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
  mockDismissTo.mockReset();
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
  it("lists the sittings, an open one back into its sitting and every finished one to its result", async () => {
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
    const deadline = "2026-12-02T10:00:00Z";
    mockGet.mockResolvedValue(
      answer(200, {
        items: [
          attempt("open", "IN_PROGRESS"),
          attempt("open-ielts", "IN_PROGRESS", deadline),
          attempt("done", "SCORED"),
          attempt("ielts-waiting", "AWAITING_GRADES", deadline),
          attempt("ielts-scored", "SCORED", deadline),
          attempt("ielts-expired", "EXPIRED", deadline),
        ],
        page: 0,
        size: 20,
        totalItems: 6,
        totalPages: 1,
      }),
    );
    await renderScreen(<ExamHistoryScreen />);

    await fireEvent.press(await screen.findByText("Đề open"));
    expect(mockPush).toHaveBeenLastCalledWith({
      pathname: "/exams/sitting/[attemptId]",
      params: { attemptId: "open" },
    });
    // A sitting taken section by section is sat on its sections.
    await fireEvent.press(screen.getByText("Đề open-ielts"));
    expect(mockPush).toHaveBeenLastCalledWith({
      pathname: "/exams/sections/[attemptId]",
      params: { attemptId: "open-ielts" },
    });
    // A finished one is read on the result screen, sectioned or not and
    // whether or not it is marked yet.
    for (const id of [
      "done",
      "ielts-waiting",
      "ielts-scored",
      "ielts-expired",
    ]) {
      await fireEvent.press(screen.getByText(`Đề ${id}`));
      expect(mockPush).toHaveBeenLastCalledWith({
        pathname: "/exams/result/[attemptId]",
        params: { attemptId: id },
      });
    }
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

/** An IELTS-style paper: Reading questions of three kinds, and one Writing task. */
const reviewPaper = {
  id: "e1",
  title: "IELTS Academic Mock",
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
                  content: "Where is the library?",
                  maxRawScore: 1,
                  taskType: null,
                  options: [
                    { id: "o1", orderNo: 1, content: "Here" },
                    { id: "o2", orderNo: 2, content: "There" },
                  ],
                },
                {
                  id: "q2",
                  orderNo: 2,
                  numberFrom: 2,
                  numberTo: 2,
                  questionType: "TEXT_ENTRY",
                  content: "Which city is the capital?",
                  maxRawScore: 1,
                  taskType: null,
                  options: [],
                },
              ],
            },
            {
              id: "set2",
              orderNo: 2,
              title: null,
              instruction: null,
              content: null,
              audioUrl: null,
              imageUrl: null,
              setOptions: [
                { id: "m1", orderNo: 1, label: "A", content: "Paragraph one" },
                { id: "m2", orderNo: 2, label: "B", content: "Paragraph two" },
              ],
              questions: [
                {
                  id: "q3",
                  orderNo: 1,
                  numberFrom: 3,
                  numberTo: 3,
                  questionType: "MATCHING",
                  content: "Which paragraph mentions rivers?",
                  maxRawScore: 1,
                  taskType: null,
                  options: [],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "s2",
      orderNo: 2,
      sectionType: "WRITING",
      parts: [
        {
          id: "p2",
          orderNo: 1,
          title: "Writing",
          instruction: null,
          content: null,
          audioUrl: null,
          imageUrl: null,
          questionSets: [
            {
              id: "set3",
              orderNo: 1,
              title: null,
              instruction: null,
              content: null,
              audioUrl: null,
              imageUrl: null,
              setOptions: [],
              questions: [
                {
                  id: "w1",
                  orderNo: 1,
                  numberFrom: 1,
                  numberTo: 1,
                  questionType: "WRITTEN_RESPONSE",
                  content: "Summarise the chart below.",
                  maxRawScore: 9,
                  taskType: "TASK_1",
                  options: [],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
const reviewOf = (questionId: string, over: Record<string, unknown> = {}) => ({
  questionId,
  selectedOptionIds: [],
  correctOptionIds: [],
  correct: false,
  awardedRawScore: 0,
  explanation: null,
  options: [],
  textAnswer: null,
  acceptedAnswers: [],
  numberFrom: 1,
  numberTo: 1,
  ...over,
});
const sectionState = (type: string, status: string, over = {}) => ({
  id: `st-${type}`,
  type,
  status,
  startedAt: null,
  expiresAt: null,
  submittedAt: null,
  rawScore: null,
  maxRawScore: 9,
  band: null,
  questionCount: 1,
  ...over,
});
const attemptRow = (over: Record<string, unknown> = {}) => ({
  id: "att-1",
  examId: "e1",
  examTitle: "IELTS Academic Mock",
  status: "SCORED",
  mode: "FULL",
  startedAt: "2026-12-01T10:00:00Z",
  expiresAt: "2026-12-01T13:00:00Z",
  submittedAt: "2026-12-01T11:00:00Z",
  deadlineAt: "2026-12-02T10:00:00Z",
  scorePercentage: 33,
  convertedScore: 6.5,
  correctAnswerCount: 1,
  questionCount: 3,
  rawScore: 1,
  maxRawScore: 12,
  timeLimitSeconds: null,
  parts: [],
  sections: [],
  questions: [],
  ...over,
});
const sitting = (over: Record<string, unknown> = {}) => ({
  attemptId: "att-1",
  examId: "e1",
  title: "IELTS Academic Mock",
  status: "AWAITING_GRADES",
  sectioned: true,
  mode: "FULL",
  timeLimitSeconds: null,
  deadlineAt: "2026-12-02T10:00:00Z",
  gradingDeadlineAt: null,
  draftVersion: 0,
  draftAnswers: [],
  sections: [
    sectionState("READING", "SUBMITTED"),
    sectionState("WRITING", "SUBMITTED"),
  ],
  answers: [],
  overallBand: null,
  estimated: false,
  ...over,
});
const essay = {
  questionId: "w1",
  gradingStatus: "GRADED",
  textAnswer: "The chart shows a steady rise.",
  audioUrl: null,
  report: null,
  rawScore: 6,
};
const SCORED_RESULT = attemptRow({
  sections: [
    {
      sectionType: "READING",
      rawScore: 1,
      maxRawScore: 3,
      band: 6.5,
      correctAnswerCount: 1,
      questionCount: 3,
      status: "SUBMITTED",
    },
  ],
  questions: [
    reviewOf("q1", {
      selectedOptionIds: ["o2"],
      correctOptionIds: ["o1"],
      explanation: "The passage places it here.",
      options: [
        { optionId: "o1", correct: true, explanation: null },
        { optionId: "o2", correct: false, explanation: "That is the café." },
      ],
    }),
    reviewOf("q2", {
      correct: true,
      textAnswer: "Hanoi",
      acceptedAnswers: ["Hanoi", "Ha Noi"],
      numberFrom: 2,
      numberTo: 2,
    }),
    reviewOf("q3", {
      selectedOptionIds: [],
      correctOptionIds: ["m2"],
      numberFrom: 3,
      numberTo: 3,
    }),
    // A written answer carries no right or wrong; the backend still sends a row.
    reviewOf("w1"),
  ],
});

describe("exam result", () => {
  const RESULT = "/api/exam-attempts/{id}/result",
    SECTIONS = "/api/exam-attempts/{id}/sections",
    PAPER = "/api/exam-attempts/{id}/paper";
  /** Serves each read from `reads`; a path with no entry is a failure the test did not expect. */
  function serve(reads: Record<string, () => unknown>) {
    mockGet.mockImplementation(async (path: string) => {
      const read = reads[path];
      if (!read) throw new Error(`unexpected read of ${path}`);
      return read();
    });
  }
  const readsOf = (path: string) =>
    mockGet.mock.calls.filter(([called]) => called === path).length;

  beforeEach(() => {
    mockParams = { attemptId: "att-1" };
  });

  describe("once the attempt is scored", () => {
    beforeEach(() =>
      serve({
        [RESULT]: () => answer(200, SCORED_RESULT),
        [PAPER]: () => answer(200, reviewPaper),
        [SECTIONS]: () =>
          answer(200, sitting({ status: "SCORED", answers: [essay] })),
      }),
    );

    it("shows what the learner chose, the right answer and whether it was right", async () => {
      await renderScreen(<ExamResultScreen />);

      expect(await screen.findByText("Where is the library?")).toBeTruthy();
      // A choice: the letter and text of the option, against the key, with why.
      expect(screen.getByText("Bạn chọn: B. There")).toBeTruthy();
      expect(screen.getByText("Đáp án đúng: A. Here")).toBeTruthy();
      expect(screen.getByText("The passage places it here.")).toBeTruthy();
      expect(screen.getByText("B. That is the café.")).toBeTruthy();
      // A gap: what was typed, against every answer accepted.
      expect(screen.getByText("Bạn điền: Hanoi")).toBeTruthy();
      expect(screen.getByText("Đáp án đúng: Hanoi / Ha Noi")).toBeTruthy();
      // Matching names the set's own labels, and an unanswered one says so.
      expect(screen.getByText("Đáp án đúng: B. Paragraph two")).toBeTruthy();
      expect(screen.getByText("Bỏ trống")).toBeTruthy();
      expect(screen.getAllByText("Đúng")).toHaveLength(1);
      expect(screen.getAllByText("Sai")).toHaveLength(1);
      // The score card and the bands per skill stay.
      expect(screen.getByText("6.5")).toBeTruthy();
      expect(screen.getByText("Band 6.5")).toBeTruthy();
    });

    it("does not call a Writing answer right or wrong, and shows it with its band", async () => {
      await renderScreen(<ExamResultScreen />);
      await screen.findByText("Where is the library?");

      // The Writing part is folded until its header is opened.
      await fireEvent.press(screen.getByRole("button", { name: /Writing/ }));
      expect(screen.getByText("Summarise the chart below.")).toBeTruthy();
      expect(screen.getByText("The chart shows a steady rise.")).toBeTruthy();
      expect(screen.getByText("Band 6.0")).toBeTruthy();
      expect(screen.getByText("Writing Task 1")).toBeTruthy();
      // Only the three Reading questions are marked.
      expect(screen.getAllByText(/^(Đúng|Sai|Bỏ trống)$/)).toHaveLength(3);

      await fireEvent.press(screen.getByRole("button", { name: "Viết" }));
      expect(screen.getByText("Summarise the chart below.")).toBeTruthy();
      expect(screen.queryByText("Where is the library?")).toBeNull();
      expect(screen.queryByText(/^(Đúng|Sai|Bỏ trống)$/)).toBeNull();
    });

    it("narrows the questions to a skill and back to all of them", async () => {
      await renderScreen(<ExamResultScreen />);
      await screen.findByText("Where is the library?");

      await fireEvent.press(screen.getByRole("button", { name: "Đọc" }));
      expect(screen.getByText("Where is the library?")).toBeTruthy();
      expect(screen.queryByText("Summarise the chart below.")).toBeNull();

      await fireEvent.press(screen.getByRole("button", { name: "Tất cả" }));
      // Back among all of them, Writing is there but still folded.
      expect(screen.queryByText("Summarise the chart below.")).toBeNull();
      await fireEvent.press(screen.getByRole("button", { name: /Writing/ }));
      expect(screen.getByText("Summarise the chart below.")).toBeTruthy();
    });

    it("groups the questions by part, the first one open and the rest folded", async () => {
      await renderScreen(<ExamResultScreen />);
      await screen.findByText("Where is the library?");

      // Two skills in the paper, so each part is named with its skill, and
      // only the keyed questions are counted as right.
      expect(screen.getByText("Đọc · Passage 1")).toBeTruthy();
      expect(screen.getByText("1/3 đúng")).toBeTruthy();
      expect(screen.getByText("Viết · Writing")).toBeTruthy();
      expect(screen.getByText("1 câu")).toBeTruthy();
      expect(
        screen.getByRole("button", { name: /Passage 1/, expanded: true }),
      ).toBeTruthy();
      expect(
        screen.getByRole("button", { name: /Writing/, expanded: false }),
      ).toBeTruthy();
      expect(screen.queryByText("Summarise the chart below.")).toBeNull();
    });

    it("folds and opens a part from its header", async () => {
      await renderScreen(<ExamResultScreen />);
      await screen.findByText("Where is the library?");

      await fireEvent.press(screen.getByRole("button", { name: /Passage 1/ }));
      expect(screen.queryByText("Where is the library?")).toBeNull();
      expect(
        screen.getByRole("button", { name: /Passage 1/, expanded: false }),
      ).toBeTruthy();

      await fireEvent.press(screen.getByRole("button", { name: /Passage 1/ }));
      expect(screen.getByText("Where is the library?")).toBeTruthy();
      expect(
        screen.getByRole("button", { name: /Passage 1/, expanded: true }),
      ).toBeTruthy();
    });

    it("opens every part at once, and folds them all again", async () => {
      await renderScreen(<ExamResultScreen />);
      await screen.findByText("Where is the library?");

      await fireEvent.press(screen.getByRole("button", { name: "Mở tất cả" }));
      expect(screen.getByText("Where is the library?")).toBeTruthy();
      expect(screen.getByText("Summarise the chart below.")).toBeTruthy();

      await fireEvent.press(
        screen.getByRole("button", { name: "Thu gọn tất cả" }),
      );
      expect(screen.queryByText("Where is the library?")).toBeNull();
      expect(screen.queryByText("Summarise the chart below.")).toBeNull();
      // The headers stay to open them from.
      expect(screen.getByText("Đọc · Passage 1")).toBeTruthy();
      expect(screen.getByText("Viết · Writing")).toBeTruthy();
    });

    it("opens the first part of the skill chosen, until the learner has chosen otherwise", async () => {
      await renderScreen(<ExamResultScreen />);
      await screen.findByText("Where is the library?");

      // Nothing opened or folded yet: Writing is the first part under its skill.
      await fireEvent.press(screen.getByRole("button", { name: "Viết" }));
      expect(screen.getByText("Summarise the chart below.")).toBeTruthy();

      // Having folded it, it stays folded when the filter moves on and back.
      await fireEvent.press(screen.getByRole("button", { name: /Writing/ }));
      await fireEvent.press(screen.getByRole("button", { name: "Đọc" }));
      expect(screen.queryByText("Where is the library?")).toBeNull();
      await fireEvent.press(screen.getByRole("button", { name: "Viết" }));
      expect(screen.queryByText("Summarise the chart below.")).toBeNull();
    });

    describe("with one skill in the paper", () => {
      const reading = reviewPaper.sections[0]!;
      const passage1 = reading.parts[0]!;
      /** A second Reading part with a single gap, so a skill has two parts to fold. */
      const passage2 = {
        ...passage1,
        id: "p1b",
        orderNo: 2,
        title: "Passage 2",
        questionSets: [
          {
            ...passage1.questionSets[0]!,
            id: "set4",
            questions: [
              {
                ...passage1.questionSets[0]!.questions[1]!,
                id: "q4",
                orderNo: 1,
                numberFrom: 4,
                numberTo: 4,
                content: "Which year was it built?",
              },
            ],
          },
        ],
      };
      const readingOnly = (parts: unknown[]) => ({
        ...reviewPaper,
        sections: [{ ...reading, parts }],
      });
      const withQ4 = {
        ...SCORED_RESULT,
        questions: [
          ...SCORED_RESULT.questions,
          reviewOf("q4", {
            correct: true,
            textAnswer: "1999",
            acceptedAnswers: ["1999"],
            numberFrom: 4,
            numberTo: 4,
          }),
        ],
      };

      it("names a part by its title alone, and offers no fold-all for a single part", async () => {
        serve({
          [RESULT]: () => answer(200, SCORED_RESULT),
          [PAPER]: () => answer(200, readingOnly([passage1])),
          [SECTIONS]: () =>
            answer(200, sitting({ status: "SCORED", answers: [] })),
        });
        await renderScreen(<ExamResultScreen />);

        expect(await screen.findByText("Where is the library?")).toBeTruthy();
        expect(screen.getByText("Passage 1")).toBeTruthy();
        expect(screen.queryByText("Mở tất cả")).toBeNull();
        expect(screen.queryByText("Thu gọn tất cả")).toBeNull();
      });

      it("keeps the parts of a skill apart: the first open, each counted by itself", async () => {
        serve({
          [RESULT]: () => answer(200, withQ4),
          [PAPER]: () => answer(200, readingOnly([passage1, passage2])),
          [SECTIONS]: () =>
            answer(200, sitting({ status: "SCORED", answers: [] })),
        });
        await renderScreen(<ExamResultScreen />);

        expect(await screen.findByText("Where is the library?")).toBeTruthy();
        expect(screen.getByText("Passage 1")).toBeTruthy();
        expect(screen.getByText("1/3 đúng")).toBeTruthy();
        expect(screen.getByText("Passage 2")).toBeTruthy();
        expect(screen.getByText("1/1 đúng")).toBeTruthy();
        expect(screen.queryByText("Which year was it built?")).toBeNull();

        await fireEvent.press(
          screen.getByRole("button", { name: /Passage 2/ }),
        );
        expect(screen.getByText("Which year was it built?")).toBeTruthy();
        // Opening one part leaves the other as it was.
        expect(screen.getByText("Where is the library?")).toBeTruthy();
      });
    });

    it("leaves through the two buttons", async () => {
      await renderScreen(<ExamResultScreen />);

      await fireEvent.press(await screen.findByText("Làm lại đề"));
      expect(mockReplace).toHaveBeenLastCalledWith({
        pathname: "/exams/[id]",
        params: { id: "e1" },
      });
      await fireEvent.press(screen.getByText("Xong"));
      expect(mockDismissTo).toHaveBeenCalledWith("/exams");
    });

    it("never sends a finished sectioned attempt back to the sections", async () => {
      await renderScreen(<ExamResultScreen />);
      await screen.findByText("Where is the library?");

      expect(mockReplace).not.toHaveBeenCalled();
    });
  });

  it("reads a plain attempt from its result and paper alone", async () => {
    serve({
      [RESULT]: () =>
        answer(200, {
          ...SCORED_RESULT,
          deadlineAt: null,
          convertedScore: null,
        }),
      [PAPER]: () => answer(200, reviewPaper),
    });
    await renderScreen(<ExamResultScreen />);

    expect(await screen.findByText("Bạn chọn: B. There")).toBeTruthy();
  });

  it("says when the paper cannot be read, and tries again", async () => {
    let paperReads = 0;
    serve({
      [RESULT]: () => answer(200, SCORED_RESULT),
      [SECTIONS]: () =>
        answer(200, sitting({ status: "SCORED", answers: [essay] })),
      [PAPER]: () =>
        ++paperReads === 1
          ? answer(500, { code: "INTERNAL" })
          : answer(200, reviewPaper),
    });
    await renderScreen(<ExamResultScreen />);

    expect(await screen.findByText("Không tải được đề bài.")).toBeTruthy();
    // The score is still there to read.
    expect(screen.getByText("6.5")).toBeTruthy();
    await fireEvent.press(screen.getByText("Thử lại"));
    expect(await screen.findByText("Bạn chọn: B. There")).toBeTruthy();
  });

  describe("while it is not marked", () => {
    const notReady = () => answer(409, { code: "ATTEMPT_RESULT_NOT_READY" });
    const waiting = (over: Record<string, unknown> = {}) =>
      sitting({
        gradingDeadlineAt: "2999-01-01T00:00:00Z",
        answers: [
          {
            ...essay,
            gradingStatus: "AWAITING_GRADE",
            report: null,
            rawScore: 0,
          },
        ],
        ...over,
      });

    it("falls back to the sections: the state of each, and the Writing answer waiting for its mark", async () => {
      serve({
        [RESULT]: notReady,
        [SECTIONS]: () => answer(200, waiting()),
        [PAPER]: () => answer(200, reviewPaper),
      });
      await renderScreen(<ExamResultScreen />);

      expect(await screen.findByText("IELTS Academic Mock")).toBeTruthy();
      expect(screen.getAllByText("Đang chờ chấm").length).toBeGreaterThan(0);
      expect(screen.getByText("Đang chấm bài")).toBeTruthy();
      expect(screen.getByText("Đọc")).toBeTruthy();
      expect(screen.getByText("Đã nộp · đang chấm")).toBeTruthy();
      // The Writing prompt and what was written, as soon as the paper is in.
      expect(
        await screen.findByText("Summarise the chart below."),
      ).toBeTruthy();
      expect(screen.getByText("The chart shows a steady rise.")).toBeTruthy();
      // Nothing of Listening or Reading is shown, and why.
      expect(screen.queryByText("Where is the library?")).toBeNull();
      expect(screen.queryByText(/^(Đúng|Sai|Bỏ trống)$/)).toBeNull();
      expect(
        screen.getByText(
          /Listening, Reading sẽ hiện khi cả bài được chấm xong/,
        ),
      ).toBeTruthy();
      expect(mockReplace).not.toHaveBeenCalled();
    });

    it("groups the Writing answer under its part, open to begin with and folded from its header", async () => {
      serve({
        [RESULT]: notReady,
        [SECTIONS]: () => answer(200, waiting()),
        [PAPER]: () => answer(200, reviewPaper),
      });
      await renderScreen(<ExamResultScreen />);

      expect(
        await screen.findByText("Summarise the chart below."),
      ).toBeTruthy();
      // Nothing is keyed while marks are awaited: the part is counted, not scored.
      expect(screen.getByText("Viết · Writing")).toBeTruthy();
      expect(screen.getByText("1 câu")).toBeTruthy();
      // A single part has nothing to fold all of.
      expect(screen.queryByText("Mở tất cả")).toBeNull();

      await fireEvent.press(screen.getByRole("button", { name: /Writing/ }));
      expect(screen.queryByText("Summarise the chart below.")).toBeNull();
      expect(
        screen.getByRole("button", { name: /Writing/, expanded: false }),
      ).toBeTruthy();
    });

    it("reads a timed-out sitting that was never marked the same way", async () => {
      serve({
        [RESULT]: notReady,
        [SECTIONS]: () => answer(200, waiting({ status: "EXPIRED" })),
        [PAPER]: () => answer(200, reviewPaper),
      });
      await renderScreen(<ExamResultScreen />);

      expect(await screen.findByText("Đã hết hạn")).toBeTruthy();
      expect(
        await screen.findByText("Summarise the chart below."),
      ).toBeTruthy();
    });

    it("says when the sections cannot be read, and tries again", async () => {
      let reads = 0;
      serve({
        [RESULT]: notReady,
        [SECTIONS]: () =>
          ++reads === 1
            ? answer(500, { code: "INTERNAL" })
            : answer(200, waiting()),
        [PAPER]: () => answer(200, reviewPaper),
      });
      await renderScreen(<ExamResultScreen />);

      await fireEvent.press(await screen.findByText("Thử lại"));
      expect(await screen.findByText("Đang chấm bài")).toBeTruthy();
    });

    describe("as the marks arrive", () => {
      beforeEach(() => jest.useFakeTimers());
      afterEach(() => jest.useRealTimers());

      it("reads the sitting again every ten seconds, and the result once it is scored", async () => {
        let scored = false;
        serve({
          [RESULT]: () => (scored ? answer(200, SCORED_RESULT) : notReady()),
          [SECTIONS]: () =>
            answer(
              200,
              scored
                ? sitting({ status: "SCORED", answers: [essay] })
                : waiting(),
            ),
          [PAPER]: () => answer(200, reviewPaper),
        });
        await renderScreen(<ExamResultScreen />);
        expect(await screen.findByText("Đang chấm bài")).toBeTruthy();
        expect(readsOf(SECTIONS)).toBe(1);
        expect(readsOf(RESULT)).toBe(1);

        // Still waiting: the sections are read again, the result is not.
        await act(async () => jest.advanceTimersByTime(10_000));
        await waitFor(() => expect(readsOf(SECTIONS)).toBe(2));
        expect(readsOf(RESULT)).toBe(1);

        scored = true;
        await act(async () => jest.advanceTimersByTime(10_000));
        expect(await screen.findByText("Bạn chọn: B. There")).toBeTruthy();
        expect(readsOf(RESULT)).toBe(2);
        expect(screen.queryByText("Đang chấm bài")).toBeNull();

        // Marked and settled: nothing is read any more.
        const sectionReads = readsOf(SECTIONS);
        await act(async () => jest.advanceTimersByTime(30_000));
        expect(readsOf(SECTIONS)).toBe(sectionReads);
      });
    });
  });

  describe("an attempt still open", () => {
    it("goes back to its sections when it is sat section by section", async () => {
      serve({
        [RESULT]: () => answer(200, attemptRow({ status: "IN_PROGRESS" })),
      });
      await renderScreen(<ExamResultScreen />);

      await waitFor(() =>
        expect(mockReplace).toHaveBeenCalledWith({
          pathname: "/exams/sections/[attemptId]",
          params: { attemptId: "att-1" },
        }),
      );
    });

    it("goes back to its sitting when it is a single sitting", async () => {
      serve({
        [RESULT]: () =>
          answer(200, attemptRow({ status: "IN_PROGRESS", deadlineAt: null })),
      });
      await renderScreen(<ExamResultScreen />);

      await waitFor(() =>
        expect(mockReplace).toHaveBeenCalledWith({
          pathname: "/exams/sitting/[attemptId]",
          params: { attemptId: "att-1" },
        }),
      );
    });
  });

  it("says when the result cannot be read, and tries again", async () => {
    let reads = 0;
    serve({
      [RESULT]: () =>
        ++reads === 1
          ? answer(500, { code: "INTERNAL" })
          : answer(200, SCORED_RESULT),
      [PAPER]: () => answer(200, reviewPaper),
      // A scored sitting would make the screen read the result again on its own.
      [SECTIONS]: () => answer(500, { code: "INTERNAL" }),
    });
    await renderScreen(<ExamResultScreen />);

    await fireEvent.press(await screen.findByText("Thử lại"));
    expect(await screen.findByText("Bạn chọn: B. There")).toBeTruthy();
  });
});

describe("section sitting", () => {
  const SECTIONS = "/api/exam-attempts/{id}/sections";
  const open = (over: Record<string, unknown> = {}) =>
    sitting({
      status: "IN_PROGRESS",
      sections: [
        sectionState("READING", "IN_PROGRESS", {
          expiresAt: "2999-01-01T00:00:00Z",
        }),
        sectionState("WRITING", "NOT_STARTED"),
      ],
      ...over,
    });
  const serveSitting = (read: () => unknown) =>
    mockGet.mockImplementation(async (path: string) =>
      path === SECTIONS ? read() : answer(200, reviewPaper),
    );

  beforeEach(() => {
    mockParams = { attemptId: "att-1" };
  });

  it("sits an open sitting", async () => {
    serveSitting(() => answer(200, open()));
    await renderScreen(<SectionSittingScreen />);

    expect(await screen.findByText(/Hạn nộp:/)).toBeTruthy();
    expect(screen.getByText("Đang làm bài")).toBeTruthy();
    expect(mockReplace).not.toHaveBeenCalled();
  });

  it.each(["AWAITING_GRADES", "SCORED", "EXPIRED"])(
    "sends a sitting that is already %s to its result without showing it as a sitting",
    async (status) => {
      serveSitting(() => answer(200, sitting({ status })));
      await renderScreen(<SectionSittingScreen />);

      await waitFor(() =>
        expect(mockReplace).toHaveBeenCalledWith({
          pathname: "/exams/result/[attemptId]",
          params: { attemptId: "att-1" },
        }),
      );
      expect(screen.queryByText(/Hạn nộp:/)).toBeNull();
    },
  );

  describe("while it is open", () => {
    beforeEach(() => jest.useFakeTimers());
    afterEach(() => jest.useRealTimers());

    it("goes to the result when a later read finds it handed in", async () => {
      let status = "IN_PROGRESS";
      serveSitting(() => answer(200, open({ status })));
      await renderScreen(<SectionSittingScreen />);
      expect(await screen.findByText(/Hạn nộp:/)).toBeTruthy();

      // Still open: reading it again changes nothing.
      await act(async () => jest.advanceTimersByTime(10_000));
      expect(mockReplace).not.toHaveBeenCalled();

      status = "AWAITING_GRADES";
      await act(async () => jest.advanceTimersByTime(10_000));
      await waitFor(() =>
        expect(mockReplace).toHaveBeenCalledWith({
          pathname: "/exams/result/[attemptId]",
          params: { attemptId: "att-1" },
        }),
      );
    });
  });
});
