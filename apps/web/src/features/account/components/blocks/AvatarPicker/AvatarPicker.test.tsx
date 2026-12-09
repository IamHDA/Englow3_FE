import { createQueryClient } from "@englow3/api";
import { MantineProvider } from "@mantine/core";
import { QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { LanguageProvider } from "@/shared/context/LanguageContext";

const state = vi.hoisted(() => ({
  choose: vi.fn(),
  refresh: vi.fn(),
  onClose: vi.fn(),
}));

vi.mock("@/lib/api/client", () => ({
  api: {
    GET: async () => ({
      data: [
        { id: "fox", url: "/avatars/fox.svg" },
        { id: "owl", url: "/avatars/owl.svg" },
      ],
      response: new Response(null, { status: 200 }),
    }),
    PUT: (...args: unknown[]) => state.choose(...args),
  },
}));
vi.mock("../../../hooks/useAccountProfile", () => ({
  useAccountProfile: () => ({ refresh: state.refresh }),
}));

import { AvatarPicker } from "./index";

let client = createQueryClient();
beforeEach(() => {
  client = createQueryClient();
  localStorage.setItem("englow3_lang", "vi");
  state.choose.mockReset().mockResolvedValue({
    data: { id: "u1" },
    response: new Response(null, { status: 200 }),
  });
  state.refresh.mockReset().mockResolvedValue(undefined);
  state.onClose.mockReset();
});

afterEach(() => client.clear());

async function renderPicker(currentUrl: string | null) {
  render(
    <QueryClientProvider client={client}>
      <MantineProvider env="test">
        <LanguageProvider>
          <AvatarPicker
            opened
            onClose={state.onClose}
            currentUrl={currentUrl}
          />
        </LanguageProvider>
      </MantineProvider>
    </QueryClientProvider>,
  );
  await screen.findByRole("radio", { name: "fox" });
}

it("marks the picture the profile already wears", async () => {
  await renderPicker("/avatars/owl.svg");

  expect(screen.getByRole("radio", { name: "owl" })).toHaveAttribute(
    "aria-checked",
    "true",
  );
  expect(screen.getByRole("button", { name: "Lưu ảnh" })).toBeDisabled();
});

it("saves the chosen preset, reloads the profile and closes", async () => {
  const user = userEvent.setup();
  await renderPicker(null);

  await user.click(screen.getByRole("radio", { name: "fox" }));
  await user.click(screen.getByRole("button", { name: "Lưu ảnh" }));

  await waitFor(() => expect(state.onClose).toHaveBeenCalled());
  expect(state.choose).toHaveBeenCalledWith("/api/user/me/profile/avatar", {
    body: { preset: "fox" },
  });
  expect(state.refresh).toHaveBeenCalled();
});

it("says to check the connection only when no answer came", async () => {
  state.choose.mockRejectedValue(new TypeError("Failed to fetch"));
  const user = userEvent.setup();
  await renderPicker(null);

  await user.click(screen.getByRole("radio", { name: "fox" }));
  await user.click(screen.getByRole("button", { name: "Lưu ảnh" }));

  expect(await screen.findByText(/Không đổi được ảnh/)).toBeInTheDocument();
  expect(state.onClose).not.toHaveBeenCalled();
});

it("says what the backend refused with, not that the network failed", async () => {
  state.choose.mockResolvedValue({
    error: { code: "AVATAR_PRESET_UNKNOWN" },
    response: new Response(null, { status: 400 }),
  });
  const user = userEvent.setup();
  await renderPicker(null);

  await user.click(screen.getByRole("radio", { name: "fox" }));
  await user.click(screen.getByRole("button", { name: "Lưu ảnh" }));

  expect(
    await screen.findByText(/không còn trong danh sách/),
  ).toBeInTheDocument();
  expect(screen.queryByText(/kết nối/)).not.toBeInTheDocument();
  expect(state.onClose).not.toHaveBeenCalled();
});
