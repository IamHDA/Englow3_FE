import { ApiError } from "@englow3/api";
import { describe, expect, it } from "vitest";

import {
  backendCodeOf,
  errorCodeOf,
  isWellFormedId,
  loadErrorKind,
} from "./loadError";

const failure = (status: number, code?: string) =>
  ApiError.fromBody(status, code ? { code } : undefined);

describe("loadErrorKind", () => {
  it("reads a missing thing as not found", () => {
    expect(loadErrorKind(failure(404, "FLASHCARD_SET_NOT_FOUND"))).toBe(
      "not-found",
    );
    expect(loadErrorKind(failure(404, "DICTATION_LESSON_NOT_FOUND"))).toBe(
      "not-found",
    );
  });

  /** "abc" in the address is not an id the backend could ever find. */
  it("reads a malformed id as not found", () => {
    expect(loadErrorKind(failure(400, "INVALID_ID"))).toBe("not-found");
    expect(loadErrorKind(failure(422))).toBe("not-found");
  });

  it("reads a server that did not answer, or failed, as unavailable", () => {
    expect(loadErrorKind(failure(500))).toBe("unavailable");
    expect(loadErrorKind(failure(502, "BACKEND_UNAVAILABLE"))).toBe(
      "unavailable",
    );
    expect(loadErrorKind(new Error("Failed to fetch"))).toBe("unavailable");
    expect(loadErrorKind(undefined)).toBe("unavailable");
  });
});

describe("backendCodeOf and errorCodeOf", () => {
  it("name the backend's rule, and what the status says", () => {
    const error = failure(403, "ACCESS_DENIED");

    expect(backendCodeOf(error)).toBe("ACCESS_DENIED");
    expect(errorCodeOf(error)).toBe("FORBIDDEN");
    expect(errorCodeOf(failure(401))).toBe("UNAUTHENTICATED");
    expect(errorCodeOf(failure(429))).toBe("TOO_MANY_REQUESTS");
  });

  it("have no backend code when the response carried none", () => {
    expect(backendCodeOf(failure(500))).toBeNull();
    expect(errorCodeOf(failure(500))).toBe("INTERNAL_SERVER_ERROR");
  });

  it("find nothing on an error that never got an answer", () => {
    expect(backendCodeOf(new Error("Failed to fetch"))).toBeNull();
    expect(errorCodeOf(new Error("Failed to fetch"))).toBeNull();
    expect(errorCodeOf(undefined)).toBeNull();
  });
});

describe("isWellFormedId", () => {
  it("accepts a UUID and nothing else", () => {
    expect(isWellFormedId("67136874-3a1b-40fa-90c1-7411689b42e3")).toBe(true);
    expect(isWellFormedId("abc")).toBe(false);
    expect(isWellFormedId("core-vocabulary-a1")).toBe(false);
  });
});
