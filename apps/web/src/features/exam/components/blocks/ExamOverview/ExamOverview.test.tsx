import { MantineProvider } from "@mantine/core";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, expect, it, vi } from "vitest";
import { ExamOverview, type ExamOverviewProps } from "./index";
import {
  ExamStatus,
  ExamType,
  LearnerAttemptStatus,
  OpenAttemptChoice,
} from "@/lib/graphql/generated";

const mocks = vi.hoisted(() => ({
  active: vi.fn(),
  paper: vi.fn(),
  draft: vi.fn(),
}));
vi.mock("@/lib/graphql/generated/hooks", () => ({
  useActiveExamAttemptQuery: (options: unknown) => mocks.active(options),
  useAttemptPaperQuery: (options: unknown) => mocks.paper(options),
  useExamDraftQuery: (options: unknown) => mocks.draft(options),
}));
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
beforeEach(() => {
  localStorage.setItem("englow3_lang", "vi");
  mocks.active.mockReturnValue({
    data: {
      activeExamAttempt: {
        id: "practice",
        timeLimitSeconds: 1800,
        expiresAt: "2099-01-01T00:00:00Z",
        parts: [{ id: "p1" }],
      },
    },
    loading: false,
  });
  mocks.paper.mockReturnValue({
    data: {
      attemptPaper: {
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
      },
    },
    loading: false,
  });
  mocks.draft.mockReturnValue({
    data: {
      examDraft: {
        answers: [{ questionId: "q1", selectedOptionIds: ["o1"] }],
      },
    },
    loading: false,
  });
});

it("shows how far the saved practice got, part by part, without starting an attempt", async () => {
  const onStart = vi.fn();
  render(
    <MantineProvider>
      <ExamOverview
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
      />
    </MantineProvider>,
  );
  fireEvent.click(screen.getByRole("button", { name: "Làm tiếp bài dở" }));
  const dialog = await screen.findByRole("dialog");
  expect(within(dialog).getByText(/Đã làm 1\/2 câu/)).toBeInTheDocument();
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

it("offers only the full test, and the way back to the sitting, for a full test's paper", () => {
  const onStart = vi.fn();
  render(
    <MantineProvider>
      <ExamOverview
        exam={exam}
        outline={[]}
        outlineLoading={false}
        outlineFailed={false}
        onRetryOutline={vi.fn()}
        starting={false}
        onStart={onStart}
        fullTestBack={{
          href: "/exams/full-tests/sittings/s1",
          label: "Về lượt full test",
        }}
      />
    </MantineProvider>,
  );
  expect(
    screen.queryByRole("tab", { name: "Luyện tập" }),
  ).not.toBeInTheDocument();
  // Both the breadcrumb and the button under the rules lead back to the sitting.
  const back = screen.getAllByRole("link", { name: /Về lượt full test/ });
  expect(back).toHaveLength(2);
  back.forEach((link) =>
    expect(link).toHaveAttribute("href", "/exams/full-tests/sittings/s1"),
  );
  expect(
    screen.queryByRole("link", { name: /thư viện/i }),
  ).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /Bắt đầu thi/ }));
  expect(onStart).toHaveBeenCalledWith({ mode: "FULL" });
  // No practice is looked up when practice is not on offer.
  expect(mocks.active).toHaveBeenLastCalledWith(
    expect.objectContaining({ skip: true }),
  );
});

it("keeps an IELTS paper opened on its own to practice, and sends the real test to its full test", () => {
  const onStart = vi.fn();
  render(
    <MantineProvider>
      <ExamOverview
        exam={{
          ...exam,
          certificateType:
            "IELTS" as ExamOverviewProps["exam"]["certificateType"],
          certificateVariant:
            "ACADEMIC" as ExamOverviewProps["exam"]["certificateVariant"],
        }}
        outline={[]}
        outlineLoading={false}
        outlineFailed={false}
        onRetryOutline={vi.fn()}
        starting={false}
        onStart={onStart}
        fullTestHome={{
          href: "/exams/full-tests/ft1",
          label: "Về đề full test",
        }}
      />
    </MantineProvider>,
  );
  expect(screen.getByRole("link", { name: /Về đề full test/ })).toHaveAttribute(
    "href",
    "/exams/full-tests/ft1",
  );
  fireEvent.click(screen.getByRole("tab", { name: /Thi thật/ }));
  expect(
    screen.queryByRole("button", { name: /Bắt đầu thi/ }),
  ).not.toBeInTheDocument();
  expect(screen.getByRole("link", { name: /Sang full test/ })).toHaveAttribute(
    "href",
    "/exams/full-tests/ft1",
  );
  expect(onStart).not.toHaveBeenCalled();
});
