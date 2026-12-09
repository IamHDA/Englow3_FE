import { mutationOptions, queryOptions } from "@tanstack/react-query";

import { unwrap, type ApiClient } from "./client";
import type { components } from "./generated/backend";

type Schemas = components["schemas"];

export type FlashcardSet =
  Schemas["com.englow3.flashcard.dto.response.FlashcardSetResponse"];
export type FlashcardSetPage =
  Schemas["com.englow3.shared.page.PageResponseCom.englow3.flashcard.dto.response.FlashcardSetResponse"];
export type Flashcard =
  Schemas["com.englow3.flashcard.dto.response.FlashcardResponse"];
export type FlashcardSetDetail =
  Schemas["com.englow3.flashcard.controller.FlashcardController.FlashcardSetDetailResponse"];
export type FlashcardCatalogueInfo =
  Schemas["com.englow3.flashcard.controller.FlashcardController.FlashcardCatalogueInfoResponse"];
/** What a saved answer did to the card: where it now sits and when it is due. */
export type FlashcardReview =
  Schemas["com.englow3.flashcard.dto.response.FlashcardReviewResponse"];
export type FlashcardStats =
  Schemas["com.englow3.flashcard.dto.response.FlashcardStatsResponse"];
/** A card in the owner's editor: what they wrote, without study progress. */
export type PersonalFlashcard =
  Schemas["com.englow3.flashcard.dto.response.PersonalCardResponse"];
/** A learner's own set as its owner edits it; send `version` back with the next save. */
export type PersonalFlashcardSet =
  Schemas["com.englow3.flashcard.dto.response.PersonalSetResponse"];
export type PersonalCardImportResult =
  Schemas["com.englow3.flashcard.dto.response.PersonalCardImportResponse"];

export type FlashcardSetKind = FlashcardSet["kind"];
export type FlashcardSetVisibility = FlashcardSet["visibility"];
export type FlashcardReviewStatus = Flashcard["status"];
/**
 * The four buttons the interface offers; the backend maps them onto the
 * scheduling algorithm. Only `AGAIN` counts as a failure.
 */
export type ReviewRating =
  Schemas["com.englow3.flashcard.dto.request.RateFlashcardRequest"]["rating"];
export type PersonalCardDuplicatePolicy =
  Schemas["com.englow3.flashcard.dto.request.ImportPersonalCardsRequest"]["duplicatePolicy"];

/**
 * Which shelf to browse: the catalogue, the learner's own sets, or what other
 * learners made public or shared with them. Spelled out here because the
 * backend takes it as a plain string.
 */
export type FlashcardSetScope = "CATALOGUE" | "MINE" | "COMMUNITY";
export const FLASHCARD_SET_SCOPES: readonly FlashcardSetScope[] = [
  "CATALOGUE",
  "MINE",
  "COMMUNITY",
];

/** A field a screen has not set may be `null` or left out; neither is sent. */
type Unset<Fields> = { [Key in keyof Fields]?: Fields[Key] | null };

export type PersonalFlashcardInput = Unset<
  Schemas["com.englow3.flashcard.dto.request.PersonalCardRequest"]
> &
  Pick<
    Schemas["com.englow3.flashcard.dto.request.PersonalCardRequest"],
    "lemma" | "definitionVi"
  >;
export type SavePersonalFlashcardSetInput = Unset<
  Omit<
    Schemas["com.englow3.flashcard.dto.request.SavePersonalSetRequest"],
    "cards"
  >
> &
  Pick<
    Schemas["com.englow3.flashcard.dto.request.SavePersonalSetRequest"],
    "name" | "topic" | "visibility"
  > & {
    /** Read on create only: after that, cards are edited one at a time so progress on untouched cards is kept. */
    cards?: PersonalFlashcardInput[] | null;
  };

export type FlashcardSetsParams = {
  scope?: FlashcardSetScope | null;
  topic?: string | null;
  title?: string | null;
  /** `due`, `progress`, `cards` or `recent`; `due` when left out. */
  sortBy?: string | null;
  page?: number | null;
  size?: number | null;
};
export type FlashcardSetDetailParams = {
  id: string;
  page?: number | null;
  size?: number | null;
};
export type FlashcardStudyQueueParams = {
  setId: string;
  limit?: number | null;
};
export type FlashcardStatsParams = { periodDays?: number | null };

/**
 * The shelf as a screen shows it: the sets of one page and, beside them, what
 * the library offers - its topics and how many cards are due in all. They are
 * read together, so one failing is the shelf failing.
 */
export type FlashcardShelf = {
  catalogueInfo: FlashcardCatalogueInfo;
  sets: FlashcardSetPage;
};

/** What the BFF capped a page at: the backend trusts the size it is given. */
const MAX_PAGE_SIZE = 100;
const SETS_PAGE_SIZE = 20;
const SET_DETAIL_PAGE_SIZE = 30;
const STUDY_QUEUE_LIMIT = 20;
const STATS_PERIOD_DAYS = 7;

function capped(value: number | null | undefined, fallback: number) {
  return Math.min(value ?? fallback, MAX_PAGE_SIZE);
}

/**
 * The shelf query as it is sent, with the defaults the BFF used to fill in.
 * Both the request and the cache key are built from it, so asking for a
 * default explicitly is the same query as leaving it out. A filter that is
 * unset - null or "" - is not sent at all.
 */
function setsQuery(params: FlashcardSetsParams) {
  const query: {
    scope: FlashcardSetScope;
    topic?: string;
    title?: string;
    sortBy: string;
    page: number;
    size: number;
  } = {
    scope: params.scope ?? "CATALOGUE",
    sortBy: params.sortBy || "due",
    page: params.page ?? 0,
    size: capped(params.size, SETS_PAGE_SIZE),
  };
  if (params.topic) query.topic = params.topic;
  if (params.title) query.title = params.title;
  return query;
}

function detailQuery({ page, size }: FlashcardSetDetailParams) {
  return {
    page: page ?? 0,
    size: capped(size, SET_DETAIL_PAGE_SIZE),
  };
}

/**
 * The body as it is sent: what a screen left unset is not sent, rather than
 * sent as `null`, which the backend would read as a value.
 */
function cardRequest(input: PersonalFlashcardInput) {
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

function setRequest(input: SavePersonalFlashcardSetInput) {
  return {
    name: input.name,
    description: input.description ?? undefined,
    topic: input.topic,
    targetLevel: input.targetLevel ?? undefined,
    visibility: input.visibility,
    friendIds: input.friendIds ?? [],
    cards: input.cards?.map(cardRequest),
    version: input.version ?? undefined,
  };
}

function readCatalogueInfo(api: ApiClient, signal?: AbortSignal) {
  return unwrap(api.GET("/api/flashcards/sets/catalogue-info", { signal }));
}

function readSets(
  api: ApiClient,
  params: FlashcardSetsParams,
  signal?: AbortSignal,
) {
  return unwrap(
    api.GET("/api/flashcards/sets", {
      params: { query: setsQuery(params) },
      signal,
    }),
  );
}

/**
 * Query keys, shared by the web app and the phone. Everything starts with
 * `all`; `sets`, `set` and `mySet` are the prefixes of what is read about many
 * sets, about one set, and about one of the viewer's own.
 */
export const flashcardKeys = {
  all: ["flashcard"] as const,
  /** Every shelf, whatever its filters. */
  shelves: () => [...flashcardKeys.all, "shelf"] as const,
  shelf: (params: FlashcardSetsParams = {}) =>
    [...flashcardKeys.shelves(), setsQuery(params)] as const,
  catalogueInfo: () => [...flashcardKeys.all, "catalogue-info"] as const,
  setSummary: (id: string) => [...flashcardKeys.all, "summary", id] as const,
  /** Every page of one set's cards. */
  setDetails: (id: string) => [...flashcardKeys.all, "detail", id] as const,
  setDetail: (params: FlashcardSetDetailParams) =>
    [...flashcardKeys.setDetails(params.id), detailQuery(params)] as const,
  studyQueue: ({ setId, limit }: FlashcardStudyQueueParams) =>
    [
      ...flashcardKeys.all,
      "study-queue",
      setId,
      { limit: capped(limit, STUDY_QUEUE_LIMIT) },
    ] as const,
  stats: ({ periodDays }: FlashcardStatsParams = {}) =>
    [
      ...flashcardKeys.all,
      "stats",
      { periodDays: periodDays ?? STATS_PERIOD_DAYS },
    ] as const,
  mySet: (id: string) => [...flashcardKeys.all, "my-set", id] as const,
};

export const flashcardQueries = {
  /**
   * A shelf of sets with the library's topics and due count beside it (see
   * `FlashcardShelf`). A screen that wants it fresh on every visit sets
   * `gcTime: 0`, as `network-only` was.
   */
  shelf: (api: ApiClient, params: FlashcardSetsParams = {}) =>
    queryOptions({
      queryKey: flashcardKeys.shelf(params),
      queryFn: async ({ signal }): Promise<FlashcardShelf> => {
        const [catalogueInfo, sets] = await Promise.all([
          readCatalogueInfo(api, signal),
          readSets(api, params, signal),
        ]);
        return { catalogueInfo, sets };
      },
    }),

  /** The library's topics and how many cards are due in all. */
  catalogueInfo: (api: ApiClient) =>
    queryOptions({
      queryKey: flashcardKeys.catalogueInfo(),
      queryFn: ({ signal }) => readCatalogueInfo(api, signal),
    }),

  /** One set without its cards. */
  setSummary: (api: ApiClient, id: string) =>
    queryOptions({
      queryKey: flashcardKeys.setSummary(id),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/flashcards/sets/{id}/summary", {
            params: { path: { id } },
            signal,
          }),
        ),
    }),

  /** One set with a page of its cards, 30 to a page unless the screen says. */
  setDetail: (api: ApiClient, params: FlashcardSetDetailParams) =>
    queryOptions({
      queryKey: flashcardKeys.setDetail(params),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/flashcards/sets/{id}", {
            params: { path: { id: params.id }, query: detailQuery(params) },
            signal,
          }),
        ),
    }),

  /**
   * What to study now: cards that are due, then unseen ones to fill the
   * session. The order is the backend's - a card about to be forgotten is worth
   * more than a new one, and reordering here would undo the schedule.
   */
  studyQueue: (api: ApiClient, params: FlashcardStudyQueueParams) =>
    queryOptions({
      queryKey: flashcardKeys.studyQueue(params),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/flashcards/sets/{id}/study-queue", {
            params: {
              path: { id: params.setId },
              query: { limit: capped(params.limit, STUDY_QUEUE_LIMIT) },
            },
            signal,
          }),
        ),
    }),

  /** Everything the statistics screen shows, over the last `periodDays` (7 unless the screen says). */
  stats: (api: ApiClient, params: FlashcardStatsParams = {}) =>
    queryOptions({
      queryKey: flashcardKeys.stats(params),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/flashcards/stats", {
            params: {
              query: { periodDays: params.periodDays ?? STATS_PERIOD_DAYS },
            },
            signal,
          }),
        ),
    }),

  /** One of the viewer's own sets, for the editor; not found for anyone else's. */
  mySet: (api: ApiClient, id: string) =>
    queryOptions({
      queryKey: flashcardKeys.mySet(id),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/flashcards/my-sets/{id}", {
            params: { path: { id } },
            signal,
          }),
        ),
    }),
};

/**
 * None of them touches the cache: the screen that saves decides what to refresh
 * or write, as the GraphQL screens did. What GraphQL kept fresh by itself - a
 * saved set or card replacing what the cache held under its id - is the
 * caller's `setQueryData` now.
 */
export const flashcardMutations = {
  /** Records one answer and returns where the card now sits. */
  rate: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...flashcardKeys.all, "rate"],
      mutationFn: ({
        flashcardId,
        rating,
        timeSpentSeconds,
      }: {
        flashcardId: string;
        rating: ReviewRating;
        timeSpentSeconds: number;
      }) =>
        unwrap(
          api.POST("/api/flashcards/{id}/reviews", {
            params: { path: { id: flashcardId } },
            body: { rating, timeSpentSeconds },
          }),
        ),
    }),

  createMySet: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...flashcardKeys.all, "create-my-set"],
      mutationFn: ({ input }: { input: SavePersonalFlashcardSetInput }) =>
        unwrap(
          api.POST("/api/flashcards/my-sets", { body: setRequest(input) }),
        ),
    }),

  /** Refused with a stale `version` rather than overwriting a newer save. */
  updateMySet: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...flashcardKeys.all, "update-my-set"],
      mutationFn: ({
        id,
        input,
      }: {
        id: string;
        input: SavePersonalFlashcardSetInput;
      }) =>
        unwrap(
          api.PUT("/api/flashcards/my-sets/{id}", {
            params: { path: { id } },
            body: setRequest(input),
          }),
        ),
    }),

  /** Deletes the set with its cards and everyone's progress on them. */
  deleteMySet: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...flashcardKeys.all, "delete-my-set"],
      mutationFn: ({ id }: { id: string }) =>
        unwrap(
          api.DELETE("/api/flashcards/my-sets/{id}", {
            params: { path: { id } },
          }),
        ),
    }),

  addMyCard: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...flashcardKeys.all, "add-my-card"],
      mutationFn: ({
        setId,
        input,
      }: {
        setId: string;
        input: PersonalFlashcardInput;
      }) =>
        unwrap(
          api.POST("/api/flashcards/my-sets/{id}/cards", {
            params: { path: { id: setId } },
            body: cardRequest(input),
          }),
        ),
    }),

  updateMyCard: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...flashcardKeys.all, "update-my-card"],
      mutationFn: ({
        setId,
        cardId,
        input,
      }: {
        setId: string;
        cardId: string;
        input: PersonalFlashcardInput;
      }) =>
        unwrap(
          api.PUT("/api/flashcards/my-sets/{id}/cards/{cardId}", {
            params: { path: { id: setId, cardId } },
            body: cardRequest(input),
          }),
        ),
    }),

  deleteMyCard: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...flashcardKeys.all, "delete-my-card"],
      mutationFn: ({ setId, cardId }: { setId: string; cardId: string }) =>
        unwrap(
          api.DELETE("/api/flashcards/my-sets/{id}/cards/{cardId}", {
            params: { path: { id: setId, cardId } },
          }),
        ),
    }),

  /**
   * Appends many cards to one of the viewer's sets in one request. The body
   * can be large (up to 500 cards), so the backend, not the browser or the
   * proxy, decides what is too much: it answers 413 or 400.
   */
  importCards: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...flashcardKeys.all, "import-cards"],
      mutationFn: ({
        setId,
        cards,
        duplicatePolicy,
      }: {
        setId: string;
        cards: PersonalFlashcardInput[];
        duplicatePolicy: PersonalCardDuplicatePolicy;
      }) =>
        unwrap(
          api.POST("/api/flashcards/my-sets/{id}/cards/import", {
            params: { path: { id: setId } },
            body: { cards: cards.map(cardRequest), duplicatePolicy },
          }),
        ),
    }),
};
