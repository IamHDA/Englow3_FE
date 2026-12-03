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

it("describes an IELTS paper as four skills sat section by section, and starts it in full", () => {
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
      />
    </MantineProvider>,
  );
  expect(screen.getByRole("tab", { name: "Luyện tập" })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("tab", { name: "Thi thật" }));
  expect(screen.getByText(/Đề IELTS gồm 4 kỹ năng/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /Bắt đầu thi/ }));
  expect(onStart).toHaveBeenCalledWith({ mode: "FULL" });
});
