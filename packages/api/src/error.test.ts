import { describe, expect, it } from "vitest";

import { ApiError } from "./error";

describe("ApiError.fromBody", () => {
  it("reads every field of the backend's error response", () => {
    const error = ApiError.fromBody(422, {
      code: "VALIDATION_FAILED",
      message: "Request validation failed",
      fieldErrors: {
        email: "must be a valid email",
        name: "must not be blank",
      },
      traceId: "trace-1",
      timestamp: "2026-01-01T00:00:00Z",
    });

    expect(error).toBeInstanceOf(Error);
    expect(error.name).toBe("ApiError");
    expect(error.status).toBe(422);
    expect(error.code).toBe("VALIDATION_FAILED");
    expect(error.message).toBe("Request validation failed");
    expect(error.serverMessage).toBe("Request validation failed");
    expect(error.traceId).toBe("trace-1");
    expect(error.fieldErrors).toEqual({
      email: "must be a valid email",
      name: "must not be blank",
    });
  });

  it("reads the web proxy's own refusals, which carry only a code", () => {
    const error = ApiError.fromBody(429, { code: "TOO_MANY_REQUESTS" });

    expect(error.code).toBe("TOO_MANY_REQUESTS");
    expect(error.message).toBe("TOO_MANY_REQUESTS");
    expect(error.serverMessage).toBeUndefined();
    expect(error.fieldErrors).toEqual({});
    expect(error.traceId).toBeUndefined();
  });

  it.each([
    ["no body", undefined],
    ["a null body", null],
    ["an HTML page from something in between", "<html>Bad gateway</html>"],
    ["a number", 502],
  ])("falls back to UNKNOWN and the status for %s", (_, body) => {
    const error = ApiError.fromBody(502, body);

    expect(error.status).toBe(502);
    expect(error.code).toBe("UNKNOWN");
    expect(error.message).toBe("Request failed with status 502");
    expect(error.fieldErrors).toEqual({});
  });

  it("ignores a field of the wrong type instead of trusting it", () => {
    const error = ApiError.fromBody(400, {
      code: 7,
      message: { text: "no" },
      traceId: ["x"],
      fieldErrors: { name: "required", age: 3, nested: { a: "b" } },
    });

    expect(error.code).toBe("UNKNOWN");
    expect(error.message).toBe("Request failed with status 400");
    expect(error.traceId).toBeUndefined();
    expect(error.fieldErrors).toEqual({ name: "required" });
  });

  it("treats a fieldErrors that is not an object as none", () => {
    expect(ApiError.fromBody(400, { fieldErrors: "name" }).fieldErrors).toEqual(
      {},
    );
    expect(ApiError.fromBody(400, { fieldErrors: null }).fieldErrors).toEqual(
      {},
    );
  });

  it("uses an empty code or message as missing", () => {
    const error = ApiError.fromBody(500, { code: "", message: "" });

    expect(error.code).toBe("UNKNOWN");
    expect(error.message).toBe("Request failed with status 500");
  });
});

describe("ApiError.kind", () => {
  it.each([
    [400, "BAD_USER_INPUT"],
    [401, "UNAUTHENTICATED"],
    [403, "FORBIDDEN"],
    [404, "NOT_FOUND"],
    [409, "CONFLICT"],
    [422, "BAD_USER_INPUT"],
    [429, "TOO_MANY_REQUESTS"],
    [502, "BACKEND_UNAVAILABLE"],
    [503, "BACKEND_UNAVAILABLE"],
    [504, "BACKEND_UNAVAILABLE"],
    [500, "INTERNAL_SERVER_ERROR"],
    [418, "INTERNAL_SERVER_ERROR"],
  ] as const)("reads a %i as %s", (status, kind) => {
    expect(ApiError.fromBody(status, undefined).kind).toBe(kind);
  });

  it("goes by the status, not by the backend's code", () => {
    const error = ApiError.fromBody(409, { code: "EXAM_SCORE_MISMATCH" });

    expect(error.kind).toBe("CONFLICT");
    expect(error.code).toBe("EXAM_SCORE_MISMATCH");
  });
});

describe("ApiError.safeMessage", () => {
  it("is the BFF's fixed sentence for the kind, never the backend's own text", () => {
    const error = ApiError.fromBody(400, {
      code: "VALIDATION_FAILED",
      message: "displayName: size must be between 2 and 40",
    });

    expect(error.message).toBe("displayName: size must be between 2 and 40");
    expect(error.safeMessage).toBe("The request was invalid");
  });

  it.each([
    [401, "Missing or invalid access token"],
    [403, "You do not have permission to perform this action"],
    [404, "The requested resource was not found"],
    [409, "The request could not be completed due to a conflict"],
    [429, "Too many requests. Please try again later"],
    [503, "The backend service is currently unavailable"],
    [500, "An unexpected error occurred"],
  ])("answers a %i with the sentence the BFF used", (status, sentence) => {
    expect(ApiError.fromBody(status, {}).safeMessage).toBe(sentence);
  });
});
