import { createQueryClient } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react-native";

import UserWallScreen from "@/app/(app)/people/[userId]";

const mockGet = jest.fn();
const mockPost = jest.fn();
jest.mock("@/lib/api/client", () => ({
  api: {
    GET: (...args: unknown[]) => mockGet(...args),
    POST: (...args: unknown[]) => mockPost(...args),
    DELETE: jest.fn(),
  },
}));
jest.mock("expo-router", () => ({
  Stack: { Screen: () => null },
  useLocalSearchParams: () => ({ userId: "u2" }),
}));
jest.mock("@/features/blog/PostCard", () => {
  const { Text } = jest.requireActual("react-native");
  return {
    PostCard: ({ post }: { post: { title: string } }) => (
      <Text>{post.title}</Text>
    ),
  };
});

/** The pair `api.GET` settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const PROFILE = {
  userId: "u2",
  displayName: "An Nguyen",
  avatarUrl: null,
  bannerUrl: null,
  staff: false,
  joinedAt: "2026-01-01T00:00:00Z",
};

const POSTS = {
  items: [{ id: "p1", title: "A first post" }],
  page: 0,
  size: 10,
  totalItems: 1,
  totalPages: 1,
};

/** The wall as the backend answers it: how the viewer stands, the friend count and the profile. */
const wall = (relationship: string) =>
  answer(200, {
    userId: "u2",
    relationship: { userId: "u2", relationship, requestId: null },
    friendCount: 7,
    profile: PROFILE,
  });

function backend(
  overrides: { wall?: () => unknown; posts?: () => unknown } = {},
) {
  mockGet.mockImplementation(async (path: string) =>
    path === "/api/blog/posts"
      ? (overrides.posts?.() ?? answer(200, POSTS))
      : (overrides.wall?.() ?? wall("FRIENDS")),
  );
}

const callsTo = (path: string) =>
  mockGet.mock.calls.filter(([called]) => called === path);

let client = createQueryClient();

async function renderScreen() {
  await render(
    <QueryClientProvider client={client}>
      <UserWallScreen />
    </QueryClientProvider>,
  );
}

beforeEach(() => {
  jest.clearAllMocks();
  client = createQueryClient();
  backend();
});

afterEach(async () => {
  await act(async () => {});
  client.clear();
});

describe("the wall of another learner", () => {
  it("shows the profile, the friend count and the posts once both reads have answered, in a single step", async () => {
    await renderScreen();

    expect(await screen.findByText("An Nguyen")).toBeTruthy();
    expect(screen.getByText(/7 bạn bè/)).toBeTruthy();
    expect(screen.getByText("A first post")).toBeTruthy();
    // The whole wall is one request, asked with the posts.
    expect(mockGet.mock.calls.map(([path]) => path).sort()).toEqual([
      "/api/blog/posts",
      "/api/friends/users/{userId}/wall",
    ]);
  });

  it("asks for the account's posts, newest first, 10 to a page", async () => {
    await renderScreen();
    await screen.findByText("An Nguyen");

    expect(mockGet).toHaveBeenCalledWith(
      "/api/blog/posts",
      expect.objectContaining({
        params: {
          query: { authorId: "u2", sort: "NEWEST", page: 0, size: 10 },
        },
      }),
    );
  });

  it("waits for the posts before drawing anything", async () => {
    let answerPosts: (value: unknown) => void = () => undefined;
    backend({
      posts: () => new Promise((resolve) => (answerPosts = resolve)),
    });
    await renderScreen();

    await waitFor(() => expect(callsTo("/api/blog/posts")).toHaveLength(1));
    await waitFor(() => expect(mockGet).toHaveBeenCalledTimes(2));
    expect(screen.queryByText("An Nguyen")).toBeNull();

    await act(async () => answerPosts(answer(200, POSTS)));
    expect(await screen.findByText("An Nguyen")).toBeTruthy();
  });

  it("says so when the account has no posts", async () => {
    backend({ posts: () => answer(200, { ...POSTS, items: [] }) });
    await renderScreen();

    expect(await screen.findByText("Chưa có bài viết nào.")).toBeTruthy();
  });

  it("fails the whole screen when the wall fails, and reads everything again on retry", async () => {
    backend({ wall: () => answer(503) });
    await renderScreen();

    const retry = await screen.findByText("Thử lại");
    expect(screen.queryByText("An Nguyen")).toBeNull();
    backend();
    await fireEvent.press(retry);

    expect(await screen.findByText("An Nguyen")).toBeTruthy();
    // Retrying asks for the posts again along with the wall.
    expect(callsTo("/api/blog/posts")).toHaveLength(2);
  });

  it("says the content is not found for an account that does not exist", async () => {
    backend({ wall: () => answer(404, { code: "USER_NOT_FOUND" }) });
    await renderScreen();

    expect(
      await screen.findByText("Không tìm thấy nội dung này."),
    ).toBeTruthy();
    expect(screen.queryByText("An Nguyen")).toBeNull();
  });

  it("reads the wall again after an action changed how the viewer stands, and shows the new state", async () => {
    mockPost.mockResolvedValue(
      answer(200, {
        requestId: "r1",
        userId: "u2",
        status: "PENDING",
        requestedAt: "2026-12-01T00:00:00Z",
        acceptedAt: null,
      }),
    );
    // The first read finds no relationship; every read after the action finds the request.
    let reads = 0;
    backend({ wall: () => wall(++reads === 1 ? "NONE" : "REQUEST_SENT") });
    await renderScreen();

    await fireEvent.press(await screen.findByText("Kết bạn"));

    expect(await screen.findByText("Huỷ lời mời")).toBeTruthy();
    expect(callsTo("/api/friends/users/{userId}/wall")).toHaveLength(2);
  });

  it("fails the whole screen when the posts fail, and reads them again on retry", async () => {
    backend({ posts: () => answer(503) });
    await renderScreen();

    const retry = await screen.findByText("Thử lại");
    expect(screen.queryByText("An Nguyen")).toBeNull();
    backend();
    await fireEvent.press(retry);

    expect(await screen.findByText("A first post")).toBeTruthy();
  });
});
