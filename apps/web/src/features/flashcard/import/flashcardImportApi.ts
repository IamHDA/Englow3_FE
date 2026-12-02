import type { FlashcardSetFieldsFragment } from "@/lib/graphql/generated/documents";
import { rest, RestError } from "@/shared/network/rest";
import type {
  PersonalCardValues,
  PersonalSetValues,
} from "../personalSetSchema";
import { toPersonalCardInput, toPersonalSetInput } from "../personalSetSchema";
import type { FlashcardImportPolicy } from "./flashcardImport";
import type { FlashcardImportResult } from "./useFlashcardImport";

function omitNullFields<T extends Record<string, unknown>>(value: T) {
  return Object.fromEntries(
    Object.entries(value).filter(
      ([, field]) => field !== null && field !== undefined,
    ),
  );
}

export interface PersonalFlashcardImportResponse extends FlashcardImportResult {
  setId: string;
}

export function createPersonalFlashcardSet(values: PersonalSetValues) {
  const input = toPersonalSetInput(values, null);
  const cards = input.cards?.map((card) =>
    omitNullFields(card as unknown as Record<string, unknown>),
  );
  return rest<Pick<FlashcardSetFieldsFragment, "id">>("/flashcards/my-sets", {
    method: "POST",
    body: omitNullFields({ ...input, cards }),
  });
}

export function appendPersonalFlashcards(
  setId: string,
  cards: PersonalCardValues[],
  duplicatePolicy: FlashcardImportPolicy,
) {
  return rest<PersonalFlashcardImportResponse>(
    `/flashcards/my-sets/${encodeURIComponent(setId)}/cards/import`,
    {
      method: "POST",
      body: {
        cards: cards.map((card) =>
          omitNullFields(
            toPersonalCardInput(card) as unknown as Record<string, unknown>,
          ),
        ),
        duplicatePolicy,
      },
    },
  );
}

export function flashcardImportErrorMessage(
  failure: unknown,
  copy: {
    authExpired: string;
    forbidden: string;
    missingSet: string;
    conflict: string;
    validation: string;
    tooLarge: string;
    serverUnavailable: string;
    saveFallback: string;
  },
) {
  if (!(failure instanceof RestError)) return copy.serverUnavailable;
  switch (failure.status) {
    case 400:
    case 422:
      return copy.validation;
    case 401:
      return copy.authExpired;
    case 403:
      return copy.forbidden;
    case 404:
      return copy.missingSet;
    case 409:
      return copy.conflict;
    case 413:
      return copy.tooLarge;
    default:
      return failure.status >= 500 ? copy.serverUnavailable : copy.saveFallback;
  }
}
