import {
  createQueryClient,
  TutorMessageRole,
  TutorMessageStatus,
} from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import { createElement, type ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { TutorMessage } from "../types";
import { useTutorChat } from "./useTutorChat";

const http = vi.hoisted(() => ({ GET: vi.fn(), POST: vi.fn() }));
vi.mock("@/lib/api/client", () => ({ api: http }));

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});
const ok = (body: unknown) => answer(200, body);

/** What the backend is asked for, one mock for each call; each settles to what `ok` or `answer` says. */
const api = vi.hoisted(() => ({
  send: vi.fn(),
  summarize: vi.fn(),
  branch: vi.fn(),
  messages: vi.fn(),
  reply: vi.fn(),
  receipt: vi.fn(),
  retry: vi.fn(),
  regenerate: vi.fn(),
  cancel: vi.fn(),
}));
const routes: Record<string, Record<string, (options: never) => unknown>> = {
  GET: {
    "/api/tutor/conversations/{id}/messages": api.messages,
    "/api/tutor/conversations/{id}/messages/{messageId}": api.reply,
    "/api/tutor/requests/{clientId}": api.receipt,
  },
  POST: {
    "/api/tutor/messages": api.send,
    "/api/tutor/conversations/{id}/memory/summarize": api.summarize,
    "/api/tutor/conversations/{id}/messages/{messageId}/branch": api.branch,
    "/api/tutor/conversations/{id}/messages/{messageId}/retry": api.retry,
    "/api/tutor/conversations/{id}/messages/{messageId}/regenerate":
      api.regenerate,
    "/api/tutor/conversations/{id}/messages/{messageId}/cancel": api.cancel,
  },
};

let client = createQueryClient();
const wrapper = ({ children }: { children: ReactNode }) =>
  createElement(QueryClientProvider, { client }, children);
/** The hook, under the app's query cache. */
const renderChat = (...args: Parameters<typeof useTutorChat>) =>
  renderHook(() => useTutorChat(...args), { wrapper });

const question: TutorMessage = {
  id: "q",
  orderNo: 1,
  role: TutorMessageRole.USER,
  status: TutorMessageStatus.READY,
  content: "Explain articles",
  errorCode: null,
  model: null,
  reported: false,
  createdAt: "2026-01-01T00:00:00Z",
  answeredAt: null,
  revision: 0,
  restartCount: 0,
  correction: null,
  reportStatus: null,
  sources: [],
  summary: false,
};
const pending: TutorMessage = {
  ...question,
  id: "a",
  orderNo: 2,
  role: TutorMessageRole.ASSISTANT,
  status: TutorMessageStatus.PENDING,
  content: null,
};
const ready: TutorMessage = {
  ...pending,
  status: TutorMessageStatus.READY,
  content: "Use an before a vowel sound.",
};
const summary = {
  id: "c1",
  title: "Articles",
  messageCount: 2,
  topic: "GENERAL",
  createdAt: "2026-01-01T00:00:00Z",
  lastMessageAt: "2026-01-01T00:00:00Z",
  archivedAt: null,
  useLearningContext: true,
};
const thread = { conversation: summary, messages: [question, pending] };
const firstPage = { ...thread, page: 0, totalPages: 1, totalElements: 2 };
beforeEach(() => {
  client = createQueryClient();
  sessionStorage.clear();
  for (const call of Object.values(api)) call.mockReset();
  for (const [method, call] of [
    ["GET", http.GET],
    ["POST", http.POST],
  ] as const) {
    call.mockReset();
    call.mockImplementation((path: string, options: never) => {
      const route = routes[method]![path];
      if (!route) throw new Error(`no route for ${method} ${path}`);
      return route(options);
    });
  }
  api.send.mockResolvedValue(ok(thread));
  api.reply.mockResolvedValue(ok(ready));
  api.messages.mockResolvedValue(ok(firstPage));
});
afterEach(() => client.clear());

describe("Tutor delivery and recovery", () => {
  it("shows an eight-second reply promptly instead of waiting for a long polling backoff", async () => {
    vi.useFakeTimers();
    const started = Date.now();
    api.reply.mockImplementation(async () =>
      ok(Date.now() - started >= 8000 ? ready : pending),
    );
    const hook = renderChat(undefined, "learner");
    try {
      await act(async () => {
        await hook.result.current.send("Explain articles");
      });
      await act(async () => {
        await vi.advanceTimersByTimeAsync(9500);
      });
      expect(hook.result.current.waiting).toBe(false);
      expect(hook.result.current.messages[1]!.content).toContain("vowel");
      expect(api.send).toHaveBeenCalledTimes(1);
      const calls = api.reply.mock.calls.length;
      await act(async () => {
        await vi.advanceTimersByTimeAsync(30000);
      });
      expect(api.reply).toHaveBeenCalledTimes(calls);
    } finally {
      hook.unmount();
      vi.useRealTimers();
    }
  });

  it("backs off interrupted connections and stops checking after unmount", async () => {
    vi.useFakeTimers();
    api.reply.mockRejectedValue(new Error("offline"));
    const hook = renderChat(undefined, "learner");
    try {
      await act(async () => {
        await hook.result.current.send("Explain articles");
      });
      await act(async () => {
        await vi.advanceTimersByTimeAsync(30000);
      });
      expect(api.reply.mock.calls.length).toBeLessThanOrEqual(7);
      expect(api.send).toHaveBeenCalledTimes(1);
      hook.unmount();
      const calls = api.reply.mock.calls.length;
      await vi.advanceTimersByTimeAsync(60000);
      expect(api.reply).toHaveBeenCalledTimes(calls);
    } finally {
      hook.unmount();
      vi.useRealTimers();
    }
  });

  it("reduces polling frequency for long-running pending work", async () => {
    vi.useFakeTimers();
    api.reply.mockResolvedValue(ok(pending));
    const hook = renderChat(undefined, "learner");
    try {
      await act(async () => {
        await hook.result.current.send("Explain articles");
      });
      await act(async () => {
        await vi.advanceTimersByTimeAsync(120000);
      });
      expect(hook.result.current.waiting).toBe(true);
      expect(api.reply.mock.calls.length).toBeLessThan(40);
      expect(api.send).toHaveBeenCalledTimes(1);
    } finally {
      hook.unmount();
      vi.useRealTimers();
    }
  });

  it("sends a client UUID and polls only the pending reply", async () => {
    const { result } = renderChat(undefined, "learner");
    await act(async () => {
      expect(await result.current.send("Explain articles")).toBe(true);
    });
    expect(api.send.mock.calls[0]![0].body.clientMessageId).toMatch(
      /^[0-9a-f-]{36}$/,
    );
    expect(api.reply).toHaveBeenCalledWith(
      expect.objectContaining({
        params: { path: { id: "c1", messageId: "a" } },
      }),
    );
    await waitFor(() => expect(result.current.waiting).toBe(false));
    expect(result.current.messages.map((m) => m.id)).toEqual(["q", "a"]);
  });
  it("keeps an unconfirmed request and does not create another send", async () => {
    api.send.mockRejectedValueOnce(new Error("network lost"));
    const { result } = renderChat(undefined, "learner");
    await act(async () => {
      expect(await result.current.send("Explain articles")).toBe(false);
    });
    expect(result.current.unconfirmed).toBe(true);
    await act(async () => {
      expect(await result.current.send("Explain articles")).toBe(false);
    });
    expect(api.send).toHaveBeenCalledTimes(1);
    const key = api.send.mock.calls[0]![0].body.clientMessageId;
    api.receipt.mockResolvedValue(
      ok({ ...thread, messages: [question, ready] }),
    );
    await act(async () => {
      await result.current.recover();
    });
    expect(api.receipt).toHaveBeenCalledWith(
      expect.objectContaining({ params: { path: { clientId: key } } }),
    );
    expect(result.current.unconfirmed).toBe(false);
    expect(result.current.messages[1]!.content).toContain("vowel");
    expect(api.send).toHaveBeenCalledTimes(1);
  });
  it("recovers the same delivery ID after the screen is remounted", async () => {
    api.send.mockRejectedValueOnce(new Error("lost response"));
    const first = renderChat(undefined, "learner");
    await act(async () => {
      await first.result.current.send("Explain articles");
    });
    const key = api.send.mock.calls[0]![0].body.clientMessageId;
    first.unmount();
    const second = renderChat(undefined, "learner");
    expect(second.result.current.unconfirmed).toBe(true);
    api.receipt.mockResolvedValue(
      ok({ ...thread, messages: [question, ready] }),
    );
    await act(async () => {
      await second.result.current.recover();
    });
    expect(api.receipt).toHaveBeenCalledWith(
      expect.objectContaining({ params: { path: { clientId: key } } }),
    );
  });
  it("does not expose another account's outbox", async () => {
    api.send.mockRejectedValueOnce(new Error("lost response"));
    const first = renderChat(undefined, "learner-a");
    await act(async () => {
      await first.result.current.send("Explain articles");
    });
    first.unmount();
    const second = renderChat(undefined, "learner-b");
    expect(second.result.current.unconfirmed).toBe(false);
    expect(second.result.current.messages).toEqual([]);
  });
  it("ignores an old conversation read arriving after another one", async () => {
    let finish: (value: unknown) => void = () => undefined;
    api.messages.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          finish = resolve;
        }),
    );
    api.messages.mockResolvedValueOnce(
      ok({
        conversation: { ...summary, id: "new" },
        messages: [ready],
        page: 0,
        totalPages: 1,
        totalElements: 1,
      }),
    );
    const { result } = renderChat();
    let previous: Promise<void>;
    act(() => {
      previous = result.current.open("old");
    });
    await act(async () => {
      await result.current.open("new");
    });
    await act(async () => {
      finish(ok(firstPage));
      await previous!;
    });
    expect(result.current.conversationId).toBe("new");
    expect(result.current.messages).toEqual([ready]);
  });
  it("blocks another question while a reply is pending", async () => {
    api.reply.mockImplementation(() => new Promise(() => undefined));
    const { result } = renderChat();
    await act(async () => {
      await result.current.send("Explain articles");
    });
    expect(result.current.waiting).toBe(true);
    await act(async () => {
      expect(await result.current.send("Another question")).toBe(false);
    });
    expect(api.send).toHaveBeenCalledTimes(1);
  });
  it("cancels the reply and stops waiting", async () => {
    api.reply.mockImplementation(() => new Promise(() => undefined));
    api.cancel.mockResolvedValue(
      ok({ ...pending, status: TutorMessageStatus.CANCELLED }),
    );
    const { result } = renderChat();
    await act(async () => {
      await result.current.send("Explain articles");
    });
    await act(async () => {
      await result.current.cancel("a");
    });
    expect(result.current.waiting).toBe(false);
    expect(result.current.messages[1]!.status).toBe(
      TutorMessageStatus.CANCELLED,
    );
  });
  it("retries a failed answer without duplicating the question", async () => {
    api.messages.mockResolvedValue(
      ok({
        ...firstPage,
        messages: [question, { ...pending, status: TutorMessageStatus.FAILED }],
      }),
    );
    api.reply.mockResolvedValue(ok({ ...ready, revision: 1 }));
    api.retry.mockResolvedValue(
      ok({
        ...thread,
        messages: [question, { ...pending, revision: 1 }],
      }),
    );
    const { result } = renderChat();
    await act(async () => {
      await result.current.open("c1");
    });
    await act(async () => {
      await result.current.restart("a");
    });
    expect(result.current.messages).toHaveLength(2);
    expect(result.current.messages[1]!.revision).toBe(1);
    expect(api.send).not.toHaveBeenCalled();
    expect(api.retry).toHaveBeenCalledWith(
      expect.objectContaining({
        params: { path: { id: "c1", messageId: "a" } },
        body: { clientMessageId: expect.stringMatching(/^[0-9a-f-]{36}$/) },
      }),
    );
  });
  it("does not erase a new account's outbox when an old account's send finishes late", async () => {
    let finish: (value: unknown) => void = () => undefined;
    api.send.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          finish = resolve;
        }),
    );
    const { result, rerender } = renderHook(
      ({ account }) => useTutorChat(undefined, account),
      { initialProps: { account: "account-a" }, wrapper },
    );
    let pendingSend: Promise<boolean>;
    act(() => {
      pendingSend = result.current.send("Explain articles");
    });
    const saved = {
      key: "another-delivery",
      kind: "send",
      message: "Different question",
      mode: "GENERAL",
      personalized: false,
      created: Date.now(),
    };
    sessionStorage.setItem(
      "englow:tutor:outbox:account-b",
      JSON.stringify(saved),
    );
    rerender({ account: "account-b" });
    expect(result.current.unconfirmed).toBe(true);
    // A mutation reaches the network a moment after it is asked for.
    await waitFor(() => expect(api.send).toHaveBeenCalledTimes(1));
    await act(async () => {
      finish(ok(thread));
      await pendingSend;
    });
    expect(result.current.messages).toEqual([]);
    expect(result.current.unconfirmed).toBe(true);
    expect(
      JSON.parse(sessionStorage.getItem("englow:tutor:outbox:account-b")!).key,
    ).toBe(saved.key);
  });
  it("uses a durable client ID when editing a question into a new conversation", async () => {
    api.branch.mockResolvedValue(
      ok({ ...thread, conversation: { ...summary, id: "branch" } }),
    );
    const { result } = renderChat(undefined, "learner");
    await act(async () => {
      await result.current.open("c1");
    });
    await waitFor(() => expect(result.current.waiting).toBe(false));
    await act(async () => {
      expect(
        await result.current.branch("q", "Explain definite articles", false),
      ).toBe(true);
    });
    expect(api.branch.mock.calls[0]![0].params).toEqual({
      path: { id: "c1", messageId: "q" },
    });
    expect(api.branch.mock.calls[0]![0].body).toMatchObject({
      message: "Explain definite articles",
      personalized: false,
    });
    expect(api.branch.mock.calls[0]![0].body.clientMessageId).toMatch(
      /^[0-9a-f-]{36}$/,
    );
    expect(result.current.conversationId).toBe("branch");
  });
});

it("recovers an uncertain summary through its receipt without another AI request", async () => {
  const { result } = renderChat(undefined, "learner");
  await act(async () => {
    await result.current.open("c1");
  });
  await waitFor(() => expect(result.current.waiting).toBe(false));
  api.summarize.mockRejectedValueOnce(new Error("response lost"));
  await act(async () => {
    expect(await result.current.summarize()).toBe(false);
  });
  const key = api.summarize.mock.calls[0]![0].body.clientMessageId;
  expect(result.current.unconfirmed).toBe(true);
  await act(async () => {
    expect(await result.current.summarize()).toBe(false);
  });
  const completed = {
    conversation: { ...summary, messageCount: 4 },
    messages: [
      question,
      ready,
      { ...question, id: "memory-q", orderNo: 3, summary: true },
      {
        ...ready,
        id: "memory-a",
        orderNo: 4,
        summary: true,
        content: "Synthetic AI notes",
      },
    ],
  };
  api.receipt.mockResolvedValue(ok(completed));
  api.messages.mockResolvedValue(
    ok({ ...completed, page: 0, totalPages: 1, totalElements: 4 }),
  );
  await act(async () => {
    await result.current.recover();
  });
  expect(api.receipt).toHaveBeenCalledWith(
    expect.objectContaining({ params: { path: { clientId: key } } }),
  );
  expect(api.summarize).toHaveBeenCalledTimes(1);
  expect(api.send).not.toHaveBeenCalled();
  expect(result.current.unconfirmed).toBe(false);
  expect(result.current.acceptedDelivery).toBeNull();
  expect(
    result.current.messages.some((message) => message.id === "memory-a"),
  ).toBe(true);
});

it("treats an unassessed study context as a definite refusal and preserves the caller's draft", async () => {
  api.send.mockResolvedValueOnce(
    answer(409, { code: "TUTOR_CONTEXT_NOT_READY" }),
  );
  const { result } = renderChat(undefined, "learner");
  const id = "c60bcb3a-a40a-48db-9681-6a176d65cf0f";
  const questionId = "5b0f7a7e-1d65-4a4f-8f0e-7a3b1f1b2c9d";
  await act(async () => {
    expect(
      await result.current.send("Explain my feedback", "GENERAL", false, {
        examAttemptId: id,
        examQuestionId: questionId,
      }),
    ).toBe(false);
  });
  expect(api.send.mock.calls[0]![0].body.examAttemptId).toBe(id);
  expect(api.send.mock.calls[0]![0].body.examQuestionId).toBe(questionId);
  expect(result.current.unconfirmed).toBe(false);
  expect(result.current.error).toContain("chưa có kết quả chấm");
});
