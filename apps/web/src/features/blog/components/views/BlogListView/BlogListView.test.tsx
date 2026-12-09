import { blogKeys, createQueryClient } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { DEFAULT_LIST_FILTERS } from "../../../hooks/blogFilters";
import { page, summary } from "../../../testing/cacheFixtures";
import { renderInApp, resetLanguage } from "../../../testing/providers";

import { BlogListView } from "./index";

const mocks = vi.hoisted(() => ({
  get: vi.fn(),
  put: vi.fn(),
  del: vi.fn(),
  show: vi.fn(),
}));

vi.mock("@/lib/api/client", () => ({
  api: { GET: mocks.get, PUT: mocks.put, DELETE: mocks.del },
}));
vi.mock("@/features/auth", () => ({
  useAuth: () => ({ session: { role: "LEARNER" } }),
  isBackOfficeRole: () => false,
}));
vi.mock("@mantine/notifications", () => ({
  notifications: { show: mocks.show },
}));

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const CATALOGUE = {
  skills: ["LISTENING"],
  levels: ["A1"],
  certificates: ["IELTS"],
};

type Query = Record<string, unknown>;

/** What each read of the screen answers; a test overrides the one it cares about. */
function backend(
  overrides: {
    posts?: (query: Query) => unknown;
    recommendations?: () => unknown;
  } = {},
) {
  mocks.get.mockImplementation(
    async (path: string, init?: { params?: { query?: Query } }) => {
      const query = init?.params?.query ?? {};
      switch (path) {
        case "/api/blog/posts":
          return (
            overrides.posts?.(query) ??
            answer(200, page(summary("p1", { title: "First post" })))
          );
        case "/api/blog/tags":
          return answer(200, CATALOGUE);
        case "/api/blog/recommendations":
          return (
            overrides.recommendations?.() ??
            answer(200, [
              {
                post: summary("r1", { title: "Recommended one" }),
                reason: { kind: "LATEST", matchedTags: [] },
              },
            ])
          );
        case "/api/blog/saved-posts":
          return answer(200, { ...page(), totalItems: 3 });
        default:
          throw new Error(`unexpected read of ${path}`);
      }
    },
  );
}

const reads = (path: string) =>
  mocks.get.mock.calls.filter(([called]) => called === path);

let client = createQueryClient();

function draw() {
  return renderInApp(
    <QueryClientProvider client={client}>
      <BlogListView initial={DEFAULT_LIST_FILTERS} />
    </QueryClientProvider>,
  );
}

beforeEach(() => {
  client = createQueryClient();
  vi.clearAllMocks();
  // The panel's own observer: nothing here scrolls.
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
  backend();
});
afterEach(() => {
  vi.unstubAllGlobals();
  resetLanguage();
  client.clear();
});

describe("BlogListView", () => {
  it("reads the posts, the recommendations, the saved count and the tag words together, once each", async () => {
    draw();

    expect(await screen.findByText("First post")).toBeInTheDocument();
    expect(await screen.findByText("Recommended one")).toBeInTheDocument();
    await waitFor(() =>
      expect(
        screen.getByRole("link", { name: "Đã lưu, 3 bài" }),
      ).toBeInTheDocument(),
    );

    expect(reads("/api/blog/posts")).toHaveLength(1);
    expect(reads("/api/blog/tags")).toHaveLength(1);
    expect(reads("/api/blog/recommendations")).toHaveLength(1);
    expect(reads("/api/blog/saved-posts")).toHaveLength(1);
    expect(reads("/api/blog/posts")[0]?.[1].params.query).toEqual({
      sort: "NEWEST",
      page: 0,
      size: 10,
    });
    expect(reads("/api/blog/recommendations")[0]?.[1].params.query).toEqual({
      limit: 3,
    });
    expect(reads("/api/blog/saved-posts")[0]?.[1].params.query).toEqual({
      page: 0,
      size: 1,
    });
  });

  it("keeps the posts on screen, marked busy, while another order is read, then swaps them", async () => {
    const user = userEvent.setup();
    let release!: (value: unknown) => void;
    backend({
      posts: (query) =>
        query.sort === "MOST_LIKED"
          ? new Promise((resolve) => {
              release = resolve;
            })
          : answer(200, page(summary("p1", { title: "First post" }))),
    });
    draw();
    await screen.findByText("First post");

    await user.click(screen.getByText("Nhiều thích nhất"));

    await waitFor(() => expect(release).toBeDefined());
    expect(screen.getByText("First post")).toBeInTheDocument();
    expect(
      screen.getByText("First post").closest("[aria-busy='true']"),
    ).not.toBeNull();

    release(answer(200, page(summary("p9", { title: "Liked post" }))));

    expect(await screen.findByText("Liked post")).toBeInTheDocument();
    expect(screen.queryByText("First post")).not.toBeInTheDocument();
    expect(reads("/api/blog/posts").at(-1)?.[1].params.query).toMatchObject({
      sort: "MOST_LIKED",
      page: 0,
    });
  });

  it("offers a retry when the posts cannot be read, and shows them once they can", async () => {
    const user = userEvent.setup();
    backend({ posts: () => answer(503, { code: "UNAVAILABLE" }) });
    draw();

    const retry = await screen.findByRole("button", { name: "Thử lại" });
    backend();
    await user.click(retry);

    expect(await screen.findByText("First post")).toBeInTheDocument();
  });

  it("says the recommendations failed, apart from the posts, and asks again on retry", async () => {
    const user = userEvent.setup();
    backend({ recommendations: () => answer(503, { code: "UNAVAILABLE" }) });
    draw();
    expect(await screen.findByText("First post")).toBeInTheDocument();

    const retry = await screen.findByRole("button", {
      name: /Thử lại/,
    });
    backend();
    await user.click(retry);

    expect(await screen.findByText("Recommended one")).toBeInTheDocument();
    expect(reads("/api/blog/posts")).toHaveLength(1);
  });

  it("saves a post from its bookmark and asks for the saved count again, not the recommendations", async () => {
    const user = userEvent.setup();
    mocks.put.mockResolvedValue(answer(200, { saved: true }));
    draw();
    await screen.findByText("First post");
    await screen.findByText("Recommended one");

    const row = screen.getByText("First post").closest("article")!;
    await user.click(within(row).getByRole("button", { name: "Lưu bài viết" }));

    await waitFor(() =>
      expect(mocks.put).toHaveBeenCalledWith("/api/blog/posts/{id}/save", {
        params: { path: { id: "p1" } },
      }),
    );
    await waitFor(() => expect(reads("/api/blog/saved-posts")).toHaveLength(2));
    expect(reads("/api/blog/recommendations")).toHaveLength(1);
    expect(
      client.getQueryData<ReturnType<typeof page>>(
        blogKeys.postList({ sort: "NEWEST", page: 0, size: 10 }),
      )?.items[0]?.savedByMe,
    ).toBe(true);
  });
});
