import { blogKeys, createQueryClient } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react-native";
import { Alert } from "react-native";

import BlogPostScreen from "@/app/(app)/blog/[postId]/index";

const mockGet = jest.fn(),
  mockPost = jest.fn(),
  mockPut = jest.fn(),
  mockDelete = jest.fn(),
  mockPush = jest.fn(),
  mockBack = jest.fn();
let mockParams: { postId: string; saved?: string } = {
  postId: "p1",
  saved: "0",
};
jest.mock("@/lib/api/client", () => ({
  api: {
    GET: (...args: unknown[]) => mockGet(...args),
    POST: (...args: unknown[]) => mockPost(...args),
    PUT: (...args: unknown[]) => mockPut(...args),
    DELETE: (...args: unknown[]) => mockDelete(...args),
  },
}));
jest.mock("expo-router", () => ({
  // The header's menu is drawn where the screen sets it, so it can be pressed.
  Stack: {
    Screen: ({
      options,
    }: {
      options?: { headerRight?: () => React.ReactNode };
    }) => options?.headerRight?.() ?? null,
  },
  router: {
    push: (...args: unknown[]) => mockPush(...args),
    back: () => mockBack(),
  },
  useLocalSearchParams: () => mockParams,
}));

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const AUTHOR = { userId: "u2", displayName: "An Nguyen", avatarUrl: null };

const post = (change: object = {}) => ({
  id: "p1",
  title: "A post",
  body: "Some words",
  images: [],
  author: AUTHOR,
  tags: [{ kind: "SKILL", value: "LISTENING" }],
  status: "PUBLISHED",
  version: 3,
  likeCount: 5,
  commentCount: 1,
  likedByMe: false,
  canEdit: false,
  canInteract: true,
  createdAt: "2026-01-01T00:00:00Z",
  editedAt: null,
  moderationNote: null,
  ...change,
});

const comment = (id: string, body: string, change: object = {}) => ({
  id,
  postId: "p1",
  author: AUTHOR,
  body,
  status: "VISIBLE",
  canEdit: false,
  createdAt: "2026-01-02T00:00:00Z",
  editedAt: null,
  ...change,
});

const commentPage = (...items: object[]) => ({
  items,
  page: 0,
  size: 20,
  totalItems: items.length,
  totalPages: 1,
});

function backend(
  overrides: { post?: () => unknown; comments?: () => unknown } = {},
) {
  mockGet.mockImplementation(async (path: string) => {
    if (path === "/api/blog/posts/{id}")
      return overrides.post?.() ?? answer(200, post());
    if (path === "/api/blog/posts/{id}/comments")
      return (
        overrides.comments?.() ??
        answer(200, commentPage(comment("c1", "First comment")))
      );
    throw new Error(`unexpected read of ${path}`);
  });
}

const callsTo = (path: string) =>
  mockGet.mock.calls.filter(([called]) => called === path);

/** Presses a button of the last sheet the screen opened with `Alert.alert`. */
async function chooseInAlert(
  alert: jest.SpyInstance,
  text: string,
): Promise<void> {
  const buttons = alert.mock.calls.at(-1)?.[2] as
    { text: string; onPress?: () => void }[] | undefined;
  const button = buttons?.find((entry) => entry.text === text);
  if (!button?.onPress) throw new Error(`no "${text}" in the sheet`);
  await act(async () => button.onPress?.());
}

let client = createQueryClient();
let alert: jest.SpyInstance;

function renderScreen() {
  return render(
    <QueryClientProvider client={client}>
      <BlogPostScreen />
    </QueryClientProvider>,
  );
}

beforeEach(() => {
  jest.clearAllMocks();
  mockParams = { postId: "p1", saved: "0" };
  client = createQueryClient();
  alert = jest.spyOn(Alert, "alert").mockImplementation(() => {});
});

afterEach(async () => {
  alert.mockRestore();
  await act(async () => {});
  client.clear();
});

describe("reading a post", () => {
  it("reads the post and its first 20 comments once each", async () => {
    backend();
    await renderScreen();

    expect(await screen.findByText("A post")).toBeTruthy();
    expect(await screen.findByText("First comment")).toBeTruthy();
    expect(screen.getByText("Bình luận (1)")).toBeTruthy();
    expect(callsTo("/api/blog/posts/{id}")).toHaveLength(1);
    expect(callsTo("/api/blog/posts/{id}/comments")).toHaveLength(1);
    expect(callsTo("/api/blog/posts/{id}/comments")[0]?.[1]).toMatchObject({
      params: { path: { id: "p1" }, query: { page: 0, size: 20 } },
    });
  });

  it("shows the copy the cache holds at once and reads the post again", async () => {
    // The fresh read is held until the cached copy has been seen: left to
    // settle on its own, it can land first on a slow runner and replace it.
    let release = () => {};
    const held = new Promise<void>((resolve) => {
      release = resolve;
    });
    backend({
      post: async () => {
        await held;
        return answer(200, post({ title: "Fresh title" }));
      },
    });
    client.setQueryData(blogKeys.postDetail("p1"), post({ title: "Cached" }));
    await renderScreen();

    expect(screen.getByText("Cached")).toBeTruthy();
    await act(async () => release());
    expect(await screen.findByText("Fresh title")).toBeTruthy();
  });

  it("offers a retry when the post cannot be read, and shows it once it can", async () => {
    backend({ post: () => answer(503, {}) });
    await renderScreen();

    const retry = await screen.findByText("Thử lại");
    backend();
    await fireEvent.press(retry);

    expect(await screen.findByText("A post")).toBeTruthy();
  });

  it("says the post is not found, with no retry, when there is none", async () => {
    backend({
      post: () => answer(404, { code: "BLOG_POST_NOT_FOUND", message: "x" }),
    });
    await renderScreen();

    expect(
      await screen.findByText("Không tìm thấy nội dung này."),
    ).toBeTruthy();
    expect(screen.queryByText("Thử lại")).toBeNull();
  });

  it("hides likes and comments from someone who may not interact", async () => {
    backend({ post: () => answer(200, post({ canInteract: false })) });
    await renderScreen();
    await screen.findByText("A post");

    expect(screen.queryByText("Lưu")).toBeNull();
    expect(screen.queryByText("Gửi bình luận")).toBeNull();
  });
});

describe("liking and saving", () => {
  it("likes the post and reads it again for the new count", async () => {
    backend();
    mockPut.mockResolvedValue(answer(200, { liked: true, likeCount: 6 }));
    await renderScreen();
    await screen.findByText("A post");

    backend({
      post: () => answer(200, post({ likedByMe: true, likeCount: 6 })),
    });
    await fireEvent.press(screen.getByText("5"));

    await waitFor(() =>
      expect(mockPut).toHaveBeenCalledWith(
        "/api/blog/posts/{id}/like",
        expect.objectContaining({ params: { path: { id: "p1" } } }),
      ),
    );
    expect(await screen.findByText("6")).toBeTruthy();
    expect(callsTo("/api/blog/posts/{id}")).toHaveLength(2);
    // The comments are not read again for a like.
    expect(callsTo("/api/blog/posts/{id}/comments")).toHaveLength(1);
  });

  it("unlikes a post that was liked", async () => {
    backend({ post: () => answer(200, post({ likedByMe: true })) });
    mockDelete.mockResolvedValue(answer(200, { liked: false, likeCount: 4 }));
    await renderScreen();

    await fireEvent.press(await screen.findByText("5"));

    await waitFor(() =>
      expect(mockDelete).toHaveBeenCalledWith(
        "/api/blog/posts/{id}/like",
        expect.objectContaining({ params: { path: { id: "p1" } } }),
      ),
    );
  });

  it("tells the person when the like was refused and does not read the post again", async () => {
    backend();
    mockPut.mockResolvedValue(answer(503, {}));
    await renderScreen();

    await fireEvent.press(await screen.findByText("5"));

    await waitFor(() => expect(mockPut).toHaveBeenCalledTimes(1));
    expect(callsTo("/api/blog/posts/{id}")).toHaveLength(1);
  });

  it("saves the post and shows it as saved, from what the server answered", async () => {
    backend();
    mockPut.mockResolvedValue(answer(200, { saved: true }));
    await renderScreen();

    await fireEvent.press(await screen.findByText("Lưu"));

    expect(await screen.findByText("Đã lưu")).toBeTruthy();
    expect(mockPut).toHaveBeenCalledWith(
      "/api/blog/posts/{id}/save",
      expect.objectContaining({ params: { path: { id: "p1" } } }),
    );
  });

  it("starts from the list's word on whether it is saved, and unsaves", async () => {
    mockParams = { postId: "p1", saved: "1" };
    backend();
    mockDelete.mockResolvedValue(answer(200, { saved: false }));
    await renderScreen();

    await fireEvent.press(await screen.findByText("Đã lưu"));

    expect(await screen.findByText("Lưu")).toBeTruthy();
    expect(mockDelete).toHaveBeenCalledWith(
      "/api/blog/posts/{id}/save",
      expect.objectContaining({ params: { path: { id: "p1" } } }),
    );
  });
});

describe("the post's menu", () => {
  it("deletes the post once confirmed and goes back", async () => {
    backend({ post: () => answer(200, post({ canEdit: true })) });
    mockDelete.mockResolvedValue(answer(204));
    await renderScreen();

    await fireEvent.press(await screen.findByLabelText("Tuỳ chọn bài viết"));
    await chooseInAlert(alert, "Xoá bài");
    await chooseInAlert(alert, "Xoá");

    await waitFor(() => expect(mockBack).toHaveBeenCalledTimes(1));
    expect(mockDelete).toHaveBeenCalledWith(
      "/api/blog/posts/{id}",
      expect.objectContaining({ params: { path: { id: "p1" } } }),
    );
  });

  it("stays on the post and says why when it cannot be deleted", async () => {
    backend({ post: () => answer(200, post({ canEdit: true })) });
    mockDelete.mockResolvedValue(answer(503, {}));
    await renderScreen();

    await fireEvent.press(await screen.findByLabelText("Tuỳ chọn bài viết"));
    await chooseInAlert(alert, "Xoá bài");
    await chooseInAlert(alert, "Xoá");

    await waitFor(() => expect(mockDelete).toHaveBeenCalledTimes(1));
    expect(mockBack).not.toHaveBeenCalled();
  });

  it("opens the editor for whoever may edit", async () => {
    backend({ post: () => answer(200, post({ canEdit: true })) });
    await renderScreen();

    await fireEvent.press(await screen.findByLabelText("Tuỳ chọn bài viết"));
    await chooseInAlert(alert, "Sửa bài");

    expect(mockPush).toHaveBeenCalledWith({
      pathname: "/blog/[postId]/edit",
      params: { postId: "p1" },
    });
  });

  it("reports someone else's post with the reason chosen", async () => {
    backend();
    mockPost.mockResolvedValue(answer(201, { id: "r1" }));
    await renderScreen();

    await fireEvent.press(await screen.findByLabelText("Tuỳ chọn bài viết"));
    await chooseInAlert(alert, "Báo cáo");
    await chooseInAlert(alert, "Spam / quảng cáo");

    expect(await screen.findByText("Đã gửi báo cáo. Cảm ơn bạn.")).toBeTruthy();
    expect(mockPost).toHaveBeenCalledWith(
      "/api/blog/posts/{id}/reports",
      expect.objectContaining({
        params: { path: { id: "p1" } },
        body: { reason: "SPAM", detail: undefined },
      }),
    );
  });
});

describe("comments", () => {
  it("posts a comment trimmed, then reads the comments and the post again", async () => {
    backend();
    mockPost.mockResolvedValue(answer(201, comment("c2", "Nice")));
    await renderScreen();
    await screen.findByText("First comment");

    await fireEvent.changeText(screen.getByLabelText("Bình luận"), "  Nice  ");
    backend({
      comments: () =>
        answer(
          200,
          commentPage(comment("c1", "First comment"), comment("c2", "Nice")),
        ),
    });
    await fireEvent.press(screen.getByText("Gửi bình luận"));

    expect(await screen.findByText("Nice")).toBeTruthy();
    expect(mockPost).toHaveBeenCalledWith(
      "/api/blog/posts/{id}/comments",
      expect.objectContaining({
        params: { path: { id: "p1" } },
        body: { body: "Nice" },
      }),
    );
    expect(callsTo("/api/blog/posts/{id}/comments")).toHaveLength(2);
    expect(callsTo("/api/blog/posts/{id}")).toHaveLength(2);
    expect(screen.getByLabelText("Bình luận").props.value).toBe("");
  });

  it("keeps what was typed when the comment is refused", async () => {
    backend();
    mockPost.mockResolvedValue(answer(400, { code: "BLOG_COMMENT_INVALID" }));
    await renderScreen();
    await screen.findByText("First comment");

    await fireEvent.changeText(screen.getByLabelText("Bình luận"), "Nope");
    await fireEvent.press(screen.getByText("Gửi bình luận"));

    await waitFor(() => expect(mockPost).toHaveBeenCalledTimes(1));
    expect(screen.getByLabelText("Bình luận").props.value).toBe("Nope");
    expect(callsTo("/api/blog/posts/{id}/comments")).toHaveLength(1);
  });

  it("edits the person's own comment and shows the saved text", async () => {
    backend({
      comments: () =>
        answer(
          200,
          commentPage(comment("c1", "First comment", { canEdit: true })),
        ),
    });
    mockPut.mockResolvedValue(
      answer(200, comment("c1", "Better comment", { canEdit: true })),
    );
    await renderScreen();

    await fireEvent.press(await screen.findByLabelText("Tuỳ chọn bình luận"));
    await chooseInAlert(alert, "Sửa");
    await fireEvent.changeText(
      screen.getByLabelText("Sửa bình luận"),
      " Better comment ",
    );
    backend({
      comments: () =>
        answer(
          200,
          commentPage(comment("c1", "Better comment", { canEdit: true })),
        ),
    });
    // The comment's own button comes after the post's "Lưu".
    await fireEvent.press(screen.getAllByText("Lưu").at(-1)!);

    expect(await screen.findByText("Better comment")).toBeTruthy();
    expect(mockPut).toHaveBeenCalledWith(
      "/api/blog/comments/{commentId}",
      expect.objectContaining({
        params: { path: { commentId: "c1" } },
        body: { body: "Better comment" },
      }),
    );
    expect(screen.queryByLabelText("Sửa bình luận")).toBeNull();
  });

  it("writes the saved comment into the cached pages even if reading them again fails", async () => {
    backend({
      comments: () =>
        answer(
          200,
          commentPage(comment("c1", "First comment", { canEdit: true })),
        ),
    });
    mockPut.mockResolvedValue(
      answer(200, comment("c1", "Better comment", { canEdit: true })),
    );
    await renderScreen();

    await fireEvent.press(await screen.findByLabelText("Tuỳ chọn bình luận"));
    await chooseInAlert(alert, "Sửa");
    await fireEvent.changeText(
      screen.getByLabelText("Sửa bình luận"),
      "Better comment",
    );
    backend({ comments: () => answer(503, {}) });
    // The comment's own button comes after the post's "Lưu".
    await fireEvent.press(screen.getAllByText("Lưu").at(-1)!);

    expect(await screen.findByText("Better comment")).toBeTruthy();
  });

  it("deletes the person's own comment and reads the comments again", async () => {
    backend({
      comments: () =>
        answer(
          200,
          commentPage(comment("c1", "First comment", { canEdit: true })),
        ),
    });
    mockDelete.mockResolvedValue(answer(204));
    await renderScreen();

    await fireEvent.press(await screen.findByLabelText("Tuỳ chọn bình luận"));
    backend({ comments: () => answer(200, commentPage()) });
    await chooseInAlert(alert, "Xoá");

    await waitFor(() => expect(screen.queryByText("First comment")).toBeNull());
    expect(mockDelete).toHaveBeenCalledWith(
      "/api/blog/comments/{commentId}",
      expect.objectContaining({ params: { path: { commentId: "c1" } } }),
    );
    expect(callsTo("/api/blog/posts/{id}/comments")).toHaveLength(2);
  });

  it("reports someone else's comment", async () => {
    backend();
    mockPost.mockResolvedValue(answer(201, { id: "r1" }));
    await renderScreen();

    await fireEvent.press(await screen.findByLabelText("Tuỳ chọn bình luận"));
    await chooseInAlert(alert, "Báo cáo");
    await chooseInAlert(alert, "Quấy rối, xúc phạm");

    await waitFor(() =>
      expect(mockPost).toHaveBeenCalledWith(
        "/api/blog/comments/{id}/reports",
        expect.objectContaining({
          params: { path: { id: "c1" } },
          body: { reason: "HARASSMENT", detail: undefined },
        }),
      ),
    );
  });
});
