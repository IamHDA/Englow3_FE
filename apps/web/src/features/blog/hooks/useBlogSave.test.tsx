import { blogKeys, createQueryClient } from "@englow3/api";
import { QueryClientProvider, useQuery } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { cardsOf, seed } from "../testing/cacheFixtures";
import { useBlogSave } from "./useBlogSave";

const mocks = vi.hoisted(() => ({
  get: vi.fn(),
  put: vi.fn(),
  del: vi.fn(),
}));

vi.mock("@/lib/api/client", () => ({
  api: { GET: mocks.get, PUT: mocks.put, DELETE: mocks.del },
}));

/** The pair `api.GET`, `api.PUT` and `api.DELETE` settle to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

/** A call that is answered when the test says so. */
function pending() {
  let settle!: (value: unknown) => void;
  const promise = new Promise((resolve) => {
    settle = resolve;
  });
  return { promise, settle };
}

let client = createQueryClient();

const REFETCH = [blogKeys.savedCount()] as const;

function wrapper({ children }: { children: ReactNode }) {
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}

function setup(savedByMe = false) {
  seed(client, { likedByMe: false, likeCount: 5, savedByMe });
  const onError = vi.fn();
  // The count on the screen is an active query, which the save asks again.
  const count = renderHook(
    () =>
      useQuery({
        queryKey: blogKeys.savedCount(),
        queryFn: async () => {
          mocks.get("/api/blog/saved-posts");
          return 3;
        },
      }),
    { wrapper },
  );
  const hook = renderHook(() => useBlogSave({ onError, refetch: REFETCH }), {
    wrapper,
  });
  return { ...hook, count, onError };
}

const bookmarks = () => cardsOf(client).cards.map((card) => card?.savedByMe);
const everywhere = (saved: boolean) => Array(4).fill(saved);
const countReads = () => mocks.get.mock.calls.length;

beforeEach(() => {
  client = createQueryClient();
  vi.clearAllMocks();
});

afterEach(() => {
  client.clear();
});

describe("useBlogSave", () => {
  it("turns the bookmark at once on every card of the post, keeps what the backend answers with, and asks the count again", async () => {
    const call = pending();
    mocks.put.mockReturnValue(call.promise);
    const { result, count } = setup();
    await waitFor(() => expect(count.result.current.data).toBe(3));
    expect(countReads()).toBe(1);

    let done: Promise<void> = Promise.resolve();
    act(() => {
      done = result.current.toggle({ id: "p1", savedByMe: false });
    });

    await waitFor(() => expect(bookmarks()).toEqual(everywhere(true)));
    expect(mocks.put).toHaveBeenCalledWith("/api/blog/posts/{id}/save", {
      params: { path: { id: "p1" } },
    });

    await act(async () => {
      call.settle(answer(200, { saved: true }));
      await done;
    });

    expect(bookmarks()).toEqual(everywhere(true));
    await waitFor(() => expect(countReads()).toBe(2));
  });

  it("leaves the other posts alone", async () => {
    mocks.put.mockResolvedValue(answer(200, { saved: true }));
    const { result } = setup();

    await act(async () => {
      await result.current.toggle({ id: "p1", savedByMe: false });
    });

    expect(cardsOf(client, "p2").cards[0]?.savedByMe).toBe(false);
  });

  it("puts the bookmark back as it was, says so, and leaves the count alone when the call fails", async () => {
    const call = pending();
    mocks.put.mockReturnValue(call.promise);
    const { result, count, onError } = setup();
    await waitFor(() => expect(count.result.current.data).toBe(3));

    let done: Promise<void> = Promise.resolve();
    act(() => {
      done = result.current.toggle({ id: "p1", savedByMe: false });
    });
    await waitFor(() => expect(bookmarks()).toEqual(everywhere(true)));

    await act(async () => {
      call.settle(answer(503, { code: "UNAVAILABLE" }));
      await done;
    });

    expect(bookmarks()).toEqual(everywhere(false));
    expect(onError).toHaveBeenCalledTimes(1);
    expect(countReads()).toBe(1);
  });

  it("unsaves with the other call", async () => {
    const call = pending();
    mocks.del.mockReturnValue(call.promise);
    const { result } = setup(true);

    let done: Promise<void> = Promise.resolve();
    act(() => {
      done = result.current.toggle({ id: "p1", savedByMe: true });
    });
    await waitFor(() => expect(bookmarks()).toEqual(everywhere(false)));
    expect(mocks.del).toHaveBeenCalledWith("/api/blog/posts/{id}/save", {
      params: { path: { id: "p1" } },
    });
    expect(mocks.put).not.toHaveBeenCalled();

    await act(async () => {
      call.settle(answer(200, { saved: false }));
      await done;
    });
    expect(bookmarks()).toEqual(everywhere(false));
  });

  it("does not ask for a count that is not on screen", async () => {
    mocks.put.mockResolvedValue(answer(200, { saved: true }));
    const { result, count } = setup();
    await waitFor(() => expect(count.result.current.data).toBe(3));
    count.unmount();

    await act(async () => {
      await result.current.toggle({ id: "p1", savedByMe: false });
    });

    expect(countReads()).toBe(1);
  });

  it("ignores a second tap while one is on its way, and says which post is pending", async () => {
    const call = pending();
    mocks.put.mockReturnValue(call.promise);
    const { result } = setup();

    let done: Promise<void> = Promise.resolve();
    act(() => {
      done = result.current.toggle({ id: "p1", savedByMe: false });
    });
    await waitFor(() => expect(result.current.pendingId).toBe("p1"));

    await act(async () => {
      await result.current.toggle({ id: "p1", savedByMe: true });
    });
    expect(mocks.put).toHaveBeenCalledTimes(1);
    expect(mocks.del).not.toHaveBeenCalled();

    await act(async () => {
      call.settle(answer(200, { saved: true }));
      await done;
    });
    expect(result.current.pendingId).toBeNull();
  });
});
