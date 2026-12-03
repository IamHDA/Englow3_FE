import { RestError } from "@/lib/rest";

import { sectionErrorMessage } from "../sectionErrors";

describe("sectionErrorMessage", () => {
  it("explains the daily AI marking allowance when opening Writing or Speaking is refused", () => {
    const message = sectionErrorMessage(
      new RestError("GRADING_DAILY_LIMIT_REACHED", 409),
      "open",
    );
    expect(message).toMatch(/hết lượt chấm AI/);
    expect(message).not.toMatch(/Chưa lưu được/);
  });

  it("still explains a draft changed on another device", () => {
    expect(
      sectionErrorMessage(new RestError("EXAM_DRAFT_CHANGED", 409), "save"),
    ).toMatch(/Bản nháp đã đổi/);
  });

  it("words an unknown failure by what was attempted", () => {
    expect(sectionErrorMessage(new Error("offline"), "open")).toMatch(
      /Chưa mở được phần này/,
    );
    expect(sectionErrorMessage(new Error("offline"), "save")).toMatch(
      /Chưa lưu được thay đổi/,
    );
    expect(sectionErrorMessage(null)).toMatch(/Chưa lưu được thay đổi/);
  });
});
