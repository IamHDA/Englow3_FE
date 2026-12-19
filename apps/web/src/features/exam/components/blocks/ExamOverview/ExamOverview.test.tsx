import { MantineProvider } from "@mantine/core";
import { QueryClientProvider } from "@tanstack/react-query";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { ExamOverview, type ExamOverviewProps } from "./index";
import {
  ExamStatus,
  ExamType,
  LearnerAttemptStatus,
  OpenAttemptChoice,
  createQueryClient,
} from "@englow3/api";

const mocks = vi.hoisted(() => ({ get: vi.fn() }));
vi.mock("@/lib/api/client", () => ({ api: { GET: mocks.get } }));

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});
const reads = (path: string) =>
  mocks.get.mock.calls.filter(([called]) => called === path);

let client = createQueryClient();
function Page(props: ExamOverviewProps) {
  return (
    <QueryClientProvider client={client}>
      <MantineProvider>
        <ExamOverview {...props} />
      </MantineProvider>
    </QueryClientProvider>
  );
}
const exam: ExamOverviewProps["exam"] = {
  id: "exam",
  title: "Practice exam",
  description: "",
  examType: ExamType.MOCK,
  certificateType: null,
  certificateVariant: null,
  targetLevel: null,
  durationSeconds: 7200,
  maxRawScore: 100,
  passScore: null,
  questionCount: 20,
  status: ExamStatus.PUBLISHED,
  publishedAt: null,
  bestScorePercentage: null,
  attemptStatus: LearnerAttemptStatus.IN_PROGRESS,
};
const ACTIVE = {
  id: "practice",
  timeLimitSeconds: 1800,
  expiresAt: "2099-01-01T00:00:00Z",
  parts: [{ id: "p1" }],
};
const PAPER = {
  sections: [
    {
      id: "s1",
      parts: [
        {
          id: "p1",
          title: "Saved Part 1",
          questionSets: [
            {
              id: "qs1",
              title: "Saved question set",
              questions: [{ id: "q1" }, { id: "q2" }],
            },
          ],
        },
      ],
    },
  ],
};
const DRAFT = { answers: [{ questionId: "q1", selectedOptionIds: ["o1"] }] };

function backend(active: unknown[] = [ACTIVE]) {
  mocks.get.mockImplementation(async (path: string) => {
    if (path === "/api/exams/{id}/active-attempts") return answer(200, active);
    if (path === "/api/exam-attempts/{id}/paper") return answer(200, PAPER);
    if (path === "/api/exam-attempts/{id}/draft") return answer(200, DRAFT);
    throw new Error(`unexpected read of ${path}`);
  });
}

beforeEach(() => {
  localStorage.setItem("englow3_lang", "vi");
  client = createQueryClient();
  mocks.get.mockReset();
  backend();
});
afterEach(() => client.clear());

it("shows how far the saved practice got, part by part, without starting an attempt", async () => {
  const onStart = vi.fn();
  render(
    <Page
      exam={exam}
      outline={[
        {
          id: "s1",
          sectionType: "LISTENING",
          orderNo: 1,
          parts: [
            {
              id: "p1",
              orderNo: 1,
              title: "Current Part 1",
              questionCount: 1,
            },
          ],
        },
      ]}
      outlineLoading={false}
      outlineFailed={false}
      onRetryOutline={vi.fn()}
      starting={false}
      onStart={onStart}
    />,
  );
  // The unfinished practice is asked for on its own; its paper and draft only
  // once the learner opens it.
  fireEvent.click(
    await screen.findByRole("button", { name: "Làm tiếp bài dở" }),
  );
  expect(reads("/api/exams/{id}/active-attempts")).toHaveLength(1);
  expect(reads("/api/exams/{id}/active-attempts")[0]?.[1].params).toEqual({
    path: { id: "exam" },
    query: { mode: "PRACTICE" },
  });
  const dialog = await screen.findByRole("dialog");
  expect(within(dialog).getByText(/Đã làm 1\/2 câu/)).toBeInTheDocument();
  expect(reads("/api/exam-attempts/{id}/paper")[0]?.[1].params).toEqual({
    path: { id: "practice" },
  });
  expect(reads("/api/exam-attempts/{id}/draft")[0]?.[1].params).toEqual({
    path: { id: "practice" },
  });
  expect(
    within(dialog).getByRole("progressbar", { name: "Saved Part 1" }),
  ).toHaveAttribute("aria-valuenow", "50");
  expect(within(dialog).queryByText(/Saved question set/)).toBeNull();
  expect(onStart).not.toHaveBeenCalled();
  fireEvent.click(within(dialog).getByRole("button", { name: "Tiếp tục" }));
  expect(onStart).toHaveBeenCalledWith(
    {
      mode: "PRACTICE",
      partIds: ["p1"],
      timeLimitMinutes: 30,
    },
    OpenAttemptChoice.RESUME,
  );
});

it("asks for neither the paper nor the draft until the saved practice is opened", async () => {
  render(
    <Page
      exam={exam}
      outline={[]}
      outlineLoading={false}
      outlineFailed={false}
      onRetryOutline={vi.fn()}
      starting={false}
      onStart={vi.fn()}
    />,
  );
  await screen.findByRole("button", { name: "Làm tiếp bài dở" });

  expect(reads("/api/exam-attempts/{id}/paper")).toHaveLength(0);
  expect(reads("/api/exam-attempts/{id}/draft")).toHaveLength(0);
});

it("does not look for a saved practice on a placement paper, which is only sat in full", async () => {
  render(
    <Page
      exam={{ ...exam, examType: ExamType.PLACEMENT }}
      outline={null}
      outlineLoading={false}
      outlineFailed={false}
      onRetryOutline={vi.fn()}
      starting={false}
      onStart={vi.fn()}
    />,
  );
  await screen.findByRole("button", { name: /Bắt đầu/ });

  expect(mocks.get).not.toHaveBeenCalled();
});

it("does not offer a practice found on an earlier visit while it asks again", async () => {
  const props: ExamOverviewProps = {
    exam,
    outline: [],
    outlineLoading: false,
    outlineFailed: false,
    onRetryOutline: vi.fn(),
    starting: false,
    onStart: vi.fn(),
  };
  const first = render(<Page {...props} />);
  await screen.findByRole("button", { name: "Làm tiếp bài dở" });
  first.unmount();
  // Moving on to another page takes longer than a tick, and a read nobody is
  // watching any more is let go of on the next one.
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });

  // Handed in since: the next answer is that nothing is open, and it has not
  // come yet.
  let answerNow!: (value: unknown) => void;
  mocks.get.mockImplementation(
    () =>
      new Promise((resolve) => {
        answerNow = resolve;
      }),
  );
  render(<Page {...props} />);

  expect(screen.queryByRole("button", { name: "Làm tiếp bài dở" })).toBeNull();
  await act(async () => answerNow(answer(200, [])));
  expect(screen.queryByRole("button", { name: "Làm tiếp bài dở" })).toBeNull();
  // Once on the first visit, and again on the second.
  expect(reads("/api/exams/{id}/active-attempts")).toHaveLength(2);
});

it("describes an IELTS paper as four skills sat section by section, and starts it in full", async () => {
  const onStart = vi.fn();
  render(
    <Page
      exam={{
        ...exam,
        certificateType: "IELTS",
        certificateVariant: "ACADEMIC",
      }}
      outline={[]}
      outlineLoading={false}
      outlineFailed={false}
      onRetryOutline={vi.fn()}
      starting={false}
      onStart={onStart}
    />,
  );
  await screen.findByRole("button", { name: "Làm tiếp bài dở" });
  expect(screen.getByRole("tab", { name: "Luyện tập" })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("tab", { name: "Thi thật" }));
  expect(screen.getByText(/Đề IELTS gồm 4 kỹ năng/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /Bắt đầu thi/ }));
  expect(onStart).toHaveBeenCalledWith({ mode: "FULL" });
});
