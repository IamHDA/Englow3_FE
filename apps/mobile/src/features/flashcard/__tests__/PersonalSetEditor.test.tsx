import { createQueryClient } from "@englow3/api";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { QueryClientProvider } from "@tanstack/react-query";
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react-native";
import { PersonalSetEditor } from "../PersonalSetEditor";
import type { PersonalFlashcardSet } from "@englow3/api";

const mockPost = jest.fn(),
  mockPut = jest.fn(),
  mockDelete = jest.fn(),
  mockReplace = jest.fn(),
  mockGet = jest.fn();
jest.mock("@/lib/api/client", () => ({
  api: {
    GET: (...args: unknown[]) => mockGet(...args),
    POST: (...args: unknown[]) => mockPost(...args),
    PUT: (...args: unknown[]) => mockPut(...args),
    DELETE: (...args: unknown[]) => mockDelete(...args),
  },
}));
/** The pair `api.GET` settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});
let client = createQueryClient();
function renderEditor(
  set?: PersonalFlashcardSet,
  refresh?: () => Promise<unknown>,
) {
  return render(
    <QueryClientProvider client={client}>
      <PersonalSetEditor set={set} refresh={refresh} />
    </QueryClientProvider>,
  );
}
jest.mock("expo-router", () => ({
  usePreventRemove: () => jest.fn(),
  router: {
    replace: (...args: unknown[]) => mockReplace(...args),
    back: jest.fn(),
  },
}));
jest.mock("@/features/auth/AuthProvider", () => ({
  useAuth: () => ({ me: { id: "owner" } }),
}));
beforeEach(async () => {
  await AsyncStorage.clear();
  jest.clearAllMocks();
  client = createQueryClient();
  mockGet.mockResolvedValue(answer(200, { items: [], page: 0, totalPages: 0 }));
});
afterEach(async () => {
  await act(async () => {});
  client.clear();
});

it("validates, creates a private set and opens its card editor", async () => {
  mockPost.mockResolvedValue(answer(201, { id: "new-set" }));
  await renderEditor();
  const save = screen.getByText("Tạo bộ thẻ và thêm từ");
  await waitFor(() =>
    expect(screen.getByLabelText("Tên bộ thẻ *").props.editable).toBe(true),
  );
  await fireEvent.press(save);
  expect(mockPost).not.toHaveBeenCalled();
  await fireEvent.changeText(
    screen.getByLabelText("Tên bộ thẻ *"),
    "  Travel  ",
  );
  await fireEvent.changeText(screen.getByLabelText("Chủ đề *"), " Trips ");
  await fireEvent.press(save);
  await waitFor(() =>
    expect(mockReplace).toHaveBeenCalledWith({
      pathname: "/study/flashcards/[setId]/edit",
      params: { setId: "new-set" },
    }),
  );
  expect(mockPost).toHaveBeenCalledWith("/api/flashcards/my-sets", {
    body: expect.objectContaining({
      name: "Travel",
      topic: "Trips",
      visibility: "PRIVATE",
      friendIds: [],
    }),
  });
});

it("retains edits after a refused update and sends the originally loaded version", async () => {
  mockPut.mockRejectedValue(new Error("offline"));
  const set = {
    id: "set",
    name: "Old",
    description: null,
    topic: "Travel",
    targetLevel: null,
    visibility: "PRIVATE",
    version: 7,
    sharedWith: [],
    cards: [],
  } as unknown as PersonalFlashcardSet;
  await renderEditor(set);
  await waitFor(() =>
    expect(screen.getByLabelText("Tên bộ thẻ *").props.editable).toBe(true),
  );
  await fireEvent.changeText(
    screen.getByLabelText("Tên bộ thẻ *"),
    "My new title",
  );
  await fireEvent.press(screen.getByText("Lưu thông tin bộ thẻ"));
  await waitFor(() => expect(mockPut).toHaveBeenCalledTimes(1));
  expect(mockPut).toHaveBeenCalledWith("/api/flashcards/my-sets/{id}", {
    params: { path: { id: "set" } },
    body: expect.objectContaining({ version: 7 }),
  });
  expect(screen.getByLabelText("Tên bộ thẻ *").props.value).toBe(
    "My new title",
  );
  expect(
    await screen.findByText(
      "Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại.",
    ),
  ).toBeTruthy();
});

it("asks for friends only for a set shared with selected friends, fifty to a page", async () => {
  mockGet.mockResolvedValue(
    answer(200, {
      items: [
        { userId: "f1", displayName: "Bình", avatarUrl: null },
        { userId: "f2", displayName: "Chi", avatarUrl: null },
      ],
      page: 0,
      size: 50,
      totalItems: 2,
      totalPages: 1,
    }),
  );
  const set = {
    id: "set",
    name: "Old",
    description: null,
    topic: "Travel",
    targetLevel: null,
    visibility: "SELECTED_FRIENDS",
    version: 3,
    sharedWith: [{ id: "f1", displayName: "Bình" }],
    cards: [],
  } as unknown as PersonalFlashcardSet;

  await renderEditor(set);

  expect(await screen.findByText("Chi")).toBeTruthy();
  expect(mockGet).toHaveBeenCalledWith("/api/friends", {
    params: { query: { page: 0, size: 50 } },
    signal: expect.any(AbortSignal),
  });
});

it("does not ask for friends while the set is private", async () => {
  await renderEditor();
  await waitFor(() =>
    expect(screen.getByLabelText("Tên bộ thẻ *").props.editable).toBe(true),
  );

  expect(mockGet).not.toHaveBeenCalled();
});

it("adds a card to the set and then reads the set again", async () => {
  mockPost.mockResolvedValue(answer(200, { id: "card" }));
  const refresh = jest.fn().mockResolvedValue(undefined);
  const set = {
    id: "set",
    name: "Old",
    description: "",
    topic: "Travel",
    targetLevel: null,
    visibility: "PRIVATE",
    version: 2,
    sharedWith: [],
    cards: [],
  } as unknown as PersonalFlashcardSet;
  await renderEditor(set, refresh);
  await waitFor(() =>
    expect(screen.getByLabelText("Tên bộ thẻ *").props.editable).toBe(true),
  );

  await fireEvent.press(screen.getByText("Thêm thẻ"));
  await waitFor(() =>
    expect(screen.getByLabelText("Từ vựng *").props.editable).toBe(true),
  );
  await fireEvent.changeText(screen.getByLabelText("Từ vựng *"), "ticket");
  await fireEvent.changeText(screen.getByLabelText("Nghĩa tiếng Việt *"), "vé");
  await fireEvent.press(screen.getByText("Lưu thẻ"));

  await waitFor(() => expect(refresh).toHaveBeenCalledTimes(1));
  expect(mockPost).toHaveBeenCalledWith("/api/flashcards/my-sets/{id}/cards", {
    params: { path: { id: "set" } },
    body: expect.objectContaining({ lemma: "ticket", definitionVi: "vé" }),
  });
});

it("keeps the card it saved when the set cannot be read again, and says so", async () => {
  mockPost.mockResolvedValue(answer(200, { id: "card" }));
  const refresh = jest.fn().mockRejectedValue(new Error("offline"));
  const set = {
    id: "set",
    name: "Old",
    description: "",
    topic: "Travel",
    targetLevel: null,
    visibility: "PRIVATE",
    version: 2,
    sharedWith: [],
    cards: [],
  } as unknown as PersonalFlashcardSet;
  await renderEditor(set, refresh);
  await waitFor(() =>
    expect(screen.getByLabelText("Tên bộ thẻ *").props.editable).toBe(true),
  );

  await fireEvent.press(screen.getByText("Thêm thẻ"));
  await waitFor(() =>
    expect(screen.getByLabelText("Từ vựng *").props.editable).toBe(true),
  );
  await fireEvent.changeText(screen.getByLabelText("Từ vựng *"), "ticket");
  await fireEvent.changeText(screen.getByLabelText("Nghĩa tiếng Việt *"), "vé");
  await fireEvent.press(screen.getByText("Lưu thẻ"));

  expect(
    await screen.findByText(/Thẻ đã lưu nhưng chưa tải lại được danh sách/),
  ).toBeTruthy();
  expect(mockPost).toHaveBeenCalledTimes(1);
});
