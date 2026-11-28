import { describe, expect, it } from "vitest";

import { bestBand, sortFullTests } from "./fullTestOrder";

const test = (id: string, title: string) =>
  ({ id, title, description: "", certificateVariant: "ACADEMIC" }) as never;
const sitting = (fullTestId: string, overallBand: number | null) =>
  ({ id: `${fullTestId}-${overallBand}`, fullTestId, overallBand }) as never;

const tests = [
  test("a", "Academic Test 10"),
  test("b", "Academic Test 2"),
  test("c", "Academic Test 1"),
];
const sittings = [sitting("b", 6.5), sitting("b", 7), sitting("c", 5.5)];
const ids = (list: readonly { id: string }[]) => list.map((item) => item.id);

describe("bestBand", () => {
  it("is the highest band reached, and null while no sitting has one", () => {
    expect(
      bestBand([sitting("b", 6.5), sitting("b", 7), sitting("b", null)]),
    ).toBe(7);
    expect(bestBand([sitting("b", null)])).toBeNull();
    expect(bestBand([])).toBeNull();
  });
});

describe("sortFullTests", () => {
  it("keeps the server's order for newest", () => {
    expect(ids(sortFullTests(tests, sittings, "NEWEST"))).toEqual([
      "a",
      "b",
      "c",
    ]);
  });

  it("sorts by title with numbers read as numbers, so Test 2 comes before Test 10", () => {
    expect(ids(sortFullTests(tests, sittings, "TITLE_ASC"))).toEqual([
      "c",
      "b",
      "a",
    ]);
  });

  it("puts the best band first and tests without a band last", () => {
    expect(ids(sortFullTests(tests, sittings, "BAND_DESC"))).toEqual([
      "b",
      "c",
      "a",
    ]);
  });

  it("leaves the list it was given untouched", () => {
    sortFullTests(tests, sittings, "TITLE_ASC");
    expect(ids(tests)).toEqual(["a", "b", "c"]);
  });
});
