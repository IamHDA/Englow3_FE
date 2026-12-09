import { createQueryClient } from "@englow3/api";
import { MantineProvider } from "@mantine/core";
import { QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { theme } from "@/lib/mantine/theme";
import { LanguageProvider } from "@/shared/context/LanguageContext";

import { AdminUsersView } from "./AdminUsersView";

const mocks = vi.hoisted(() => ({ get: vi.fn(), put: vi.fn() }));
vi.mock("@/lib/api/client", () => ({
  api: { GET: mocks.get, PUT: mocks.put },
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

function renderView() {
  return render(
    <QueryClientProvider client={client}>
      <MantineProvider theme={theme} env="test">
        <LanguageProvider>
          <AdminUsersView />
        </LanguageProvider>
      </MantineProvider>
    </QueryClientProvider>,
  );
}

beforeEach(() => {
  localStorage.setItem("englow3_lang", "en");
  client = createQueryClient();
  mocks.get.mockReset().mockImplementation(async () => answer(200, PAGE));
  mocks.put.mockReset();
});
afterEach(() => client.clear());

async function openRoleDialog() {
  const user = userEvent.setup();
  await user.click(await screen.findByRole("button", { name: "Change role" }));
  await user.click(await screen.findByRole("combobox", { name: "New role" }));
  await user.click(await screen.findByRole("option", { name: "STAFF" }));
  return user;
}

describe("AdminUsersView", () => {
  it("lists the first page of accounts, twenty at a time", async () => {
    renderView();

    expect(await screen.findByText("editor@example.com")).toBeInTheDocument();
    expect(mocks.get).toHaveBeenCalledWith("/api/admin/users", {
      params: { query: { term: "", page: 0, size: 20 } },
      signal: expect.any(AbortSignal),
    });
  });

  it("says so and offers a retry when the list cannot be loaded", async () => {
    mocks.get.mockImplementationOnce(async () => answer(503));
    renderView();

    // The server answered (503): it is not the learner's connection.
    expect(
      await screen.findByText(
        /Could not load users\. The server is starting or busy/,
      ),
    ).toBeInTheDocument();
    await userEvent
      .setup()
      .click(screen.getByRole("button", { name: "Retry" }));

    expect(await screen.findByText("editor@example.com")).toBeInTheDocument();
    expect(mocks.get).toHaveBeenCalledTimes(2);
  });

  it("sends the role the administrator saw with a role change, then reloads the list", async () => {
    mocks.put.mockResolvedValue(answer(200, { ...EDITOR, role: "STAFF" }));
    renderView();
    const user = await openRoleDialog();

    await user.click(screen.getByRole("button", { name: "Save role change" }));

    await waitFor(() => expect(mocks.put).toHaveBeenCalledOnce());
    expect(mocks.put).toHaveBeenCalledWith("/api/admin/users/{id}/role", {
      params: { path: { id: EDITOR.id } },
      body: { expectedRole: "LEARNER", role: "STAFF" },
    });
    await waitFor(() => expect(mocks.get).toHaveBeenCalledTimes(2));
  });

  it("asks for a reload when someone else changed the role first", async () => {
    mocks.put.mockResolvedValue(answer(409, { code: "USER_ROLE_CHANGED" }));
    renderView();
    const user = await openRoleDialog();

    await user.click(screen.getByRole("button", { name: "Save role change" }));

    expect(
      await screen.findByText(
        "This role just changed. Reload the list and try again.",
      ),
    ).toBeInTheDocument();
    expect(mocks.get).toHaveBeenCalledOnce();
  });
});
