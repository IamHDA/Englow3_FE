import { expect, it } from "vitest";

import {
  paperPartPracticePath,
  paperPath,
  readPracticePart,
} from "./examNavigation";

const PAPER = "12345678-1234-1234-1234-123456789012";
const PART = "abcdefab-1234-1234-1234-123456789012";

it("opens the paper's practice picker with the part in the query", () => {
  const href = paperPartPracticePath(PAPER, PART);
  expect(href).toBe(`/exams/${PAPER}?part=${PART}`);
  const url = new URL(href, "https://example.test");
  expect(readPracticePart(url.searchParams.get("part") ?? undefined)).toBe(
    PART,
  );
});

it("ignores a part that is missing, repeated or not an id", () => {
  expect(readPracticePart(undefined)).toBeNull();
  expect(readPracticePart([PART, PART])).toBeNull();
  expect(readPracticePart("not-an-id")).toBeNull();
});

it("links the bare paper when there is no part", () => {
  expect(paperPath(PAPER)).toBe(`/exams/${PAPER}`);
});
