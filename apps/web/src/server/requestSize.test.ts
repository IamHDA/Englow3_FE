import { describe, expect, it } from "vitest";

import {
  ALLOWANCES,
  DEFAULT_LIMIT,
  MULTIPART_LIMIT,
  bodyLimit,
  guardBody,
} from "./requestSize";

const KIB = 1024;
const MIB = 1024 * KIB;

describe("bodyLimit", () => {
  it("is 128 KiB for JSON, for any other type, and for no type at all", () => {
    expect(DEFAULT_LIMIT).toBe(128 * KIB);
    for (const type of ["application/json", "text/plain", "audio/wav", null]) {
      expect(bodyLimit("POST", "api/user/me/tour", type)).toBe(128 * KIB);
    }
  });

  it("is Spring's 13 MiB for multipart, whatever the case or the parameters", () => {
    expect(MULTIPART_LIMIT).toBe(13 * MIB);
    for (const type of [
      "multipart/form-data",
      "Multipart/Form-Data; boundary=----x",
      " multipart/form-data ;boundary=y",
    ]) {
      expect(bodyLimit("POST", "api/admin/dictation/media", type)).toBe(
        13 * MIB,
      );
    }
  });

  it("does not take multipart/mixed or a lookalike for an upload", () => {
    expect(bodyLimit("POST", "api/x/y", "multipart/mixed")).toBe(128 * KIB);
    expect(bodyLimit("POST", "api/x/y", "text/multipart/form-data")).toBe(
      128 * KIB,
    );
  });

  it("gives a named endpoint its allowance, whatever the type, for its method only", () => {
    const path = "api/flashcards/my-sets";
    expect(bodyLimit("POST", path, "application/json")).toBe(4 * MIB);
    expect(bodyLimit("POST", path, null)).toBe(4 * MIB);
    expect(bodyLimit("PUT", path, "application/json")).toBe(128 * KIB);
    expect(bodyLimit("DELETE", path, "application/json")).toBe(128 * KIB);
  });

  it("gives the answers of an exam being sat, and a marking's review, 256 KiB - and not their neighbours", () => {
    const named = [
      ["PUT", "api/exam-attempts/a-1/draft"],
      ["POST", "api/exam-attempts/a-1/submit"],
      ["PUT", "api/exam-attempts/a-1/sections/READING/draft"],
      ["POST", "api/exam-attempts/a-1/sections/WRITING/submit"],
      ["POST", "api/admin/gradings/g-1/assign"],
      ["POST", "api/admin/gradings/g-1/review"],
      ["POST", "api/admin/gradings/g-1/correct"],
    ] as const;
    for (const [method, path] of named) {
      expect(bodyLimit(method, path, "application/json")).toBe(256 * KIB);
    }
    const others = [
      ["GET", "api/exam-attempts/a-1/draft"],
      ["POST", "api/exam-attempts/a-1/draft"],
      ["POST", "api/exam-attempts/a-1/heartbeat"],
      ["POST", "api/exam-attempts/a-1/recordings"],
      ["POST", "api/exam-attempts/a-1/sections/READING/open"],
      ["POST", "api/exam-attempts/a-1/sections/READING/skip"],
      ["PUT", "api/exam-attempts/a-1/sections/READING/draft/extra"],
      ["POST", "api/exam-attempts/a-1/submit/extra"],
      ["POST", "api/exam-attempts/a/b/submit"],
      ["POST", "api/admin/gradings/g-1/reopen"],
      ["POST", "api/admin/gradings/g-1/review/extra"],
    ] as const;
    for (const [method, path] of others) {
      expect(bodyLimit(method, path, "application/json")).toBe(128 * KIB);
    }
  });

  it("gives a spoken question 2_100_000 bytes, whatever its type - and not its neighbours", () => {
    expect(bodyLimit("POST", "api/tutor/recordings", "audio/wav")).toBe(
      2_100_000,
    );
    expect(bodyLimit("POST", "api/tutor/recordings", null)).toBe(2_100_000);
    const others = [
      ["GET", "api/tutor/recordings"],
      ["PUT", "api/tutor/recordings"],
      ["GET", "api/tutor/recordings/requests/c-1"],
      ["POST", "api/tutor/recordings/requests/c-1"],
      ["DELETE", "api/tutor/recordings/r-1"],
      ["POST", "api/tutor/recordings/r-1"],
      ["POST", "api/tutor/recordings/extra/more"],
      ["POST", "api/tutor/messages"],
      ["POST", "api/tutor/data"],
    ] as const;
    for (const [method, path] of others) {
      expect(bodyLimit(method, path, "application/json")).toBe(128 * KIB);
    }
  });

  it("holds a batch import to 8 MiB of text, and a kilobyte for the form around it", () => {
    const named = [
      "api/admin/flashcards/import/validate",
      "api/admin/flashcards/sets/s-1/import",
      "api/admin/dictation/import/validate",
      "api/admin/dictation/import",
    ];
    for (const path of named) {
      for (const type of ["multipart/form-data; boundary=x", null]) {
        expect(bodyLimit("POST", path, type)).toBe(8 * MIB + KIB);
      }
      expect(bodyLimit("PUT", path, "multipart/form-data")).toBe(13 * MIB);
      expect(bodyLimit("GET", path, null)).toBe(128 * KIB);
    }
    expect(8 * MIB + KIB).toBeLessThan(MULTIPART_LIMIT);
  });

  it("does not take the neighbours of an import for one", () => {
    const others = [
      "api/admin/flashcards/import",
      "api/admin/flashcards/import/validate/extra",
      "api/admin/flashcards/sets/import",
      "api/admin/flashcards/sets/s-1/import/extra",
      "api/admin/flashcards/sets/a/b/import",
      "api/admin/dictation/import/extra",
      "api/admin/dictation/lessons/import",
      "api/admin/exams/import",
      "api/admin/exams/import/validate",
    ];
    for (const path of others) {
      expect(bodyLimit("POST", path, "application/json")).toBe(128 * KIB);
    }
  });

  it("leaves media to the multipart limit: a 12 MiB file and its form fit Spring's 13 MiB", () => {
    const media = [
      "api/admin/flashcards/media",
      "api/admin/dictation/media",
      "api/admin/exams/e-1/media",
    ];
    for (const path of media) {
      expect(
        bodyLimit("POST", path, "multipart/form-data; boundary=----englow3x"),
      ).toBe(MULTIPART_LIMIT);
      expect(ALLOWANCES.some((entry) => entry.path.test(path))).toBe(false);
    }
    expect(12 * MIB + KIB).toBeLessThan(MULTIPART_LIMIT);
  });

  it("lists nothing above the multipart limit and no pattern that is not anchored", () => {
    for (const entry of ALLOWANCES) {
      expect(entry.bytes).toBeLessThanOrEqual(MULTIPART_LIMIT);
      expect(entry.path.source.startsWith("^")).toBe(true);
      expect(entry.path.source.endsWith("$")).toBe(true);
    }
  });
});

describe("guardBody", () => {
  const request = (init: RequestInit & { duplex?: "half" }) =>
    new Request("https://englow.example/x", { method: "POST", ...init });

  it("passes a body on whole when it is within the limit", async () => {
    const guarded = guardBody(request({ body: "hello" }), 5);

    expect(guarded.refusal).toBeNull();
    expect(await new Response(guarded.body).text()).toBe("hello");
    expect(guarded.exceeded()).toBe(false);
  });

  it("fails the body, and says it was cut for its size, when it is over", async () => {
    const guarded = guardBody(request({ body: "hello!" }), 5);

    expect(guarded.refusal).toBeNull();
    await expect(new Response(guarded.body).text()).rejects.toThrow(
      /over 5 bytes/,
    );
    expect(guarded.exceeded()).toBe(true);
  });

  it("refuses at once, with its own code, on a length that is declared over", async () => {
    const guarded = guardBody(
      request({ body: "{}", headers: { "content-length": "6" } }),
      5,
    );

    expect(guarded.body).toBeNull();
    expect(guarded.refusal?.status).toBe(413);
    expect(await guarded.refusal?.json()).toEqual({
      code: "REQUEST_TOO_LARGE",
    });
    expect(guarded.exceeded()).toBe(true);
  });

  it("has no body to guard for a request without one", () => {
    const guarded = guardBody(
      new Request("https://englow.example/x", { method: "DELETE" }),
      5,
    );

    expect(guarded.refusal).toBeNull();
    expect(guarded.body).toBeNull();
    expect(guarded.exceeded()).toBe(false);
  });
});
