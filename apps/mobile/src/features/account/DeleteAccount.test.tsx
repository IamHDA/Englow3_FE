import { createQueryClient } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import {
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react-native";
import { Alert, type AlertButton } from "react-native";

import DeleteAccountScreen from "@/app/(app)/profile/delete";

const mockPost = jest.fn();
const mockSignOut = jest.fn();

jest.mock("@/lib/api/client", () => ({
  api: { POST: (...args: unknown[]) => mockPost(...args) },
}));
jest.mock("@/features/auth/AuthProvider", () => ({
  useAuth: () => ({
    me: { email: "Learner@Example.com" },
    signOut: mockSignOut,
  }),
}));
jest.mock("expo-router", () => ({ Stack: { Screen: () => null } }));

/** The pair `api.POST` settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

let client = createQueryClient();

async function renderScreen() {
  await render(
    <QueryClientProvider client={client}>
      <DeleteAccountScreen />
    </QueryClientProvider>,
  );
}

/** Types the email, presses delete and confirms in the alert. */
async function confirmErase(email: string) {
  const alert = jest.spyOn(Alert, "alert").mockImplementation(() => undefined);
  await fireEvent.changeText(
    screen.getByLabelText(/Nhập email của bạn/),
    email,
  );
  await fireEvent.press(screen.getByText("Xoá vĩnh viễn tài khoản"));
  const buttons = alert.mock.calls[0]?.[2] as AlertButton[];
  buttons.find((button) => button.text === "Xoá")?.onPress?.();
}

beforeEach(() => {
  jest.restoreAllMocks();
  mockPost.mockReset();
  mockSignOut.mockReset().mockResolvedValue(undefined);
  client = createQueryClient();
});
// A finished mutation lingers in the cache on a timer, which would keep Jest
// from exiting.
afterEach(() => client.clear());

describe("DeleteAccountScreen", () => {
  it("sends the typed email, then signs out once the account is gone", async () => {
    mockPost.mockResolvedValue(answer(204));
    await renderScreen();

    await confirmErase("  learner@example.com ");

    await waitFor(() => expect(mockSignOut).toHaveBeenCalledTimes(1));
    expect(mockPost).toHaveBeenCalledWith("/api/user/me/erase", {
      body: { confirmEmail: "learner@example.com" },
    });
  });

  it("stays signed in and says so when the email does not match the account", async () => {
    mockPost.mockResolvedValue(
      answer(409, { code: "ACCOUNT_CONFIRMATION_MISMATCH" }),
    );
    await renderScreen();

    await confirmErase("learner@example.com");

    expect(await screen.findByText("Email xác nhận không khớp.")).toBeTruthy();
    expect(mockSignOut).not.toHaveBeenCalled();
  });

  it("says the deletion failed for any other refusal, and stays signed in", async () => {
    mockPost.mockResolvedValue(
      answer(409, { code: "ACCOUNT_AI_WORK_PENDING" }),
    );
    await renderScreen();

    await confirmErase("learner@example.com");

    expect(
      await screen.findByText("Chưa xoá được tài khoản. Hãy thử lại sau."),
    ).toBeTruthy();
    expect(mockSignOut).not.toHaveBeenCalled();
  });
});
