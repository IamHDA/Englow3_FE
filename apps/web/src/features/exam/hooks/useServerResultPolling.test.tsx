import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ExamAttemptResultDocument } from "@/lib/graphql/generated/documents";
import { RESULT_POLL_INTERVAL_MS } from "../constants/examSitting";
import type { ExamAttemptResult } from "../types";
import { useServerResultPolling } from "./useServerResultPolling";

// One client for the whole run, as the app has: a new object every render would
// restart the polling on each of them.
const { query, client } = vi.hoisted(() => {
  const query = vi.fn();
  return { query, client: { query } };
});
vi.mock("@apollo/client/react", () => ({ useApolloClient: () => client }));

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
    { initialProps: initial },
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
  query.mockReset();
  query.mockResolvedValue({ data: undefined });
});
afterEach(() => vi.useRealTimers());

describe("useServerResultPolling", () => {
  it("asks for the result at once, from the network and never the cache", async () => {
    setup();
    await elapse(0);

    expect(query).toHaveBeenCalledTimes(1);
    expect(query).toHaveBeenCalledWith({
      query: ExamAttemptResultDocument,
      variables: { id: "attempt-1" },
      fetchPolicy: "network-only",
    });
  });

  it("hands over the result when the server has scored the attempt", async () => {
    query.mockResolvedValue({ data: { examAttempt: scored } });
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
    query.mockResolvedValueOnce({ data: { examAttempt: scored } });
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
    await act(async () => arrive({ data: { examAttempt: scored } }));

    expect(onResult).not.toHaveBeenCalled();
  });

  it("starts over for another attempt", async () => {
    const { hook } = setup();
    await elapse(0);

    hook.rerender({ ...closed, attemptId: "attempt-2" });
    await elapse(0);

    expect(query).toHaveBeenLastCalledWith(
      expect.objectContaining({ variables: { id: "attempt-2" } }),
    );
    expect(query).toHaveBeenCalledTimes(2);
  });

  it("hands the result to the latest callback, without starting over", async () => {
    const first = vi.fn();
    const second = vi.fn();
    const hook = renderHook(
      ({ onResult }: { onResult: (result: ExamAttemptResult) => void }) =>
        useServerResultPolling("attempt-1", true, false, onResult),
      { initialProps: { onResult: first } },
    );
    await elapse(0);
    expect(query).toHaveBeenCalledTimes(1);

    hook.rerender({ onResult: second });
    query.mockResolvedValue({ data: { examAttempt: scored } });
    await elapse(RESULT_POLL_INTERVAL_MS);

    expect(query).toHaveBeenCalledTimes(2);
    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledWith(scored);
  });
});
