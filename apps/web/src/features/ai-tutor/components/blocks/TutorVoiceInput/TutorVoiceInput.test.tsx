import { createQueryClient } from "@englow3/api";
import { MantineProvider } from "@mantine/core";
import { QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, afterEach, expect, it, vi } from "vitest";
import { theme } from "@/lib/mantine/theme";
import { LanguageProvider } from "@/shared/context/LanguageContext";
import { TutorVoiceInput } from "./index";
const KEY = "fe5e8d82-22ec-44eb-a71c-6b82c66c9d37";
const mocks = vi.hoisted(() => ({
  audio: {
    recording: false,
    preparing: false,
    blob: new Blob(["synthetic"]),
    url: "blob:test",
    error: null,
    seconds: 2,
    restored: true,
    storageError: false,
    clientKey: { current: "fe5e8d82-22ec-44eb-a71c-6b82c66c9d37" },
    start: vi.fn(),
    stop: vi.fn(),
    discard: vi.fn().mockResolvedValue(true),
    renewClientKey: vi.fn(),
  },
  http: { GET: vi.fn(), POST: vi.fn(), DELETE: vi.fn() },
}));
vi.mock("@/shared/audio/useAudioRecorder", () => ({
  useAudioRecorder: () => mocks.audio,
}));
// The typed client: the proxy address and the cross-site header are its own
// (see lib/api/client.test.ts), and the bytes it sends are the package's (see
// tutor.test.ts). What is checked here is what the component asks of it.
vi.mock("@/lib/api/client", () => ({ api: mocks.http }));
const { http } = mocks;
/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});
let client = createQueryClient();
beforeEach(() => {
  client = createQueryClient();
  localStorage.setItem("englow3_lang", "vi");
  vi.clearAllMocks();
  http.GET.mockReset();
  http.POST.mockReset();
  http.DELETE.mockReset();
  mocks.audio.clientKey.current = KEY;
});
afterEach(() => {
  vi.restoreAllMocks();
  client.clear();
});
const ui = (
  onConfirm: (text: string) => Promise<boolean>,
  acceptedDelivery?: { key: string; message: string } | null,
) => (
  <QueryClientProvider client={client}>
    <MantineProvider theme={theme} env="test">
      <LanguageProvider>
        <TutorVoiceInput
          account="test"
          disabled={false}
          onConfirm={onConfirm}
          acceptedDelivery={acceptedDelivery}
        />
      </LanguageProvider>
    </MantineProvider>
  </QueryClientProvider>
);
function mount(onConfirm = vi.fn().mockResolvedValue(false)) {
  render(ui(onConfirm));
  return onConfirm;
}
it("restores only a receipt and requires explicit confirmation of an editable transcript", async () => {
  http.GET.mockResolvedValue(
    answer(200, {
      id: "test",
      status: "READY",
      transcript: "Explain articles.",
    }),
  );
  const onConfirm = mount();
  const user = userEvent.setup();
  const input = await screen.findByRole("textbox", {
    name: "Kiểm tra và sửa bản phiên âm",
  });
  expect(onConfirm).not.toHaveBeenCalled();
  expect(http.POST).not.toHaveBeenCalled();
  expect(http.DELETE).not.toHaveBeenCalled();
  // Spring's own address for the question's receipt.
  expect(http.GET).toHaveBeenCalledWith(
    "/api/tutor/recordings/requests/{clientMessageId}",
    expect.objectContaining({ params: { path: { clientMessageId: KEY } } }),
  );
  await user.clear(input);
  await user.type(input, "Explain the present perfect.");
  await user.click(
    screen.getByRole("button", { name: "Xác nhận và gửi cho Tutor" }),
  );
  expect(onConfirm).toHaveBeenCalledWith("Explain the present perfect.");
  expect(mocks.audio.discard).not.toHaveBeenCalled();
  expect(input).toHaveValue("Explain the present perfect.");
});
it("keeps the recording when delivery confirmation is unavailable and never auto uploads", async () => {
  http.GET.mockRejectedValue(new TypeError("Network unavailable"));
  const onConfirm = mount();
  expect(await screen.findByRole("alert")).toHaveTextContent(
    "Chưa xác nhận được kết quả",
  );
  expect(onConfirm).not.toHaveBeenCalled();
  expect(http.GET).toHaveBeenCalledTimes(1);
  expect(http.POST).not.toHaveBeenCalled();
  expect(http.DELETE).not.toHaveBeenCalled();
  expect(mocks.audio.discard).not.toHaveBeenCalled();
});

it("removes the recording after a lost send response is confirmed through receipt recovery", async () => {
  http.GET.mockResolvedValue(
    answer(200, {
      id: "recording",
      status: "READY",
      transcript: "Explain articles.",
    }),
  );
  http.DELETE.mockResolvedValue(answer(204));
  const onConfirm = vi.fn().mockResolvedValue(false);
  const view = render(ui(onConfirm, null));
  await screen.findByRole("textbox", { name: "Kiểm tra và sửa bản phiên âm" });
  await userEvent
    .setup()
    .click(screen.getByRole("button", { name: "Xác nhận và gửi cho Tutor" }));
  expect(mocks.audio.discard).not.toHaveBeenCalled();
  view.rerender(
    ui(onConfirm, { key: "recovered-delivery", message: "Explain articles." }),
  );
  await waitFor(() => expect(mocks.audio.discard).toHaveBeenCalledTimes(1));
  expect(onConfirm).toHaveBeenCalledTimes(1);
  expect(http.DELETE).toHaveBeenCalledTimes(1);
  expect(http.DELETE).toHaveBeenCalledWith(
    "/api/tutor/recordings/{id}",
    expect.objectContaining({ params: { path: { id: "recording" } } }),
  );
});

it("retries the retained audio with a fresh identity only after a terminal transcription failure", async () => {
  const newKey = "de5e8d82-22ec-44eb-a71c-6b82c66c9d38";
  mocks.audio.renewClientKey.mockImplementation(async () => {
    mocks.audio.clientKey.current = newKey;
    return newKey;
  });
  http.DELETE.mockResolvedValue(answer(204));
  http.POST.mockResolvedValue(
    answer(200, {
      id: "new-recording",
      status: "READY",
      transcript: "Explain articles.",
    }),
  );
  http.GET.mockImplementation(
    async (
      _path: string,
      init: { params: { path: { clientMessageId: string } } },
    ) =>
      init.params.path.clientMessageId === newKey
        ? answer(404, { code: "NOT_FOUND" })
        : answer(200, { id: "old-recording", status: "FAILED" }),
  );
  const onConfirm = mount();
  await userEvent.setup().click(
    await screen.findByRole("button", {
      name: "Phiên âm lại · một lượt AI mới",
    }),
  );
  await screen.findByRole("textbox", { name: "Kiểm tra và sửa bản phiên âm" });
  expect(http.DELETE).toHaveBeenCalledWith(
    "/api/tutor/recordings/{id}",
    expect.objectContaining({ params: { path: { id: "old-recording" } } }),
  );
  // The recording itself is the body, as audio/wav, under the new identity.
  expect(http.POST).toHaveBeenCalledTimes(1);
  expect(http.POST).toHaveBeenCalledWith(
    "/api/tutor/recordings",
    expect.objectContaining({
      params: { query: { clientMessageId: newKey, locale: "en-US" } },
      body: mocks.audio.blob,
      headers: { "content-type": "audio/wav" },
    }),
  );
  expect(onConfirm).not.toHaveBeenCalled();
  expect(mocks.audio.discard).not.toHaveBeenCalled();
});

it("treats an unknown question as not sent yet, then uploads the recording when asked to", async () => {
  http.GET.mockResolvedValue(
    answer(404, { code: "TUTOR_RECORDING_NOT_FOUND" }),
  );
  http.POST.mockResolvedValue(
    answer(200, { id: "recording", status: "READY", transcript: "Hello." }),
  );
  mount();
  const user = userEvent.setup();
  // Opening the page asks and is told there is nothing: no alert, no upload.
  const transcribe = await screen.findByRole("button", {
    name: "Phiên âm bản ghi",
  });
  await waitFor(() => expect(http.GET).toHaveBeenCalledTimes(1));
  expect(screen.queryByRole("alert")).toBeNull();
  expect(http.POST).not.toHaveBeenCalled();
  await user.click(transcribe);
  expect(
    await screen.findByRole("textbox", {
      name: "Kiểm tra và sửa bản phiên âm",
    }),
  ).toHaveValue("Hello.");
  expect(http.POST).toHaveBeenCalledTimes(1);
  expect(http.POST).toHaveBeenCalledWith(
    "/api/tutor/recordings",
    expect.objectContaining({
      params: { query: { clientMessageId: KEY, locale: "en-US" } },
      body: mocks.audio.blob,
    }),
  );
  expect(screen.queryByRole("alert")).toBeNull();
});

it("keeps the recording and asks to check again when the upload fails", async () => {
  http.GET.mockResolvedValue(answer(404, { code: "NOT_FOUND" }));
  http.POST.mockResolvedValue(answer(502, { code: "BACKEND_UNAVAILABLE" }));
  mount();
  await userEvent
    .setup()
    .click(await screen.findByRole("button", { name: "Phiên âm bản ghi" }));
  expect(await screen.findByRole("alert")).toHaveTextContent(
    "Chưa xác nhận được kết quả",
  );
  expect(
    screen.getByRole("button", { name: "Kiểm tra kết quả" }),
  ).toBeVisible();
  expect(mocks.audio.discard).not.toHaveBeenCalled();
});

it("gives every call 55 seconds, as it always has", async () => {
  const newKey = "de5e8d82-22ec-44eb-a71c-6b82c66c9d38";
  const timeout = vi.spyOn(AbortSignal, "timeout");
  const signals: Record<"GET" | "POST" | "DELETE", unknown[]> = {
    GET: [],
    POST: [],
    DELETE: [],
  };
  type Init = {
    signal: unknown;
    params: { path: { clientMessageId: string } };
  };
  http.GET.mockImplementation(async (_path: string, init: Init) => {
    signals.GET.push(init.signal);
    return init.params.path.clientMessageId === newKey
      ? answer(404, { code: "NOT_FOUND" })
      : answer(200, { id: "old-recording", status: "FAILED" });
  });
  http.DELETE.mockImplementation(async (_path: string, init: Init) => {
    signals.DELETE.push(init.signal);
    return answer(204);
  });
  http.POST.mockImplementation(async (_path: string, init: Init) => {
    signals.POST.push(init.signal);
    return answer(200, { id: "new-recording", status: "FAILED" });
  });
  mocks.audio.renewClientKey.mockImplementation(async () => {
    mocks.audio.clientKey.current = newKey;
    return newKey;
  });
  mount();
  await userEvent.setup().click(
    await screen.findByRole("button", {
      name: "Phiên âm lại · một lượt AI mới",
    }),
  );
  await waitFor(() => expect(http.POST).toHaveBeenCalledTimes(1));
  expect(timeout).toHaveBeenCalledWith(55_000);
  for (const sent of Object.values(signals)) {
    expect(sent.length).toBeGreaterThan(0);
    expect(sent.every((signal) => signal instanceof AbortSignal)).toBe(true);
  }
});
