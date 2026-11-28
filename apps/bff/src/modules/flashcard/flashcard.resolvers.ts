import type {
  PersonalFlashcardInput,
  Resolvers,
  SavePersonalFlashcardSetInput,
} from "../../generated/graphql.js";
import { clampPageSize } from "../../shared/graphql/pagination.js";
import type {
  PersonalCardRequest,
  SavePersonalSetRequest,
} from "./flashcard.types.js";

// GraphQL hands over null for an omitted optional field; the backend reads a
// missing one the same way, so nulls are dropped rather than sent.
function toCardRequest(input: PersonalFlashcardInput): PersonalCardRequest {
  return {
    lemma: input.lemma,
    definitionVi: input.definitionVi,
    partOfSpeech: input.partOfSpeech ?? undefined,
    ipaUs: input.ipaUs ?? undefined,
    definitionEn: input.definitionEn ?? undefined,
    exampleSentence: input.exampleSentence ?? undefined,
    exampleTranslationVi: input.exampleTranslationVi ?? undefined,
    mnemonicTipVi: input.mnemonicTipVi ?? undefined,
  };
}

function toSetRequest(
  input: SavePersonalFlashcardSetInput,
): SavePersonalSetRequest {
  return {
    name: input.name,
    description: input.description ?? undefined,
    topic: input.topic,
    targetLevel: input.targetLevel ?? undefined,
    visibility: input.visibility,
    friendIds: input.friendIds ?? [],
    cards: input.cards?.map(toCardRequest),
    version: input.version ?? undefined,
  };
}

export const flashcardResolvers = {
  Query: {
    flashcardCatalogueInfo: (_, __, ctx) => {
      ctx.requireToken();
      return ctx.apis.flashcardApi.catalogueInfo();
    },
    flashcardSetSummary: (_, args, ctx) => {
      ctx.requireToken();
      return ctx.apis.flashcardApi.setSummary(args.id);
    },
    flashcardSets: (_, args, ctx) => {
      ctx.requireToken();
      return ctx.apis.flashcardApi.searchFlashcardSets({
        ...args,
        size: clampPageSize(args.size),
      });
    },
    flashcardSet: (_, args, ctx) => {
      ctx.requireToken();
      return ctx.apis.flashcardApi.getFlashcardSet(
        args.id,
        args.page ?? 0,
        clampPageSize(args.size ?? 30),
      );
    },
    flashcardStudyQueue: (_, args, ctx) => {
      ctx.requireToken();
      return ctx.apis.flashcardApi.getStudyQueue(
        args.setId,
        clampPageSize(args.limit),
      );
    },
    flashcardStats: (_, args, ctx) => {
      ctx.requireToken();
      return ctx.apis.flashcardApi.getFlashcardStats(args.periodDays ?? 7);
    },
    myFlashcardSet: (_, args, ctx) => {
      ctx.requireToken();
      return ctx.apis.flashcardApi.getMySet(args.id);
    },
  },
  Mutation: {
    rateFlashcard: (_, args, ctx) => {
      ctx.requireToken();
      return ctx.apis.flashcardApi.rateFlashcard(args.flashcardId, {
        rating: args.rating,
        timeSpentSeconds: args.timeSpentSeconds,
      });
    },
    createMyFlashcardSet: (_, { input }, ctx) => {
      ctx.requireToken();
      return ctx.apis.flashcardApi.createMySet(toSetRequest(input));
    },
    updateMyFlashcardSet: (_, { id, input }, ctx) => {
      ctx.requireToken();
      return ctx.apis.flashcardApi.updateMySet(id, toSetRequest(input));
    },
    deleteMyFlashcardSet: async (_, { id }, ctx) => {
      ctx.requireToken();
      await ctx.apis.flashcardApi.deleteMySet(id);
      return true;
    },
    addMyFlashcard: (_, { setId, input }, ctx) => {
      ctx.requireToken();
      return ctx.apis.flashcardApi.addMyCard(setId, toCardRequest(input));
    },
    updateMyFlashcard: (_, { setId, cardId, input }, ctx) => {
      ctx.requireToken();
      return ctx.apis.flashcardApi.updateMyCard(
        setId,
        cardId,
        toCardRequest(input),
      );
    },
    deleteMyFlashcard: async (_, { setId, cardId }, ctx) => {
      ctx.requireToken();
      await ctx.apis.flashcardApi.deleteMyCard(setId, cardId);
      return true;
    },
  },
} satisfies Resolvers;
