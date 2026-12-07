import { createQueryClient } from "@englow3/api";
import { MantineProvider } from "@mantine/core";
import { QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { theme } from "@/lib/mantine/theme";
import { LanguageProvider } from "@/shared/context/LanguageContext";

import { SupportTicketsView } from ".";

const mocks = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  put: vi.fn(),
  show: vi.fn(),
  session: { user: { id: "u1" } } as { user: { id: string } } | null,
}));

vi.mock("@/lib/api/client", () => ({
  api: { GET: mocks.get, POST: mocks.post, PUT: mocks.put },
}));
vi.mock("@/features/auth", () => ({
  useAuth: () => ({ session: mocks.session }),
}));
vi.mock("@mantine/notifications", () => ({
  notifications: { show: mocks.show },
}));

/** The pair `api.GET`, `api.POST` and `api.PUT` settle to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const ID = "11111111-1111-4111-8111-111111111111";

function ticket(over: Record<string, unknown> = {}) {
  return {
    id: ID,
    reporterId: "22222222-2222-4222-8222-222222222222",
    title: "Cannot log in",
    description: "Steps to reproduce",
    imageUrl: null,
    status: "OPEN",
    response: null,
    handledBy: null,
    createdAt: "2026-01-02T00:00:00Z",
    updatedAt: "2026-01-02T00:00:00Z",
    version: 2,
    ...over,
  };
}

const page = (...items: unknown[]) => ({
  items,
  page: 0,
  size: 20,
  totalItems: items.length,
  totalPages: 1,
});

let client = createQueryClient();

function renderView(admin = false) {
  return render(
    <QueryClientProvider client={client}>
      <MantineProvider theme={theme} env="test">
        <LanguageProvider>
          <SupportTicketsView admin={admin} />
        </LanguageProvider>
      </MantineProvider>
    </QueryClientProvider>,
  );
}

beforeEach(() => {
  localStorage.setItem("englow3_lang", "en");
  client = createQueryClient();
  mocks.session = { user: { id: "u1" } };
  mocks.get.mockReset().mockResolvedValue(answer(200, page(ticket())));
  mocks.post.mockReset().mockResolvedValue(answer(200, ticket()));
  mocks.put.mockReset().mockResolvedValue(answer(200, ticket()));
  mocks.show.mockReset();
});
afterEach(() => {
  client.clear();
  vi.unstubAllGlobals();
});

describe("SupportTicketsView", () => {
  it("lists the sender's own tickets, 20 to a page, and not the queue", async () => {
    renderView();

    expect(await screen.findByText("Cannot log in")).toBeInTheDocument();
    expect(mocks.get).toHaveBeenCalledTimes(1);
    expect(mocks.get).toHaveBeenCalledWith(
      "/api/support/tickets",
      expect.objectContaining({ params: { query: { page: 0, size: 20 } } }),
    );
  });

  it("reads nothing, and says to sign in, without a session", async () => {
    mocks.session = null;
    renderView();

    expect(
      await screen.findByText("Please sign in to send and view tickets."),
    ).toBeInTheDocument();
    expect(mocks.get).not.toHaveBeenCalled();
  });

  it("sends a ticket without a screenshot, says so, and reads the list again", async () => {
    const user = userEvent.setup();
    renderView();
    await screen.findByText("Cannot log in");

    await user.type(screen.getByRole("textbox", { name: /Title/ }), "Bug");
    await user.type(
      screen.getByRole("textbox", { name: /Issue description/ }),
      "Steps",
    );
    await user.click(screen.getByRole("button", { name: "Send ticket" }));

    await waitFor(() => expect(mocks.get).toHaveBeenCalledTimes(2));
    expect(mocks.post).toHaveBeenCalledTimes(1);
    expect(mocks.post).toHaveBeenCalledWith("/api/support/tickets", {
      body: { title: "Bug", description: "Steps" },
    });
    expect(mocks.show).toHaveBeenCalledWith({
      color: "teal",
      message: "Ticket sent. You can follow the response below.",
    });
  });

  it("uploads a screenshot to the address it was given, then sends its id with the ticket", async () => {
    const user = userEvent.setup();
    const upload = vi
      .fn()
      .mockResolvedValue(new Response(null, { status: 200 }));
    vi.stubGlobal("fetch", upload);
    mocks.post
      .mockResolvedValueOnce(
        answer(200, {
          imageId: ID,
          uploadUrl: "https://storage.test/put",
          contentType: "image/png",
        }),
      )
      .mockResolvedValueOnce(answer(200, ticket()));
    const { container } = renderView();
    await screen.findByText("Cannot log in");

    await user.type(screen.getByRole("textbox", { name: /Title/ }), "Bug");
    await user.type(
      screen.getByRole("textbox", { name: /Issue description/ }),
      "Steps",
    );
    const file = new File(["png"], "shot.png", { type: "image/png" });
    await user.upload(
      container.querySelector('input[type="file"]') as HTMLInputElement,
      file,
    );
    await user.click(screen.getByRole("button", { name: "Send ticket" }));

    await waitFor(() => expect(mocks.post).toHaveBeenCalledTimes(2));
    expect(mocks.post).toHaveBeenNthCalledWith(
      1,
      "/api/support/tickets/image-uploads",
      { body: { contentType: "image/png", contentLength: 3 } },
    );
    expect(upload).toHaveBeenCalledWith(
      "https://storage.test/put",
      expect.objectContaining({
        method: "PUT",
        headers: { "Content-Type": "image/png" },
        credentials: "omit",
        body: file,
        signal: expect.any(AbortSignal),
      }),
    );
    expect(mocks.post).toHaveBeenNthCalledWith(2, "/api/support/tickets", {
      body: { title: "Bug", description: "Steps", imageId: ID },
    });
  });

  it("keeps what was typed and says why when the ticket could not be sent", async () => {
    const user = userEvent.setup();
    mocks.post.mockResolvedValue(answer(429, { code: "RATE_LIMITED" }));
    renderView();
    await screen.findByText("Cannot log in");

    await user.type(screen.getByRole("textbox", { name: /Title/ }), "Bug");
    await user.type(
      screen.getByRole("textbox", { name: /Issue description/ }),
      "Steps",
    );
    await user.click(screen.getByRole("button", { name: "Send ticket" }));

    expect(
      await screen.findByText("Too many requests. Please try again later."),
    ).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: /Title/ })).toHaveValue("Bug");
  });
});

describe("SupportTicketsView for staff", () => {
  it("reads the queue from the admin resource, at every status", async () => {
    renderView(true);

    expect(await screen.findByText("Cannot log in")).toBeInTheDocument();
    expect(mocks.get).toHaveBeenCalledTimes(1);
    expect(mocks.get).toHaveBeenCalledWith(
      "/api/admin/support/tickets",
      expect.objectContaining({ params: { query: { page: 0, size: 20 } } }),
    );
    expect(screen.queryByRole("button", { name: "Send ticket" })).toBeNull();
  });

  it("saves an answer with the version that was read, then reads the queue again", async () => {
    const user = userEvent.setup();
    renderView(true);

    await user.click(
      await screen.findByRole("button", { name: /View ticket: Cannot log in/ }),
    );
    await user.type(
      await screen.findByLabelText(/Response to the reporter/),
      "Looking into it",
    );
    await user.click(screen.getByRole("button", { name: "Save changes" }));

    await waitFor(() =>
      expect(mocks.put).toHaveBeenCalledWith(
        "/api/admin/support/tickets/{id}",
        {
          params: { path: { id: ID } },
          body: { status: "OPEN", response: "Looking into it", version: 2 },
        },
      ),
    );
    await waitFor(() => expect(mocks.get).toHaveBeenCalledTimes(2));
    expect(mocks.show).toHaveBeenCalledWith({
      color: "teal",
      message: "Ticket updated.",
    });
  });

  it("says the ticket changed when someone else saved it first", async () => {
    const user = userEvent.setup();
    mocks.put.mockResolvedValue(
      answer(409, { code: "SUPPORT_TICKET_CHANGED" }),
    );
    renderView(true);

    await user.click(
      await screen.findByRole("button", { name: /View ticket: Cannot log in/ }),
    );
    await user.click(
      await screen.findByRole("button", { name: "Save changes" }),
    );

    expect(
      await screen.findByText(
        "This ticket changed. Reload the list before saving.",
      ),
    ).toBeInTheDocument();
    expect(mocks.get).toHaveBeenCalledTimes(1);
  });

  it("says the queue is not theirs to see when the account is not staff", async () => {
    mocks.get.mockResolvedValue(answer(403, { code: "ACCESS_DENIED" }));
    renderView(true);

    expect(
      await screen.findByText("You do not have permission to view this queue."),
    ).toBeInTheDocument();
  });
});
