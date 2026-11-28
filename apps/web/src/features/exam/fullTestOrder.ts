import type { IeltsFullTestCatalogueQuery } from "@/lib/graphql/generated/documents";
import type { FullTestSortKey } from "./constants/examLibrary";

type FullTest = IeltsFullTestCatalogueQuery["fullTests"][number];
type Sitting = IeltsFullTestCatalogueQuery["myFullTestSittings"][number];

/** The best overall band any of the sittings reached; null before one has a band. */
export function bestBand(sittings: readonly Sitting[]): number | null {
  const bands = sittings
    .map((sitting) => sitting.overallBand)
    .filter((band): band is number => band != null);
  return bands.length > 0 ? Math.max(...bands) : null;
}

/**
 * The full tests in the order asked for. `NEWEST` is the order the server
 * sends them in. `BAND_DESC` puts the tests the learner scored best on first
 * and the ones with no band last; equal bands keep the server's order.
 */
export function sortFullTests(
  tests: readonly FullTest[],
  sittings: readonly Sitting[],
  sortBy: FullTestSortKey,
): FullTest[] {
  const ordered = [...tests];
  switch (sortBy) {
    case "NEWEST":
      return ordered;
    case "TITLE_ASC":
      return ordered.sort((a, b) =>
        a.title.localeCompare(b.title, undefined, { numeric: true }),
      );
    case "BAND_DESC": {
      const bandOf = (test: FullTest) =>
        bestBand(sittings.filter((sitting) => sitting.fullTestId === test.id));
      return ordered.sort(
        (a, b) => (bandOf(b) ?? -Infinity) - (bandOf(a) ?? -Infinity),
      );
    }
  }
}
