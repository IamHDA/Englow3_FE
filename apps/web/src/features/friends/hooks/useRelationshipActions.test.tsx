import {
  createQueryClient,
  friendshipKeys,
  friendshipQueries,
  userQueries,
} from "@englow3/api";
import { QueryClientProvider, useQuery } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { api } from "@/lib/api/client";
import { LanguageProvider } from "@/shared/context/LanguageContext";

import { useRelationshipActions } from "./useRelationshipActions";

const mocks = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  del: vi.fn(),
}));
const toast = vi.hoisted(() => ({ show: vi.fn() }));

vi.mock("@/lib/api/client", () => ({
  api: { GET: mocks.get, POST: mocks.post, DELETE: mocks.del },
}));
vi.mock("@mantine/notifications", () => ({
  notifications: { show: toast.show },
}));

/** The pair `api.GET`, `api.POST` and `api.DELETE` settle to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const PERSON = { userId: "u2", displayName: "An" };
const OUTCOME = { requestId: "r1", userId: "u2", status: "PENDING" };

/** What Spring says when it refuses, with the code a screen branches on. */
const refusal = (backendCode: string, status = 403) =>
  answer(status, { code: backendCode });

let client = createQueryClient();

function wrapper({ children }: { children: ReactNode }) {
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}

function englishWrapper({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={client}>
      <LanguageProvider>{children}</LanguageProvider>
    </QueryClientProvider>
  );
}

function renderActions() {
  return renderHook(() => useRelationshipActions(), { wrapper });
}

async function perform(
  result: { current: ReturnType<typeof useRelationshipActions> },
  ...args: Parameters<ReturnType<typeof useRelationshipActions>["perform"]>
) {
  await act(async () => {
    result.current.perform(...args);
  });
}

/** The paths `api.GET` was asked for, in order. */
const read = () => mocks.get.mock.calls.map(([path]) => path as string);

beforeEach(() => {
  vi.clearAllMocks();
  client = createQueryClient();
  mocks.post.mockResolvedValue(answer(200, OUTCOME));
  mocks.del.mockResolvedValue(answer(204));
  mocks.get.mockResolvedValue(answer(200, {}));
});

// A finished mutation lingers in the cache on a timer, which would keep the
// test process from exiting.
afterEach(() => client.clear());

describe("the request each action makes", () => {
  it("sends a friend request to the person, tells them, and refreshes", async () => {
    const { result } = renderActions();

    await perform(result, "send", PERSON);

    await waitFor(() => expect(toast.show).toHaveBeenCalledTimes(1));
    expect(mocks.post).toHaveBeenCalledExactlyOnceWith(
      "/api/friends/requests",
      { body: { addresseeId: "u2" } },
    );
    expect(toast.show).toHaveBeenCalledWith({
      color: "teal",
      message: "Đã gửi lời mời kết bạn.",
    });
  });

  /** The other learner had asked first: the backend answers their request instead of making one. */
  it("says the two are friends when sending answered a request already waiting", async () => {
    mocks.post.mockResolvedValue(
      answer(200, { ...OUTCOME, status: "ACCEPTED" }),
    );
    const { result } = renderActions();

    await perform(result, "send", PERSON);

    await waitFor(() =>
      expect(toast.show).toHaveBeenCalledWith({
        color: "teal",
        message: "Hai bạn đã trở thành bạn bè.",
      }),
    );
  });

  it("accepts, declines and cancels by the request id", async () => {
    const { result } = renderActions();
    const target = { ...PERSON, requestId: "r1" };

    await perform(result, "accept", target);
    await waitFor(() => expect(mocks.post).toHaveBeenCalledOnce());
    await perform(result, "decline", target);
    await waitFor(() => expect(mocks.del).toHaveBeenCalledTimes(1));
    await perform(result, "cancel", target);
    await waitFor(() => expect(mocks.del).toHaveBeenCalledTimes(2));

    expect(mocks.post).toHaveBeenCalledWith(
      "/api/friends/requests/{requestId}/accept",
      { params: { path: { requestId: "r1" } } },
    );
    expect(mocks.del).toHaveBeenNthCalledWith(
      1,
      "/api/friends/requests/{requestId}",
      { params: { path: { requestId: "r1" } } },
    );
    expect(mocks.del).toHaveBeenNthCalledWith(
      2,
      "/api/friends/requests/{requestId}",
      { params: { path: { requestId: "r1" } } },
    );
    expect(read()).not.toContain("/api/friends/requests/outgoing");
  });
});

/**
 * The backend names a request to its receiver only. To cancel one the viewer
 * sent from a wall or a search result, the hook finds it among the sent ones.
 */
describe("cancelling a request the screen has no id for", () => {
  const sentPage = (
    items: { requestId: string; userId: string }[],
    totalPages: number,
  ) => answer(200, { items, totalPages });

  it("looks through every page of sent requests for the person, then withdraws that one", async () => {
    mocks.get
      .mockResolvedValueOnce(
        sentPage([{ requestId: "r-other", userId: "u9" }], 2),
      )
      .mockResolvedValueOnce(
        sentPage([{ requestId: "r-found", userId: "u2" }], 2),
      );
    const { result } = renderActions();

    await perform(result, "cancel", PERSON);

    await waitFor(() => expect(mocks.del).toHaveBeenCalledOnce());
    expect(mocks.get).toHaveBeenCalledTimes(2);
    expect(
      mocks.get.mock.calls.map(([, options]) => options.params.query),
    ).toEqual([
      { page: 0, size: 50 },
      { page: 1, size: 50 },
    ]);
    expect(mocks.del).toHaveBeenCalledWith(
      "/api/friends/requests/{requestId}",
      {
        params: { path: { requestId: "r-found" } },
      },
    );
  });

  it("asks the backend even when a list of sent requests is already kept", async () => {
    client.setQueryData(
      friendshipKeys.outgoingRequests({ page: 0, size: 50 }),
      {
        items: [{ requestId: "r-stale", userId: "u2" }],
        totalPages: 1,
      },
    );
    mocks.get.mockResolvedValueOnce(
      sentPage([{ requestId: "r-fresh", userId: "u2" }], 1),
    );
    const { result } = renderActions();

    await perform(result, "cancel", PERSON);

    await waitFor(() => expect(mocks.del).toHaveBeenCalledOnce());
    expect(mocks.del).toHaveBeenCalledWith(
      "/api/friends/requests/{requestId}",
      {
        params: { path: { requestId: "r-fresh" } },
      },
    );
  });

  it("withdraws nothing and says the request is gone when the person is not among them", async () => {
    mocks.get.mockResolvedValue(sentPage([], 1));
    const { result } = renderActions();

    await perform(result, "cancel", PERSON);

    await waitFor(() =>
      expect(toast.show).toHaveBeenCalledWith({
        color: "warn",
        title: "Không thực hiện được",
        message: "Lời mời, tình bạn hoặc học viên này không còn nữa.",
      }),
    );
    expect(mocks.del).not.toHaveBeenCalled();
  });
});

describe("confirming what takes something away", () => {
  it("asks before unfriending and calls nothing until confirmed", async () => {
    const { result } = renderActions();

    await perform(result, "unfriend", PERSON);

    expect(result.current.confirmation.confirming).toEqual({
      kind: "unfriend",
      target: PERSON,
    });
    expect(mocks.del).not.toHaveBeenCalled();

    await act(async () => {
      await result.current.confirmation.onConfirm();
    });

    expect(mocks.del).toHaveBeenCalledExactlyOnceWith("/api/friends/{userId}", {
      params: { path: { userId: "u2" } },
    });
    expect(result.current.confirmation.confirming).toBeNull();
  });

  it("calls nothing when the person backs out", async () => {
    const { result } = renderActions();
    await perform(result, "unfriend", PERSON);
    const invalidate = vi.spyOn(client, "invalidateQueries");

    act(() => result.current.confirmation.onCancel());

    expect(result.current.confirmation.confirming).toBeNull();
    expect(mocks.del).not.toHaveBeenCalled();
    expect(invalidate).not.toHaveBeenCalled();
  });
});

describe("a refusal", () => {
  it("shows the sentence for the backend's code and refreshes a screen that was out of date", async () => {
    mocks.post.mockResolvedValue(refusal("NOT_FOUND", 404));
    const { result } = renderActions();
    const invalidate = vi.spyOn(client, "invalidateQueries");

    await perform(result, "send", PERSON);

    await waitFor(() =>
      expect(toast.show).toHaveBeenCalledWith({
        color: "warn",
        title: "Không thực hiện được",
        message: "Lời mời, tình bạn hoặc học viên này không còn nữa.",
      }),
    );
    expect(invalidate).toHaveBeenCalledOnce();
  });

  it("says ALREADY_FRIENDS in words", async () => {
    mocks.post.mockResolvedValue(refusal("ALREADY_FRIENDS", 409));
    const { result } = renderActions();

    await perform(result, "send", PERSON);

    await waitFor(() =>
      expect(toast.show).toHaveBeenCalledWith(
        expect.objectContaining({ message: "Hai bạn đã là bạn bè." }),
      ),
    );
  });

  it("falls back to a general sentence for a code nobody wrote one for", async () => {
    mocks.post.mockResolvedValue(refusal("SOMETHING_NEW"));
    const { result } = renderActions();

    await perform(result, "send", PERSON);

    await waitFor(() =>
      expect(toast.show).toHaveBeenCalledWith(
        expect.objectContaining({
          message: "Có lỗi xảy ra. Vui lòng thử lại.",
        }),
      ),
    );
  });

  /** Nothing reached the backend, so nothing changed and there is nothing to refresh. */
  it("uses the general sentence, and does not refresh, when the server was unreachable", async () => {
    mocks.post.mockRejectedValue(new TypeError("Failed to fetch"));
    const { result } = renderActions();
    const invalidate = vi.spyOn(client, "invalidateQueries");

    await perform(result, "send", PERSON);

    await waitFor(() =>
      expect(toast.show).toHaveBeenCalledWith(
        expect.objectContaining({
          message: "Có lỗi xảy ra. Vui lòng thử lại.",
        }),
      ),
    );
    expect(invalidate).not.toHaveBeenCalled();
  });

  it("closes the confirmation after a refusal, with its sentence shown", async () => {
    mocks.del.mockResolvedValue(refusal("NOT_FOUND", 404));
    const { result } = renderActions();
    await perform(result, "unfriend", PERSON);

    await act(async () => {
      await result.current.confirmation.onConfirm();
    });

    expect(toast.show).toHaveBeenCalledWith(
      expect.objectContaining({
        message: "Lời mời, tình bạn hoặc học viên này không còn nữa.",
      }),
    );
    expect(result.current.confirmation.confirming).toBeNull();
  });
});

describe("while an action runs", () => {
  it("marks it as pending for that person and ignores another until it is done", async () => {
    let finish: (value: unknown) => void = () => {};
    mocks.post.mockReturnValueOnce(
      new Promise((resolve) => {
        finish = resolve;
      }),
    );
    const { result } = renderActions();

    await perform(result, "send", PERSON);
    expect(result.current.pending).toEqual({ kind: "send", userId: "u2" });
    expect(result.current.confirmation.loading).toBe(true);

    await perform(result, "accept", {
      userId: "u3",
      displayName: "Bình",
      requestId: "r3",
    });
    expect(mocks.post).toHaveBeenCalledOnce();

    await act(async () => {
      finish(answer(200, OUTCOME));
    });
    await waitFor(() => expect(result.current.pending).toBeNull());
    expect(mocks.post).toHaveBeenCalledOnce();
  });
});

describe("what is refreshed afterwards", () => {
  /**
   * Three queries are watched through the whole action: a list of friends (shows
   * a friendship), the tour (does not), and one more list that no screen is
   * showing any more.
   */
  function renderWithScreens() {
    return renderHook(
      () => ({
        actions: useRelationshipActions(),
        friends: useQuery(friendshipQueries.friends(api)),
        tour: useQuery(userQueries.tourStatus(api)),
      }),
      { wrapper },
    );
  }

  it("refreshes the friendship queries on screen, and only those", async () => {
    const { result } = renderWithScreens();
    await waitFor(() => expect(result.current.friends.isSuccess).toBe(true));
    await waitFor(() => expect(result.current.tour.isSuccess).toBe(true));
    // Kept, but no screen shows it: it waits until it is next opened.
    client.setQueryData(friendshipKeys.incomingRequests(), { items: [] });
    mocks.get.mockClear();

    await act(async () => {
      result.current.actions.perform("send", PERSON);
    });
    await waitFor(() => expect(result.current.actions.pending).toBeNull());

    expect(read()).toEqual(["/api/friends"]);
    expect(
      client.getQueryState(friendshipKeys.incomingRequests())?.isInvalidated,
    ).toBe(true);
  });

  it("does not turn a successful action into an error when the refresh fails", async () => {
    const { result } = renderWithScreens();
    await waitFor(() => expect(result.current.friends.isSuccess).toBe(true));
    mocks.get.mockRejectedValue(new Error("refresh failed"));

    await act(async () => {
      result.current.actions.perform("send", PERSON);
    });

    await waitFor(() => expect(result.current.actions.pending).toBeNull());
    expect(toast.show).toHaveBeenCalledOnce();
    expect(toast.show).toHaveBeenCalledWith(
      expect.objectContaining({ color: "teal" }),
    );
  });
});

/** The same screens speak English when the interface does: no sentence is Vietnamese-only. */
describe("in English", () => {
  beforeEach(() => localStorage.setItem("englow3_lang", "en"));
  // Back to Vietnamese rather than removed: the language provider also keeps
  // the last language in memory, and "unset" would leave English there.
  afterEach(() => localStorage.setItem("englow3_lang", "vi"));

  const renderEnglish = () =>
    renderHook(() => useRelationshipActions(), { wrapper: englishWrapper });

  it("tells a sent request, and a request that was already waiting, in English", async () => {
    const { result } = renderEnglish();

    await perform(result, "send", PERSON);
    await waitFor(() =>
      expect(toast.show).toHaveBeenLastCalledWith({
        color: "teal",
        message: "Friend request sent.",
      }),
    );

    mocks.post.mockResolvedValue(
      answer(200, { ...OUTCOME, status: "ACCEPTED" }),
    );
    await perform(result, "send", PERSON);
    await waitFor(() =>
      expect(toast.show).toHaveBeenLastCalledWith({
        color: "teal",
        message: "You are now friends.",
      }),
    );
  });

  it("says a refusal in English, and a code nobody wrote a sentence for generally", async () => {
    mocks.post.mockResolvedValueOnce(refusal("ALREADY_FRIENDS", 409));
    const { result } = renderEnglish();

    await perform(result, "send", PERSON);
    await waitFor(() =>
      expect(toast.show).toHaveBeenLastCalledWith({
        color: "warn",
        title: "That did not work",
        message: "You are already friends.",
      }),
    );

    mocks.post.mockResolvedValueOnce(refusal("SOMETHING_NEW"));
    await perform(result, "send", PERSON);
    await waitFor(() =>
      expect(toast.show).toHaveBeenLastCalledWith(
        expect.objectContaining({
          message: "Something went wrong. Please try again.",
        }),
      ),
    );
  });

  it("fills the shortest search length into the sentence", async () => {
    mocks.post.mockResolvedValue(refusal("SEARCH_TERM_TOO_SHORT", 400));
    const { result } = renderEnglish();

    await perform(result, "send", PERSON);

    await waitFor(() =>
      expect(toast.show).toHaveBeenLastCalledWith(
        expect.objectContaining({ message: "Type at least 2 characters." }),
      ),
    );
  });
});
