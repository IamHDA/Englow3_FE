import { MantineProvider } from "@mantine/core";
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { beforeEach, expect, it, vi } from "vitest";
import { Suspense, use, useContext, useState } from "react";
import { AuthProvider } from "./provider";
import { AuthContext } from "./context";

const mocks = vi.hoisted(() => ({
  signOut: vi.fn(),
  refresh: vi.fn(),
  replace: vi.fn(),
  announce: vi.fn(),
  clearDrafts: vi.fn(),
  show: vi.fn(),
  update: vi.fn(),
}));
vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: mocks.refresh, replace: mocks.replace }),
}));
vi.mock("./api/authClient", () => ({ signOutOfServer: () => mocks.signOut() }));
vi.mock("./api/sessionSync", () => ({
  announceSessionChange: mocks.announce,
  onSessionChangeElsewhere: () => () => {},
}));
vi.mock("@/shared/storage/browserDrafts", () => ({
  clearBrowserDrafts: () => mocks.clearDrafts(),
}));
vi.mock("@mantine/notifications", () => ({
  notifications: { show: mocks.show, update: mocks.update },
}));
function Consumer() {
  const auth = useContext(AuthContext)!;
  return (
    <button onClick={() => void auth.signOut()} disabled={auth.isSigningOut}>
      {auth.isSigningOut ? "pending" : "logout"}
    </button>
  );
}
beforeEach(() => {
  vi.resetAllMocks();
  mocks.clearDrafts.mockResolvedValue(undefined);
  mocks.show.mockReturnValue("logout-toast");
});

it("shares pending state, prevents duplicate sign-out and reports response errors", async () => {
  let finish!: (value: { error: { status: number } }) => void;
  mocks.signOut.mockReturnValue(
    new Promise((resolve) => {
      finish = resolve;
    }),
  );
  render(
    <MantineProvider env="test">
      <AuthProvider initialSession={null}>
        <Consumer />
      </AuthProvider>
    </MantineProvider>,
  );
  fireEvent.click(screen.getByRole("button", { name: "logout" }));
  expect(screen.getByRole("button", { name: "pending" })).toBeDisabled();
  expect(screen.getByRole("dialog", { name: "Đang đăng xuất…" })).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "pending" }));
  await waitFor(() => expect(mocks.signOut).toHaveBeenCalledOnce());
  await act(async () => {
    finish({ error: { status: 500 } });
  });
  expect(screen.getByRole("button", { name: "logout" })).not.toBeDisabled();
  expect(mocks.update).toHaveBeenLastCalledWith(
    expect.objectContaining({ color: "red", loading: false }),
  );
  await waitFor(() =>
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
  );
  expect(mocks.replace).not.toHaveBeenCalled();
  expect(mocks.refresh).not.toHaveBeenCalled();
  expect(mocks.announce).not.toHaveBeenCalled();
});

it("keeps sign-out pending until the login navigation finishes", async () => {
  mocks.signOut.mockResolvedValue({ error: null });
  let finishNavigation!: () => void;
  const navigation = new Promise<void>((resolve) => {
    finishNavigation = resolve;
  });
  function Route() {
    const [atLogin, setAtLogin] = useState(false);
    mocks.replace.mockImplementation(() => setAtLogin(true));
    if (atLogin) {
      use(navigation);
      return <h1>Login page</h1>;
    }
    return <Consumer />;
  }
  render(
    <MantineProvider env="test">
      <Suspense fallback={<p>Opening page</p>}>
        <AuthProvider
          initialSession={{ userId: "learner", email: null, role: null }}
        >
          <Route />
        </AuthProvider>
      </Suspense>
    </MantineProvider>,
  );
  fireEvent.click(screen.getByRole("button", { name: "logout" }));
  await waitFor(() =>
    expect(mocks.replace).toHaveBeenCalledWith("/auth/login"),
  );
  expect(mocks.refresh).toHaveBeenCalledOnce();
  expect(mocks.announce).toHaveBeenCalledOnce();
  expect(screen.getByRole("dialog", { name: "Đang đăng xuất…" })).toBeVisible();
  expect(screen.getByRole("button", { name: "pending" })).toBeDisabled();
  fireEvent.keyDown(document, { key: "Escape" });
  expect(screen.getByRole("dialog")).toBeVisible();
  await act(async () => finishNavigation());
  expect(screen.getByRole("heading", { name: "Login page" })).toBeVisible();
  await waitFor(() =>
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
  );
});

it("allows retry after a network failure without navigating away", async () => {
  mocks.signOut.mockRejectedValue(new Error("Offline"));
  render(
    <MantineProvider env="test">
      <AuthProvider initialSession={null}>
        <Consumer />
      </AuthProvider>
    </MantineProvider>,
  );
  fireEvent.click(screen.getByRole("button", { name: "logout" }));
  await waitFor(() =>
    expect(screen.getByRole("button", { name: "logout" })).toBeEnabled(),
  );
  expect(mocks.update).toHaveBeenLastCalledWith(
    expect.objectContaining({ color: "red", loading: false }),
  );
  expect(mocks.replace).not.toHaveBeenCalled();
  mocks.signOut.mockResolvedValue({ error: null });
  fireEvent.click(screen.getByRole("button", { name: "logout" }));
  await waitFor(() =>
    expect(mocks.replace).toHaveBeenCalledWith("/auth/login"),
  );
  expect(mocks.signOut).toHaveBeenCalledTimes(2);
});
