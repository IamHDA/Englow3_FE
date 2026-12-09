import { createQueryClient } from "@englow3/api";
import { MantineProvider } from "@mantine/core";
import { QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { theme } from "@/lib/mantine/theme";
import { LanguageProvider } from "@/shared/context/LanguageContext";

import { ContentEditorView } from "./ContentEditorView";

const mocks = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  put: vi.fn(),
  autosaveGet: vi.fn(),
  autosavePut: vi.fn(),
  autosaveDelete: vi.fn(),
  show: vi.fn(),
  replace: vi.fn(),
}));

/** The autosave has its own path for each method: the mocks tell it from the content. */
const AUTOSAVE = "/api/admin/authoring-drafts/{type}/{contentId}";
vi.mock("@/lib/api/client", () => ({
  api: {
    GET: (path: string, options: unknown) =>
      path === "/api/admin/authoring-drafts/{type}/{contentId}"
        ? mocks.autosaveGet(options)
        : mocks.get(path, options),
    POST: mocks.post,
    PUT: (path: string, options: unknown) =>
      path === "/api/admin/authoring-drafts/{type}/{contentId}"
        ? mocks.autosavePut(options)
        : mocks.put(path, options),
    DELETE: mocks.autosaveDelete,
  },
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

/** What the server holds of the author's editing: the content's document as it was last sent, on `version`. */
const autosaved = (
  document: Record<string, unknown>,
  over: Record<string, unknown> = {},
) =>
  answer(200, {
    version: 3,
    savedAt: "2026-12-09T10:00:00Z",
    document,
    ...over,
  });
/**
 * An autosave of the exam, written on `version` of the content, with a title
 * the author typed. Its keys come in the order the database gives them back
 * (shortest first), not the order the editor writes them.
 */
const autosavedExam = (version: number, title = "Autosaved title") =>
  autosaved({
    content: { sections: [] },
    version,
    metadata: { ...exam(version).metadata, title },
  });

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem("englow3_lang", "en");
  client = createQueryClient();
  for (const mock of Object.values(mocks)) mock.mockReset();
  mocks.get.mockResolvedValue(answer(200, exam(1)));
  mocks.autosaveGet.mockResolvedValue(answer(204));
  mocks.autosavePut.mockResolvedValue(
    answer(200, { version: 1, savedAt: "2026-12-09T10:01:00Z" }),
  );
  mocks.autosaveDelete.mockResolvedValue(answer(204));
});
afterEach(() => client.clear());

describe("loading a document", () => {
  it.each([
    ["FLASHCARD_SET", "/api/admin/flashcards/sets/{id}/authoring"],
    ["DICTATION_LESSON", "/api/admin/dictation/lessons/{id}/authoring"],
    ["EXAM", "/api/admin/exams/{id}/authoring"],
  ] as const)(
    "reads a %s from %s, once, with its autosave",
    async (kind, path) => {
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
      expect(mocks.autosaveGet).toHaveBeenCalledTimes(1);
      expect(mocks.autosaveGet).toHaveBeenCalledWith(
        expect.objectContaining({
          params: { path: { type: kind, contentId: ID } },
        }),
      );
    },
  );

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

  it("reads the autosave of a new document, and no content", async () => {
    renderEditor({ kind: "EXAM" });

    expect(await saveButton()).toBeVisible();
    expect(mocks.get).not.toHaveBeenCalled();
    expect(mocks.autosaveGet).toHaveBeenCalledWith(
      expect.objectContaining({
        params: { path: { type: "EXAM", contentId: "new" } },
      }),
    );
  });

  it("offers a retry when the autosave cannot be read", async () => {
    const user = userEvent.setup();
    mocks.autosaveGet.mockResolvedValue(answer(503));
    renderEditor({ kind: "EXAM", id: ID });

    expect(await screen.findByText("Could not load content")).toBeVisible();

    mocks.autosaveGet.mockResolvedValue(answer(204));
    await user.click(screen.getByRole("button", { name: "Retry" }));

    expect(await saveButton()).toBeVisible();
  });
});

describe("opening on an autosave", () => {
  const titleField = () => screen.findByLabelText(/^Title/);

  it("opens on an autosave written on this version of the content, and says so", async () => {
    mocks.autosaveGet.mockResolvedValue(autosavedExam(1));
    renderEditor({ kind: "EXAM", id: ID });

    expect(await titleField()).toHaveValue("Autosaved title");
    expect(screen.getByText(/^Restored the autosave from/)).toBeVisible();
    expect(screen.getByText("Unsaved changes")).toBeVisible();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("does not send the autosave it opened on back to the server", async () => {
    mocks.autosaveGet.mockResolvedValue(autosavedExam(1));
    renderEditor({ kind: "EXAM", id: ID });
    await screen.findByText(/^Restored the autosave from/);

    await new Promise((resolve) => setTimeout(resolve, 1800));

    expect(mocks.autosavePut).not.toHaveBeenCalled();
  });

  it("throws the restored autosave away on request and opens on the saved content", async () => {
    const user = userEvent.setup();
    mocks.autosaveGet
      .mockResolvedValueOnce(autosavedExam(1))
      .mockResolvedValue(answer(204));
    renderEditor({ kind: "EXAM", id: ID });
    expect(await titleField()).toHaveValue("Autosaved title");

    await user.click(screen.getByRole("button", { name: "Discard autosave" }));
    const dialog = await screen.findByRole("dialog");
    await user.click(
      within(dialog).getByRole("button", { name: "Discard autosave" }),
    );

    await waitFor(async () =>
      expect(await titleField()).toHaveValue("Paper one"),
    );
    expect(mocks.autosaveDelete).toHaveBeenCalledWith(
      AUTOSAVE,
      expect.objectContaining({
        params: { path: { type: "EXAM", contentId: ID } },
      }),
    );
    expect(
      screen.queryByText(/^Restored the autosave/),
    ).not.toBeInTheDocument();
  });

  it("does not offer an autosave that is not a document", async () => {
    mocks.autosaveGet.mockResolvedValue(autosaved({ nothing: "usable" }));
    renderEditor({ kind: "EXAM", id: ID });

    expect(await titleField()).toHaveValue("Paper one");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(
      screen.queryByText(/^Restored the autosave/),
    ).not.toBeInTheDocument();
  });

  it("asks what to do with an autosave written on an older version, and keeps the editor shut", async () => {
    mocks.autosaveGet.mockResolvedValue(autosavedExam(0));
    renderEditor({ kind: "EXAM", id: ID });

    const dialog = await screen.findByRole("dialog");
    expect(dialog).toHaveTextContent("overwritten");
    expect(
      screen.getByRole("button", { name: "Use the autosave" }),
    ).toBeVisible();
    expect(screen.queryByLabelText(/^Title/)).not.toBeInTheDocument();
  });

  it("uses the older autosave on the version the content has now, so that saving it is not refused", async () => {
    const user = userEvent.setup();
    mocks.autosaveGet.mockResolvedValue(autosavedExam(0));
    mocks.put.mockResolvedValue(answer(200, exam(2)));
    renderEditor({ kind: "EXAM", id: ID });

    await user.click(
      await screen.findByRole("button", { name: "Use the autosave" }),
    );
    expect(await titleField()).toHaveValue("Autosaved title");
    await user.click(await saveButton());

    await waitFor(() => expect(mocks.put).toHaveBeenCalledTimes(1));
    expect(mocks.put.mock.calls[0][1].body.version).toBe(1);
    expect(mocks.put.mock.calls[0][1].body.metadata.title).toBe(
      "Autosaved title",
    );
  });

  it("discards the older autosave on the server and opens on the content", async () => {
    const user = userEvent.setup();
    mocks.autosaveGet.mockResolvedValue(autosavedExam(0));
    renderEditor({ kind: "EXAM", id: ID });

    await user.click(await screen.findByRole("button", { name: "Discard" }));

    expect(await titleField()).toHaveValue("Paper one");
    expect(mocks.autosaveDelete).toHaveBeenCalledWith(
      AUTOSAVE,
      expect.objectContaining({
        params: { path: { type: "EXAM", contentId: ID } },
      }),
    );
  });

  it("stays on the question when the older autosave cannot be discarded", async () => {
    const user = userEvent.setup();
    mocks.autosaveGet.mockResolvedValue(autosavedExam(0));
    mocks.autosaveDelete.mockResolvedValue(answer(500));
    renderEditor({ kind: "EXAM", id: ID });

    await user.click(await screen.findByRole("button", { name: "Discard" }));

    await waitFor(() =>
      expect(mocks.show).toHaveBeenCalledWith(
        expect.objectContaining({
          message: expect.stringContaining("Could not discard"),
        }),
      ),
    );
    expect(screen.getByRole("dialog")).toBeVisible();
  });

  it("downloads the older autosave as a file", async () => {
    const user = userEvent.setup();
    mocks.autosaveGet.mockResolvedValue(autosavedExam(0));
    const createObjectURL = vi.fn(() => "blob:autosave");
    vi.stubGlobal(
      "URL",
      Object.assign(URL, { createObjectURL, revokeObjectURL: vi.fn() }),
    );
    const click = vi
      .spyOn(HTMLAnchorElement.prototype, "click")
      .mockImplementation(() => {});
    renderEditor({ kind: "EXAM", id: ID });

    await user.click(await screen.findByRole("button", { name: "Download" }));

    expect(click).toHaveBeenCalledTimes(1);
    const blob = (createObjectURL.mock.calls as unknown as Blob[][])[0][0];
    expect(JSON.parse(await blob.text()).metadata.title).toBe(
      "Autosaved title",
    );
    click.mockRestore();
    vi.unstubAllGlobals();
  });
});

describe("autosaving", () => {
  it("sends the document a moment after the last edit and says when it was saved", async () => {
    const user = userEvent.setup();
    renderEditor({ kind: "EXAM", id: ID });
    await user.type(await screen.findByLabelText(/^Title/), "!");

    expect(await screen.findByText(/^Autosaved at/)).toBeVisible();

    expect(mocks.autosavePut).toHaveBeenCalledTimes(1);
    const { body, params } = mocks.autosavePut.mock.calls[0][0];
    expect(params).toEqual({ path: { type: "EXAM", contentId: ID } });
    expect(body.version).toBeUndefined();
    expect(body.document.metadata.title).toBe("Paper one!");
    expect(mocks.put).not.toHaveBeenCalled();
  });

  it("asks what to do when another tab autosaved first, and overwrites it on request", async () => {
    const user = userEvent.setup();
    mocks.autosavePut
      .mockResolvedValueOnce(answer(409, { code: "CONTENT_CHANGED" }))
      .mockResolvedValueOnce(
        answer(200, { version: 8, savedAt: "2026-12-09T10:02:00Z" }),
      );
    mocks.autosaveGet
      .mockResolvedValueOnce(answer(204))
      .mockResolvedValueOnce(autosavedExam(1, "Other tab"));
    renderEditor({ kind: "EXAM", id: ID });
    await user.type(await screen.findByLabelText(/^Title/), "!");

    await user.click(
      await screen.findByRole("button", { name: "Overwrite with this one" }),
    );

    await waitFor(() => expect(mocks.autosavePut).toHaveBeenCalledTimes(2));
    expect(mocks.autosavePut.mock.calls[1][0].body.version).toBe(3);
    expect(await screen.findByText(/^Autosaved at/)).toBeVisible();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens the editor again on what the other tab saved when asked to load the latest", async () => {
    const user = userEvent.setup();
    mocks.autosavePut.mockResolvedValue(
      answer(409, { code: "CONTENT_CHANGED" }),
    );
    mocks.autosaveGet
      .mockResolvedValueOnce(answer(204))
      .mockResolvedValueOnce(autosavedExam(1, "Other tab"));
    renderEditor({ kind: "EXAM", id: ID });
    await user.type(await screen.findByLabelText(/^Title/), "!");

    await user.click(
      await screen.findByRole("button", { name: "Load the latest" }),
    );

    expect(await screen.findByLabelText(/^Title/)).toHaveValue("Other tab");
    expect(mocks.get).toHaveBeenCalledTimes(2);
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

  it("lets the autosave on its way land before it saves the draft", async () => {
    const user = userEvent.setup();
    mocks.put.mockResolvedValue(answer(200, exam(2)));
    renderEditor({ kind: "EXAM", id: ID });
    await user.type(await screen.findByLabelText(/^Title/), "!");

    await user.click(await saveButton());

    await waitFor(() => expect(mocks.put).toHaveBeenCalledTimes(1));
    expect(mocks.autosavePut).toHaveBeenCalledTimes(1);
    expect(mocks.autosavePut.mock.invocationCallOrder[0]).toBeLessThan(
      mocks.put.mock.invocationCallOrder[0],
    );
  });

  it("saves the draft all the same when the autosave cannot reach the server", async () => {
    const user = userEvent.setup();
    mocks.autosavePut.mockRejectedValue(new TypeError("Failed to fetch"));
    mocks.put.mockResolvedValue(answer(200, exam(2)));
    renderEditor({ kind: "EXAM", id: ID });
    await user.type(await screen.findByLabelText(/^Title/), "!");

    await user.click(await saveButton());

    await waitFor(() =>
      expect(mocks.show).toHaveBeenCalledWith(
        expect.objectContaining({ message: "Draft saved to the server." }),
      ),
    );
    expect(mocks.put).toHaveBeenCalledTimes(1);
  });

  it("holds back the submission for review while the document is only an autosave", async () => {
    const user = userEvent.setup();
    mocks.autosaveGet.mockResolvedValue(autosavedExam(1));
    renderEditor({ kind: "EXAM", id: ID });

    await user.click(
      await screen.findByRole("tab", { name: "Preview and answer key" }),
    );

    expect(
      screen.getByRole("button", { name: "Submit saved content for review" }),
    ).toBeDisabled();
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
      answer(409, { code: "CONTENT_CHANGED" }),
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
      "Some details are invalid. Please check them.",
    ],
    [
      "a server error",
      answer(500),
      "The server hit an error. Please try again later.",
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
      "Save failed. Check the connection, then retry.",
    );
  });
});
