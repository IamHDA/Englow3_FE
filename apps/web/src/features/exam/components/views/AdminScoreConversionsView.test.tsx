import { createQueryClient } from "@englow3/api";
import { MantineProvider } from "@mantine/core";
import { QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { theme } from "@/lib/mantine/theme";
import { LanguageProvider } from "@/shared/context/LanguageContext";

import { AdminScoreConversionsView } from "./AdminScoreConversionsView";

const mocks = vi.hoisted(() => ({ get: vi.fn(), post: vi.fn() }));

vi.mock("@/lib/api/client", () => ({
  api: { GET: mocks.get, POST: mocks.post },
}));

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const row = (id: number, over: Record<string, unknown> = {}) => ({
  id,
  sectionType: "LISTENING",
  rawScoreFrom: 0,
  rawScoreTo: 5,
  convertedScore: 5,
  effectiveFrom: "2026-01-01",
  sourceReference: "ETS 2026",
  ...over,
});

const RANGES = JSON.stringify([
  {
    sectionType: "LISTENING",
    rawScoreFrom: 0,
    rawScoreTo: 100,
    convertedScore: 5,
  },
  {
    sectionType: "READING",
    rawScoreFrom: 0,
    rawScoreTo: 100,
    convertedScore: 5,
  },
]);

const PUBLISH = { name: "Publish conversion table" };

let client = createQueryClient();

function renderView() {
  return render(
    <QueryClientProvider client={client}>
      <MantineProvider theme={theme} env="test">
        <LanguageProvider>
          <AdminScoreConversionsView />
        </LanguageProvider>
      </MantineProvider>
    </QueryClientProvider>,
  );
}

/** Fills the form the way an administrator would, from JSON, and presses publish. */
async function publish(
  user: ReturnType<typeof userEvent.setup>,
  ranges = RANGES,
) {
  await user.type(screen.getByLabelText("Reference / document version"), "ETS");
  await user.click(screen.getByRole("radio", { name: "JSON" }));
  // `{` and `[` are keyboard syntax; the ranges are pasted.
  await user.click(screen.getByLabelText("Conversion ranges (JSON)"));
  await user.paste(ranges);
  await user.click(screen.getByRole("button", { name: "Check and preview" }));
  await user.click(screen.getByRole("button", PUBLISH));
}

/** A CSV the way Excel saves it: BOM, semicolons, CRLF. */
function csv(lines: string[]) {
  return new File(["\uFEFF" + lines.join("\r\n")], "toeic.csv", {
    type: "text/csv",
  });
}

beforeEach(() => {
  localStorage.setItem("englow3_lang", "en");
  client = createQueryClient();
  mocks.get.mockReset();
  mocks.post.mockReset();
  mocks.get.mockResolvedValue(answer(200, [row(1)]));
});
afterEach(() => client.clear());

describe("the table", () => {
  it("reads every version of the table from the backend, once", async () => {
    renderView();

    expect(await screen.findByText("ETS 2026")).toBeVisible();
    expect(screen.getByText("0–5")).toBeVisible();
    expect(mocks.get).toHaveBeenCalledTimes(1);
    expect(mocks.get).toHaveBeenCalledWith(
      "/api/admin/exam-score-conversions/toeic",
      expect.objectContaining({ signal: expect.anything() }),
    );
  });

  it("says there is none when there is none", async () => {
    mocks.get.mockResolvedValue(answer(200, []));
    renderView();

    expect(
      await screen.findByText(/No TOEIC table is configured/),
    ).toBeVisible();
  });

  it("offers a retry when it cannot be read, and shows it once it can", async () => {
    const user = userEvent.setup();
    mocks.get.mockResolvedValue(answer(503));
    renderView();

    expect(
      await screen.findByText(/Could not load configuration/),
    ).toBeVisible();

    mocks.get.mockResolvedValue(answer(200, [row(1)]));
    await user.click(screen.getByRole("button", { name: "Retry" }));

    expect(await screen.findByText("ETS 2026")).toBeVisible();
    expect(mocks.get).toHaveBeenCalledTimes(2);
  });
});

describe("publishing a table", () => {
  it("sends the date, the source and the ranges as typed, and shows the answer without a second read", async () => {
    const user = userEvent.setup();
    mocks.post.mockResolvedValue(
      answer(200, [
        row(1),
        row(2, { effectiveFrom: "2026-06-01", sourceReference: "ETS 2027" }),
      ]),
    );
    renderView();
    await screen.findByText("ETS 2026");

    await publish(user);

    expect(await screen.findByText("ETS 2027")).toBeVisible();
    expect(mocks.post).toHaveBeenCalledTimes(1);
    const [path, options] = mocks.post.mock.calls[0];
    expect(path).toBe("/api/admin/exam-score-conversions/toeic");
    expect(options.body).toEqual({
      effectiveFrom: new Date().toISOString().slice(0, 10),
      sourceReference: "ETS",
      rows: JSON.parse(RANGES),
    });
    expect(mocks.get).toHaveBeenCalledTimes(1);
  });

  it.each([
    [
      "SCORE_TABLE_EXISTS",
      "This date already has a table. Choose a later effective date.",
    ],
    [
      "TOEIC_CONVERSION_INVALID",
      "Both skills must cover 0–100 correct answers without overlap, with nondecreasing scores 5–495 in steps of five.",
    ],
    [
      "SOMETHING_ELSE",
      "This cannot be done right now. Reload to see where things stand.",
    ],
  ])("explains %s", async (code, message) => {
    const user = userEvent.setup();
    mocks.post.mockResolvedValue(answer(409, { code }));
    renderView();
    await screen.findByText("ETS 2026");

    await publish(user);

    expect(await screen.findByText(message)).toBeVisible();
    expect(screen.getByText("ETS 2026")).toBeVisible();
  });

  it("asks to check the connection only when the server never answered", async () => {
    const user = userEvent.setup();
    mocks.post.mockRejectedValue(new TypeError("Failed to fetch"));
    renderView();
    await screen.findByText("ETS 2026");

    await publish(user);

    expect(
      await screen.findByText(
        "Could not save. Check the reference, effective date and connection.",
      ),
    ).toBeVisible();
  });

  it("says so, and sends nothing, for ranges that are not JSON or not enough", async () => {
    const user = userEvent.setup();
    renderView();
    await screen.findByText("ETS 2026");

    await publish(user, "not json");
    expect(await screen.findByText("Enter a valid JSON array.")).toBeVisible();
    expect(screen.getByRole("button", PUBLISH)).toBeDisabled();

    await user.clear(screen.getByLabelText("Conversion ranges (JSON)"));
    await user.click(screen.getByLabelText("Conversion ranges (JSON)"));
    await user.paste("[]");
    await user.click(screen.getByRole("button", { name: "Check and preview" }));
    expect(
      await screen.findByText("A table needs 2–202 score ranges (found 0)."),
    ).toBeVisible();
    expect(screen.getByRole("button", PUBLISH)).toBeDisabled();
    expect(mocks.post).not.toHaveBeenCalled();
  });
});

describe("importing a file", () => {
  it("previews a CSV and publishes its rows", async () => {
    const user = userEvent.setup();
    mocks.post.mockResolvedValue(answer(200, [row(1)]));
    const { container } = renderView();
    await screen.findByText("ETS 2026");

    await user.type(
      screen.getByLabelText("Reference / document version"),
      "ETS",
    );
    await user.upload(
      container.querySelector('input[type="file"]') as HTMLInputElement,
      csv([
        "sectionType;rawScoreFrom;rawScoreTo;convertedScore",
        "LISTENING;0;50;5",
        "LISTENING;51;100;250",
        "READING;0;100;5",
      ]),
    );

    expect(await screen.findByText("Valid")).toBeVisible();
    expect(screen.getByText("3 ranges")).toBeVisible();
    await user.click(screen.getByRole("button", PUBLISH));

    expect(mocks.post).toHaveBeenCalledTimes(1);
    const [path, options] = mocks.post.mock.calls[0];
    expect(path).toBe("/api/admin/exam-score-conversions/toeic/import");
    expect(options.params.query).toEqual({
      effectiveFrom: new Date().toISOString().slice(0, 10),
      sourceReference: "ETS",
    });
    const sent = new TextDecoder().decode(options.bodySerializer());
    expect(sent).toContain('filename="toeic.csv"');
    expect(sent).toContain("LISTENING;51;100;250");
  });

  it("shows what is wrong in the file, and does not let it be published", async () => {
    const user = userEvent.setup();
    const { container } = renderView();
    await screen.findByText("ETS 2026");

    await user.type(
      screen.getByLabelText("Reference / document version"),
      "ETS",
    );
    await user.upload(
      container.querySelector('input[type="file"]') as HTMLInputElement,
      csv([
        "sectionType,rawScoreFrom,rawScoreTo,convertedScore",
        "LISTENING,0,40,5",
        "LISTENING,50,100,abc",
        "READING,0,100,5",
      ]),
    );

    expect(
      await screen.findByText(
        'Converted score must be 5–495 in steps of 5 (got "abc").',
      ),
    ).toBeVisible();
    expect(screen.getByText("1 rows with errors")).toBeVisible();
    expect(screen.getByRole("button", PUBLISH)).toBeDisabled();
    expect(
      screen.getByRole("link", { name: "Excel template" }),
    ).toHaveAttribute("href", "/templates/toeic-score-conversion-v1.xlsx");
  });
});

describe("the published versions", () => {
  it("shows each date once, side by side per skill, with merged bands and its status", async () => {
    mocks.get.mockResolvedValue(
      answer(200, [
        row(1, { rawScoreFrom: 0, rawScoreTo: 6, convertedScore: 5 }),
        row(2, { rawScoreFrom: 7, rawScoreTo: 100, convertedScore: 10 }),
        row(3, {
          sectionType: "READING",
          rawScoreFrom: 0,
          rawScoreTo: 3,
          convertedScore: 5,
        }),
        row(4, {
          sectionType: "READING",
          rawScoreFrom: 4,
          rawScoreTo: 100,
          convertedScore: 10,
        }),
        row(5, { effectiveFrom: "2099-01-01", sourceReference: "ETS 2099" }),
        row(6, { effectiveFrom: "2025-01-01", sourceReference: "ETS 2025" }),
      ]),
    );
    renderView();

    expect(await screen.findByText("ETS 2026")).toBeVisible();
    expect(screen.getAllByText("ETS 2026")).toHaveLength(1);
    expect(screen.getByText("In force")).toBeVisible();
    expect(screen.getByText("Upcoming")).toBeVisible();
    expect(screen.getByText("Superseded")).toBeVisible();
    // 0–3: both 5; 4–6: Listening 5, Reading 10; 7–100: both 10.
    for (const band of ["0–3", "4–6", "7–100"])
      expect(screen.getByRole("cell", { name: band })).toBeVisible();
  });
});

describe("a file the server cannot read", () => {
  it("shows the server's reason", async () => {
    const user = userEvent.setup();
    mocks.post.mockResolvedValue(
      answer(400, {
        code: "TOEIC_FILE_INVALID",
        message: "Row 3: convertedScore is missing",
      }),
    );
    const { container } = renderView();
    await screen.findByText("ETS 2026");

    await user.type(
      screen.getByLabelText("Reference / document version"),
      "ETS",
    );
    await user.upload(
      container.querySelector('input[type="file"]') as HTMLInputElement,
      csv([
        "sectionType,rawScoreFrom,rawScoreTo,convertedScore",
        "LISTENING,0,100,5",
        "READING,0,100,5",
      ]),
    );
    await user.click(await screen.findByRole("button", PUBLISH));

    expect(
      await screen.findByText(
        "The server could not read the file: Row 3: convertedScore is missing",
      ),
    ).toBeVisible();
  });
});

describe("the IELTS tab", () => {
  const ielts = (id: number, over: Record<string, unknown> = {}) =>
    row(id, {
      rawScoreFrom: 0,
      rawScoreTo: 40,
      convertedScore: 6.5,
      sourceReference: "IELTS guide",
      ...over,
    });

  it("reads the IELTS tables only once opened, and keeps a version in force for the tracks a later one leaves out", async () => {
    const user = userEvent.setup();
    renderView();
    await screen.findByText("ETS 2026");
    mocks.get.mockResolvedValue(
      answer(200, [
        ielts(1),
        ielts(2, { sectionType: "READING", certificateVariant: "ACADEMIC" }),
        ielts(3, {
          sectionType: "READING",
          certificateVariant: "GENERAL",
          effectiveFrom: "2026-06-01",
          sourceReference: "General Training",
        }),
      ]),
    );

    await user.click(screen.getByRole("tab", { name: "IELTS" }));

    expect(await screen.findByText("IELTS guide")).toBeVisible();
    expect(mocks.get).toHaveBeenLastCalledWith(
      "/api/admin/exam-score-conversions/ielts",
      expect.objectContaining({ signal: expect.anything() }),
    );
    expect(screen.getAllByText("In force")).toHaveLength(2);
    expect(
      screen.getAllByRole("columnheader", { name: "Reading Academic" }),
    ).toHaveLength(1);
    expect(
      screen.getAllByRole("columnheader", { name: "Reading General Training" }),
    ).toHaveLength(1);
  });

  it("publishes a file with a variant column to the IELTS import", async () => {
    const user = userEvent.setup();
    mocks.get.mockResolvedValue(answer(200, [ielts(1)]));
    mocks.post.mockResolvedValue(answer(200, [ielts(1)]));
    const { container } = renderView();
    await user.click(await screen.findByRole("tab", { name: "IELTS" }));
    await screen.findByText("IELTS guide");

    await user.type(
      screen.getByLabelText("Reference / document version"),
      "Cambridge 19",
    );
    await user.upload(
      container.querySelector('input[type="file"]') as HTMLInputElement,
      csv([
        "sectionType,certificateVariant,rawScoreFrom,rawScoreTo,convertedScore",
        "LISTENING,,0,40,7",
        "READING,ACADEMIC,0,40,7.5",
      ]),
    );

    expect(await screen.findByText("Valid")).toBeVisible();
    await user.click(screen.getByRole("button", PUBLISH));

    const [path] = mocks.post.mock.calls[0];
    expect(path).toBe("/api/admin/exam-score-conversions/ielts/import");
    expect(
      screen.getByRole("link", { name: "Excel template" }),
    ).toHaveAttribute("href", "/templates/ielts-score-conversion-v1.xlsx");
  });
});
