import { mutationOptions, queryOptions } from "@tanstack/react-query";

import { unwrap, type ApiClient } from "./client";
import type { components } from "./generated/backend";

type Schemas = components["schemas"];

/**
 * How the viewer stands with one account. Only `NONE` offers "add friend"; the
 * last two offer nothing. Spelled out here because the backend sends it as a
 * plain string.
 */
export type RelationshipStatus =
  | "NONE"
  | "FRIENDS"
  | "REQUEST_SENT"
  | "REQUEST_RECEIVED"
  | "SELF"
  | "NOT_APPLICABLE";
export type FriendRequestStatus = "PENDING" | "ACCEPTED";

export type Friend =
  Schemas["com.englow3.friendship.dto.response.FriendResponse"];
export type FriendPage =
  Schemas["com.englow3.shared.page.PageResponseCom.englow3.friendship.dto.response.FriendResponse"];
export type FriendRequest =
  Schemas["com.englow3.friendship.dto.response.FriendRequestResponse"];
export type FriendRequestPage =
  Schemas["com.englow3.shared.page.PageResponseCom.englow3.friendship.dto.response.FriendRequestResponse"];
/** A learner a search found, with how the viewer stands with them. `requestId` is set only for `REQUEST_RECEIVED`. */
export type LearnerSearchResult = Omit<
  Schemas["com.englow3.friendship.dto.response.LearnerSearchResponse"],
  "relationship"
> & {
  relationship: RelationshipStatus;
};
export type LearnerSearchPage = Omit<
  Schemas["com.englow3.shared.page.PageResponseCom.englow3.friendship.dto.response.LearnerSearchResponse"],
  "items"
> & { items: LearnerSearchResult[] };
/** What a request became when it was sent or accepted. */
export type FriendRequestOutcome = Omit<
  Schemas["com.englow3.friendship.dto.response.FriendRequestOutcomeResponse"],
  "status"
> & { status: FriendRequestStatus };

/**
 * How the viewer stands with one account. `requestId` is set only for
 * `REQUEST_RECEIVED`: the id to accept or decline.
 */
export type Relationship = {
  userId: string;
  status: RelationshipStatus;
  requestId: string | null;
};

/** What an account's wall shows of it. `staff` marks a STAFF or ADMIN account, which has a wall but no friend actions. */
export type WallProfile =
  Schemas["com.englow3.friendship.dto.response.WallProfileResponse"];

/**
 * The wall of one account: how the viewer stands with it, how many friends it
 * has and its profile, in one read (see `friendshipQueries.wall`). An id that
 * names no account fails the whole wall with `USER_NOT_FOUND`.
 */
export type Wall = Omit<
  Schemas["com.englow3.friendship.dto.response.UserWallResponse"],
  "relationship"
> & {
  relationship: Relationship;
  /** `null` where the relationship is `NOT_APPLICABLE` (staff, who have no friends to count). */
  friendCount: number | null;
};

export type PageParams = { page?: number | null; size?: number | null };
export type SearchLearnersParams = PageParams & { q: string };

/** Pages the lists show when a screen does not say. */
const DEFAULT_PAGE_SIZE = 20;
/** The backend's own cap on these lists, enforced here as the BFF did. */
const MAX_PAGE_SIZE = 50;

/** The page as it is asked for: the defaults filled in and the size capped. Requests and cache keys are built from it. */
function pageOf({ page, size }: PageParams) {
  return {
    page: page ?? 0,
    size: Math.min(size ?? DEFAULT_PAGE_SIZE, MAX_PAGE_SIZE),
  };
}

/**
 * The backend calls the field `relationship`; here the type is called
 * `Relationship`, so it is `status`, as the GraphQL schema named it. Every
 * read that returns a `Relationship` goes through this, so a rule that reads
 * `.status` can never be reading a field the REST body does not have.
 */
function toRelationship(
  response: Schemas["com.englow3.friendship.dto.response.RelationshipResponse"],
): Relationship {
  return {
    userId: response.userId,
    status: response.relationship as RelationshipStatus,
    requestId: response.requestId ?? null,
  };
}

function readRelationship(
  api: ApiClient,
  userId: string,
  signal?: AbortSignal,
): Promise<Relationship> {
  return unwrap(
    api.GET("/api/friends/relationships/{userId}", {
      params: { path: { userId } },
      signal,
    }),
  ).then(toRelationship);
}

async function readWall(
  api: ApiClient,
  userId: string,
  signal: AbortSignal,
): Promise<Wall> {
  const wall = await unwrap(
    api.GET("/api/friends/users/{userId}/wall", {
      params: { path: { userId } },
      signal,
    }),
  );
  return { ...wall, relationship: toRelationship(wall.relationship) };
}

/**
 * Query keys, shared by the web app and the phone. Everything starts with
 * `all`, so one call refreshes every screen that shows who stands where with
 * whom - which is what a friendship change needs.
 */
export const friendshipKeys = {
  all: ["friendship"] as const,
  friends: (params: PageParams = {}) =>
    [...friendshipKeys.all, "friends", pageOf(params)] as const,
  incomingRequests: (params: PageParams = {}) =>
    [...friendshipKeys.all, "incoming-requests", pageOf(params)] as const,
  outgoingRequests: (params: PageParams = {}) =>
    [...friendshipKeys.all, "outgoing-requests", pageOf(params)] as const,
  incomingRequestCount: () =>
    [...friendshipKeys.all, "incoming-request-count"] as const,
  searchLearners: (params: SearchLearnersParams) =>
    [
      ...friendshipKeys.all,
      "search-learners",
      { q: params.q, ...pageOf(params) },
    ] as const,
  relationship: (userId: string) =>
    [...friendshipKeys.all, "relationship", userId] as const,
  wall: (userId: string) => [...friendshipKeys.all, "wall", userId] as const,
};

export const friendshipQueries = {
  /** The viewer's friends, a page at a time. */
  friends: (api: ApiClient, params: PageParams = {}) =>
    queryOptions({
      queryKey: friendshipKeys.friends(params),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/friends", {
            params: { query: pageOf(params) },
            signal,
          }),
        ),
    }),

  /** The requests other learners sent the viewer. */
  incomingRequests: (api: ApiClient, params: PageParams = {}) =>
    queryOptions({
      queryKey: friendshipKeys.incomingRequests(params),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/friends/requests/incoming", {
            params: { query: pageOf(params) },
            signal,
          }),
        ),
    }),

  /** The requests the viewer sent that nobody has answered. */
  outgoingRequests: (api: ApiClient, params: PageParams = {}) =>
    queryOptions({
      queryKey: friendshipKeys.outgoingRequests(params),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/friends/requests/outgoing", {
            params: { query: pageOf(params) },
            signal,
          }),
        ),
    }),

  /** How many requests wait for the viewer. */
  incomingRequestCount: (api: ApiClient) =>
    queryOptions({
      queryKey: friendshipKeys.incomingRequestCount(),
      queryFn: async ({ signal }) =>
        (
          await unwrap(
            api.GET("/api/friends/requests/incoming/count", { signal }),
          )
        ).count,
    }),

  /**
   * Learners by display name. `q` goes as typed: the backend trims it and owns
   * the minimum length, refusing a short one with `SEARCH_TERM_TOO_SHORT`.
   */
  searchLearners: (api: ApiClient, params: SearchLearnersParams) =>
    queryOptions({
      queryKey: friendshipKeys.searchLearners(params),
      queryFn: async ({ signal }) =>
        (await unwrap(
          api.GET("/api/friends/search", {
            params: { query: { q: params.q, ...pageOf(params) } },
            signal,
          }),
        )) as LearnerSearchPage,
    }),

  /** How the viewer stands with one account. */
  relationship: (api: ApiClient, userId: string) =>
    queryOptions({
      queryKey: friendshipKeys.relationship(userId),
      queryFn: ({ signal }) => readRelationship(api, userId, signal),
    }),

  /**
   * The wall of one account, minus its posts (which the blog module owns):
   * relationship, friend count and profile in one read; see `Wall`. Fails with
   * `USER_NOT_FOUND` for an id that names no account.
   */
  wall: (api: ApiClient, userId: string) =>
    queryOptions({
      queryKey: friendshipKeys.wall(userId),
      queryFn: ({ signal }) => readWall(api, userId, signal),
    }),
};

/**
 * None of them invalidates anything: a screen that changes who stands where
 * with whom refreshes `friendshipKeys.all` itself, as the GraphQL screens
 * refetched the queries that showed it.
 */
export const friendshipMutations = {
  /** Refused with `FRIEND_REQUEST_LIMIT`, `FRIEND_LIMIT` or `FRIEND_REQUEST_NOT_ALLOWED`. */
  sendRequest: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...friendshipKeys.all, "send-request"],
      mutationFn: async ({ addresseeId }: { addresseeId: string }) =>
        (await unwrap(
          api.POST("/api/friends/requests", { body: { addresseeId } }),
        )) as FriendRequestOutcome,
    }),

  acceptRequest: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...friendshipKeys.all, "accept-request"],
      mutationFn: async ({ requestId }: { requestId: string }) =>
        (await unwrap(
          api.POST("/api/friends/requests/{requestId}/accept", {
            params: { path: { requestId } },
          }),
        )) as FriendRequestOutcome,
    }),

  /**
   * Declines a request sent to the viewer, or cancels one the viewer sent:
   * the backend does not tell the two apart. Answers with no content.
   */
  withdrawRequest: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...friendshipKeys.all, "withdraw-request"],
      mutationFn: ({ requestId }: { requestId: string }) =>
        unwrap(
          api.DELETE("/api/friends/requests/{requestId}", {
            params: { path: { requestId } },
          }),
        ),
    }),

  /** Answers with no content. */
  unfriend: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...friendshipKeys.all, "unfriend"],
      mutationFn: ({ userId }: { userId: string }) =>
        unwrap(
          api.DELETE("/api/friends/{userId}", {
            params: { path: { userId } },
          }),
        ),
    }),
};
