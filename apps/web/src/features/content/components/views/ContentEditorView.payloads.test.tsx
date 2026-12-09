import { createQueryClient } from "@englow3/api";
import { MantineProvider } from "@mantine/core";
import { QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { theme } from "@/lib/mantine/theme";
import { LanguageProvider } from "@/shared/context/LanguageContext";

import dictation from "../../__fixtures__/authoring/dictation.json";
import dictationSaved from "../../__fixtures__/authoring/d9c65c2-saves/dictation.json";
import dictationEditedSaved from "../../__fixtures__/authoring/d9c65c2-saves/dictation-edited.json";
import exam from "../../__fixtures__/authoring/exam.json";
import examSaved from "../../__fixtures__/authoring/d9c65c2-saves/exam.json";
import examEditedSaved from "../../__fixtures__/authoring/d9c65c2-saves/exam-edited.json";
import flashcard from "../../__fixtures__/authoring/flashcard.json";
import flashcardSaved from "../../__fixtures__/authoring/d9c65c2-saves/flashcard.json";
import flashcardEditedSaved from "../../__fixtures__/authoring/d9c65c2-saves/flashcard-edited.json";
import newExamSaved from "../../__fixtures__/authoring/d9c65c2-saves/new-exam.json";
import newFlashcardSaved from "../../__fixtures__/authoring/d9c65c2-saves/new-flashcard.json";
import { ContentEditorView } from "./ContentEditorView";

/*
 * What the editor sends when it saves, for each kind of content, held against
 * what it sent before the editor's model was derived from the spec's types
 * (commit d9c65c2). The `d9c65c2-saves` fixtures are those old bodies, captured
 * by running these same edits on that commit; the `*.json` fixtures beside
 * them are the backend's answers the edits start from.
 *
 * The old editor sent the whole document it held. Beside the save request that
 * was what the backend had answered with (`id`, `status`, `reviewNote`,
 * `media`, a flashcard set's cards a second time at the top, an exam's
 * `content.examId`), a `slug` on an exam, and, for a document not yet saved,
 * the metadata fields of the other two kinds. None of it is a field of a save
 * request, and the backend reads a request by its known fields, so the typed
 * model leaves it out: each golden has exactly those keys taken out below, and
 * the rest has to match to the byte, key order included.
 */

const mocks = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  put: vi.fn(),
  autosaveGet: vi.fn(),
  autosavePut: vi.fn(),
  show: vi.fn(),
  replace: vi.fn(),
}));

/** The autosave has its own path for each method: the mocks tell it from the content. */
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

/** Keys to take out of a golden: at its top level, and of the node some of its keys hold. */
type Drop = {
  top?: readonly string[];
  metadata?: readonly string[];
  content?: readonly string[];
};

const STATE_OF_THE_DOCUMENT = ["id", "status", "reviewNote", "media"];
const FLASHCARD_ONLY_DROPS = ["cards"];
const EXAM_ONLY_DROPS = { metadata: ["slug"], content: ["examId"] };
/** What a new flashcard set carried of the exam's metadata. */
const EXAM_METADATA = [
  "title",
  "examType",
  "certificateType",
  "certificateVariant",
  "durationSeconds",
  "maxRawScore",
  "passScore",
  "submissionWindowSeconds",
  "learningPurpose",
];
/** What a new exam carried of the flashcard set's metadata. */
const FLASHCARD_METADATA = ["slug", "name", "topic"];

const without = (node: object, keys: readonly string[] = []) =>
  Object.fromEntries(
    Object.entries(node).filter(([key]) => !keys.includes(key)),
  );

function asRequest(golden: object, drop: Drop) {
  return Object.fromEntries(
    Object.entries(without(golden, drop.top)).map(([key, value]) => [
      key,
      (key === "metadata" || key === "content") && value
        ? without(value, drop[key])
        : value,
    ]),
  );
}

/** The bodies compare as the text that goes over the wire. */
const wire = (body: unknown) => JSON.stringify(body, null, 2);

const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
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
  // Nothing was autosaved before; what the editor autosaves on the way is none of these tests' business.
  mocks.autosaveGet.mockResolvedValue(answer(204));
  mocks.autosavePut.mockResolvedValue(
    answer(200, { version: 1, savedAt: "2026-12-09T10:00:00Z" }),
  );
  vi.spyOn(crypto, "randomUUID").mockReturnValue(
    "00000000-0000-4000-8000-000000000000",
  );
});
afterEach(() => {
  client.clear();
  vi.restoreAllMocks();
});

const saved = [
  {
    kind: "FLASHCARD_SET",
    document: flashcard,
    label: /^Word( \*)?$/,
    untouched: flashcardSaved,
    edited: flashcardEditedSaved,
    drop: { top: [...STATE_OF_THE_DOCUMENT, ...FLASHCARD_ONLY_DROPS] },
  },
  {
    kind: "DICTATION_LESSON",
    document: dictation,
    label: /^Answer transcript/,
    untouched: dictationSaved,
    edited: dictationEditedSaved,
    drop: { top: STATE_OF_THE_DOCUMENT },
  },
  {
    kind: "EXAM",
    document: exam,
    label: /^Title( \*)?$/,
    untouched: examSaved,
    edited: examEditedSaved,
    drop: { top: STATE_OF_THE_DOCUMENT, ...EXAM_ONLY_DROPS },
  },
] as const;

describe("what saving a piece of content sends", () => {
  it.each(saved)(
    "sends a saved $kind as it did, untouched",
    async ({ kind, document, untouched, drop }) => {
      const user = userEvent.setup();
      mocks.get.mockResolvedValue(answer(200, document));
      mocks.put.mockResolvedValue(
        answer(200, { ...document, version: document.version + 1 }),
      );
      renderEditor({ kind, id: document.id });

      await user.click(await saveButton());

      await waitFor(() => expect(mocks.put).toHaveBeenCalledTimes(1));
      expect(wire(mocks.put.mock.calls[0][1].body)).toBe(
        wire(asRequest(untouched, drop)),
      );
    },
  );

  it.each(saved)(
    "sends a saved $kind as it did, after an edit",
    async ({ kind, document, label, edited, drop }) => {
      const user = userEvent.setup();
      mocks.get.mockResolvedValue(answer(200, document));
      mocks.put.mockResolvedValue(
        answer(200, { ...document, version: document.version + 1 }),
      );
      renderEditor({ kind, id: document.id });
      const [field] = await screen.findAllByLabelText(label);
      await user.type(field!, " edited");

      await user.click(await saveButton());

      await waitFor(() => expect(mocks.put).toHaveBeenCalledTimes(1));
      expect(wire(mocks.put.mock.calls[0][1].body)).toBe(
        wire(asRequest(edited, drop)),
      );
    },
  );

  // An exam's save puts its tree in order and sums its scores first; the autosave sends it as the author has it.
  it.each(saved.filter(({ kind }) => kind !== "EXAM"))(
    "autosaves a $kind as the body a save would send, version included",
    async ({ kind, document, label, edited, drop }) => {
      const user = userEvent.setup();
      mocks.get.mockResolvedValue(answer(200, document));
      renderEditor({ kind, id: document.id });
      const [field] = await screen.findAllByLabelText(label);
      await user.type(field!, " edited");

      await waitFor(() => expect(mocks.autosavePut).toHaveBeenCalledTimes(1));
      const { body, params } = mocks.autosavePut.mock.calls[0][0];
      expect(params).toEqual({ path: { type: kind, contentId: document.id } });
      expect(body.version).toBeUndefined();
      expect(wire(body.document)).toBe(wire(asRequest(edited, drop)));
    },
  );

  it("sends a new flashcard set as it did", async () => {
    const user = userEvent.setup();
    mocks.post.mockResolvedValue(answer(200, flashcard));
    renderEditor({ kind: "FLASHCARD_SET" });
    await user.type(await screen.findByLabelText(/^Set name/), "Fresh set");
    await user.type(screen.getByLabelText(/^Topic/), "Food");
    await user.type(screen.getByLabelText(/^Description/), "About food");
    await user.type(screen.getByLabelText(/^Word( \*)?$/), "pear");
    await user.type(screen.getByLabelText(/^Part of speech/), "noun");
    await user.type(screen.getByLabelText(/^Sense/), "fruit");
    await user.type(screen.getByLabelText(/^US pronunciation/), "/per/");
    await user.type(screen.getByLabelText(/^UK pronunciation/), "/peə/");
    await user.type(screen.getByLabelText(/^English definition/), "A fruit.");
    await user.type(screen.getByLabelText(/^Vietnamese meaning/), "Quả lê.");
    await user.type(screen.getByLabelText(/^Example sentence/), "A pear.");
    await user.type(
      screen.getByLabelText(/^Example translation/),
      "Một quả lê.",
    );
    await user.type(screen.getByLabelText(/^Memory tip/), "Lê = pear");

    await user.click(await saveButton());

    await waitFor(() => expect(mocks.post).toHaveBeenCalledTimes(1));
    expect(wire(mocks.post.mock.calls[0][1].body)).toBe(
      wire(asRequest(newFlashcardSaved, { metadata: EXAM_METADATA })),
    );
  });

  it("sends a new exam as it did", async () => {
    const user = userEvent.setup();
    mocks.post.mockResolvedValue(answer(200, exam));
    renderEditor({ kind: "EXAM" });
    await user.type(await screen.findByLabelText(/^Title/), "Fresh paper");
    await user.type(screen.getByLabelText(/^Description/), "About it");

    await user.click(await saveButton());

    await waitFor(() => expect(mocks.post).toHaveBeenCalledTimes(1));
    expect(wire(mocks.post.mock.calls[0][1].body)).toBe(
      wire(asRequest(newExamSaved, { metadata: FLASHCARD_METADATA })),
    );
  });
});
