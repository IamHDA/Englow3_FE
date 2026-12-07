import { createQueryClient } from "@englow3/api";
import { MantineProvider } from "@mantine/core";
import { QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { LanguageProvider } from "@/shared/context/LanguageContext";

const mocks = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  notify: vi.fn(),
}));
vi.mock("@mantine/notifications", () => ({
  notifications: { show: mocks.notify },
}));
vi.mock("@/lib/api/client", () => ({
  api: { GET: mocks.get, POST: mocks.post },
}));

let role = "LEARNER";
vi.mock("@/features/auth", () => ({
  useAuth: () => ({ session: { role } }),
  isBackOfficeRole: (value: string | undefined) =>
    value === "ADMIN" || value === "STAFF",
}));

import { ProfileDataCard } from "./index";

const EMAIL = "learner@example.com";

/** The pair `api.GET` and `api.POST` settle to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

let client = createQueryClient();

beforeEach(() => {
  role = "LEARNER";
  localStorage.setItem("englow3_lang", "vi");
  client = createQueryClient();
  mocks.get.mockReset();
  mocks.post.mockReset();
  mocks.notify.mockReset();
});
afterEach(() => {
  client.clear();
  vi.unstubAllGlobals();
});

function renderCard() {
  return render(
    <QueryClientProvider client={client}>
      <MantineProvider env="test">
        <LanguageProvider>
          <ProfileDataCard email={EMAIL} />
        </LanguageProvider>
      </MantineProvider>
    </QueryClientProvider>,
  );
}

async function openErase() {
  const user = userEvent.setup();
  await user.click(screen.getByRole("button", { name: "Xoá tài khoản" }));
  return user;
}

it("keeps deletion locked until the account's own email is typed", async () => {
  renderCard();
  const user = await openErase();

  const confirm = await screen.findByRole("button", { name: "Xoá vĩnh viễn" });
  expect(confirm).toBeDisabled();

  await user.type(
    screen.getByLabelText("Email của tài khoản"),
    "someone@else.com",
  );
  expect(confirm).toBeDisabled();

  await user.clear(screen.getByLabelText("Email của tài khoản"));
  await user.type(
    screen.getByLabelText("Email của tài khoản"),
    EMAIL.toUpperCase(),
  );
  expect(confirm).toBeEnabled();
});

it("sends the typed email to the backend when deleting", async () => {
  mocks.post.mockResolvedValue(answer(204));
  // The page is left through a full navigation; jsdom cannot perform one.
  const location = { origin: "http://localhost", href: "" };
  vi.stubGlobal("location", location);
  renderCard();
  const user = await openErase();

  await user.type(await screen.findByLabelText("Email của tài khoản"), EMAIL);
  await user.click(screen.getByRole("button", { name: "Xoá vĩnh viễn" }));

  await waitFor(() => expect(mocks.post).toHaveBeenCalledTimes(1));
  expect(mocks.post).toHaveBeenCalledWith("/api/user/me/erase", {
    body: { confirmEmail: EMAIL },
  });
  await waitFor(() => expect(location.href).toBe("http://localhost"));
});

it("tells the learner when an AI job is still running, and stays signed in", async () => {
  mocks.post.mockResolvedValue(
    answer(409, { code: "ACCOUNT_AI_WORK_PENDING" }),
  );
  const location = { origin: "http://localhost", href: "" };
  vi.stubGlobal("location", location);
  renderCard();
  const user = await openErase();

  await user.type(await screen.findByLabelText("Email của tài khoản"), EMAIL);
  await user.click(screen.getByRole("button", { name: "Xoá vĩnh viễn" }));

  expect(await screen.findByRole("alert")).toHaveTextContent(
    "Một yêu cầu AI của bạn vẫn đang chạy",
  );
  expect(location.href).toBe("");
});

it("offers no self-service deletion to staff, who own published content", () => {
  role = "STAFF";
  renderCard();

  expect(
    screen.queryByRole("button", { name: "Xoá tài khoản" }),
  ).not.toBeInTheDocument();
  expect(screen.getByText(/do quản trị viên xoá/)).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: "Tải dữ liệu của tôi" }),
  ).toBeInTheDocument();
});

it("downloads the export as a file", async () => {
  mocks.get.mockResolvedValue(answer(200, new Blob(['{"account":[]}'])));
  const created = vi.fn(() => "blob:export");
  const BrowserURL = URL;
  vi.stubGlobal(
    "URL",
    class extends BrowserURL {
      static createObjectURL = created;
      static revokeObjectURL = vi.fn();
    },
  );
  renderCard();

  await userEvent
    .setup()
    .click(screen.getByRole("button", { name: "Tải dữ liệu của tôi" }));

  await waitFor(() => expect(created).toHaveBeenCalledTimes(1));
});

it("asks for the export as a blob, and keeps none of it once saved", async () => {
  mocks.get.mockResolvedValue(answer(200, new Blob(['{"account":[]}'])));
  vi.stubGlobal(
    "URL",
    class extends URL {
      static createObjectURL = vi.fn(() => "blob:export");
      static revokeObjectURL = vi.fn();
    },
  );
  renderCard();

  await userEvent
    .setup()
    .click(screen.getByRole("button", { name: "Tải dữ liệu của tôi" }));

  await waitFor(() => expect(mocks.get).toHaveBeenCalledTimes(1));
  expect(mocks.get).toHaveBeenCalledWith("/api/user/me/export", {
    parseAs: "blob",
  });
  await waitFor(() =>
    expect(client.getMutationCache().getAll()).toHaveLength(0),
  );
});

it("names the wait when the export is rate limited", async () => {
  mocks.get.mockResolvedValue(answer(429, { code: "RATE_LIMITED" }));
  renderCard();

  await userEvent
    .setup()
    .click(screen.getByRole("button", { name: "Tải dữ liệu của tôi" }));

  await waitFor(() =>
    expect(mocks.notify).toHaveBeenCalledWith({
      color: "warn",
      message: "Bạn thử quá nhiều lần. Đợi một lúc rồi thử lại.",
    }),
  );
});
