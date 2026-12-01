import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react-native";
import { PersonalSetEditor } from "../PersonalSetEditor";
import type { PersonalFlashcardSetFieldsFragment } from "@/lib/graphql/generated";

const mockCreate = jest.fn(),
  mockUpdate = jest.fn(),
  mockReplace = jest.fn();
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
jest.mock("@/lib/graphql/generated", () => ({
  ...jest.requireActual("@/lib/graphql/generated"),
  useCreateMyFlashcardSetMutation: () => [mockCreate],
  useUpdateMyFlashcardSetMutation: () => [mockUpdate],
  useDeleteMyFlashcardSetMutation: () => [jest.fn()],
  useFriendsQuery: () => ({
    data: undefined,
    loading: false,
    refetch: jest.fn(),
  }),
}));
beforeEach(async () => {
  await AsyncStorage.clear();
  jest.clearAllMocks();
});

it("validates, creates a private set and opens its card editor", async () => {
  mockCreate.mockResolvedValue({
    data: { createMyFlashcardSet: { id: "new-set" } },
  });
  await render(<PersonalSetEditor />);
  const save = screen.getByText("Tạo bộ thẻ và thêm từ");
  await waitFor(() =>
    expect(screen.getByLabelText("Tên bộ thẻ *").props.editable).toBe(true),
  );
  await fireEvent.press(save);
  expect(mockCreate).not.toHaveBeenCalled();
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
  expect(mockCreate.mock.calls[0][0].variables.input).toMatchObject({
    name: "Travel",
    topic: "Trips",
    visibility: "PRIVATE",
    friendIds: [],
  });
});

it("retains edits after a refused update and sends the originally loaded version", async () => {
  mockUpdate.mockRejectedValue(new Error("offline"));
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
  } as unknown as PersonalFlashcardSetFieldsFragment;
  await render(<PersonalSetEditor set={set} />);
  await waitFor(() =>
    expect(screen.getByLabelText("Tên bộ thẻ *").props.editable).toBe(true),
  );
  await fireEvent.changeText(
    screen.getByLabelText("Tên bộ thẻ *"),
    "My new title",
  );
  await fireEvent.press(screen.getByText("Lưu thông tin bộ thẻ"));
  await waitFor(() => expect(mockUpdate).toHaveBeenCalledTimes(1));
  expect(mockUpdate.mock.calls[0][0].variables.input.version).toBe(7);
  expect(screen.getByLabelText("Tên bộ thẻ *").props.value).toBe(
    "My new title",
  );
  expect(
    await screen.findByText("Không kết nối được máy chủ. Vui lòng thử lại."),
  ).toBeTruthy();
});
