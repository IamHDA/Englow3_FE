import { createQueryClient } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { page, summary } from "../testing/cacheFixtures";

import { useBlogSearchSuggestions } from "./useBlogSearchSuggestions";

const mocks = vi.hoisted(() => ({ get: vi.fn() }));

vi.mock("@/lib/api/client", () => ({ api: { GET: mocks.get } }));

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const PEOPLE = {
  items: [{ userId: "u2", displayName: "An Nguyen", avatarUrl: null }],
  page: 0,
  size: 3,
  totalItems: 1,
  totalPages: 1,
};

function backend(
  overrides: { posts?: () => unknown; people?: () => unknown } = {},
) {
  mocks.get.mockImplementation(async (path: string) => {
    if (path === "/api/blog/posts")
      return overrides.posts?.() ?? answer(200, page(summary("p1")));
    if (path === "/api/friends/search")
      return overrides.people?.() ?? answer(200, PEOPLE);
    throw new Error(`unexpected read of ${path}`);
  });
}

const reads = (path: string) =>
  mocks.get.mock.calls.filter(([called]) => called === path);

let client = createQueryClient();

function wrapper({ children }: { children: ReactNode }) {
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}

beforeEach(() => {
  client = createQueryClient();
  vi.clearAllMocks();
  backend();
});
afterEach(() => client.clear());

describe("useBlogSearchSuggestions", () => {
  it("asks for nothing while there is no term", () => {
    const { result } = renderHook(() => useBlogSearchSuggestions(null, true), {
      wrapper,
    });

    expect(mocks.get).not.toHaveBeenCalled();
    expect(result.current.posts).toEqual({ status: "loading" });
  });

  it("asks for the first 8 titles, newest first, and the first 3 people, together", async () => {
    const { result } = renderHook(
      () => useBlogSearchSuggestions("listen", true),
      { wrapper },
    );

    await waitFor(() => expect(result.current.posts.status).toBe("ready"));
    await waitFor(() => expect(result.current.people?.status).toBe("ready"));
    expect(reads("/api/blog/posts")[0]?.[1].params.query).toEqual({
      q: "listen",
      sort: "NEWEST",
      page: 0,
      size: 8,
    });
    expect(reads("/api/friends/search")[0]?.[1].params.query).toMatchObject({
      q: "listen",
      size: 3,
    });
  });

  it("does not look for people for an account that is not a learner", async () => {
    const { result } = renderHook(
      () => useBlogSearchSuggestions("listen", false),
      { wrapper },
    );

    await waitFor(() => expect(result.current.posts.status).toBe("ready"));
    expect(result.current.people).toBeNull();
    expect(reads("/api/friends/search")).toHaveLength(0);
  });

  it("lets one group fail without the other", async () => {
    backend({ people: () => answer(503, {}) });
    const { result } = renderHook(
      () => useBlogSearchSuggestions("listen", true),
      { wrapper },
    );

    await waitFor(() => expect(result.current.people?.status).toBe("failed"));
    expect(result.current.posts.status).toBe("ready");
  });

  it("asks for a term's titles once, but for its people every time it is asked", async () => {
    const first = renderHook(() => useBlogSearchSuggestions("listen", true), {
      wrapper,
    });
    await waitFor(() =>
      expect(first.result.current.people?.status).toBe("ready"),
    );
    first.unmount();

    const second = renderHook(() => useBlogSearchSuggestions("listen", true), {
      wrapper,
    });
    // The kept answers are on screen at once.
    expect(second.result.current.posts.status).toBe("ready");
    expect(second.result.current.people?.status).toBe("ready");
    await waitFor(() => expect(reads("/api/friends/search")).toHaveLength(2));
    expect(reads("/api/blog/posts")).toHaveLength(1);
  });
});
