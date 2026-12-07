import { createQueryClient } from "@englow3/api";
import { MantineProvider } from "@mantine/core";
import { QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { theme } from "@/lib/mantine/theme";
import { LanguageProvider } from "@/shared/context/LanguageContext";

import { WallView } from ".";

const mocks = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  del: vi.fn(),
}));

vi.mock("@/lib/api/client", () => ({
  api: { GET: mocks.get, POST: mocks.post, DELETE: mocks.del },
}));
vi.mock("@/features/auth", () => ({
  useAuth: () => ({ session: { role: "LEARNER" } }),
  isBackOfficeRole: () => false,
}));
vi.mock("@/features/blog/wall", () => ({
  WALL_POSTS_PAGE_SIZE: 5,
  WallPosts: ({
    posts,
    isOwn,
    onRetry,
  }: {
    posts: { items: unknown[] } | null;
    isOwn: boolean;
    onRetry: () => void;
  }) => (
    <div data-testid="posts">
      {posts ? `${posts.items.length} posts` : "no posts"}
      {isOwn ? " (own)" : ""}
      <button onClick={onRetry}>retry posts</button>
    </div>
  ),
  WallPostsSkeleton: () => <div data-testid="posts-skeleton" />,
}));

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
  items: [{ id: "p1" }],
  page: 0,
  size: 5,
  totalItems: 1,
  totalPages: 1,
};

/** The wall as the backend answers it: how the viewer stands, the friend count and the profile. */
const wall = (
  relationship: string,
  friendCount: number | null = 7,
  profile: typeof PROFILE = PROFILE,
) =>
  answer(200, {
    userId: "u2",
    relationship: { userId: "u2", relationship, requestId: null },
    friendCount,
    profile,
  });

/** What the two reads of a wall page answer; override one to make it fail. */
function backend(
  overrides: { wall?: () => unknown; posts?: () => unknown } = {},
) {
  mocks.get.mockImplementation(async (path: string) =>
    path === "/api/blog/posts"
      ? (overrides.posts?.() ?? answer(200, POSTS))
      : (overrides.wall?.() ?? wall("NONE")),
  );
}

const paths = () => mocks.get.mock.calls.map(([path]) => path);

let client = createQueryClient();

function renderWall() {
  return render(
    <QueryClientProvider client={client}>
      <MantineProvider theme={theme} env="test">
        <LanguageProvider>
          <WallView userId="u2" />
        </LanguageProvider>
      </MantineProvider>
    </QueryClientProvider>,
  );
}

beforeEach(() => {
  localStorage.setItem("englow3_lang", "en");
  client = createQueryClient();
  mocks.get.mockReset();
  mocks.post.mockReset();
  mocks.del.mockReset();
  backend();
});
afterEach(() => client.clear());

describe("WallView", () => {
  it("shows the profile, the friend count, the buttons and the posts once everything has answered", async () => {
    renderWall();

    expect(
      await screen.findByRole("heading", { name: "An Nguyen" }),
    ).toBeInTheDocument();
    expect(screen.getByText("7 friends")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Add friend" })).toBeVisible();
    expect(screen.getByTestId("posts")).toHaveTextContent("1 posts");
    // The whole wall is one request, asked with the posts: a single step.
    expect(paths()).toEqual([
      "/api/friends/users/{userId}/wall",
      "/api/blog/posts",
    ]);
    expect(mocks.get).toHaveBeenCalledWith(
      "/api/blog/posts",
      expect.objectContaining({
        params: {
          query: { authorId: "u2", sort: "NEWEST", page: 0, size: 5 },
        },
      }),
    );
  });

  it("keeps the skeleton until the posts have answered too", async () => {
    backend({ posts: () => new Promise(() => undefined) });
    renderWall();

    await waitFor(() => expect(mocks.get).toHaveBeenCalledTimes(2));

    expect(screen.getByTestId("posts-skeleton")).toBeInTheDocument();
    expect(screen.queryByText("An Nguyen")).not.toBeInTheDocument();
  });

  it("tells the posts when it is the viewer's own wall", async () => {
    backend({ wall: () => wall("SELF") });
    renderWall();

    expect(await screen.findByTestId("posts")).toHaveTextContent("(own)");
  });

  it("shows a wall with no friend count for staff", async () => {
    backend({
      wall: () => wall("NOT_APPLICABLE", null, { ...PROFILE, staff: true }),
    });
    renderWall();

    expect(await screen.findByText("Staff")).toBeInTheDocument();
    expect(screen.queryByText(/friends?$/)).not.toBeInTheDocument();
  });

  it("shows no friend count on a staff member's own wall, where the backend counts 0", async () => {
    backend({ wall: () => wall("SELF", 0, { ...PROFILE, staff: true }) });
    renderWall();

    expect(await screen.findByText("Staff")).toBeInTheDocument();
    expect(screen.queryByText(/friends?$/)).not.toBeInTheDocument();
  });

  it("draws the wall all the same when only the posts fail, and says so in the posts section", async () => {
    const user = userEvent.setup();
    backend({ posts: () => answer(503) });
    renderWall();

    expect(
      await screen.findByRole("heading", { name: "An Nguyen" }),
    ).toBeInTheDocument();
    expect(screen.getByTestId("posts")).toHaveTextContent("no posts");
    expect(screen.getByRole("button", { name: "Add friend" })).toBeVisible();

    backend();
    await user.click(screen.getByRole("button", { name: "retry posts" }));

    await waitFor(() =>
      expect(screen.getByTestId("posts")).toHaveTextContent("1 posts"),
    );
  });

  it("reads the wall again after an action changed how the viewer stands, and shows the new state", async () => {
    const user = userEvent.setup();
    mocks.post.mockResolvedValue(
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
    renderWall();

    await user.click(await screen.findByRole("button", { name: "Add friend" }));

    expect(
      await screen.findByRole("button", { name: "Cancel request" }),
    ).toBeVisible();
    expect(
      paths().filter((path) => path === "/api/friends/users/{userId}/wall"),
    ).toHaveLength(2);
  });

  it("says the user does not exist when the wall is USER_NOT_FOUND", async () => {
    backend({ wall: () => answer(404, { code: "USER_NOT_FOUND" }) });
    renderWall();

    expect(
      await screen.findByText(
        "This user does not exist, or the link is wrong. Try finding them by name.",
      ),
    ).toBeInTheDocument();
    expect(screen.queryByTestId("posts")).not.toBeInTheDocument();
  });

  it("fails as a whole, with a retry, when the wall cannot be read", async () => {
    const user = userEvent.setup();
    backend({ wall: () => answer(503) });
    renderWall();

    const retry = await screen.findByRole("button", { name: /try again/i });
    expect(screen.queryByTestId("posts")).not.toBeInTheDocument();

    backend();
    await user.click(retry);

    expect(
      await screen.findByRole("heading", { name: "An Nguyen" }),
    ).toBeInTheDocument();
    // The posts are asked for again with the wall.
    expect(paths().filter((path) => path === "/api/blog/posts")).toHaveLength(
      2,
    );
  });
});
