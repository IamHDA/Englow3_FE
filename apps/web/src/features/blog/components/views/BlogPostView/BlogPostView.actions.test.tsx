import { blogKeys, blogQueries, createQueryClient } from "@englow3/api";
import {
  QueryClientProvider,
  useQuery,
  type QueryClient,
} from "@tanstack/react-query";
import { act, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { api } from "@/lib/api/client";

import { createAccountStore } from "../../../testing/accountStore";
import { page, post, summary } from "../../../testing/cacheFixtures";
import { renderInApp, resetLanguage } from "../../../testing/providers";

import { BlogPostView } from "./index";

const mocks = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  put: vi.fn(),
  del: vi.fn(),
  push: vi.fn(),
  show: vi.fn(),
}));
const account = vi.hoisted(() => ({
  store: null as ReturnType<typeof createAccountStore> | null,
}));

vi.mock("@/lib/api/client", () => ({
  api: {
    GET: mocks.get,
    POST: mocks.post,
    PUT: mocks.put,
    DELETE: mocks.del,
  },
}));
vi.mock("@/features/account", async () => {
  const { useSyncExternalStore } = await import("react");
  return {
    useAccountProfile: () =>
      useSyncExternalStore(
        (listener) => account.store!.subscribe(listener),
        () => account.store!.get(),
      ),
  };
});
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: mocks.push }) }));
vi.mock("@mantine/notifications", () => ({
  notifications: { show: mocks.show },
}));

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const WRITER = { userId: "writer-1", displayName: "An", avatarUrl: null };

const comment = (id: string, body: string) => ({
  id,
  postId: "p1",
  body,
  status: "VISIBLE" as const,
  canEdit: true,
  createdAt: "2026-11-16T03:30:00Z",
  editedAt: null,
  author: WRITER,
});

/** The backend, as far as this screen asks it: a post, its comments, and the feed. */
const server = {
  post: post("p1", { author: WRITER, commentCount: 1, canEdit: true }),
  comments: [comment("c1", "First")],
  feed: page(summary("p1"), summary("p2")),
};

function commentPage() {
  return {
    items: server.comments,
    page: 0,
    size: 20,
    totalItems: server.comments.length,
    totalPages: 1,
  };
}

const paths = (calls: ReadonlyArray<ReadonlyArray<unknown>>) =>
  calls.map(([path]) => path);

let client: QueryClient;

/** The feed, held open the way the page behind a post would hold it. */
function FeedOpen() {
  useQuery(blogQueries.postList(api));
  return null;
}

async function draw() {
  renderInApp(
    <QueryClientProvider client={client}>
      <FeedOpen />
      <BlogPostView postId="p1" />
    </QueryClientProvider>,
  );
  await screen.findByText("Body");
  await screen.findByText("First");
  // The feed was read by its own observer; what follows is counted from here.
  await waitFor(() =>
    expect(client.getQueryData(blogKeys.postList())).toBeDefined(),
  );
  mocks.get.mockClear();
}

beforeEach(() => {
  client = createQueryClient();
  vi.clearAllMocks();
  server.post = post("p1", { author: WRITER, commentCount: 1, canEdit: true });
  server.comments = [comment("c1", "First")];
  server.feed = page(summary("p1"), summary("p2"));
  account.store = createAccountStore({
    profile: { id: WRITER.userId },
    hasError: false,
    loading: false,
    refresh: vi.fn().mockResolvedValue(undefined),
  });
  mocks.get.mockImplementation(async (path: string) => {
    switch (path) {
      case "/api/blog/posts/{id}":
        return answer(200, server.post);
      case "/api/blog/posts/{id}/comments":
        return answer(200, commentPage());
      case "/api/blog/posts":
        return answer(200, server.feed);
      default:
        throw new Error(`unexpected read of ${path}`);
    }
  });
});
afterEach(() => {
  resetLanguage();
  client.clear();
});

describe("BlogPostView: writing and deleting comments", () => {
  it("sends the comment, then reads the post and the comments again, so the count and the list both move", async () => {
    mocks.post.mockImplementation(async () => {
      server.comments = [...server.comments, comment("c2", "Second")];
      server.post = { ...server.post, commentCount: 2 };
      return answer(201, server.comments[1]);
    });
    const user = userEvent.setup();
    await draw();

    await user.type(screen.getByLabelText("Bình luận của bạn"), "Second");
    await user.click(screen.getByRole("button", { name: "Gửi bình luận" }));

    expect(await screen.findByText("Second")).toBeInTheDocument();
    expect(mocks.post).toHaveBeenCalledWith("/api/blog/posts/{id}/comments", {
      params: { path: { id: "p1" } },
      body: { body: "Second" },
    });
    expect(paths(mocks.get.mock.calls)).toEqual(
      expect.arrayContaining([
        "/api/blog/posts/{id}",
        "/api/blog/posts/{id}/comments",
      ]),
    );
    expect(
      screen.getByRole("heading", { name: /Bình luận \(2\)/ }),
    ).toBeInTheDocument();
  });

  it("shows what the backend refused and reads nothing again when the comment is refused", async () => {
    mocks.post.mockResolvedValue(answer(400, { code: "BLOG_COMMENT_INVALID" }));
    const user = userEvent.setup();
    await draw();

    await user.type(screen.getByLabelText("Bình luận của bạn"), "x");
    await user.click(screen.getByRole("button", { name: "Gửi bình luận" }));

    await waitFor(() => expect(mocks.post).toHaveBeenCalledTimes(1));
    expect(mocks.get).not.toHaveBeenCalled();
  });

  it("deletes a comment after it is confirmed, then reads the post and the comments again before saying so", async () => {
    mocks.del.mockImplementation(async () => {
      server.comments = [];
      server.post = { ...server.post, commentCount: 0 };
      return answer(204);
    });
    const user = userEvent.setup();
    await draw();

    const own = screen.getByText("First").closest("li")!;
    await user.click(within(own).getByRole("button", { name: "Xóa" }));
    await user.click(
      await screen.findByRole("button", { name: "Xóa bình luận" }),
    );

    await waitFor(() =>
      expect(mocks.show).toHaveBeenCalledWith({
        color: "teal",
        message: "Đã xóa bình luận.",
      }),
    );
    expect(mocks.del).toHaveBeenCalledWith("/api/blog/comments/{commentId}", {
      params: { path: { commentId: "c1" } },
    });
    // Both were read again before the toast: the screen already agrees with the backend.
    expect(paths(mocks.get.mock.calls)).toEqual(
      expect.arrayContaining([
        "/api/blog/posts/{id}",
        "/api/blog/posts/{id}/comments",
      ]),
    );
    expect(screen.queryByText("First")).not.toBeInTheDocument();
  });

  it("edits a comment in place from the answer, without reading the list again", async () => {
    mocks.put.mockResolvedValue(answer(200, comment("c1", "First, edited")));
    const user = userEvent.setup();
    await draw();

    const own = screen.getByText("First").closest("li")!;
    await user.click(within(own).getByRole("button", { name: "Sửa" }));
    const box = within(own).getByRole("textbox");
    await user.clear(box);
    await user.type(box, "First, edited");
    await user.click(within(own).getByRole("button", { name: "Lưu" }));

    expect(await screen.findByText("First, edited")).toBeInTheDocument();
    expect(mocks.put).toHaveBeenCalledWith("/api/blog/comments/{commentId}", {
      params: { path: { commentId: "c1" } },
      body: { body: "First, edited" },
    });
    expect(mocks.get).not.toHaveBeenCalled();
  });
});

describe("BlogPostView: deleting the post", () => {
  it("deletes it, leaves the lists that held it, asks the feed on screen again and goes back to the blog", async () => {
    mocks.del.mockImplementation(async () => {
      server.feed = page(summary("p2"));
      return answer(204);
    });
    client.setQueryData(blogKeys.savedList(), page(summary("p1")));
    const user = userEvent.setup();
    await draw();

    await user.click(screen.getByRole("button", { name: "Xóa bài" }));
    const dialog = await screen.findByRole("dialog");
    await user.click(within(dialog).getByRole("button", { name: "Xóa bài" }));

    await waitFor(() => expect(mocks.push).toHaveBeenCalledWith("/blog"));
    expect(mocks.del).toHaveBeenCalledWith("/api/blog/posts/{id}", {
      params: { path: { id: "p1" } },
    });
    expect(mocks.show).toHaveBeenCalledWith({
      color: "teal",
      message: "Đã xóa bài viết.",
    });
    // Gone from the saved list at once, without a read; the feed on screen is asked again.
    expect(
      client.getQueryData<ReturnType<typeof page>>(blogKeys.savedList())?.items,
    ).toEqual([]);
    await waitFor(() =>
      expect(
        client.getQueryData<ReturnType<typeof page>>(blogKeys.postList())
          ?.items,
      ).toEqual([expect.objectContaining({ id: "p2" })]),
    );
    expect(paths(mocks.get.mock.calls)).toEqual(["/api/blog/posts"]);
  });

  it("forgets the post and does not read it again while the page is still up", async () => {
    mocks.del.mockResolvedValue(answer(204));
    const user = userEvent.setup();
    await draw();

    await user.click(screen.getByRole("button", { name: "Xóa bài" }));
    const dialog = await screen.findByRole("dialog");
    await user.click(within(dialog).getByRole("button", { name: "Xóa bài" }));
    await waitFor(() => expect(mocks.push).toHaveBeenCalled());
    await act(async () => {});

    expect(client.getQueryData(blogKeys.postDetail("p1"))).toBeUndefined();
    expect(paths(mocks.get.mock.calls)).not.toContain("/api/blog/posts/{id}");
  });

  it("keeps the page and says why when the backend refuses", async () => {
    mocks.del.mockResolvedValue(answer(403, { code: "FORBIDDEN" }));
    const user = userEvent.setup();
    await draw();

    await user.click(screen.getByRole("button", { name: "Xóa bài" }));
    const dialog = await screen.findByRole("dialog");
    await user.click(within(dialog).getByRole("button", { name: "Xóa bài" }));

    await waitFor(() => expect(mocks.show).toHaveBeenCalled());
    expect(mocks.show).toHaveBeenCalledWith(
      expect.objectContaining({ color: "warn" }),
    );
    expect(mocks.push).not.toHaveBeenCalled();
    expect(client.getQueryData(blogKeys.postDetail("p1"))).toBeDefined();
    expect(screen.getByText("Body")).toBeInTheDocument();
  });
});
