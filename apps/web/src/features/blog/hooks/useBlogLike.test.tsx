import { createQueryClient } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { cardsOf, seed } from "../testing/cacheFixtures";
import { useBlogLike } from "./useBlogLike";

const mocks = vi.hoisted(() => ({ put: vi.fn(), del: vi.fn() }));

vi.mock("@/lib/api/client", () => ({
  api: { PUT: mocks.put, DELETE: mocks.del },
}));

/** The pair `api.PUT` and `api.DELETE` settle to, as the package's `unwrap` reads it. */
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

function wrapper({ children }: { children: ReactNode }) {
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}

function setup(start = { likedByMe: false, likeCount: 5 }) {
  seed(client, { ...start, savedByMe: false });
  const onError = vi.fn();
  const hook = renderHook(() => useBlogLike({ onError }), { wrapper });
  return { ...hook, onError };
}

/** What every copy of the post shows of its likes. */
function shown() {
  const { cards, detail } = cardsOf(client);
  return [...cards, detail].map((copy) => ({
    likedByMe: copy?.likedByMe,
    likeCount: copy?.likeCount,
  }));
}
const everywhere = (likedByMe: boolean, likeCount: number) =>
  Array(5).fill({ likedByMe, likeCount });

beforeEach(() => {
  client = createQueryClient();
  vi.clearAllMocks();
});

afterEach(() => {
  client.clear();
});

describe("useBlogLike", () => {
  it("turns the heart and the count at once on every copy of the post, then takes the state the backend answers with", async () => {
    const call = pending();
    mocks.put.mockReturnValue(call.promise);
    const { result } = setup();

    let done: Promise<void> = Promise.resolve();
    act(() => {
      done = result.current.toggle({
        id: "p1",
        likedByMe: false,
        likeCount: 5,
      });
    });

    await waitFor(() => expect(shown()).toEqual(everywhere(true, 6)));
    expect(mocks.put).toHaveBeenCalledWith("/api/blog/posts/{id}/like", {
      params: { path: { id: "p1" } },
    });

    // Somebody else liked it meanwhile: the answer is the count that stands.
    await act(async () => {
      call.settle(answer(200, { liked: true, likeCount: 7 }));
      await done;
    });

    expect(shown()).toEqual(everywhere(true, 7));
  });

  it("leaves the other posts alone", async () => {
    mocks.put.mockResolvedValue(answer(200, { liked: true, likeCount: 6 }));
    const { result } = setup();

    await act(async () => {
      await result.current.toggle({ id: "p1", likedByMe: false, likeCount: 5 });
    });

    expect(cardsOf(client, "p2").cards[0]).toMatchObject({
      likedByMe: false,
      likeCount: 5,
    });
  });

  it("puts everything back as it was, and says so, when the call fails", async () => {
    const call = pending();
    mocks.put.mockReturnValue(call.promise);
    const { result, onError } = setup();

    let done: Promise<void> = Promise.resolve();
    act(() => {
      done = result.current.toggle({
        id: "p1",
        likedByMe: false,
        likeCount: 5,
      });
    });
    await waitFor(() => expect(shown()).toEqual(everywhere(true, 6)));

    await act(async () => {
      call.settle(answer(503, { code: "UNAVAILABLE" }));
      await done;
    });

    expect(shown()).toEqual(everywhere(false, 5));
    expect(onError).toHaveBeenCalledTimes(1);
    expect(onError).toHaveBeenCalledWith(
      expect.objectContaining({ kind: "BACKEND_UNAVAILABLE" }),
    );
  });

  it("puts everything back as it was when the request never got there", async () => {
    mocks.put.mockRejectedValue(new TypeError("Failed to fetch"));
    const { result, onError } = setup();

    await act(async () => {
      await result.current.toggle({ id: "p1", likedByMe: false, likeCount: 5 });
    });

    expect(shown()).toEqual(everywhere(false, 5));
    expect(onError).toHaveBeenCalledTimes(1);
  });

  it("unlikes with the other call, and never takes the count below zero", async () => {
    const call = pending();
    mocks.del.mockReturnValue(call.promise);
    const { result } = setup({ likedByMe: true, likeCount: 0 });

    let done: Promise<void> = Promise.resolve();
    act(() => {
      done = result.current.toggle({ id: "p1", likedByMe: true, likeCount: 0 });
    });
    await waitFor(() => expect(shown()).toEqual(everywhere(false, 0)));
    expect(mocks.del).toHaveBeenCalledWith("/api/blog/posts/{id}/like", {
      params: { path: { id: "p1" } },
    });
    expect(mocks.put).not.toHaveBeenCalled();

    await act(async () => {
      call.settle(answer(200, { liked: false, likeCount: 0 }));
      await done;
    });
    expect(shown()).toEqual(everywhere(false, 0));
  });

  it("ignores a second tap while one is on its way, and says which post is pending", async () => {
    const call = pending();
    mocks.put.mockReturnValue(call.promise);
    const { result } = setup();

    let done: Promise<void> = Promise.resolve();
    act(() => {
      done = result.current.toggle({
        id: "p1",
        likedByMe: false,
        likeCount: 5,
      });
    });
    await waitFor(() => expect(result.current.pendingId).toBe("p1"));

    await act(async () => {
      await result.current.toggle({ id: "p1", likedByMe: true, likeCount: 6 });
    });
    expect(mocks.put).toHaveBeenCalledTimes(1);
    expect(mocks.del).not.toHaveBeenCalled();

    await act(async () => {
      call.settle(answer(200, { liked: true, likeCount: 6 }));
      await done;
    });
    expect(result.current.pendingId).toBeNull();
  });
});
