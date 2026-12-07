import { createQueryClient } from "@englow3/api";
import { MantineProvider } from "@mantine/core";
import { QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { theme } from "@/lib/mantine/theme";
import { LanguageProvider } from "@/shared/context/LanguageContext";

import { ContentEditorView } from "./ContentEditorView";

const mocks = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  put: vi.fn(),
  show: vi.fn(),
  replace: vi.fn(),
}));

vi.mock("@/lib/api/client", () => ({
  api: { GET: mocks.get, POST: mocks.post, PUT: mocks.put },
}));
vi.mock("@/features/account", () => ({
  useAccountProfile: () => ({ profile: { role: "ADMIN" } }),
}));
vi.mock("@mantine/notifications", () => ({
  notifications: { show: mocks.show },
}));
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: mocks.replace }),
}));

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const ID = "11111111-1111-4111-8111-111111111111";

const exam = (version: number, over: Record<string, unknown> = {}) => ({
  id: ID,
  version,
  status: "DRAFT",
  reviewNote: null,
  metadata: {
    slug: "paper",
    title: "Paper one",
    description: "A paper",
    examType: "MOCK",
    durationSeconds: 3600,
    maxRawScore: 1,
  },
  content: { sections: [] },
  media: {},
  ...over,
});

let client = createQueryClient();

function renderEditor(props: Parameters<typeof ContentEditorView>[0]) {
  return render(
    <QueryClientProvider client={client}>
      <MantineProvider theme={theme} env="test">
        <LanguageProvider>
          <ContentEditorView {...props} />
        </LanguageProvider>
      </MantineProvider>
    </QueryClientProvider>,
  );
}

const saveButton = () => screen.findByRole("button", { name: "Save draft" });

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem("englow3_lang", "en");
  client = createQueryClient();
  for (const mock of Object.values(mocks)) mock.mockReset();
  mocks.get.mockResolvedValue(answer(200, exam(1)));
});
afterEach(() => client.clear());

describe("loading a document", () => {
  it.each([
    ["FLASHCARD_SET", "/api/admin/flashcards/sets/{id}/authoring"],
    ["DICTATION_LESSON", "/api/admin/dictation/lessons/{id}/authoring"],
    ["EXAM", "/api/admin/exams/{id}/authoring"],
  ] as const)("reads a %s from %s, once", async (kind, path) => {
    mocks.get.mockResolvedValue(
      answer(200, {
        ...exam(1),
        metadata: { name: "Set", topic: "Food", title: "Paper one" },
        cards: [],
      }),
    );
    renderEditor({ kind, id: ID });

    await waitFor(() => expect(mocks.get).toHaveBeenCalledTimes(1));
    expect(mocks.get).toHaveBeenCalledWith(
      path,
      expect.objectContaining({ params: { path: { id: ID } } }),
    );
  });

  it("offers a retry when it cannot be read, and shows the editor once it can", async () => {
    const user = userEvent.setup();
    mocks.get.mockResolvedValue(answer(503));
    renderEditor({ kind: "EXAM", id: ID });

    expect(await screen.findByText("Could not load content")).toBeVisible();

    mocks.get.mockResolvedValue(answer(200, exam(1)));
    await user.click(screen.getByRole("button", { name: "Retry" }));

    expect(await saveButton()).toBeVisible();
    expect(mocks.get).toHaveBeenCalledTimes(2);
  });

  it("does not keep a document being edited in the query cache", async () => {
    renderEditor({ kind: "EXAM", id: ID });

    expect(await saveButton()).toBeVisible();
    await waitFor(() => expect(client.getQueryCache().getAll()).toEqual([]));
  });

  it("does not read a new document", async () => {
    renderEditor({ kind: "EXAM" });

    expect(await saveButton()).toBeVisible();
    expect(mocks.get).not.toHaveBeenCalled();
  });
});

describe("saving", () => {
  it("saves over the document it opened, quoting its version, and says so", async () => {
    const user = userEvent.setup();
    mocks.put.mockResolvedValue(answer(200, exam(2)));
    renderEditor({ kind: "EXAM", id: ID });

    await user.click(await saveButton());

    await waitFor(() => expect(mocks.put).toHaveBeenCalledTimes(1));
    const [path, options] = mocks.put.mock.calls[0];
    expect(path).toBe("/api/admin/exams/{id}/authoring");
    expect(options.params).toEqual({ path: { id: ID } });
    expect(options.body.version).toBe(1);
    expect(options.body.metadata.title).toBe("Paper one");
    await waitFor(() =>
      expect(mocks.show).toHaveBeenCalledWith(
        expect.objectContaining({ message: "Draft saved to the server." }),
      ),
    );
    expect(mocks.post).not.toHaveBeenCalled();
  });

  it("creates a document that has no id yet, and opens it by the id it was given", async () => {
    const user = userEvent.setup();
    mocks.post.mockResolvedValue(answer(200, exam(1)));
    renderEditor({ kind: "EXAM" });
    await user.type(await screen.findByLabelText(/Title/), "Fresh paper");
    await user.type(screen.getByLabelText(/Description/), "About it");

    await user.click(await saveButton());

    await waitFor(() => expect(mocks.post).toHaveBeenCalledTimes(1));
    expect(mocks.post.mock.calls[0][0]).toBe("/api/admin/exams/authoring");
    expect(mocks.post.mock.calls[0][1].body.metadata.title).toBe("Fresh paper");
    await waitFor(() =>
      expect(mocks.replace).toHaveBeenCalledWith(
        `/admin/content/editor/EXAM/${ID}`,
      ),
    );
    expect(mocks.put).not.toHaveBeenCalled();
  });

  it.each([
    [
      "a save over a document another session changed",
      answer(409, { code: "CONTENT_CHANGED" }),
      "This item changed in another session. Your draft is retained; reload before saving again.",
    ],
    [
      "a concurrent update",
      answer(409, { code: "CONCURRENT_UPDATE" }),
      "This item changed in another session. Your draft is retained; reload before saving again.",
    ],
    [
      "an expired session",
      answer(401, { code: "UNAUTHENTICATED" }),
      "Your session expired. Sign in and reopen the draft.",
    ],
    ["a rule of an exam", answer(400, { code: "EXAM_SCORE_MISMATCH" }), /./],
    [
      "a refusal with no known code",
      answer(400, { code: "VALIDATION_FAILED" }),
      "Save failed. Check the fields and connection, then retry.",
    ],
    [
      "a server error",
      answer(500),
      "Save failed. Check the fields and connection, then retry.",
    ],
  ])("explains %s", async (_name, refusal, message) => {
    const user = userEvent.setup();
    mocks.put.mockResolvedValue(refusal);
    renderEditor({ kind: "EXAM", id: ID });

    await user.click(await saveButton());

    const alert = await screen.findByRole("alert");
    if (typeof message === "string") expect(alert).toHaveTextContent(message);
    else expect(alert.textContent?.length).toBeGreaterThan(0);
    expect(mocks.show).not.toHaveBeenCalled();
  });

  it("says the connection failed when no answer came", async () => {
    const user = userEvent.setup();
    mocks.put.mockRejectedValue(new TypeError("Failed to fetch"));
    renderEditor({ kind: "EXAM", id: ID });

    await user.click(await saveButton());

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Save failed. Check the fields and connection, then retry.",
    );
  });
});
