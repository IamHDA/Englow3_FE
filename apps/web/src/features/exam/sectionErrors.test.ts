import { describe, expect, it } from "vitest";

import { ApiError } from "@englow3/api";
import { sectionErrorMessage } from "./sectionErrors";

const conflict = (code: string) => new ApiError({ status: 409, code });

describe("sectionErrorMessage", () => {
  it("explains the daily AI marking allowance in both languages", () => {
    const failure = conflict("GRADING_DAILY_LIMIT_REACHED");
    expect(sectionErrorMessage(failure, true, "open")).toBe(
      "Hôm nay bạn đã dùng hết lượt chấm AI cho bài Viết/Nói. Hãy quay lại vào ngày mai để mở phần này.",
    );
    expect(sectionErrorMessage(failure, false, "open")).toBe(
      "Today's AI marking allowance is used up. Come back tomorrow to open this section.",
    );
  });

  it("does not fall back to the generic save message when an open is refused", () => {
    const message = sectionErrorMessage(
      conflict("GRADING_DAILY_LIMIT_REACHED"),
      false,
      "open",
    );
    expect(message).not.toMatch(/could not be saved/i);
  });

  it("says a sitting past its deadline is closed, not that the network failed", () => {
    for (const [code, words] of [
      ["ATTEMPT_DEADLINE_PASSED", /quá hạn nộp bài/],
      ["ATTEMPT_NOT_OPEN", /đã đóng/],
    ] as const) {
      const message = sectionErrorMessage(conflict(code), true, "open");
      expect(message).toMatch(words);
      expect(message).not.toMatch(/Kiểm tra mạng/);
    }
  });

  it("explains a section opened out of turn", () => {
    expect(
      sectionErrorMessage(conflict("SECTION_OUT_OF_ORDER"), false, "open"),
    ).toMatch(/not up yet/);
  });

  it("still explains a draft changed on another device", () => {
    expect(
      sectionErrorMessage(conflict("CONTENT_CHANGED"), false, "save"),
    ).toBe(
      "The draft changed on another device. Reload and choose which draft to restore.",
    );
    expect(
      sectionErrorMessage(conflict("CONTENT_CHANGED"), true, "save"),
    ).toMatch(/Bản nháp đã thay đổi/);
  });

  it("words a request that got no answer by what was attempted", () => {
    expect(sectionErrorMessage(new Error("offline"), false, "save")).toMatch(
      /could not be saved/,
    );
    expect(sectionErrorMessage(new Error("offline"), false, "open")).toMatch(
      /could not be opened/,
    );
    expect(sectionErrorMessage(new Error("offline"), true, "open")).toMatch(
      /Chưa mở được/,
    );
  });

  it("does not blame the network when the server answered", () => {
    const recordingMissing = sectionErrorMessage(
      conflict("RECORDING_MISSING"),
      true,
      "save",
    );
    expect(recordingMissing).toMatch(/bản ghi/);
    expect(recordingMissing).not.toMatch(/Kiểm tra mạng/);
    for (const failure of [
      new ApiError({ status: 400 }),
      new ApiError({ status: 409, code: "SOMETHING_NEW" }),
      new ApiError({ status: 500 }),
    ])
      for (const context of ["save", "open"] as const)
        expect(sectionErrorMessage(failure, true, context)).not.toMatch(/mạng/);
  });

  it("defaults to the save wording", () => {
    expect(sectionErrorMessage(null, false)).toMatch(/could not be saved/);
  });
});
