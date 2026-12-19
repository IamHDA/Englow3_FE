import { createQueryClient } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import {
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react-native";

import { ImportPanel } from "@/features/content/ImportPanel";

const mockPost = jest.fn();
const mockPick = jest.fn();

jest.mock("@/lib/api/client", () => ({
  api: { POST: (...args: unknown[]) => mockPost(...args) },
}));
jest.mock("expo-document-picker", () => ({
  getDocumentAsync: (...args: unknown[]) => mockPick(...args),
}));
jest.mock("expo-file-system", () => ({
  File: jest.fn().mockImplementation(() => ({
    text: jest.fn(async () => '[{"lemma":"run"}]'),
  })),
}));

/** The pair `api.POST` settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const SET = "11111111-1111-4111-8111-111111111111";
const BATCH = '[{"lemma":"run"}]';

const cards = (committed: boolean) => ({
  committed,
  acceptedCount: 2,
  rejectedCount: 1,
  rejections: [{ index: 3, lemma: "walk", reason: "Duplicate lemma" }],
});

/** The batch the call carried, read back out of its form. */
function sentFile(call = 0) {
  const text = new TextDecoder().decode(
    mockPost.mock.calls[call][1].bodySerializer(),
  );
  return text.split("\r\n\r\n")[1]?.split("\r\n--")[0];
}

let client = createQueryClient();

async function renderPanel(props: Parameters<typeof ImportPanel>[0]) {
  await render(
    <QueryClientProvider client={client}>
      <ImportPanel {...props} />
    </QueryClientProvider>,
  );
  await fireEvent.press(screen.getByText("Chọn tệp .json"));
  await screen.findByText("batch.json");
}

beforeEach(() => {
  client = createQueryClient();
  mockPost.mockReset();
  mockPick.mockReset().mockResolvedValue({
    canceled: false,
    assets: [{ uri: "file:///cache/batch.json", name: "batch.json" }],
  });
});
afterEach(() => client.clear());

describe("ImportPanel", () => {
  it("checks a card batch first, then imports it into the set", async () => {
    mockPost
      .mockResolvedValueOnce(answer(200, cards(false)))
      .mockResolvedValueOnce(answer(200, cards(true)));
    await renderPanel({ kind: "flashcards", setId: SET });

    await fireEvent.press(screen.getByText("Kiểm tra thử"));
    expect(await screen.findByText(/Sẽ nhập 2 thẻ/)).toBeTruthy();
    expect(screen.getByText(/walk · Duplicate lemma/)).toBeTruthy();
    expect(mockPost.mock.calls[0][0]).toBe(
      "/api/admin/flashcards/import/validate",
    );
    expect(sentFile(0)).toBe(BATCH);

    await fireEvent.press(screen.getByText("Nhập vào bộ này"));
    expect(await screen.findByText(/Đã nhập 2 thẻ/)).toBeTruthy();
    expect(mockPost.mock.calls[1][0]).toBe(
      "/api/admin/flashcards/sets/{id}/import",
    );
    expect(mockPost.mock.calls[1][1].params).toEqual({ path: { id: SET } });
    expect(sentFile(1)).toBe(BATCH);
  });

  it("uses the dictation endpoints, which need no set, and counts sentences", async () => {
    const report = (committed: boolean) => ({
      committed,
      acceptedCount: 4,
      sentenceCount: 17,
      rejectedCount: 0,
      rejections: [],
    });
    mockPost
      .mockResolvedValueOnce(answer(200, report(false)))
      .mockResolvedValueOnce(answer(200, report(true)));
    await renderPanel({ kind: "dictation" });

    await fireEvent.press(screen.getByText("Kiểm tra thử"));
    expect(await screen.findByText(/Sẽ nhập 4 bài \(17 câu\)/)).toBeTruthy();
    expect(mockPost.mock.calls[0][0]).toBe(
      "/api/admin/dictation/import/validate",
    );

    await fireEvent.press(screen.getByText("Nhập các bài này"));
    expect(await screen.findByText(/Đã nhập 4 bài/)).toBeTruthy();
    expect(mockPost.mock.calls[1][0]).toBe("/api/admin/dictation/import");
  });

  it("sends nothing for a card batch with no set to put it in", async () => {
    await renderPanel({ kind: "flashcards" });

    await fireEvent.press(screen.getByText("Kiểm tra thử"));

    expect(mockPost).not.toHaveBeenCalled();
  });

  it("shows the backend's own message as it came", async () => {
    mockPost.mockResolvedValue(
      answer(400, { code: "IMPORT_INVALID", message: "Dòng 3 thiếu từ" }),
    );
    await renderPanel({ kind: "flashcards", setId: SET });

    await fireEvent.press(screen.getByText("Kiểm tra thử"));

    expect(await screen.findByText("Dòng 3 thiếu từ")).toBeTruthy();
  });

  it("says so in its own words when the answer carried none", async () => {
    mockPost.mockResolvedValue(answer(413, { code: "REQUEST_TOO_LARGE" }));
    await renderPanel({ kind: "flashcards", setId: SET });

    await fireEvent.press(screen.getByText("Kiểm tra thử"));

    expect(await screen.findByText("Không import được tệp này.")).toBeTruthy();
  });

  it("asks for a new sign-in when the session is over, and drops the old report", async () => {
    mockPost.mockResolvedValueOnce(answer(200, cards(false)));
    await renderPanel({ kind: "flashcards", setId: SET });
    await fireEvent.press(screen.getByText("Kiểm tra thử"));
    await screen.findByText(/Sẽ nhập 2 thẻ/);

    mockPost.mockResolvedValueOnce(answer(401, { code: "UNAUTHENTICATED" }));
    await fireEvent.press(screen.getByText("Kiểm tra thử"));

    expect(
      await screen.findByText(
        "Phiên đăng nhập đã hết hạn. Đăng nhập lại rồi thử lại.",
      ),
    ).toBeTruthy();
    await waitFor(() => expect(screen.queryByText(/Sẽ nhập/)).toBeNull());
  });
});
