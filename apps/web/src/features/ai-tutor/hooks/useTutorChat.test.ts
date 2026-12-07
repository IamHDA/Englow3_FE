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
  events: vi.fn(),
  receipt: vi.fn(),
  retry: vi.fn(),
  regenerate: vi.fn(),
  cancel: vi.fn(),
}));
const routes: Record<string, Record<string, (options: never) => unknown>> = {
  GET: {
    "/api/tutor/conversations/{id}/messages": api.messages,
    "/api/tutor/conversations/{id}/messages/{messageId}": api.reply,
    "/api/tutor/conversations/{id}/messages/{messageId}/events": api.events,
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

describe("Tutor reply streaming", () => {
  const encoder = new TextEncoder();
  const frame = (event: Record<string, unknown>) =>
    `event: ${String(event.type)}\ndata: ${JSON.stringify(event)}\n\n`;
  /** What the client settles to for an open event stream; `feed` writes to it as the tutor writes the reply. */
  function openStream(options: { signal: AbortSignal }) {
    const cancelled = vi.fn();
    let controller!: ReadableStreamDefaultController<Uint8Array>;
    const data = new ReadableStream<Uint8Array>({
      start(opened) {
        controller = opened;
        options.signal.addEventListener("abort", () =>
          opened.error(new DOMException("aborted", "AbortError")),
        );
      },
      cancel: cancelled,
    });
    return {
      cancelled,
      feed: (...events: Record<string, unknown>[]) =>
        controller.enqueue(encoder.encode(events.map(frame).join(""))),
      end: () => controller.close(),
      answer: {
        data,
        response: new Response(null, {
          headers: { "content-type": "text/event-stream" },
        }),
      },
    };
  }
  const streamed = (...events: Record<string, unknown>[]) => {
    const stream = openStream({ signal: new AbortController().signal });
    stream.feed(...events);
    stream.end();
    return stream.answer;
  };
  const sendQuestion = async (hook: ReturnType<typeof renderChat>) =>
    act(async () => {
      await hook.result.current.send("Explain articles");
    });
  const content = (hook: ReturnType<typeof renderChat>) =>
    hook.result.current.messages.find((message) => message.id === "a")?.content;

  it("does not open a stream unless the tutor streams", async () => {
    const hook = renderChat(undefined, "learner");

    await sendQuestion(hook);
    await waitFor(() => expect(hook.result.current.waiting).toBe(false));

    expect(api.events).not.toHaveBeenCalled();
    expect(api.reply).toHaveBeenCalled();
  });

  it("writes the reply as it arrives and finishes with the turn the stream ends on, without reading it again", async () => {
    let stream!: ReturnType<typeof openStream>;
    api.events.mockImplementation((options: { signal: AbortSignal }) => {
      stream = openStream(options);
      return stream.answer;
    });
    const hook = renderChat(undefined, "learner", true);

    await sendQuestion(hook);
    await waitFor(() => expect(api.events).toHaveBeenCalledTimes(1));
    expect(api.events.mock.calls[0]![0]).toEqual({
      params: {
        path: { id: "c1", messageId: "a" },
        query: { cursor: "" },
      },
      parseAs: "stream",
      signal: expect.any(AbortSignal),
    });

    await act(async () => {
      stream.feed(
        { type: "reset", id: "0:-:0", delta: "" },
        { type: "ping" },
        { type: "delta", id: "0:-:2", delta: "Use an " },
      );
    });
    await waitFor(() => expect(content(hook)).toBe("Use an "));
    expect(hook.result.current.waiting).toBe(true);
    await act(async () => {
      stream.feed({ type: "delta", id: "0:-:5", delta: "before a vowel" });
    });
    await waitFor(() => expect(content(hook)).toBe("Use an before a vowel"));

    await act(async () => {
      stream.feed({ type: "done", id: "0:-:9", message: ready });
    });
    await waitFor(() => expect(hook.result.current.waiting).toBe(false));
    expect(content(hook)).toBe(ready.content);
    expect(hook.result.current.updated).toBeGreaterThan(0);
    expect(stream.cancelled).toHaveBeenCalledOnce();
    expect(api.reply).not.toHaveBeenCalled();
    expect(api.events).toHaveBeenCalledTimes(1);
  });

  it("starts the text over when the stream says so", async () => {
    api.events.mockResolvedValue(
      streamed(
        { type: "delta", id: "0:-:2", delta: "wrong start" },
        { type: "reset", id: "0:-:3", delta: "" },
        { type: "delta", id: "0:-:4", delta: "Use an" },
        { type: "done", id: "0:-:5", message: ready },
      ),
    );
    const hook = renderChat(undefined, "learner", true);

    await sendQuestion(hook);
    await waitFor(() => expect(hook.result.current.waiting).toBe(false));

    expect(content(hook)).toBe(ready.content);
    expect(api.reply).not.toHaveBeenCalled();
  });

  it("goes on from the last frame it saw when the stream closes before the reply is done", async () => {
    vi.useFakeTimers();
    api.events
      .mockResolvedValueOnce(
        streamed({ type: "delta", id: "0:-:2", delta: "Use an " }),
      )
      .mockResolvedValueOnce(
        streamed({ type: "done", id: "0:-:9", message: ready }),
      );
    const hook = renderChat(undefined, "learner", true);
    try {
      await sendQuestion(hook);
      await act(async () => {
        await vi.advanceTimersByTimeAsync(0);
      });
      expect(api.events).toHaveBeenCalledTimes(1);
      expect(content(hook)).toBe("Use an ");

      await act(async () => {
        await vi.advanceTimersByTimeAsync(1500);
      });

      expect(api.events).toHaveBeenCalledTimes(2);
      expect(api.events.mock.calls[1]![0].params.query).toEqual({
        cursor: "0:-:2",
      });
      expect(hook.result.current.waiting).toBe(false);
      expect(content(hook)).toBe(ready.content);
      expect(api.reply).not.toHaveBeenCalled();
    } finally {
      hook.unmount();
      vi.useRealTimers();
    }
  });

  it("reads the reply by polling when the stream is refused, and does not ask for it again", async () => {
    vi.useFakeTimers();
    api.events.mockResolvedValue(answer(503, { code: "BACKEND_UNAVAILABLE" }));
    api.reply.mockResolvedValue(ok(pending));
    const hook = renderChat(undefined, "learner", true);
    try {
      await sendQuestion(hook);
      await act(async () => {
        await vi.advanceTimersByTimeAsync(0);
      });
      expect(api.events).toHaveBeenCalledTimes(1);
      expect(api.reply).toHaveBeenCalledTimes(1);

      await act(async () => {
        await vi.advanceTimersByTimeAsync(10000);
      });

      expect(api.events).toHaveBeenCalledTimes(1);
      expect(api.reply.mock.calls.length).toBeGreaterThan(1);
      expect(hook.result.current.waiting).toBe(true);
    } finally {
      hook.unmount();
      vi.useRealTimers();
    }
  });

  it("reads the reply by polling when what answers is not an event stream", async () => {
    api.events.mockResolvedValue({
      data: new ReadableStream(),
      response: new Response(null, {
        headers: { "content-type": "text/html" },
      }),
    });
    const hook = renderChat(undefined, "learner", true);

    await sendQuestion(hook);
    await waitFor(() => expect(hook.result.current.waiting).toBe(false));

    expect(api.events).toHaveBeenCalledTimes(1);
    expect(api.reply).toHaveBeenCalled();
  });

  it("reads the reply by polling when the stream says it is gone, and does not ask for it again", async () => {
    api.events.mockResolvedValue(streamed({ type: "gone" }));
    const hook = renderChat(undefined, "learner", true);

    await sendQuestion(hook);
    await waitFor(() => expect(hook.result.current.waiting).toBe(false));

    expect(api.events).toHaveBeenCalledTimes(1);
    expect(api.reply).toHaveBeenCalledTimes(1);
    expect(content(hook)).toBe(ready.content);
  });

  it("reads the reply by polling when a frame is not one of the tutor's", async () => {
    api.events.mockResolvedValue({
      data: new ReadableStream({
        start(controller) {
          controller.enqueue(encoder.encode('data: {"type":"surprise"}\n\n'));
          controller.close();
        },
      }),
      response: new Response(null, {
        headers: { "content-type": "text/event-stream" },
      }),
    });
    const hook = renderChat(undefined, "learner", true);

    await sendQuestion(hook);
    await waitFor(() => expect(hook.result.current.waiting).toBe(false));

    expect(api.reply).toHaveBeenCalled();
  });

  it("closes the stream when the screen goes, and does not read again", async () => {
    vi.useFakeTimers();
    let signal!: AbortSignal;
    api.events.mockImplementation((options: { signal: AbortSignal }) => {
      signal = options.signal;
      return openStream(options).answer;
    });
    const hook = renderChat(undefined, "learner", true);
    try {
      await sendQuestion(hook);
      await act(async () => {
        await vi.advanceTimersByTimeAsync(0);
      });
      expect(signal.aborted).toBe(false);

      hook.unmount();
      await vi.advanceTimersByTimeAsync(60000);

      expect(signal.aborted).toBe(true);
      expect(api.events).toHaveBeenCalledTimes(1);
      expect(api.reply).not.toHaveBeenCalled();
    } finally {
      vi.useRealTimers();
    }
  });

  it("gives the stream up after fifty seconds and reads the reply by polling instead", async () => {
    vi.useFakeTimers();
    const deadline = new AbortController();
    const timeout = vi
      .spyOn(AbortSignal, "timeout")
      .mockReturnValue(deadline.signal);
    let signal!: AbortSignal;
    api.events.mockImplementation((options: { signal: AbortSignal }) => {
      signal = options.signal;
      const stream = openStream(options);
      stream.feed({ type: "delta", id: "0:-:2", delta: "Use an " });
      return stream.answer;
    });
    const hook = renderChat(undefined, "learner", true);
    try {
      await sendQuestion(hook);
      await act(async () => {
        await vi.advanceTimersByTimeAsync(0);
      });
      expect(timeout).toHaveBeenCalledExactlyOnceWith(50000);
      expect(signal.aborted).toBe(false);
      expect(api.reply).not.toHaveBeenCalled();

      await act(async () => {
        deadline.abort(new DOMException("Deadline expired", "TimeoutError"));
        await vi.advanceTimersByTimeAsync(0);
      });

      expect(signal.aborted).toBe(true);
      expect(api.events).toHaveBeenCalledTimes(1);
      expect(api.reply).toHaveBeenCalledTimes(1);
      expect(hook.result.current.waiting).toBe(false);
      expect(content(hook)).toBe(ready.content);
    } finally {
      hook.unmount();
      timeout.mockRestore();
      vi.useRealTimers();
    }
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
