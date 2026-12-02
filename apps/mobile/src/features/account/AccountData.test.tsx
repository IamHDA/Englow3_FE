import {
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react-native";
import AccountDataScreen from "@/app/(app)/profile/data";
const mockFetch = jest.fn(),
  mockShare = jest.fn(),
  mockWrite = jest.fn(),
  mockDelete = jest.fn();
jest.mock("@/features/account/accountApi", () => ({
  fetchAccountExport: () => mockFetch(),
}));
jest.mock("expo-router", () => ({ Stack: { Screen: () => null } }));
jest.mock("expo-sharing", () => ({
  isAvailableAsync: async () => true,
  shareAsync: (...args: unknown[]) => mockShare(...args),
}));
jest.mock("expo-file-system", () => ({
  Paths: { cache: "file:///cache" },
  File: jest.fn().mockImplementation(() => ({
    create: jest.fn(),
    write: (...args: unknown[]) => mockWrite(...args),
    delete: () => mockDelete(),
    exists: true,
    uri: "file:///cache/export.json",
  })),
}));
beforeEach(() => {
  jest.clearAllMocks();
});
it("exports JSON through the native share sheet and deletes the temporary copy", async () => {
  mockFetch.mockResolvedValue({ account: [{ id: "mine" }] });
  mockShare.mockResolvedValue(undefined);
  await render(<AccountDataScreen />);
  await fireEvent.press(screen.getByText("Xuất và lưu tệp JSON"));
  await waitFor(() =>
    expect(mockShare).toHaveBeenCalledWith(
      "file:///cache/export.json",
      expect.objectContaining({ mimeType: "application/json" }),
    ),
  );
  expect(JSON.parse(mockWrite.mock.calls[0][0])).toEqual({
    account: [{ id: "mine" }],
  });
  await waitFor(() => expect(mockDelete).toHaveBeenCalledTimes(1));
});
it("cleans the temporary file and allows retry when the share sheet fails", async () => {
  mockFetch.mockResolvedValue({ account: [] });
  mockShare.mockRejectedValue(new Error("cancelled"));
  await render(<AccountDataScreen />);
  await fireEvent.press(screen.getByText("Xuất và lưu tệp JSON"));
  expect(await screen.findByText(/Chưa xuất được dữ liệu/)).toBeTruthy();
  expect(mockDelete).toHaveBeenCalledTimes(1);
});
