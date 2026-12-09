import { createQueryClient } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import {
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react-native";

import { MediaUpload } from "@/features/content/MediaUpload";

const mockPost = jest.fn();
const mockPickImage = jest.fn();

jest.mock("@/lib/api/client", () => ({
  api: { POST: (...args: unknown[]) => mockPost(...args) },
}));
jest.mock("@/lib/pickImage", () => ({
  pickImage: (...args: unknown[]) => mockPickImage(...args),
}));
jest.mock("expo-document-picker", () => ({ getDocumentAsync: jest.fn() }));
jest.mock("@/ui/audio", () => ({ ClipPlayer: () => null }));

/** The pair `api.POST` settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const EXAM = "11111111-1111-4111-8111-111111111111";
const PICTURE = {
  uri: "file:///cache/p.png",
  contentType: "image/png",
  bytes: new Uint8Array([4, 5, 6]),
};

let client = createQueryClient();

async function renderUpload(props: Parameters<typeof MediaUpload>[0]) {
  await render(
    <QueryClientProvider client={client}>
      <MediaUpload {...props} />
    </QueryClientProvider>,
  );
}

beforeEach(() => {
  client = createQueryClient();
  mockPost.mockReset();
  mockPickImage.mockReset().mockResolvedValue(PICTURE);
});
afterEach(() => client.clear());

describe("MediaUpload", () => {
  it.each([
    ["FLASHCARD_SET", undefined, "/api/admin/flashcards/media"],
    ["DICTATION_LESSON", undefined, "/api/admin/dictation/media"],
    ["EXAM", EXAM, "/api/admin/exams/{id}/media"],
  ] as const)(
    "sends a %s picture as a form to %s and hands back the stored key and url",
    async (kind, id, path) => {
      mockPost.mockResolvedValue(
        answer(200, { objectKey: "media/p.png", url: "https://cdn/p.png" }),
      );
      const onUploaded = jest.fn();
      await renderUpload({ kind, id, image: true, onUploaded });

      await fireEvent.press(screen.getByText("Tải ảnh"));

      await waitFor(() =>
        expect(onUploaded).toHaveBeenCalledWith(
          "media/p.png",
          "https://cdn/p.png",
          undefined,
        ),
      );
      const [calledPath, options] = mockPost.mock.calls[0];
      expect(calledPath).toBe(path);
      if (id) expect(options.params).toEqual({ path: { id } });
      expect(options.headers["content-type"]).toMatch(
        /^multipart\/form-data; boundary=/,
      );
      const body = new TextDecoder().decode(options.bodySerializer());
      expect(body).toContain('filename="media"');
      expect(body).toContain("content-type: image/png");
    },
  );

  it("offers nothing to upload for an exam that is not saved yet, and says why", async () => {
    await renderUpload({ kind: "EXAM", image: true, onUploaded: jest.fn() });

    expect(screen.getByRole("button", { name: "Tải ảnh" })).toBeDisabled();
    expect(screen.getByText("Lưu nháp đề trước khi thêm media.")).toBeTruthy();
    expect(mockPickImage).not.toHaveBeenCalled();
    expect(mockPost).not.toHaveBeenCalled();
  });

  it("says the file could not be uploaded, and keeps the form unlocked, when the backend refuses it", async () => {
    mockPost.mockResolvedValue(answer(400, { code: "MEDIA_TYPE_NOT_ALLOWED" }));
    const onUploaded = jest.fn();
    const onBusyChange = jest.fn();
    await renderUpload({
      kind: "FLASHCARD_SET",
      image: true,
      onUploaded,
      onBusyChange,
    });

    await fireEvent.press(screen.getByText("Tải ảnh"));

    expect(
      await screen.findByText(
        "Không tải được file. Chọn đúng định dạng, tối đa 12 MB, rồi thử lại.",
      ),
    ).toBeTruthy();
    expect(onUploaded).not.toHaveBeenCalled();
    expect(onBusyChange.mock.calls).toEqual([[true], [false]]);
  });
});
