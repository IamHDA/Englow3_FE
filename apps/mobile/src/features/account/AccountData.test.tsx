import { createQueryClient } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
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
jest.mock("@/lib/api/client", () => ({
  api: { GET: (...args: unknown[]) => mockFetch(...args) },
}));
/** The pair `api.GET` settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});
let client = createQueryClient();
function renderScreen() {
  return render(
    <QueryClientProvider client={client}>
      <AccountDataScreen />
    </QueryClientProvider>,
  );
}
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
  client = createQueryClient();
});
// A finished mutation lingers in the cache on a timer, which would keep Jest
// from exiting.
afterEach(() => client.clear());
it("exports JSON through the native share sheet and deletes the temporary copy", async () => {
  mockFetch.mockResolvedValue(answer(200, { account: [{ id: "mine" }] }));
  mockShare.mockResolvedValue(undefined);
  await renderScreen();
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
  mockFetch.mockResolvedValue(answer(200, { account: [] }));
  mockShare.mockRejectedValue(new Error("cancelled"));
  await renderScreen();
  await fireEvent.press(screen.getByText("Xuất và lưu tệp JSON"));
  expect(await screen.findByText(/Chưa xuất được dữ liệu/)).toBeTruthy();
  expect(mockDelete).toHaveBeenCalledTimes(1);
});
it("asks the backend for the export of the signed-in account", async () => {
  mockFetch.mockResolvedValue(answer(200, { account: [] }));
  mockShare.mockResolvedValue(undefined);
  await renderScreen();
  await fireEvent.press(screen.getByText("Xuất và lưu tệp JSON"));
  await waitFor(() => expect(mockShare).toHaveBeenCalled());
  expect(mockFetch).toHaveBeenCalledWith("/api/user/me/export");
});
it("says the export failed when the backend refuses", async () => {
  mockFetch.mockResolvedValue(answer(503));
  await renderScreen();
  await fireEvent.press(screen.getByText("Xuất và lưu tệp JSON"));
  expect(await screen.findByText(/Chưa xuất được dữ liệu/)).toBeTruthy();
  expect(mockShare).not.toHaveBeenCalled();
});
