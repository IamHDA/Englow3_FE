import { ApiError, createQueryClient } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook } from "@testing-library/react-native";
import type { ReactNode } from "react";

import type { Recording } from "@/ui/audio";

import { useTranscribe } from "../voice";

const mockGet = jest.fn();
const mockPost = jest.fn();

jest.mock("@/lib/api/client", () => ({
  api: {
    GET: (...args: unknown[]) => mockGet(...args),
    POST: (...args: unknown[]) => mockPost(...args),
  },
}));

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const KEY = "fe5e8d82-22ec-44eb-a71c-6b82c66c9d37";
const recording: Recording = {
  uri: "file:///cache/take.wav",
  bytes: Uint8Array.from([82, 73, 70, 70, 0, 255]),
  contentType: "audio/wav",
  durationSeconds: 3,
};

let client = createQueryClient();
const wrapper = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={client}>{children}</QueryClientProvider>
);

/** Starts a transcription and lets the poll's timers run until it settles. */
async function transcribe(until: () => Promise<unknown>) {
  const { result } = await renderHook(() => useTranscribe(), { wrapper });
  const settled = result.current(recording, KEY, "vi-VN").then(
    (value) => ({ value }),
    (failure: unknown) => ({ failure }),
  );
  await act(async () => {
    await until();
  });
  return settled;
}

beforeEach(() => {
  client = createQueryClient();
  mockGet.mockReset();
  mockPost.mockReset();
  jest.useFakeTimers();
});
afterEach(() => {
  jest.useRealTimers();
  client.clear();
});

describe("transcribing a recording", () => {
  it("sends the WAV as the whole body under the client key and the language, then polls that key until it is ready", async () => {
    mockPost.mockResolvedValue(answer(200, { id: "r", status: "QUEUED" }));
    mockGet
      .mockResolvedValueOnce(answer(200, { id: "r", status: "QUEUED" }))
      .mockResolvedValueOnce(
        answer(200, { id: "r", status: "READY", transcript: "Hello there." }),
      );

    const outcome = await transcribe(() => jest.advanceTimersByTimeAsync(4000));

    expect(outcome).toEqual({ value: "Hello there." });
    expect(mockPost).toHaveBeenCalledTimes(1);
    expect(mockPost).toHaveBeenCalledWith(
      "/api/tutor/recordings",
      expect.objectContaining({
        params: { query: { clientMessageId: KEY, locale: "vi-VN" } },
        body: recording.bytes,
        headers: { "content-type": "audio/wav" },
      }),
    );
    expect(mockGet).toHaveBeenCalledTimes(2);
    expect(mockGet).toHaveBeenCalledWith(
      "/api/tutor/recordings/requests/{clientMessageId}",
      expect.objectContaining({ params: { path: { clientMessageId: KEY } } }),
    );
  });

  it("waits two seconds before each look, not before the upload", async () => {
    mockPost.mockResolvedValue(answer(200, { id: "r", status: "QUEUED" }));
    mockGet.mockResolvedValue(
      answer(200, { id: "r", status: "READY", transcript: "Done." }),
    );
    const { result } = await renderHook(() => useTranscribe(), { wrapper });

    const pending = result.current(recording, KEY);
    await act(async () => {
      await jest.advanceTimersByTimeAsync(1999);
    });
    expect(mockPost).toHaveBeenCalledTimes(1);
    expect(mockGet).not.toHaveBeenCalled();
    await act(async () => {
      await jest.advanceTimersByTimeAsync(1);
    });

    await expect(pending).resolves.toBe("Done.");
    expect(mockPost).toHaveBeenCalledWith(
      "/api/tutor/recordings",
      expect.objectContaining({
        params: { query: { clientMessageId: KEY, locale: "en-US" } },
      }),
    );
  });

  it("refuses with the code Spring gave when the recording could not be written down", async () => {
    mockPost.mockResolvedValue(answer(200, { id: "r", status: "QUEUED" }));
    mockGet.mockResolvedValue(
      answer(200, { id: "r", status: "FAILED", errorCode: "AUDIO_UNCLEAR" }),
    );

    const outcome = await transcribe(() => jest.advanceTimersByTimeAsync(2000));

    expect(outcome).toMatchObject({
      failure: expect.objectContaining({ message: "AUDIO_UNCLEAR" }),
    });
  });

  it("does not poll when the upload is refused", async () => {
    mockPost.mockResolvedValue(answer(413, { code: "TUTOR_AUDIO_TOO_LARGE" }));

    const outcome = await transcribe(() => jest.advanceTimersByTimeAsync(4000));

    expect(outcome).toMatchObject({
      failure: expect.objectContaining({
        status: 413,
        code: "TUTOR_AUDIO_TOO_LARGE",
      }),
    });
    expect((outcome as { failure: unknown }).failure instanceof ApiError).toBe(
      true,
    );
    expect(mockGet).not.toHaveBeenCalled();
  });

  it("gives up after three minutes of it still being written down", async () => {
    mockPost.mockResolvedValue(answer(200, { id: "r", status: "QUEUED" }));
    mockGet.mockResolvedValue(answer(200, { id: "r", status: "QUEUED" }));

    const outcome = await transcribe(() =>
      jest.advanceTimersByTimeAsync(181_000),
    );

    expect(outcome).toMatchObject({
      failure: expect.objectContaining({ message: "TIMEOUT" }),
    });
  });
});
