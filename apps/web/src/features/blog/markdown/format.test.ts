import { describe, expect, it } from "vitest";

import { applyFormat, FORMAT, type FormatPlaceholders } from "./format";

const words: FormatPlaceholders = {
  bold: "bold text",
  italic: "italic text",
  heading: "Heading",
  listItem: "Item",
  quote: "Quote",
  linkText: "link text",
};

describe("applyFormat", () => {
  it("makes the selected words bold and keeps them selected", () => {
    const edit = applyFormat(
      FORMAT.bold,
      "say hello now",
      { start: 4, end: 9 },
      words,
    );
    expect(edit.text).toBe("say **hello** now");
    expect(edit.text.slice(edit.selection.start, edit.selection.end)).toBe(
      "hello",
    );
  });

  it("leaves spaces at the edge of the selection outside the marks", () => {
    const edit = applyFormat(
      FORMAT.italic,
      "a word b",
      { start: 1, end: 7 },
      words,
    );
    expect(edit.text).toBe("a *word* b");
  });

  it("writes a selected placeholder when nothing is selected", () => {
    const edit = applyFormat(FORMAT.bold, "ab", { start: 1, end: 1 }, words);
    expect(edit.text).toBe("a**bold text**b");
    expect(edit.text.slice(edit.selection.start, edit.selection.end)).toBe(
      "bold text",
    );
  });

  it("turns each selected line into a list item", () => {
    const edit = applyFormat(
      FORMAT.bulletList,
      "intro\none\ntwo\nend",
      { start: 7, end: 11 },
      words,
    );
    expect(edit.text).toBe("intro\n- one\n- two\nend");
  });

  it("numbers the lines of a numbered list", () => {
    const edit = applyFormat(
      FORMAT.numberedList,
      "one\ntwo",
      { start: 0, end: 7 },
      words,
    );
    expect(edit.text).toBe("1. one\n2. two");
  });

  it("starts a heading on an empty line with a selected placeholder", () => {
    const edit = applyFormat(
      FORMAT.heading,
      "first\n",
      { start: 6, end: 6 },
      words,
    );
    expect(edit.text).toBe("first\n## Heading");
    expect(edit.text.slice(edit.selection.start, edit.selection.end)).toBe(
      "Heading",
    );
  });

  it("quotes the line the cursor is on", () => {
    const edit = applyFormat(
      FORMAT.quote,
      "a wise line",
      { start: 3, end: 3 },
      words,
    );
    expect(edit.text).toBe("> a wise line");
  });

  it("makes a link of the selection and selects the address to type", () => {
    const edit = applyFormat(
      FORMAT.link,
      "see docs here",
      { start: 4, end: 8 },
      words,
    );
    expect(edit.text).toBe("see [docs](https://) here");
    expect(edit.text.slice(edit.selection.start, edit.selection.end)).toBe(
      "https://",
    );
  });
});
