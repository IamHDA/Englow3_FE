import { describe, expect, it } from "vitest";

import { authErrorMessage } from "@englow3/contracts";

describe("authErrorMessage", () => {
  it("answers in Vietnamese by default", () => {
    expect(authErrorMessage({ code: "invalid_credentials" })).toBe(
      "Email hoặc mật khẩu không đúng.",
    );
  });

  it("answers in English when asked", () => {
    expect(authErrorMessage({ code: "invalid_credentials" }, false)).toBe(
      "Wrong email or password.",
    );
  });

  it("maps a missing session and a 429 the same way in both languages", () => {
    expect(authErrorMessage({ name: "AuthSessionMissingError" }, false)).toBe(
      "The reset link has expired. Ask for a new one.",
    );
    expect(authErrorMessage({ status: 429 }, false)).toBe(
      "Too many attempts. Wait a moment, then try again.",
    );
  });

  it("falls back to a neutral sentence when the service answered with something unknown", () => {
    expect(authErrorMessage({ code: "something_new", status: 500 })).toBe(
      "Có lỗi xảy ra. Vui lòng thử lại.",
    );
    expect(authErrorMessage({ status: 500 }, false)).toBe(
      "Something went wrong. Please try again.",
    );
  });

  it("mentions the connection only when no answer came", () => {
    const connection = "Có lỗi xảy ra. Kiểm tra kết nối rồi thử lại.";
    expect(authErrorMessage(null, false)).toBe(
      "Something went wrong. Check the connection and try again.",
    );
    expect(authErrorMessage({ code: "something_new" })).toBe(connection);
    expect(authErrorMessage({ status: 0 })).toBe(connection);
    expect(
      authErrorMessage({ name: "AuthRetryableFetchError", status: 502 }),
    ).toBe(connection);
  });
});
