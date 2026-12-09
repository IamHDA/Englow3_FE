import { formatDate } from "../labels";

describe("formatDate", () => {
  it("shows a date-only value as that calendar day in any time zone", () => {
    expect(formatDate("2026-12-10")).toBe(
      new Date(2026, 11, 10).toLocaleDateString("vi-VN"),
    );
  });

  it("keeps full timestamps and odd values as they were", () => {
    const stamp = "2026-12-10T08:30:00Z";
    expect(formatDate(stamp)).toBe(new Date(stamp).toLocaleDateString("vi-VN"));
    expect(formatDate("soon")).toBe("soon");
    expect(formatDate(null)).toBe("");
  });
});
