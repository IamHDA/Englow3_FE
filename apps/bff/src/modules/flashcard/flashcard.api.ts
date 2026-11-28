import type { QueryFlashcardSetsArgs } from "../../generated/graphql.js";
import type { BackendClient } from "../../shared/http/backendClient.js";
import { toQueryString } from "../../shared/http/queryParams.js";
import type {
  FlashcardResponse,
  FlashcardReviewResponse,
  FlashcardSetDetailResponse,
  FlashcardSetPageResponse,
  FlashcardStatsResponse,
  PersonalCardRequest,
  PersonalCardResponse,
  PersonalSetResponse,
  RateFlashcardRequest,
  SavePersonalSetRequest,
} from "./flashcard.types.js";

const FLASHCARD_BASE_PATH = "/api/flashcards";
const MY_SETS_PATH = FLASHCARD_BASE_PATH + "/my-sets";

export class FlashcardApi {
  constructor(private readonly client: BackendClient) {}

  catalogueInfo(): Promise<{ topics: string[]; totalDueCount: number }> {
    return this.client.get(FLASHCARD_BASE_PATH + "/sets/catalogue-info");
  }

  setSummary(
    id: string,
  ): Promise<import("./flashcard.types.js").FlashcardSetResponse> {
    return this.client.get(
      FLASHCARD_BASE_PATH + "/sets/" + encodeURIComponent(id) + "/summary",
    );
  }

  searchFlashcardSets(
    params: QueryFlashcardSetsArgs,
  ): Promise<FlashcardSetPageResponse> {
    const query = toQueryString({
      scope: params.scope ?? "CATALOGUE",
      topic: params.topic,
      title: params.title,
      sortBy: params.sortBy ?? "due",
      page: params.page ?? 0,
      size: params.size ?? 20,
    });

    return this.client.get(`${FLASHCARD_BASE_PATH}/sets?${query}`);
  }

  getFlashcardSet(
    id: string,
    page = 0,
    size = 30,
  ): Promise<FlashcardSetDetailResponse> {
    return this.client.get(
      FLASHCARD_BASE_PATH +
        "/sets/" +
        encodeURIComponent(id) +
        "?" +
        toQueryString({ page, size }),
    );
  }

  /** Due cards first, then unseen ones - the ordering is the backend's call, not ours. */
  getStudyQueue(id: string, limit: number): Promise<FlashcardResponse[]> {
    return this.client.get(
      `${FLASHCARD_BASE_PATH}/sets/${encodeURIComponent(id)}/study-queue?limit=${limit}`,
    );
  }

  rateFlashcard(
    id: string,
    body: RateFlashcardRequest,
  ): Promise<FlashcardReviewResponse> {
    return this.client.post(
      `${FLASHCARD_BASE_PATH}/${encodeURIComponent(id)}/reviews`,
      body,
    );
  }

  getFlashcardStats(periodDays: number): Promise<FlashcardStatsResponse> {
    return this.client.get(
      `${FLASHCARD_BASE_PATH}/stats?periodDays=${periodDays}`,
    );
  }

  getMySet(id: string): Promise<PersonalSetResponse> {
    return this.client.get(`${MY_SETS_PATH}/${encodeURIComponent(id)}`);
  }

  createMySet(body: SavePersonalSetRequest): Promise<PersonalSetResponse> {
    return this.client.post(MY_SETS_PATH, body);
  }

  updateMySet(
    id: string,
    body: SavePersonalSetRequest,
  ): Promise<PersonalSetResponse> {
    return this.client.put(`${MY_SETS_PATH}/${encodeURIComponent(id)}`, body);
  }

  deleteMySet(id: string): Promise<void> {
    return this.client.delete(`${MY_SETS_PATH}/${encodeURIComponent(id)}`);
  }

  addMyCard(
    setId: string,
    body: PersonalCardRequest,
  ): Promise<PersonalCardResponse> {
    return this.client.post(
      `${MY_SETS_PATH}/${encodeURIComponent(setId)}/cards`,
      body,
    );
  }

  updateMyCard(
    setId: string,
    cardId: string,
    body: PersonalCardRequest,
  ): Promise<PersonalCardResponse> {
    return this.client.put(
      `${MY_SETS_PATH}/${encodeURIComponent(setId)}/cards/${encodeURIComponent(cardId)}`,
      body,
    );
  }

  deleteMyCard(setId: string, cardId: string): Promise<void> {
    return this.client.delete(
      `${MY_SETS_PATH}/${encodeURIComponent(setId)}/cards/${encodeURIComponent(cardId)}`,
    );
  }
}
