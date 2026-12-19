/**
 * What the formatting buttons above a post's text do to it. The text is still
 * Markdown underneath, but a learner never has to know the syntax: they select
 * words and press "Bold", and the marks are written for them.
 *
 * Each function takes the text and the selection and gives back the new text
 * and what should be selected after, so the person can keep typing over the
 * placeholder or see what was changed.
 */

export type Selection = { start: number; end: number };
export type Edit = { text: string; selection: Selection };

/** The buttons there are. */
export const FORMAT = {
  bold: "bold",
  italic: "italic",
  heading: "heading",
  bulletList: "bulletList",
  numberedList: "numberedList",
  quote: "quote",
  link: "link",
} as const;
export type Format = (typeof FORMAT)[keyof typeof FORMAT];

/** The words written in place of a selection when nothing was selected. */
export type FormatPlaceholders = {
  bold: string;
  italic: string;
  heading: string;
  listItem: string;
  quote: string;
  linkText: string;
};

const LINK_URL = "https://";

/** Puts marks around the selection, or around a placeholder that is then selected. */
function wrap(
  text: string,
  { start, end }: Selection,
  mark: string,
  placeholder: string,
): Edit {
  const selected = text.slice(start, end);
  // Spaces just inside the selection stay outside the marks: "**word **" is not bold.
  const leading = selected.match(/^\s*/)?.[0] ?? "";
  const trailing = selected.slice(leading.length).match(/\s*$/)?.[0] ?? "";
  const inner = selected.slice(
    leading.length,
    selected.length - trailing.length,
  );
  const words = inner || placeholder;
  const before = text.slice(0, start) + leading;
  const after = trailing + text.slice(end);
  const from = before.length + mark.length;
  return {
    text: `${before}${mark}${words}${mark}${after}`,
    selection: { start: from, end: from + words.length },
  };
}

/** Puts a prefix at the start of each line the selection touches; an empty line gets a placeholder. */
function prefixLines(
  text: string,
  { start, end }: Selection,
  prefixFor: (index: number) => string,
  placeholder: string,
): Edit {
  const lineStart = text.lastIndexOf("\n", start - 1) + 1;
  const nextBreak = text.indexOf("\n", end);
  const lineEnd = nextBreak === -1 ? text.length : nextBreak;
  const lines = text.slice(lineStart, lineEnd).split("\n");
  const changed = lines
    .map((line, index) => `${prefixFor(index)}${line || placeholder}`)
    .join("\n");
  const result = text.slice(0, lineStart) + changed + text.slice(lineEnd);
  if (lines.length === 1 && lines[0] === "") {
    const from = lineStart + prefixFor(0).length;
    return {
      text: result,
      selection: { start: from, end: from + placeholder.length },
    };
  }
  return {
    text: result,
    selection: { start: lineStart, end: lineStart + changed.length },
  };
}

/** A link: the selection becomes its words, and the address is selected to be typed over. */
function link(
  text: string,
  { start, end }: Selection,
  placeholder: string,
): Edit {
  const words = text
    .slice(start, end)
    .replace(/[[\]\r\n]+/g, " ")
    .trim();
  const label = words || placeholder;
  const before = text.slice(0, start);
  const inserted = `[${label}](${LINK_URL})`;
  const from = before.length + label.length + 3;
  return {
    text: before + inserted + text.slice(end),
    selection: { start: from, end: from + LINK_URL.length },
  };
}

/** Applies one button to the text. */
export function applyFormat(
  format: Format,
  text: string,
  selection: Selection,
  placeholders: FormatPlaceholders,
): Edit {
  switch (format) {
    case FORMAT.bold:
      return wrap(text, selection, "**", placeholders.bold);
    case FORMAT.italic:
      return wrap(text, selection, "*", placeholders.italic);
    case FORMAT.heading:
      return prefixLines(text, selection, () => "## ", placeholders.heading);
    case FORMAT.bulletList:
      return prefixLines(text, selection, () => "- ", placeholders.listItem);
    case FORMAT.numberedList:
      return prefixLines(
        text,
        selection,
        (index) => `${index + 1}. `,
        placeholders.listItem,
      );
    case FORMAT.quote:
      return prefixLines(text, selection, () => "> ", placeholders.quote);
    case FORMAT.link:
      return link(text, selection, placeholders.linkText);
    default: {
      const unreachable: never = format;
      return unreachable;
    }
  }
}
