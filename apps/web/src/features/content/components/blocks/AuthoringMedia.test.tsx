import { ApiError, createQueryClient } from "@englow3/api";
import { MantineProvider } from "@mantine/core";
import { QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { AuthoringMedia } from "./AuthoringMedia";
const mocks = vi.hoisted(() => ({ post: vi.fn(), direct: vi.fn() }));
vi.mock("@/lib/api/client", () => ({ api: { POST: mocks.post } }));
vi.mock("../../api/examMedia", () => ({ uploadExamMedia: mocks.direct }));
const client = createQueryClient();
function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={client}>
      <MantineProvider>{children}</MantineProvider>
    </QueryClientProvider>
  );
}
afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  client.clear();
  mocks.post.mockReset();
  mocks.direct.mockReset();
});
it("keeps the previous preview after a failed upload and releases the form lock", async () => {
  mocks.direct.mockRejectedValueOnce(new Error("outage"));
  const busy = vi.fn(),
    uploaded = vi.fn();
  render(
    <Providers>
      <AuthoringMedia
        kind="EXAM"
        id="exam"
        image
        url="http://localhost/previous.png"
        onBusyChange={busy}
        onUploaded={uploaded}
      />
    </Providers>,
  );
  fireEvent.change(document.querySelector('input[type="file"]')!, {
    target: {
      files: [
        new File([new Uint8Array(20)], "photo.png", { type: "image/png" }),
      ],
    },
  });
  await screen.findByText(/Không tải được file/);
  expect(screen.getByAltText("Ảnh trong đề")).toHaveAttribute(
    "src",
    "http://localhost/previous.png",
  );
  expect(busy.mock.calls).toEqual([[true], [false]]);
  expect(uploaded).not.toHaveBeenCalled();
  expect(mocks.direct).toHaveBeenCalledOnce();
});
it("uses the direct-upload flow for exam media and passes its new preview back to the form", async () => {
  mocks.direct.mockResolvedValueOnce({
    objectKey: "exam/images/sealed.png",
    mediaUrl: "https://storage/preview.png",
  });
  const uploaded = vi.fn();
  render(
    <Providers>
      <AuthoringMedia kind="EXAM" id="exam" image onUploaded={uploaded} />
    </Providers>,
  );
  fireEvent.change(document.querySelector('input[type="file"]')!, {
    target: {
      files: [
        new File([new Uint8Array(20)], "photo.png", { type: "image/png" }),
      ],
    },
  });
  await waitFor(() =>
    expect(uploaded).toHaveBeenCalledWith(
      "exam/images/sealed.png",
      "https://storage/preview.png",
      undefined,
    ),
  );
  expect(mocks.post).not.toHaveBeenCalled();
});
it("does not open a request for a file exceeding the stated limit", async () => {
  const uploaded = vi.fn();
  render(
    <Providers>
      <AuthoringMedia kind="FLASHCARD_SET" onUploaded={uploaded} />
    </Providers>,
  );
  const file = new File(["x"], "voice.wav", { type: "audio/wav" });
  Object.defineProperty(file, "size", { value: 12 * 1024 * 1024 + 1 });
  fireEvent.change(document.querySelector('input[type="file"]')!, {
    target: { files: [file] },
  });
  await waitFor(() =>
    expect(screen.getByText(/quá lớn; tối đa 12 MiB/)).toBeInTheDocument(),
  );
  expect(mocks.post).not.toHaveBeenCalled();
});
it("says what the backend refused with instead of blaming the connection", async () => {
  mocks.direct.mockRejectedValueOnce(
    new ApiError({ status: 400, code: "MEDIA_CONTENT_MISMATCH" }),
  );
  render(
    <Providers>
      <AuthoringMedia kind="EXAM" id="exam" image onUploaded={vi.fn()} />
    </Providers>,
  );
  fireEvent.change(document.querySelector('input[type="file"]')!, {
    target: {
      files: [
        new File([new Uint8Array(20)], "photo.png", { type: "image/png" }),
      ],
    },
  });
  await screen.findByText(/không đúng định dạng của nó/);
  expect(screen.queryByText(/kết nối/)).not.toBeInTheDocument();
});
it("sends a flashcard file to the backend as a form and passes the stored key and url back", async () => {
  mocks.post.mockResolvedValueOnce({
    data: { objectKey: "flashcards/pic.png", url: "https://cdn/pic.png" },
    response: new Response(null, { status: 200 }),
  });
  const uploaded = vi.fn();
  render(
    <Providers>
      <AuthoringMedia kind="FLASHCARD_SET" image onUploaded={uploaded} />
    </Providers>,
  );
  fireEvent.change(document.querySelector('input[type="file"]')!, {
    target: {
      files: [
        new File([new Uint8Array([1, 2, 3])], "pic.PNG", { type: "image/png" }),
      ],
    },
  });
  await waitFor(() =>
    expect(uploaded).toHaveBeenCalledWith(
      "flashcards/pic.png",
      "https://cdn/pic.png",
      undefined,
    ),
  );
  expect(mocks.direct).not.toHaveBeenCalled();
  expect(mocks.post).toHaveBeenCalledOnce();
  const [path, options] = mocks.post.mock.calls[0];
  expect(path).toBe("/api/admin/flashcards/media");
  expect(options.headers["content-type"]).toMatch(/^multipart\/form-data;/);
  const body = new TextDecoder().decode(options.bodySerializer());
  expect(body).toContain('filename="media"');
  expect(body).toContain("content-type: image/png");
});
it("types a WAV by its name, whatever the browser reports", async () => {
  mocks.post.mockResolvedValueOnce({
    data: { objectKey: "k", url: "u" },
    response: new Response(null, { status: 200 }),
  });
  // An audio slot reads the clip's length first; this stands in for the player.
  vi.stubGlobal(
    "Audio",
    class {
      duration = 3;
      onloadedmetadata: (() => void) | null = null;
      onerror: (() => void) | null = null;
      constructor(src: string) {
        if (src) queueMicrotask(() => this.onloadedmetadata?.());
      }
      set src(_: string) {}
    },
  );
  Object.assign(URL, {
    createObjectURL: vi.fn(() => "blob:clip"),
    revokeObjectURL: vi.fn(),
  });
  render(
    <Providers>
      <AuthoringMedia kind="DICTATION_LESSON" onUploaded={vi.fn()} />
    </Providers>,
  );
  fireEvent.change(document.querySelector('input[type="file"]')!, {
    target: {
      files: [
        new File([new Uint8Array(20)], "clip.WAV", { type: "audio/x-wav" }),
      ],
    },
  });
  await waitFor(() => expect(mocks.post).toHaveBeenCalledOnce());
  expect(mocks.post.mock.calls[0][0]).toBe("/api/admin/dictation/media");
  expect(
    new TextDecoder().decode(mocks.post.mock.calls[0][1].bodySerializer()),
  ).toContain("content-type: audio/wav");
});
