import { createQueryClient } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { renderInApp, resetLanguage } from "../../../testing/providers";

import { AdminBlogQueueView } from "./index";

const mocks = vi.hoisted(() => ({ get: vi.fn() }));

vi.mock("@/lib/api/client", () => ({ api: { GET: mocks.get } }));

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const item = (id: string, title: string, change: object = {}) => ({
  targetType: "POST",
  targetId: id,
  targetStatus: "PUBLISHED",
  title,
  excerpt: `About ${title}`,
  author: { userId: "u2", displayName: "An Nguyen", avatarUrl: null },
  openReports: 2,
  reasons: ["SPAM"],
  firstReportedAt: "2026-01-01T00:00:00Z",
  lastReportedAt: "2026-01-02T00:00:00Z",
  ...change,
});

const queue = (...items: object[]) => ({
  items,
  page: 0,
  size: 20,
  totalItems: items.length,
  totalPages: items.length > 0 ? 1 : 0,
});

const reads = () => mocks.get.mock.calls;
const queryOf = (at: number) => reads()[at]?.[1].params.query;

let client = createQueryClient();

function draw() {
  return renderInApp(
    <QueryClientProvider client={client}>
      <AdminBlogQueueView />
    </QueryClientProvider>,
  );
}

beforeEach(() => {
  client = createQueryClient();
  vi.clearAllMocks();
});
afterEach(() => {
  resetLanguage();
  client.clear();
});

describe("AdminBlogQueueView", () => {
  it("reads the first page of 20, oldest first, once", async () => {
    mocks.get.mockResolvedValue(
      answer(200, queue(item("t1", "Reported post"))),
    );
    draw();

    expect(await screen.findByText("Reported post")).toBeInTheDocument();
    expect(reads()).toHaveLength(1);
    expect(reads()[0]?.[0]).toBe("/api/admin/blog/queue");
    expect(queryOf(0)).toEqual({ sort: "OLDEST", page: 0, size: 20 });
  });

  it("asks for one kind of content, or another order, as a read of its own", async () => {
    const user = userEvent.setup();
    mocks.get.mockResolvedValue(
      answer(200, queue(item("t1", "Reported post"))),
    );
    draw();
    await screen.findByText("Reported post");

    await user.click(screen.getByText("Bình luận"));
    await waitFor(() => expect(reads()).toHaveLength(2));
    expect(queryOf(1)).toEqual({
      type: "COMMENT",
      sort: "OLDEST",
      page: 0,
      size: 20,
    });

    await user.click(screen.getByText("Nhiều báo cáo nhất"));
    await waitFor(() => expect(reads()).toHaveLength(3));
    expect(queryOf(2)).toEqual({
      type: "COMMENT",
      sort: "MOST_REPORTED",
      page: 0,
      size: 20,
    });
  });

  it("keeps the rows on screen, marked busy, while another tab is read", async () => {
    const user = userEvent.setup();
    mocks.get.mockResolvedValueOnce(
      answer(200, queue(item("t1", "Reported post"))),
    );
    draw();
    await screen.findByText("Reported post");

    let answerComments: (value: unknown) => void = () => undefined;
    mocks.get.mockReturnValueOnce(
      new Promise((resolve) => (answerComments = resolve)),
    );
    await user.click(screen.getByText("Bình luận"));

    await waitFor(() => expect(reads()).toHaveLength(2));
    expect(screen.getByText("Reported post")).toBeInTheDocument();
    expect(
      screen.getByText("Reported post").closest("[aria-busy]"),
    ).toHaveAttribute("aria-busy", "true");

    answerComments(
      answer(
        200,
        queue(
          item("c1", "A comment", { targetType: "COMMENT", title: "Post" }),
        ),
      ),
    );
    expect(await screen.findByText("About A comment")).toBeInTheDocument();
    expect(screen.queryByText("Reported post")).not.toBeInTheDocument();
  });

  it("says when nothing waits for a moderator", async () => {
    mocks.get.mockResolvedValue(answer(200, queue()));
    draw();

    expect(
      await screen.findByText("Không có nội dung nào cần xem xét"),
    ).toBeInTheDocument();
  });

  it("offers a retry when the queue cannot be read, and shows it once it can", async () => {
    const user = userEvent.setup();
    mocks.get.mockResolvedValue(answer(503, {}));
    draw();

    const retry = await screen.findByRole("button", { name: /Thử lại/ });
    mocks.get.mockResolvedValue(
      answer(200, queue(item("t1", "Reported post"))),
    );
    await user.click(retry);

    expect(await screen.findByText("Reported post")).toBeInTheDocument();
  });

  it("shows the no-access page, with no retry, to an account the backend refuses", async () => {
    mocks.get.mockResolvedValue(answer(403, { code: "FORBIDDEN" }));
    draw();

    await waitFor(() => expect(reads()).toHaveLength(1));
    await screen.findByRole("heading", { level: 1 });
    expect(screen.queryByRole("button", { name: /Thử lại/ })).toBeNull();
    expect(screen.queryByText("Không tải được hàng đợi")).toBeNull();
  });
});
