import { FlashcardSetVisibility } from "@/lib/graphql/generated";
import { cardSchema, emptyCard, metadataSchema } from "../personalValidation";
const metadata = {
  name: "Mine",
  topic: "Travel",
  description: "",
  targetLevel: "",
  visibility: FlashcardSetVisibility.PRIVATE,
  friendIds: [],
};
it("requires real content and selected recipients but preserves private sets", () => {
  expect(metadataSchema.safeParse(metadata).success).toBe(true);
  expect(metadataSchema.safeParse({ ...metadata, name: "  " }).success).toBe(
    false,
  );
  expect(
    metadataSchema.safeParse({
      ...metadata,
      visibility: FlashcardSetVisibility.SELECTED_FRIENDS,
    }).success,
  ).toBe(false);
  expect(
    metadataSchema.safeParse({
      ...metadata,
      visibility: FlashcardSetVisibility.SELECTED_FRIENDS,
      friendIds: ["friend"],
    }).success,
  ).toBe(true);
  expect(cardSchema.safeParse(emptyCard).success).toBe(false);
  expect(
    cardSchema.safeParse({ ...emptyCard, lemma: "ticket", definitionVi: "vé" })
      .success,
  ).toBe(true);
  expect(
    cardSchema.safeParse({
      ...emptyCard,
      lemma: "x".repeat(121),
      definitionVi: "vé",
    }).success,
  ).toBe(false);
});
