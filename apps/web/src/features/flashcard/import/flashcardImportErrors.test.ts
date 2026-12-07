import { ApiError } from "@englow3/api";
import { expect, it } from "vitest";
import { flashcardImportErrorMessage } from "./flashcardImportErrors";

const copy = {
  authExpired: "auth",
  forbidden: "forbidden",
  missingSet: "missing",
  conflict: "conflict",
  validation: "validation",
  tooLarge: "too large",
  serverUnavailable: "unavailable",
  saveFallback: "fallback",
};

it.each([
  [400, "validation"],
  [422, "validation"],
  [401, "auth"],
  [403, "forbidden"],
  [404, "missing"],
  [409, "conflict"],
  [413, "too large"],
  [429, "fallback"],
  [500, "unavailable"],
  [503, "unavailable"],
])("tells a learner whose request was refused with %i: %s", (status, text) => {
  expect(flashcardImportErrorMessage(new ApiError({ status }), copy)).toBe(
    text,
  );
});

it("says the service is unavailable when the request never got an answer", () => {
  expect(
    flashcardImportErrorMessage(new TypeError("Failed to fetch"), copy),
  ).toBe("unavailable");
});
