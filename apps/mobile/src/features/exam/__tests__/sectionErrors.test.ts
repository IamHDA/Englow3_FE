import { ApiError } from "@englow3/api";

import { sectionErrorMessage } from "../sectionErrors";

describe("sectionErrorMessage", () => {
  it("explains the daily AI marking allowance when opening Writing or Speaking is refused", () => {
    const message = sectionErrorMessage(
      new ApiError({ status: 409, code: "GRADING_DAILY_LIMIT_REACHED" }),
      "open",
    );
    expect(message).toMatch(/hết lượt chấm AI/);
    expect(message).not.toMatch(/Chưa lưu được/);
  });

  it("still explains a draft changed on another device", () => {
    expect(
      sectionErrorMessage(
        new ApiError({ status: 409, code: "CONTENT_CHANGED" }),
        "save",
      ),
    ).toMatch(/Bản nháp đã đổi/);
  });

  it("words the other section refusals by their code, never as a network failure", () => {
    for (const code of ["ATTEMPT_DEADLINE_PASSED", "ATTEMPT_NOT_OPEN"]) {
      const message = sectionErrorMessage(
        new ApiError({ status: 409, code }),
        "open",
      );
      expect(message).not.toMatch(/mạng/);
    }
    expect(
      sectionErrorMessage(
        new ApiError({ status: 409, code: "SECTION_EXPIRED" }),
        "save",
      ),
    ).toMatch(/hết giờ/);
    expect(
      sectionErrorMessage(new ApiError({ status: 500 }), "open"),
    ).not.toMatch(/mạng/);
  });

  it("words a failure with no answer by what was attempted", () => {
    expect(sectionErrorMessage(new Error("offline"), "open")).toMatch(
      /Chưa mở được phần này/,
    );
    expect(sectionErrorMessage(new Error("offline"), "save")).toMatch(
      /Chưa lưu được thay đổi/,
    );
    expect(sectionErrorMessage(null)).toMatch(/Chưa lưu được thay đổi/);
  });
});
