import { MantineProvider } from "@mantine/core";
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { theme } from "@/lib/mantine/theme";

import { AdminOverviewView } from "./index";

const query = vi.hoisted(() => ({
  result: {} as { data?: unknown; loading: boolean; error?: unknown },
}));
vi.mock("@/lib/graphql/generated/hooks", () => ({
  useAdminOverviewQuery: () => query.result,
  useAssessmentWorkloadQuery: () => ({
    data: {
      assessmentWorkload: {
        drafts: 0,
        rejected: 0,
        pendingReview: 0,
        published: 0,
        needsReview: 0,
        failed: 0,
        completed: 0,
      },
    },
    loading: false,
  }),
}));

function overview(content: unknown[], pendingReviewTotal = 0) {
  return {
    adminOverview: {
      content,
      pendingReviewTotal,
      learners: 4,
      newLearners: 1,
      activeLearners: 2,
      cardReviews: 40,
      dictationSentences: 12,
      quizzesSubmitted: 3,
      examsSubmitted: 1,
      periodDays: 7,
    },
  };
}

function renderView() {
  render(
    <MantineProvider theme={theme}>
      <AdminOverviewView />
    </MantineProvider>,
  );
}

beforeEach(() => {
  query.result = { loading: false };
});

describe("AdminOverviewView", () => {
  // Waiting on review is what needs a decision, so it links straight to the
  // queue of that kind rather than to the full list.
  it("links what waits on review to that kind's review queue", () => {
    query.result = {
      loading: false,
      data: overview(
        [{ kind: "QUIZ", drafts: 0, pendingReview: 2, published: 1 }],
        2,
      ),
    };
    renderView();

    const link = screen
      .getByText(/bài trắc nghiệm đang chờ duyệt/)
      .closest("a");
    expect(link).toHaveAttribute(
      "href",
      "/admin/content?kind=QUIZ&status=PENDING_REVIEW",
    );
  });

  // Writing and Speaking are questions inside exam papers now: the rows say so
  // and lead to the exam list, which has no status in its address.
  it("labels Writing and Speaking as exam-paper questions and links the exam list", () => {
    query.result = {
      loading: false,
      data: overview(
        [
          {
            kind: "WRITING_ASSESSMENT",
            drafts: 1,
            pendingReview: 2,
            published: 3,
          },
          {
            kind: "SPEAKING_ASSESSMENT",
            drafts: 0,
            pendingReview: 4,
            published: 0,
          },
        ],
        6,
      ),
    };
    renderView();

    const writing = screen
      .getByText(/câu Writing trong đề thi đang chờ duyệt/)
      .closest("a");
    expect(writing).toHaveAttribute("href", "/admin/exams");
    const speaking = screen
      .getByText(/câu Speaking trong đề thi đang chờ duyệt/)
      .closest("a");
    expect(speaking).toHaveAttribute("href", "/admin/exams");
    expect(
      screen.getByText("Câu Writing trong đề thi").closest("a"),
    ).toHaveAttribute("href", "/admin/exams");
    expect(
      screen.getByText("Câu Speaking trong đề thi").closest("a"),
    ).toHaveAttribute("href", "/admin/exams");
  });

  // Imported content lands as drafts; an overview that said "nothing to do"
  // while 35 of them sat there would hide the one job left.
  it("lists drafts as work still to do", () => {
    query.result = {
      loading: false,
      data: overview([
        { kind: "FLASHCARD_SET", drafts: 5, pendingReview: 0, published: 0 },
      ]),
    };
    renderView();

    expect(screen.getByText(/bộ thẻ còn ở bản nháp/)).toBeInTheDocument();
    expect(screen.queryByText("Không có việc gì đang chờ.")).toBeNull();
  });

  it("says so when nothing waits", () => {
    query.result = {
      loading: false,
      data: overview([
        { kind: "EXAM", drafts: 0, pendingReview: 0, published: 9 },
      ]),
    };
    renderView();

    expect(
      screen.getByText(
        "Không có đề chờ duyệt trong các nhóm nội dung bên dưới.",
      ),
    ).toBeInTheDocument();
  });

  it("says the figures could not be loaded instead of showing zeros", () => {
    query.result = { loading: false, error: new Error("down") };
    renderView();

    expect(screen.getByText("Không tải được số liệu")).toBeInTheDocument();
  });
});
