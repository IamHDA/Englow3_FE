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

import AdminBlogQueueScreen from "@/app/(app)/admin/blog";
import CommunityScreen from "@/app/(app)/(tabs)/community";
import SavedBlogPostsScreen from "@/app/(app)/blog/saved";

const mockGet = jest.fn(),
  mockPost = jest.fn(),
  mockPush = jest.fn();
jest.mock("@/lib/api/client", () => ({
  api: {
    GET: (...args: unknown[]) => mockGet(...args),
    POST: (...args: unknown[]) => mockPost(...args),
  },
}));
jest.mock("expo-router", () => ({
  Stack: { Screen: () => null },
  router: { push: (...args: unknown[]) => mockPush(...args) },
}));

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const card = (id: string, title: string, change: object = {}) => ({
  id,
  title,
  excerpt: `About ${title}`,
  author: { userId: "u2", displayName: "An Nguyen", avatarUrl: null },
  status: "PUBLISHED",
  tags: [{ kind: "SKILL", value: "LISTENING" }],
  likeCount: 2,
  commentCount: 1,
  likedByMe: false,
  savedByMe: false,
  createdAt: "2026-01-01T00:00:00Z",
  editedAt: null,
  ...change,
});

const pageOf = (...items: object[]) => ({
  items,
  page: 0,
  size: 10,
  totalItems: items.length,
  totalPages: 1,
});

const CATALOGUE = {
  skills: ["LISTENING", "READING"],
  levels: ["B1"],
  certificates: ["IELTS"],
};

/**
 * The question's confirm button. The action's name is also the question's title
 * and the label of the button in the queue that opened it, in that order.
 */
const confirmButton = (label: string) => screen.getAllByText(label)[1]!;

const paths = () => mockGet.mock.calls.map(([path]) => path);
const callsTo = (path: string) =>
  mockGet.mock.calls.filter(([called]) => called === path);
const queryOf = (path: string, at = 0) =>
  (callsTo(path)[at]?.[1] as { params: { query: unknown } }).params.query;

let client = createQueryClient();

function renderScreen(element: React.ReactElement) {
  return render(
    <QueryClientProvider client={client}>{element}</QueryClientProvider>,
  );
}

beforeEach(() => {
  jest.clearAllMocks();
  client = createQueryClient();
});

afterEach(async () => {
  await act(async () => {});
  client.clear();
});

describe("the community blog", () => {
  function backend(
    posts: () => unknown = () => answer(200, pageOf(card("p1", "First post"))),
  ) {
    mockGet.mockImplementation(async (path: string) => {
      if (path === "/api/blog/posts") return posts();
      if (path === "/api/blog/tags") return answer(200, CATALOGUE);
      if (path === "/api/friends/requests/incoming/count")
        return answer(200, { count: 2 });
      throw new Error(`unexpected read of ${path}`);
    });
  }

  it("asks for the posts, the tag words and the friend requests together, once each", async () => {
    backend();
    await renderScreen(<CommunityScreen />);

    expect(await screen.findByText("First post")).toBeTruthy();
    expect(await screen.findByText("2 lời mời kết bạn")).toBeTruthy();
    expect(screen.getAllByText("#LISTENING").length).toBeGreaterThan(0);

    expect([...paths()].sort()).toEqual([
      "/api/blog/posts",
      "/api/blog/tags",
      "/api/friends/requests/incoming/count",
    ]);
    expect(queryOf("/api/blog/posts")).toEqual({
      sort: "NEWEST",
      page: 0,
      size: 10,
    });
  });

  it("asks for another order, or a skill, as a read of its own", async () => {
    backend();
    await renderScreen(<CommunityScreen />);
    await screen.findByText("First post");

    await fireEvent.press(screen.getByText("Nhiều thích"));
    await waitFor(() => expect(callsTo("/api/blog/posts")).toHaveLength(2));
    expect(queryOf("/api/blog/posts", 1)).toEqual({
      sort: "MOST_LIKED",
      page: 0,
      size: 10,
    });

    await fireEvent.press(screen.getByText("#READING"));
    await waitFor(() => expect(callsTo("/api/blog/posts")).toHaveLength(3));
    expect(queryOf("/api/blog/posts", 2)).toEqual({
      skill: "READING",
      sort: "MOST_LIKED",
      page: 0,
      size: 10,
    });
    // The words and the requests were not asked for again.
    expect(callsTo("/api/blog/tags")).toHaveLength(1);
  });

  it("opens a post carrying whether it is saved", async () => {
    backend(() =>
      answer(200, pageOf(card("p1", "First post", { savedByMe: true }))),
    );
    await renderScreen(<CommunityScreen />);

    await fireEvent.press(await screen.findByText("First post"));

    expect(mockPush).toHaveBeenCalledWith({
      pathname: "/blog/[postId]",
      params: { postId: "p1", saved: "1" },
    });
  });

  it("says when nothing matches", async () => {
    backend(() => answer(200, pageOf()));
    await renderScreen(<CommunityScreen />);

    expect(await screen.findByText("Chưa có bài viết phù hợp")).toBeTruthy();
  });

  it("offers a retry when the posts cannot be read, and shows them once they can", async () => {
    backend(() => answer(503, {}));
    await renderScreen(<CommunityScreen />);

    const retry = await screen.findByText("Thử lại");
    backend();
    await fireEvent.press(retry);

    expect(await screen.findByText("First post")).toBeTruthy();
  });
});

describe("the saved posts", () => {
  it("reads the first page of 10 and lists it", async () => {
    mockGet.mockResolvedValue(
      answer(200, pageOf(card("p1", "Kept post", { savedByMe: true }))),
    );
    await renderScreen(<SavedBlogPostsScreen />);

    expect(await screen.findByText("Kept post")).toBeTruthy();
    expect(paths()).toEqual(["/api/blog/saved-posts"]);
    expect(queryOf("/api/blog/saved-posts")).toEqual({ page: 0, size: 10 });
  });

  it("says when nothing is saved", async () => {
    mockGet.mockResolvedValue(answer(200, pageOf()));
    await renderScreen(<SavedBlogPostsScreen />);

    expect(await screen.findByText("Bạn chưa lưu bài nào")).toBeTruthy();
  });

  it("offers a retry when the list cannot be read", async () => {
    mockGet.mockResolvedValue(answer(503, {}));
    await renderScreen(<SavedBlogPostsScreen />);

    const retry = await screen.findByText("Thử lại");
    mockGet.mockResolvedValue(answer(200, pageOf(card("p1", "Kept post"))));
    await fireEvent.press(retry);

    expect(await screen.findByText("Kept post")).toBeTruthy();
  });
});

describe("the moderators' queue", () => {
  const item = {
    targetType: "POST",
    targetId: "t1",
    targetStatus: "PUBLISHED",
    title: "Reported post",
    excerpt: "It was reported",
    author: { userId: "u2", displayName: "An Nguyen", avatarUrl: null },
    openReports: 2,
    reasons: ["SPAM"],
    lastReportedAt: "2026-01-02T00:00:00Z",
  };
  const queue = (...items: object[]) => ({
    items,
    page: 0,
    size: 15,
    totalItems: items.length,
    totalPages: 1,
  });

  it("reads the queue, most reported first, 15 to a page, and narrows it by kind", async () => {
    mockGet.mockResolvedValue(answer(200, queue(item)));
    await renderScreen(<AdminBlogQueueScreen />);

    expect(await screen.findByText("Reported post")).toBeTruthy();
    expect(queryOf("/api/admin/blog/queue")).toEqual({
      sort: "MOST_REPORTED",
      page: 0,
      size: 15,
    });

    await fireEvent.press(screen.getByText("Bình luận"));
    await waitFor(() =>
      expect(callsTo("/api/admin/blog/queue")).toHaveLength(2),
    );
    expect(queryOf("/api/admin/blog/queue", 1)).toEqual({
      type: "COMMENT",
      sort: "MOST_REPORTED",
      page: 0,
      size: 15,
    });
  });

  it("hides a post with a reason and reads the queue again", async () => {
    mockGet.mockResolvedValue(answer(200, queue(item)));
    mockPost.mockResolvedValue(answer(200, { targetStatus: "HIDDEN" }));
    await renderScreen(<AdminBlogQueueScreen />);
    await screen.findByText("Reported post");

    await fireEvent.press(screen.getByText("Ẩn"));
    await fireEvent.changeText(
      await screen.findByPlaceholderText("Lý do"),
      "Spam",
    );
    mockGet.mockResolvedValue(answer(200, queue()));
    await fireEvent.press(confirmButton("Ẩn"));

    await waitFor(() =>
      expect(mockPost).toHaveBeenCalledWith(
        "/api/admin/blog/targets/{type}/{id}/actions",
        expect.objectContaining({
          params: { path: { type: "post", id: "t1" } },
          body: { action: "HIDE", reason: "Spam" },
        }),
      ),
    );
    await waitFor(() =>
      expect(callsTo("/api/admin/blog/queue")).toHaveLength(2),
    );
    expect(
      await screen.findByText("Không có nội dung bị báo cáo"),
    ).toBeTruthy();
  });

  it("asks before removing, and removes only when told to", async () => {
    mockGet.mockResolvedValue(answer(200, queue(item)));
    const alert = jest.spyOn(Alert, "alert").mockImplementation(() => {});
    await renderScreen(<AdminBlogQueueScreen />);
    await screen.findByText("Reported post");

    await fireEvent.press(screen.getByText("Gỡ"));

    expect(alert).toHaveBeenCalledWith(
      "Gỡ nội dung?",
      expect.any(String),
      expect.any(Array),
    );
    expect(mockPost).not.toHaveBeenCalled();
    alert.mockRestore();
  });

  it("shows why a reply failed and keeps the queue", async () => {
    mockGet.mockResolvedValue(answer(200, queue(item)));
    mockPost.mockResolvedValue(answer(503, {}));
    await renderScreen(<AdminBlogQueueScreen />);
    await screen.findByText("Reported post");

    await fireEvent.press(screen.getByText("Bỏ qua báo cáo"));
    await fireEvent.changeText(
      await screen.findByPlaceholderText("Lý do"),
      "Fine",
    );
    await fireEvent.press(confirmButton("Bỏ qua báo cáo"));

    await waitFor(() => expect(mockPost).toHaveBeenCalledTimes(1));
    expect(screen.getByText("Reported post")).toBeTruthy();
    // Nothing was refreshed: the action did not happen.
    expect(callsTo("/api/admin/blog/queue")).toHaveLength(1);
  });
});
