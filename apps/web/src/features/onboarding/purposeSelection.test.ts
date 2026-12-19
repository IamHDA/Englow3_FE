import { describe, expect, it } from "vitest";

import { purposeSelection } from "./purposeSelection";

describe("purposeSelection", () => {
  it("needs at least one purpose", () => {
    expect(purposeSelection([], null)).toBeNull();
  });

  it("makes a single purpose the first one without asking", () => {
    expect(purposeSelection([6], null)).toEqual({
      purposeIds: [6],
      primaryPurposeId: 6,
    });
  });

  it("asks which of several purposes comes first, among those chosen", () => {
    expect(purposeSelection([2, 6], null)).toBeNull();
    expect(purposeSelection([2, 6], 5)).toBeNull();
    expect(purposeSelection([2, 6], 6)).toEqual({
      purposeIds: [2, 6],
      primaryPurposeId: 6,
    });
  });
});
