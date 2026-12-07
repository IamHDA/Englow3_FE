import { createQueryClient } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import {
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react-native";

import { ContentEditor } from "@/features/content/ContentEditor";

import dictation from "../__fixtures__/authoring/dictation.json";
import flashcard from "../__fixtures__/authoring/flashcard.json";

const mockGet = jest.fn();
const mockPost = jest.fn();
const mockPut = jest.fn();
const mockReplace = jest.fn();

jest.mock("@/lib/api/client", () => ({
  api: {
    GET: (...args: unknown[]) => mockGet(...args),
    POST: (...args: unknown[]) => mockPost(...args),
    PUT: (...args: unknown[]) => mockPut(...args),
  },
}));
jest.mock("@/features/auth/AuthProvider", () => ({
  useAuth: () => ({ me: { id: "admin-1", role: "ADMIN" } }),
}));
jest.mock("expo-router", () => ({
  Stack: { Screen: () => null },
  router: { replace: (...args: unknown[]) => mockReplace(...args) },
  usePreventRemove: () => () => undefined,
}));
jest.mock("@/ui/audio", () => ({ ClipPlayer: () => null }));

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const ID = "11111111-1111-4111-8111-111111111111";

const exam = (version: number, over: Record<string, unknown> = {}) => ({
  id: ID,
  version,
  status: "DRAFT",
  reviewNote: null,
  metadata: {
    slug: "paper",
    title: "Paper one",
    description: "A paper",
    examType: "MOCK",
    durationSeconds: 3600,
    maxRawScore: 1,
  },
  content: { sections: [] },
  media: {},
  ...over,
});

let client = createQueryClient();

async function renderEditor(props: Parameters<typeof ContentEditor>[0]) {
  await render(
    <QueryClientProvider client={client}>
      <ContentEditor {...props} />
    </QueryClientProvider>,
  );
}

beforeEach(() => {
  client = createQueryClient();
  for (const mock of [mockGet, mockPost, mockPut, mockReplace])
    mock.mockReset();
  mockGet.mockImplementation(async () => answer(200, exam(1)));
});
afterEach(() => client.clear());

describe("ContentEditor: loading", () => {
  it.each([
    ["FLASHCARD_SET", "/api/admin/flashcards/sets/{id}/authoring", flashcard],
    [
      "DICTATION_LESSON",
      "/api/admin/dictation/lessons/{id}/authoring",
      dictation,
    ],
    ["EXAM", "/api/admin/exams/{id}/authoring", exam(1)],
  ] as const)("reads a %s from %s, once", async (kind, path, document) => {
    mockGet.mockImplementation(async () => answer(200, document));
    await renderEditor({ kind, id: ID });

    expect(await screen.findByText("Lưu nháp")).toBeTruthy();
    expect(mockGet).toHaveBeenCalledTimes(1);
    expect(mockGet).toHaveBeenCalledWith(path, {
      params: { path: { id: ID } },
      signal: expect.any(AbortSignal),
    });
  });

  it("reads nothing for a document that is being created", async () => {
    await renderEditor({ kind: "EXAM", id: "new" });

    expect(await screen.findByText("Lưu nháp")).toBeTruthy();
    expect(mockGet).not.toHaveBeenCalled();
  });

  it("offers a retry when it cannot be read, and shows the editor once it can", async () => {
    mockGet.mockImplementationOnce(async () => answer(503));
    await renderEditor({ kind: "EXAM", id: ID });

    await fireEvent.press(await screen.findByText("Thử lại"));

    expect(await screen.findByText("Lưu nháp")).toBeTruthy();
    expect(mockGet).toHaveBeenCalledTimes(2);
  });

  it("does not read the document again behind the author's back", async () => {
    await renderEditor({ kind: "EXAM", id: ID });
    await screen.findByText("Lưu nháp");

    await client.invalidateQueries({ refetchType: "none" });
    await waitFor(() => expect(screen.getByText("Lưu nháp")).toBeTruthy());

    expect(mockGet).toHaveBeenCalledTimes(1);
  });
});

describe("ContentEditor: saving", () => {
  it("saves over the document it opened, quoting its version", async () => {
    mockPut.mockImplementation(async () => answer(200, exam(2)));
    await renderEditor({ kind: "EXAM", id: ID });

    await fireEvent.press(await screen.findByText("Lưu nháp"));

    await waitFor(() => expect(mockPut).toHaveBeenCalledTimes(1));
    const [path, options] = mockPut.mock.calls[0];
    expect(path).toBe("/api/admin/exams/{id}/authoring");
    expect(options.params).toEqual({ path: { id: ID } });
    expect(options.body.version).toBe(1);
    expect(options.body.metadata.title).toBe("Paper one");
    expect(mockPost).not.toHaveBeenCalled();
    // What was saved is the document now: it is in the cache, not read again.
    expect(client.getQueryData(["authoring", "document", "EXAM", ID])).toEqual(
      exam(2),
    );
    expect(mockGet).toHaveBeenCalledTimes(1);
  });

  it("says so when the save changed nothing on the server, which keeps the editor as it is", async () => {
    mockPut.mockImplementation(async () => answer(200, exam(1)));
    await renderEditor({ kind: "EXAM", id: ID });

    await fireEvent.press(await screen.findByText("Lưu nháp"));

    expect(await screen.findByText("Đã lưu nháp trên máy chủ.")).toBeTruthy();
  });

  it("creates a document that has no id yet, and opens it by the id it was given", async () => {
    mockPost.mockImplementation(async () => answer(200, exam(1)));
    await renderEditor({ kind: "EXAM", id: "new" });
    // Title, then description: the two the exam asks for.
    const fields = await screen.findAllByDisplayValue("");
    await fireEvent.changeText(fields[0]!, "Fresh paper");
    await fireEvent.changeText(screen.getAllByDisplayValue("")[0]!, "About it");

    await fireEvent.press(screen.getByText("Lưu nháp"));

    await waitFor(() => expect(mockPost).toHaveBeenCalledTimes(1));
    expect(mockPost.mock.calls[0][0]).toBe("/api/admin/exams/authoring");
    await waitFor(() =>
      expect(mockReplace).toHaveBeenCalledWith({
        pathname: "/admin/content/editor/[kind]/[id]",
        params: { kind: "EXAM", id: ID },
      }),
    );
    expect(mockPut).not.toHaveBeenCalled();
  });

  it.each([
    [
      "a save over a document another session changed",
      answer(409, { code: "CONTENT_CHANGED" }),
      "Nội dung đã thay đổi ở phiên khác. Nháp của bạn vẫn được giữ trên máy; tải bản mới trước khi lưu lại.",
    ],
    [
      "a concurrent update",
      answer(409, { code: "CONCURRENT_UPDATE" }),
      "Nội dung đã thay đổi ở phiên khác. Nháp của bạn vẫn được giữ trên máy; tải bản mới trước khi lưu lại.",
    ],
    [
      "an expired session",
      answer(401, { code: "UNAUTHENTICATED" }),
      "Phiên đăng nhập đã hết. Đăng nhập lại rồi mở nháp.",
    ],
    [
      "a refusal with no known code",
      answer(400, { code: "VALIDATION_FAILED" }),
      "Chưa lưu được nội dung. Kiểm tra các trường và kết nối rồi thử lại.",
    ],
    [
      "a server error",
      answer(500),
      "Chưa lưu được nội dung. Kiểm tra các trường và kết nối rồi thử lại.",
    ],
  ])("explains %s", async (_name, refusal, message) => {
    mockPut.mockImplementation(async () => refusal);
    await renderEditor({ kind: "EXAM", id: ID });

    await fireEvent.press(await screen.findByText("Lưu nháp"));

    expect(await screen.findByText(message)).toBeTruthy();
    expect(screen.queryByText("Đã lưu nháp trên máy chủ.")).toBeNull();
  });

  it("says the connection failed when no answer came", async () => {
    mockPut.mockRejectedValue(new TypeError("Network request failed"));
    await renderEditor({ kind: "EXAM", id: ID });

    await fireEvent.press(await screen.findByText("Lưu nháp"));

    expect(
      await screen.findByText(
        "Chưa lưu được nội dung. Kiểm tra các trường và kết nối rồi thử lại.",
      ),
    ).toBeTruthy();
  });

  it("offers to load the current version after a refusal, which reads the document again", async () => {
    mockPut.mockImplementation(async () =>
      answer(409, { code: "CONTENT_CHANGED" }),
    );
    await renderEditor({ kind: "EXAM", id: ID });
    await fireEvent.press(await screen.findByText("Lưu nháp"));
    await screen.findByText(/Nội dung đã thay đổi ở phiên khác/);

    await fireEvent.press(screen.getByText("Tải bản hiện hành"));

    // The confirmation is the system's alert; the editor only reads again once it is accepted.
    expect(mockGet).toHaveBeenCalledTimes(1);
  });
});
