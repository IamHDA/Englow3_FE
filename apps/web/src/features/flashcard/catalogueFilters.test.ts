import { expect, it } from "vitest";
import { FlashcardSetScope } from "@/lib/graphql/generated";
import { flashcardFiltersFromUrl } from "./catalogueFilters";

it("restores server-side filter and sort conditions from a shared URL", () => {
  expect(
    flashcardFiltersFromUrl(
      Object.fromEntries(
        new URLSearchParams("topic=TOEIC&q=travel&sort=progress&page=3"),
      ),
    ),
  ).toEqual({
    scope: FlashcardSetScope.CATALOGUE,
    topic: "TOEIC",
    q: "travel",
    sort: "progress",
    page: 3,
  });
});

it("normalizes defaults and invalid query values", () => {
  expect(
    flashcardFiltersFromUrl({
      topic: "ALL",
      q: "  ",
      sort: "unknown",
      page: "-8",
    }),
  ).toEqual({
    scope: FlashcardSetScope.CATALOGUE,
    topic: "ALL",
    q: "",
    sort: "due",
    page: 1,
  });
});

it("accepts repeated URL parameters without throwing during server rendering", () => {
  expect(
    flashcardFiltersFromUrl({
      q: [" travel ", "other"],
      topic: ["TOEIC", "IELTS"],
      page: [],
    }),
  ).toEqual({
    scope: FlashcardSetScope.CATALOGUE,
    topic: "TOEIC",
    q: "travel",
    sort: "due",
    page: 1,
  });
});

it("opens the learner's own shelf or the community shelf from the URL", () => {
  expect(
    flashcardFiltersFromUrl({ scope: "MINE", sort: "recent" }),
  ).toMatchObject({ scope: FlashcardSetScope.MINE, sort: "recent" });
  expect(flashcardFiltersFromUrl({ scope: "COMMUNITY" }).scope).toBe(
    FlashcardSetScope.COMMUNITY,
  );
  expect(flashcardFiltersFromUrl({ scope: "everyone" }).scope).toBe(
    FlashcardSetScope.CATALOGUE,
  );
});
