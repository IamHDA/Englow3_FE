import { expect, it } from "vitest";
import { setOwnershipLabel } from "./setOwnership";

const owner = { id: "u1", displayName: "Lan", avatarUrl: null };

it("names the owner of someone else's set and the audience of one's own", () => {
  expect(
    setOwnershipLabel(
      {
        kind: "PERSONAL",
        visibility: "PUBLIC",
        canEdit: false,
        owner,
      },
      true,
    ),
  ).toBe("Bởi Lan");
  expect(
    setOwnershipLabel(
      {
        kind: "PERSONAL",
        visibility: "SELECTED_FRIENDS",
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
        kind: "CATALOGUE",
        visibility: "PUBLIC",
        canEdit: false,
        owner: null,
      },
      true,
    ),
  ).toBeNull();
});
