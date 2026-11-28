import {
  FlashcardSetKind,
  FlashcardSetVisibility,
} from "@/lib/graphql/generated";
import type { FlashcardSet } from "./types";

function visibilityLabel(visibility: FlashcardSetVisibility, isVi: boolean) {
  switch (visibility) {
    case FlashcardSetVisibility.PRIVATE:
      return isVi ? "Riêng tư" : "Private";
    case FlashcardSetVisibility.PUBLIC:
      return isVi ? "Công khai" : "Public";
    case FlashcardSetVisibility.SELECTED_FRIENDS:
      return isVi ? "Bạn bè được chọn" : "Selected friends";
  }
}

/**
 * Whose a learner-made set is, in one line: "Yours · Private" on the viewer's
 * own, "By Lan" on someone else's. Null on a library set, which shows no
 * author.
 */
export function setOwnershipLabel(
  set: Pick<FlashcardSet, "kind" | "visibility" | "canEdit" | "owner">,
  isVi: boolean,
): string | null {
  switch (set.kind) {
    case FlashcardSetKind.CATALOGUE:
      return null;
    case FlashcardSetKind.PERSONAL:
      if (set.canEdit) {
        return `${isVi ? "Của bạn" : "Yours"} · ${visibilityLabel(set.visibility, isVi)}`;
      }
      return set.owner
        ? `${isVi ? "Bởi" : "By"} ${set.owner.displayName}`
        : null;
  }
}
