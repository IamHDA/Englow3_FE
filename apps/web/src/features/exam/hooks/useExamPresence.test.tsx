import { createQueryClient } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PRESENCE_INTERVAL_MS, useExamPresence } from "./useExamPresence";

const mocks = vi.hoisted(() => ({ post: vi.fn() }));
const heartbeat = mocks.post;
vi.mock("@/lib/api/client", () => ({ api: { POST: mocks.post } }));

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

let client = createQueryClient();
const wrapper = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={client}>{children}</QueryClientProvider>
);

beforeEach(() => {
  vi.useFakeTimers();
  client = createQueryClient();
  heartbeat.mockReset();
  heartbeat.mockResolvedValue(answer(200, { open: true }));
});
afterEach(() => {
  client.clear();
  vi.useRealTimers();
});

describe("useExamPresence", () => {
  it("reports at once and then on every interval", async () => {
    renderHook(() => useExamPresence("attempt-1", true, vi.fn()), {
      wrapper,
    });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(0);
    });
    expect(heartbeat).toHaveBeenCalledTimes(1);
    expect(heartbeat).toHaveBeenCalledWith(
      "/api/exam-attempts/{id}/heartbeat",
      { params: { path: { id: "attempt-1" } } },
    );

    await act(async () => {
      await vi.advanceTimersByTimeAsync(PRESENCE_INTERVAL_MS * 2);
    });
    expect(heartbeat).toHaveBeenCalledTimes(3);
  });

  it("stays quiet for a practice or when there is no attempt", async () => {
    renderHook(() => useExamPresence("attempt-1", false, vi.fn()), { wrapper });
    renderHook(() => useExamPresence(null, true, vi.fn()), { wrapper });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(PRESENCE_INTERVAL_MS * 3);
    });
    expect(heartbeat).not.toHaveBeenCalled();
  });

  it("says so when the backend reports the sitting closed, and stops reporting", async () => {
    const onEnded = vi.fn();
    heartbeat.mockResolvedValue(answer(200, { open: false }));
    renderHook(() => useExamPresence("attempt-1", true, onEnded), { wrapper });

    await act(async () => {
      await vi.advanceTimersByTimeAsync(0);
    });
    expect(onEnded).toHaveBeenCalledTimes(1);

    await act(async () => {
      await vi.advanceTimersByTimeAsync(PRESENCE_INTERVAL_MS * 2);
    });
    expect(heartbeat).toHaveBeenCalledTimes(1);
  });

  it("does not end the sitting because the backend failed to answer", async () => {
    const onEnded = vi.fn();
    heartbeat.mockResolvedValue(answer(500));
    renderHook(() => useExamPresence("attempt-1", true, onEnded), { wrapper });

    await act(async () => {
      await vi.advanceTimersByTimeAsync(PRESENCE_INTERVAL_MS * 2);
    });

    expect(heartbeat).toHaveBeenCalledTimes(3);
    expect(onEnded).not.toHaveBeenCalled();
  });

  it("does not end the sitting because the network failed", async () => {
    const onEnded = vi.fn();
    heartbeat.mockRejectedValue(new Error("offline"));
    renderHook(() => useExamPresence("attempt-1", true, onEnded), { wrapper });

    await act(async () => {
      await vi.advanceTimersByTimeAsync(PRESENCE_INTERVAL_MS * 2);
    });

    expect(onEnded).not.toHaveBeenCalled();
  });
});
