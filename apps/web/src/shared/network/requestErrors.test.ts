import { ApiError } from "@englow3/api";
import { OFFLINE_MESSAGE, requestErrorWords } from "@englow3/contracts";
import { describe, expect, it } from "vitest";

describe("requestErrorWords", () => {
  it("speaks of the network only when no response came", () => {
    expect(requestErrorWords(new TypeError("Failed to fetch"))).toBe(
      OFFLINE_MESSAGE,
    );
    expect(requestErrorWords(new ApiError({ status: 500 })).vi).not.toMatch(
      /mạng/,
    );
  });

  it("prefers the screen's own words, then the shared code, then the status", () => {
    const conflict = new ApiError({ status: 409, code: "RECORDING_MISSING" });
    const own = { vi: "riêng", en: "own" };
    expect(requestErrorWords(conflict, { RECORDING_MISSING: own })).toBe(own);
    expect(requestErrorWords(conflict).vi).toMatch(/bản ghi/);
    expect(
      requestErrorWords(new ApiError({ status: 409, code: "SOMETHING_NEW" }))
        .vi,
    ).not.toMatch(/thay đổi ở nơi khác/);
  });
});
