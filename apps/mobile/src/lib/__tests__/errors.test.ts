import { ApiError } from "@englow3/api";

import {
  backendCodeOf,
  errorCodeOf,
  errorMessage,
  loadErrorKind,
} from "../errors";

const failure = (status: number, code?: string) =>
  ApiError.fromBody(status, code ? { code } : undefined);

describe("errors from a call through @englow3/api", () => {
  it("reads a missing thing or a malformed id as not found", () => {
    expect(loadErrorKind(failure(404, "DICTATION_LESSON_NOT_FOUND"))).toBe(
      "not-found",
    );
    expect(loadErrorKind(failure(400))).toBe("not-found");
    expect(loadErrorKind(failure(500))).toBe("unavailable");
  });

  it("finds the backend's code and what the status says", () => {
    const error = failure(403, "ACCESS_DENIED");

    expect(errorCodeOf(error)).toBe("FORBIDDEN");
    expect(backendCodeOf(error)).toBe("ACCESS_DENIED");
    expect(backendCodeOf(failure(500))).toBeNull();
  });

  it("words each kind of failure for the learner", () => {
    expect(errorMessage(failure(401))).toMatch(/hết hạn/);
    expect(errorMessage(failure(403))).toMatch(/không có quyền/);
    expect(errorMessage(failure(429))).toMatch(/quá nhanh/);
    expect(errorMessage(failure(503))).toMatch(/khởi động hoặc bận/);
    expect(errorMessage(failure(500))).toMatch(/Không kết nối được/);
  });

  it("prefers a message the screen wrote for the backend's own code", () => {
    expect(
      errorMessage(failure(409, "ATTEMPT_LIMIT"), { ATTEMPT_LIMIT: "Đủ rồi." }),
    ).toBe("Đủ rồi.");
  });

  it("falls back to the generic line for a network failure", () => {
    expect(errorMessage(new TypeError("Network request failed"))).toMatch(
      /Không kết nối được/,
    );
  });
});
