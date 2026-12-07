import { createQueryClient } from "@englow3/api";
import { MantineProvider } from "@mantine/core";
import { QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { LanguageProvider } from "@/shared/context/LanguageContext";
import { TutorPolicyControls } from "./index";

const http = vi.hoisted(() => ({ GET: vi.fn(), PUT: vi.fn() }));
vi.mock("@/lib/api/client", () => ({ api: http }));

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const policy = {
  accepting: true,
  allowedModes: ["GENERAL"],
  version: 4,
  environmentEnabled: true,
  model: "configured-model",
  dailyLimit: 20,
  streamingEnabled: false,
  voiceEnabled: false,
};

let client = createQueryClient();
beforeEach(() => {
  client = createQueryClient();
  localStorage.setItem("englow3_lang", "vi");
  http.GET.mockReset();
  http.PUT.mockReset();
  http.GET.mockResolvedValue(answer(200, policy));
  http.PUT.mockResolvedValue(answer(200, { ...policy, accepting: false }));
});
afterEach(() => client.clear());

async function mount() {
  render(
    <QueryClientProvider client={client}>
      <MantineProvider env="test">
        <LanguageProvider>
          <TutorPolicyControls />
        </LanguageProvider>
      </MantineProvider>
    </QueryClientProvider>,
  );
  // Nothing can be edited until the current settings have been read.
  await screen.findByRole("switch");
}

it("reads the current settings from Spring, never from an earlier visit", async () => {
  await mount();
  expect(http.GET).toHaveBeenCalledWith(
    "/api/admin/tutor/policy",
    expect.anything(),
  );
  expect(screen.getByRole("switch")).toBeChecked();
});

it("sends only editable settings with their original version and a required reason, then reads them again", async () => {
  await mount();
  const user = userEvent.setup();
  await user.click(screen.getByRole("switch"));
  expect(
    screen.getByRole("button", { name: "Lưu điều khiển Tutor" }),
  ).toBeDisabled();
  await user.type(
    screen.getByRole("textbox", { name: "Lý do thay đổi" }),
    "Bảo trì dịch vụ",
  );
  await user.click(
    screen.getByRole("button", { name: "Lưu điều khiển Tutor" }),
  );
  await waitFor(() =>
    expect(http.PUT).toHaveBeenCalledWith(
      "/api/admin/tutor/policy",
      expect.objectContaining({
        body: {
          accepting: false,
          allowedModes: ["GENERAL"],
          version: 4,
          reason: "Bảo trì dịch vụ",
        },
      }),
    ),
  );
  expect(await screen.findByText("Đã lưu cấu hình.")).toBeInTheDocument();
  await waitFor(() => expect(http.GET).toHaveBeenCalledTimes(2));
});

it("keeps an unsaved draft when optimistic concurrency rejects the update", async () => {
  http.PUT.mockResolvedValue(answer(409, { code: "TUTOR_POLICY_STALE" }));
  await mount();
  const user = userEvent.setup();
  await user.click(screen.getByRole("switch"));
  await user.type(
    screen.getByRole("textbox", { name: "Lý do thay đổi" }),
    "Bảo trì dịch vụ",
  );
  await user.click(
    screen.getByRole("button", { name: "Lưu điều khiển Tutor" }),
  );
  expect(await screen.findByRole("alert")).toHaveTextContent(
    "Bản nháp vẫn được giữ",
  );
  expect(screen.getByRole("switch")).not.toBeChecked();
  expect(screen.getByRole("textbox", { name: "Lý do thay đổi" })).toHaveValue(
    "Bảo trì dịch vụ",
  );
  expect(http.GET).toHaveBeenCalledTimes(1);
});

it("drops the draft and reads the settings again on request", async () => {
  await mount();
  const user = userEvent.setup();
  await user.click(screen.getByRole("switch"));
  expect(screen.getByRole("switch")).not.toBeChecked();
  await user.click(
    screen.getByRole("button", { name: "Tải cấu hình hiện tại" }),
  );
  await waitFor(() => expect(http.GET).toHaveBeenCalledTimes(2));
  await waitFor(() => expect(screen.getByRole("switch")).toBeChecked());
});

it("says so when the settings cannot be read again", async () => {
  await mount();
  http.GET.mockResolvedValue(answer(500, { code: "INTERNAL" }));
  await userEvent
    .setup()
    .click(screen.getByRole("button", { name: "Tải cấu hình hiện tại" }));
  expect(await screen.findByRole("alert")).toHaveTextContent(
    "Chưa lưu được cấu hình",
  );
});
