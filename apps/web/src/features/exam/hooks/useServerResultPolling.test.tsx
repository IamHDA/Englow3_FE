import { createQueryClient, examKeys } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { RESULT_POLL_INTERVAL_MS } from "../constants/examSitting";
import type { ExamAttemptResult } from "../types";
import { useServerResultPolling } from "./useServerResultPolling";

const mocks = vi.hoisted(() => ({ get: vi.fn() }));
const query = mocks.get;
vi.mock("@/lib/api/client", () => ({ api: { GET: mocks.get } }));

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

// One client for the whole run, as the app has: a new object every render would
// restart the polling on each of them.
let client = createQueryClient();
const wrapper = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={client}>{children}</QueryClientProvider>
);

const scored = {
  id: "attempt-1",
  rawScore: 31,
} as unknown as ExamAttemptResult;

type Props = {
  attemptId: string | null;
  closedByServer: boolean;
  hasResult: boolean;
};
const closed: Props = {
  attemptId: "attempt-1",
  closedByServer: true,
  hasResult: false,
};

function setup(initial: Props = closed) {
  const onResult = vi.fn();
  const hook = renderHook(
    (props: Props) =>
      useServerResultPolling(
        props.attemptId,
        props.closedByServer,
        props.hasResult,
        onResult,
      ),
    { initialProps: initial, wrapper },
  );
  return { hook, onResult };
}

async function elapse(ms: number) {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
}

beforeEach(() => {
  vi.useFakeTimers();
  client = createQueryClient();
  query.mockReset();
  // Not scored yet: the backend has no result to give.
  query.mockResolvedValue(answer(409));
});
afterEach(() => {
  client.clear();
  vi.useRealTimers();
});

describe("useServerResultPolling", () => {
  it("asks for the result at once, from the network and never the cache", async () => {
    setup();
    await elapse(0);

    expect(query).toHaveBeenCalledTimes(1);
    expect(query).toHaveBeenCalledWith(
      "/api/exam-attempts/{id}/result",
      expect.objectContaining({ params: { path: { id: "attempt-1" } } }),
    );
  });

  it("does not take the result from the cache, even when one was read before", async () => {
    // Read while the attempt was still open: it is the unscored one.
    const stale = {
      id: "attempt-1",
      rawScore: null,
    } as unknown as ExamAttemptResult;
    client.setQueryData(examKeys.result("attempt-1"), stale);
    query.mockResolvedValue(answer(200, scored));
    const { onResult } = setup();
    await elapse(0);

    expect(query).toHaveBeenCalledTimes(1);
    expect(onResult).toHaveBeenCalledOnce();
    expect(onResult).toHaveBeenCalledWith(scored);
  });

  it("hands over the result when the server has scored the attempt", async () => {
    query.mockResolvedValue(answer(200, scored));
    const { onResult } = setup();
    await elapse(0);

    expect(onResult).toHaveBeenCalledWith(scored);
  });

  it("asks again on every interval until there is a result", async () => {
    const { onResult } = setup();
    await elapse(0);
    expect(query).toHaveBeenCalledTimes(1);

    await elapse(RESULT_POLL_INTERVAL_MS - 1);
    expect(query).toHaveBeenCalledTimes(1);

    await elapse(1);
    expect(query).toHaveBeenCalledTimes(2);

    await elapse(RESULT_POLL_INTERVAL_MS * 2);
    expect(query).toHaveBeenCalledTimes(4);
    expect(onResult).not.toHaveBeenCalled();
  });

  it("stops asking once the result is in", async () => {
    const { hook } = setup();
    await elapse(RESULT_POLL_INTERVAL_MS);
    expect(query).toHaveBeenCalledTimes(2);

    hook.rerender({ ...closed, hasResult: true });
    await elapse(RESULT_POLL_INTERVAL_MS * 3);

    expect(query).toHaveBeenCalledTimes(2);
  });

  it("stays quiet while the server has not closed the attempt", async () => {
    setup({ ...closed, closedByServer: false });
    await elapse(RESULT_POLL_INTERVAL_MS * 3);

    expect(query).not.toHaveBeenCalled();
  });

  it("stays quiet with no attempt, and with a result already shown", async () => {
    setup({ ...closed, attemptId: null });
    setup({ ...closed, hasResult: true });
    await elapse(RESULT_POLL_INTERVAL_MS * 3);

    expect(query).not.toHaveBeenCalled();
  });

  it("starts as soon as the server closes the attempt", async () => {
    const { hook } = setup({ ...closed, closedByServer: false });
    await elapse(RESULT_POLL_INTERVAL_MS);
    expect(query).not.toHaveBeenCalled();

    hook.rerender({ ...closed, closedByServer: true });
    await elapse(0);

    expect(query).toHaveBeenCalledTimes(1);
  });

  it("swallows a failed read and tries again on the next interval", async () => {
    query.mockRejectedValueOnce(new Error("offline"));
    query.mockResolvedValueOnce(answer(200, scored));
    const { onResult } = setup();

    await elapse(0);
    expect(onResult).not.toHaveBeenCalled();

    await elapse(RESULT_POLL_INTERVAL_MS);
    expect(query).toHaveBeenCalledTimes(2);
    expect(onResult).toHaveBeenCalledWith(scored);
  });

  it("stops asking when the page goes", async () => {
    const { hook } = setup();
    await elapse(0);

    hook.unmount();
    await elapse(RESULT_POLL_INTERVAL_MS * 3);

    expect(query).toHaveBeenCalledTimes(1);
  });

  it("ignores an answer that arrives after the page went", async () => {
    let arrive!: (value: unknown) => void;
    query.mockReturnValueOnce(
      new Promise((resolve) => {
        arrive = resolve;
      }),
    );
    const { hook, onResult } = setup();
    await elapse(0);

    hook.unmount();
    await act(async () => arrive(answer(200, scored)));

    expect(onResult).not.toHaveBeenCalled();
  });

  it("starts over for another attempt", async () => {
    const { hook } = setup();
    await elapse(0);

    hook.rerender({ ...closed, attemptId: "attempt-2" });
    await elapse(0);

    expect(query).toHaveBeenLastCalledWith(
      "/api/exam-attempts/{id}/result",
      expect.objectContaining({ params: { path: { id: "attempt-2" } } }),
    );
    expect(query).toHaveBeenCalledTimes(2);
  });

  it("hands the result to the latest callback, without starting over", async () => {
    const first = vi.fn();
    const second = vi.fn();
    const hook = renderHook(
      ({ onResult }: { onResult: (result: ExamAttemptResult) => void }) =>
        useServerResultPolling("attempt-1", true, false, onResult),
      { initialProps: { onResult: first }, wrapper },
    );
    await elapse(0);
    expect(query).toHaveBeenCalledTimes(1);

    hook.rerender({ onResult: second });
    query.mockResolvedValue(answer(200, scored));
    await elapse(RESULT_POLL_INTERVAL_MS);

    expect(query).toHaveBeenCalledTimes(2);
    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledWith(scored);
  });
});
