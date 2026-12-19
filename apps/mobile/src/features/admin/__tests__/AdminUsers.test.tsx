import { createQueryClient } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import {
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react-native";
import { Alert, type AlertButton } from "react-native";

import AdminUsersScreen from "@/app/(app)/admin/users";

const mockGet = jest.fn();
const mockPut = jest.fn();

jest.mock("@/lib/api/client", () => ({
  api: {
    GET: (...args: unknown[]) => mockGet(...args),
    PUT: (...args: unknown[]) => mockPut(...args),
  },
}));
jest.mock("@/features/auth/AuthProvider", () => ({
  useAuth: () => ({ me: { id: "admin-1", role: "ADMIN" } }),
}));
jest.mock("expo-router", () => ({
  Stack: { Screen: () => null },
  Redirect: () => null,
}));

/** The pair `api.GET` and `api.PUT` settle to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const EDITOR = {
  id: "00000000-0000-0000-0000-000000000001",
  email: "editor@example.com",
  displayName: "Editor",
  role: "LEARNER",
};
const PAGE = { items: [EDITOR], page: 0, totalPages: 1, totalItems: 1 };

let client = createQueryClient();

async function renderScreen() {
  await render(
    <QueryClientProvider client={client}>
      <AdminUsersScreen />
    </QueryClientProvider>,
  );
}

/** Presses "change role" on the one account and picks a role in the alert. */
async function pickRole(label: string) {
  const alert = jest.spyOn(Alert, "alert").mockImplementation(() => undefined);
  await fireEvent.press(await screen.findByText("Đổi vai trò"));
  const buttons = alert.mock.calls[0]?.[2] as AlertButton[];
  buttons.find((button) => button.text === label)?.onPress?.();
}

beforeEach(() => {
  jest.restoreAllMocks();
  client = createQueryClient();
  mockGet.mockReset().mockImplementation(async () => answer(200, PAGE));
  mockPut.mockReset();
});
// A finished mutation lingers in the cache on a timer, which would keep Jest
// from exiting.
afterEach(() => client.clear());

describe("AdminUsersScreen", () => {
  it("lists the first page of accounts, twenty at a time", async () => {
    await renderScreen();

    expect(await screen.findByText("editor@example.com")).toBeTruthy();
    expect(mockGet).toHaveBeenCalledWith("/api/admin/users", {
      params: { query: { term: "", page: 0, size: 20 } },
      signal: expect.any(AbortSignal),
    });
  });

  it("offers a retry when the list cannot be loaded", async () => {
    mockGet.mockImplementationOnce(async () => answer(503));
    await renderScreen();

    expect(
      await screen.findByText("Chưa tải được danh sách người dùng."),
    ).toBeTruthy();
    await fireEvent.press(screen.getByText("Thử lại"));

    expect(await screen.findByText("editor@example.com")).toBeTruthy();
  });

  it("sends the role the administrator saw with a role change, then reloads the list", async () => {
    mockPut.mockResolvedValue(answer(200, { ...EDITOR, role: "STAFF" }));
    await renderScreen();

    await pickRole("Nhân viên");

    await waitFor(() => expect(mockPut).toHaveBeenCalledTimes(1));
    expect(mockPut).toHaveBeenCalledWith("/api/admin/users/{id}/role", {
      params: { path: { id: EDITOR.id } },
      body: { expectedRole: "LEARNER", role: "STAFF" },
    });
    expect(
      await screen.findByText("Đã đổi Editor thành Nhân viên."),
    ).toBeTruthy();
    await waitFor(() => expect(mockGet).toHaveBeenCalledTimes(2));
  });

  it("asks for a reload when someone else changed the role first", async () => {
    mockPut.mockResolvedValue(answer(409, { code: "USER_ROLE_CHANGED" }));
    await renderScreen();

    await pickRole("Nhân viên");

    expect(
      await screen.findByText(
        "Vai trò của người này vừa được người khác đổi. Hãy tải lại.",
      ),
    ).toBeTruthy();
    expect(mockGet).toHaveBeenCalledTimes(1);
  });
});
