import { createQueryClient } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import {
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react-native";

import { ContentEditor } from "@/features/content/ContentEditor";

import dictation from "../__fixtures__/authoring/dictation.json";
import dictationSaved from "../__fixtures__/authoring/d9c65c2-saves/dictation.json";
import dictationEditedSaved from "../__fixtures__/authoring/d9c65c2-saves/dictation-edited.json";
import exam from "../__fixtures__/authoring/exam.json";
import examSaved from "../__fixtures__/authoring/d9c65c2-saves/exam.json";
import examEditedSaved from "../__fixtures__/authoring/d9c65c2-saves/exam-edited.json";
import flashcard from "../__fixtures__/authoring/flashcard.json";
import flashcardSaved from "../__fixtures__/authoring/d9c65c2-saves/flashcard.json";
import flashcardEditedSaved from "../__fixtures__/authoring/d9c65c2-saves/flashcard-edited.json";
import newExamSaved from "../__fixtures__/authoring/d9c65c2-saves/new-exam.json";
import newFlashcardSaved from "../__fixtures__/authoring/d9c65c2-saves/new-flashcard.json";

/*
 * What the editor sends when it saves, for each kind of content, held against
 * what it sent before the editor's model was derived from the spec's types
 * (commit d9c65c2). The `d9c65c2-saves` fixtures are those old bodies, captured
 * by running these same edits on that commit; the `*.json` fixtures beside
 * them are the backend's answers the edits start from.
 *
 * The old editor sent the whole document it held, less its `media`. Beside the
 * save request that was what the backend had answered with (`id`, `status`,
 * `reviewNote`, a flashcard set's cards a second time at the top, an exam's
 * `content.examId`), a `slug` on an exam, and, for a document not yet saved,
 * the metadata fields of the other two kinds. None of it is a field of a save
 * request, and the backend reads a request by its known fields, so the typed
 * model leaves it out: each golden has exactly those keys taken out below, and
 * the rest has to match to the byte, key order included.
 */

const mockGet = jest.fn();
const mockPost = jest.fn();
const mockPut = jest.fn();
const mockReplace = jest.fn();

jest.mock("@/lib/api/client", () => ({
  api: {
    GET: (...args: unknown[]) => mockGet(...args),
    POST: (...args: unknown[]) => mockPost(...args),
    PUT: (...args: unknown[]) => mockPut(...args),
  },
}));
jest.mock("@/features/auth/AuthProvider", () => ({
  useAuth: () => ({ me: { id: "admin-1", role: "ADMIN" } }),
}));
jest.mock("expo-router", () => ({
  Stack: { Screen: () => null },
  router: { replace: (...args: unknown[]) => mockReplace(...args) },
  usePreventRemove: () => () => undefined,
}));
jest.mock("@/ui/audio", () => ({ ClipPlayer: () => null }));
jest.mock("@/lib/uuid", () => ({
  randomUUID: () => "00000000-0000-4000-8000-000000000000",
}));

/** Keys to take out of a golden: at its top level, and of the node some of its keys hold. */
type Drop = {
  top?: readonly string[];
  metadata?: readonly string[];
  content?: readonly string[];
};

const STATE_OF_THE_DOCUMENT = ["id", "status", "reviewNote"];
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

async function renderEditor(props: Parameters<typeof ContentEditor>[0]) {
  await render(
    <QueryClientProvider client={client}>
      <ContentEditor {...props} />
    </QueryClientProvider>,
  );
}

beforeEach(() => {
  client = createQueryClient();
  for (const mock of [mockGet, mockPost, mockPut, mockReplace])
    mock.mockReset();
});
afterEach(() => client.clear());

const saved = [
  {
    kind: "FLASHCARD_SET",
    document: flashcard,
    shown: "apple",
    untouched: flashcardSaved,
    edited: flashcardEditedSaved,
    drop: { top: [...STATE_OF_THE_DOCUMENT, ...FLASHCARD_ONLY_DROPS] },
  },
  {
    kind: "DICTATION_LESSON",
    document: dictation,
    shown: "Please show your boarding pass.",
    untouched: dictationSaved,
    edited: dictationEditedSaved,
    drop: { top: STATE_OF_THE_DOCUMENT },
  },
  {
    kind: "EXAM",
    document: exam,
    shown: "IELTS Mock 1",
    untouched: examSaved,
    edited: examEditedSaved,
    drop: { top: STATE_OF_THE_DOCUMENT, ...EXAM_ONLY_DROPS },
  },
] as const;

describe("what saving a piece of content sends", () => {
  it.each(saved)(
    "sends a saved $kind as it did, untouched",
    async ({ kind, document, untouched, drop }) => {
      mockGet.mockImplementation(async () => answer(200, document));
      mockPut.mockImplementation(async () =>
        answer(200, { ...document, version: document.version + 1 }),
      );
      await renderEditor({ kind, id: document.id });

      await fireEvent.press(await screen.findByText("Lưu nháp"));

      await waitFor(() => expect(mockPut).toHaveBeenCalledTimes(1));
      expect(wire(mockPut.mock.calls[0][1].body)).toBe(
        wire(asRequest(untouched, drop)),
      );
    },
  );

  it.each(saved)(
    "sends a saved $kind as it did, after an edit",
    async ({ kind, document, shown, edited, drop }) => {
      mockGet.mockImplementation(async () => answer(200, document));
      mockPut.mockImplementation(async () =>
        answer(200, { ...document, version: document.version + 1 }),
      );
      await renderEditor({ kind, id: document.id });
      await fireEvent.changeText(
        await screen.findByDisplayValue(shown),
        `${shown} edited`,
      );

      await fireEvent.press(await screen.findByText("Lưu nháp"));

      await waitFor(() => expect(mockPut).toHaveBeenCalledTimes(1));
      expect(wire(mockPut.mock.calls[0][1].body)).toBe(
        wire(asRequest(edited, drop)),
      );
    },
  );

  it("sends a new flashcard set as it did", async () => {
    mockPost.mockImplementation(async () => answer(200, flashcard));
    await renderEditor({ kind: "FLASHCARD_SET", id: "new" });
    // Each typed-in field leaves the empty ones, so the first empty is next:
    // set name, topic, description, then the card's ten fields in form order.
    const values = [
      "Fresh set",
      "Food",
      "About food",
      "pear",
      "noun",
      "fruit",
      "/per/",
      "/peə/",
      "A fruit.",
      "Quả lê.",
      "A pear.",
      "Một quả lê.",
      "Lê = pear",
    ];
    await screen.findAllByDisplayValue("");
    for (const value of values)
      await fireEvent.changeText(screen.getAllByDisplayValue("")[0]!, value);

    await fireEvent.press(screen.getByText("Lưu nháp"));

    await waitFor(() => expect(mockPost).toHaveBeenCalledTimes(1));
    expect(wire(mockPost.mock.calls[0][1].body)).toBe(
      wire(asRequest(newFlashcardSaved, { metadata: EXAM_METADATA })),
    );
  });

  it("sends a new exam as it did", async () => {
    mockPost.mockImplementation(async () => answer(200, exam));
    await renderEditor({ kind: "EXAM", id: "new" });
    const fields = await screen.findAllByDisplayValue("");
    await fireEvent.changeText(fields[0]!, "Fresh paper");
    await fireEvent.changeText(screen.getAllByDisplayValue("")[0]!, "About it");

    await fireEvent.press(screen.getByText("Lưu nháp"));

    await waitFor(() => expect(mockPost).toHaveBeenCalledTimes(1));
    expect(wire(mockPost.mock.calls[0][1].body)).toBe(
      wire(asRequest(newExamSaved, { metadata: FLASHCARD_METADATA })),
    );
  });
});
