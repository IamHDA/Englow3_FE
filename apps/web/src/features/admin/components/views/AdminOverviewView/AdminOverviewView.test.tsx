import { createQueryClient } from "@englow3/api";
import { MantineProvider } from "@mantine/core";
import { QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { theme } from "@/lib/mantine/theme";

import { AdminOverviewView } from "./index";

const mocks = vi.hoisted(() => ({ get: vi.fn() }));

vi.mock("@/lib/api/client", () => ({ api: { GET: mocks.get } }));

/** The pair `api.GET` settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

function overview(content: unknown[], pendingReviewTotal = 0) {
  return {
    content,
    pendingReviewTotal,
    learners: 4,
    newLearners: 1,
    activeLearners: 2,
    cardReviews: 40,
    dictationSentences: 12,
    examsSubmitted: 1,
    periodDays: 7,
  };
}

let client = createQueryClient();

/** Reads the overview from `/api/admin/overview`, which the mock answers with `body`. */
async function renderView(body: unknown, status = 200) {
  mocks.get.mockResolvedValue(answer(status, body));
  render(
    <QueryClientProvider client={client}>
      <MantineProvider theme={theme}>
        <AdminOverviewView />
      </MantineProvider>
    </QueryClientProvider>,
  );
}

beforeEach(() => {
  client = createQueryClient();
  mocks.get.mockReset();
});
afterEach(() => client.clear());

describe("AdminOverviewView", () => {
  it("reads every figure from one request to /api/admin/overview", async () => {
    await renderView(
      overview([{ kind: "EXAM", drafts: 0, pendingReview: 0, published: 9 }]),
    );

    expect(await screen.findByText("Tổng quan")).toBeInTheDocument();
    expect(mocks.get).toHaveBeenCalledTimes(1);
    expect(mocks.get).toHaveBeenCalledWith(
      "/api/admin/overview",
      expect.objectContaining({ signal: expect.anything() }),
    );
  });

  // Waiting on review is what needs a decision, so it links straight to the
  // queue of that kind rather than to the full list.
  it("links what waits on review to that kind's review queue", async () => {
    await renderView(
      overview(
        [
          {
            kind: "DICTATION_LESSON",
            drafts: 0,
            pendingReview: 2,
            published: 1,
          },
        ],
        2,
      ),
    );

    const link = (
      await screen.findByText(/bài nghe chép đang chờ duyệt/)
    ).closest("a");
    expect(link).toHaveAttribute(
      "href",
      "/admin/content?kind=DICTATION_LESSON&status=PENDING_REVIEW",
    );
  });

  // Writing and Speaking are questions inside exam papers now: the rows say so
  // and lead to the exam list, which has no status in its address.
  it("labels Writing and Speaking as exam-paper questions and links the exam list", async () => {
    await renderView(
      overview(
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
    );

    const writing = (
      await screen.findByText(/câu Writing trong đề thi đang chờ duyệt/)
    ).closest("a");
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
  it("lists drafts as work still to do", async () => {
    await renderView(
      overview([
        { kind: "FLASHCARD_SET", drafts: 5, pendingReview: 0, published: 0 },
      ]),
    );

    expect(
      await screen.findByText(/bộ thẻ còn ở bản nháp/),
    ).toBeInTheDocument();
    expect(screen.queryByText("Không có việc gì đang chờ.")).toBeNull();
  });

  it("says so when nothing waits", async () => {
    await renderView(
      overview([{ kind: "EXAM", drafts: 0, pendingReview: 0, published: 9 }]),
    );

    expect(
      await screen.findByText(
        "Không có đề chờ duyệt trong các nhóm nội dung bên dưới.",
      ),
    ).toBeInTheDocument();
  });

  it("says the figures could not be loaded instead of showing zeros", async () => {
    await renderView({ code: "BACKEND_DOWN" }, 503);

    expect(
      await screen.findByText("Không tải được số liệu"),
    ).toBeInTheDocument();
  });
});
