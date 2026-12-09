import { blogKeys, createQueryClient } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { page, summary } from "../../../testing/cacheFixtures";
import { renderInApp, resetLanguage } from "../../../testing/providers";

import { BlogSavedView } from "./index";

const mocks = vi.hoisted(() => ({
  get: vi.fn(),
  del: vi.fn(),
  show: vi.fn(),
}));

vi.mock("@/lib/api/client", () => ({
  api: { GET: mocks.get, PUT: vi.fn(), DELETE: mocks.del },
}));
vi.mock("@mantine/notifications", () => ({
  notifications: { show: mocks.show },
}));

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const kept = (id: string) =>
  summary(id, { title: `Kept ${id}`, savedByMe: true });

const reads = () =>
  mocks.get.mock.calls.filter(([path]) => path === "/api/blog/saved-posts");

let client = createQueryClient();

function draw() {
  return renderInApp(
    <QueryClientProvider client={client}>
      <BlogSavedView />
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

describe("BlogSavedView", () => {
  it("reads the first page of 10 once and lists it", async () => {
    mocks.get.mockResolvedValue(answer(200, page(kept("p1"), kept("p2"))));
    draw();

    expect(await screen.findByText("Kept p1")).toBeInTheDocument();
    expect(screen.getByText("Kept p2")).toBeInTheDocument();
    expect(reads()).toHaveLength(1);
    expect(reads()[0]?.[1].params.query).toEqual({ page: 0, size: 10 });
  });

  it("says when nothing is saved", async () => {
    mocks.get.mockResolvedValue(answer(200, { ...page(), totalPages: 0 }));
    draw();

    expect(
      await screen.findByText("Bạn chưa lưu bài viết nào"),
    ).toBeInTheDocument();
  });

  it("offers a retry when the list cannot be read, and shows it once it can", async () => {
    const user = userEvent.setup();
    mocks.get.mockResolvedValue(answer(503, {}));
    draw();

    const retry = await screen.findByRole("button", { name: /Thử lại/ });
    mocks.get.mockResolvedValue(answer(200, page(kept("p1"))));
    await user.click(retry);

    expect(await screen.findByText("Kept p1")).toBeInTheDocument();
  });

  it("takes a post off the list when it is unsaved, by reading the list again", async () => {
    const user = userEvent.setup();
    mocks.get.mockResolvedValue(answer(200, page(kept("p1"), kept("p2"))));
    mocks.del.mockResolvedValue(answer(200, { saved: false }));
    // The list page's count, left in the cache by a visit to it.
    client.setQueryData(blogKeys.savedCount(), 2);
    draw();
    await screen.findByText("Kept p1");

    mocks.get.mockResolvedValue(answer(200, page(kept("p2"))));
    const row = screen.getByText("Kept p1").closest("article")!;
    await user.click(within(row).getByRole("button", { name: /Bỏ lưu/ }));

    await waitFor(() =>
      expect(mocks.del).toHaveBeenCalledWith("/api/blog/posts/{id}/save", {
        params: { path: { id: "p1" } },
      }),
    );
    await waitFor(() =>
      expect(screen.queryByText("Kept p1")).not.toBeInTheDocument(),
    );
    expect(screen.getByText("Kept p2")).toBeInTheDocument();
    expect(reads()).toHaveLength(2);
    // The count the list page shows is out of date now too.
    expect(client.getQueryState(blogKeys.savedCount())?.isInvalidated).toBe(
      true,
    );
  });

  it("keeps the post on the list and says so when the unsave is refused", async () => {
    const user = userEvent.setup();
    mocks.get.mockResolvedValue(answer(200, page(kept("p1"))));
    mocks.del.mockResolvedValue(answer(503, {}));
    draw();
    await screen.findByText("Kept p1");

    const row = screen.getByText("Kept p1").closest("article")!;
    await user.click(within(row).getByRole("button", { name: /Bỏ lưu/ }));

    await waitFor(() => expect(mocks.show).toHaveBeenCalledTimes(1));
    expect(screen.getByText("Kept p1")).toBeInTheDocument();
    expect(reads()).toHaveLength(1);
  });
});
