import { expect, it } from "vitest";
import {
  FlashcardSetKind,
  FlashcardSetVisibility,
} from "@/lib/graphql/generated";
import { setOwnershipLabel } from "./setOwnership";

const owner = { id: "u1", displayName: "Lan", avatarUrl: null };

it("names the owner of someone else's set and the audience of one's own", () => {
  expect(
    setOwnershipLabel(
      {
        kind: FlashcardSetKind.PERSONAL,
        visibility: FlashcardSetVisibility.PUBLIC,
        canEdit: false,
        owner,
      },
      true,
    ),
  ).toBe("Bởi Lan");
  expect(
    setOwnershipLabel(
      {
        kind: FlashcardSetKind.PERSONAL,
        visibility: FlashcardSetVisibility.SELECTED_FRIENDS,
        canEdit: true,
        owner,
      },
      false,
    ),
  ).toBe("Yours · Selected friends");
});

it("shows nothing for a library set", () => {
  expect(
    setOwnershipLabel(
      {
        kind: FlashcardSetKind.CATALOGUE,
        visibility: FlashcardSetVisibility.PUBLIC,
        canEdit: false,
        owner: null,
      },
      true,
    ),
  ).toBeNull();
});
