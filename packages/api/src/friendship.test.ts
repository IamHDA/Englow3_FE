import { QueryClient, type MutationOptions } from "@tanstack/react-query";
import { describe, expect, it, vi } from "vitest";

import { createApiClient } from "./client";
import {
  friendshipKeys,
  friendshipMutations,
  friendshipQueries,
} from "./friendship";

type Responder = (request: Request) => Response | Promise<Response>;

function setup(respond: Responder = () => Response.json({ ok: true })) {
  const fetchMock = vi.fn<(request: Request) => Promise<Response>>(
    async (request) => respond(request),
  );
  const api = createApiClient({ baseUrl: "http://api.test", fetch: fetchMock });
  const client = new QueryClient();
  const sent = (call = 0) => {
    const request = fetchMock.mock.calls[call]?.[0];
    if (!request) throw new Error(`no request #${call}`);
    return request;
  };
  const paths = () =>
    fetchMock.mock.calls.map(([request]) => new URL(request.url).pathname);
  const params = (call = 0) =>
    Object.fromEntries(new URL(sent(call).url).searchParams);
  return { api, client, sent, paths, params };
}

/** Runs a mutation the way `useMutation` would, without React. */
function run<Data, Variables>(
  context: ReturnType<typeof setup>,
  options: MutationOptions<Data, Error, Variables>,
  variables: Variables,
) {
  return context.client
    .getMutationCache()
    .build(context.client, options)
    .execute(variables);
}

const refuse = (status: number, code?: string) =>
  Response.json(code ? { code } : {}, { status });

/** Each of the three paged lists, read the way a screen would. */
const LISTS: Array<
  [
    name: string,
    path: string,
    read: (
      context: ReturnType<typeof setup>,
      page?: { page?: number; size?: number },
    ) => Promise<unknown>,
  ]
> = [
  [
    "friends",
    "/api/friends",
    (context, page) =>
      context.client.fetchQuery(friendshipQueries.friends(context.api, page)),
  ],
  [
    "incoming requests",
    "/api/friends/requests/incoming",
    (context, page) =>
      context.client.fetchQuery(
        friendshipQueries.incomingRequests(context.api, page),
      ),
  ],
  [
    "outgoing requests",
    "/api/friends/requests/outgoing",
    (context, page) =>
      context.client.fetchQuery(
        friendshipQueries.outgoingRequests(context.api, page),
      ),
  ],
];

describe("the lists", () => {
  it.each(LISTS)(
    "ask for the first page of 20 when no page is given: %s",
    async (_, path, read) => {
      const context = setup();

      await read(context);

      expect(context.paths()).toEqual([path]);
      expect(context.params()).toEqual({ page: "0", size: "20" });
    },
  );

  it.each(LISTS)(
    "cap the page at the backend's 50 and keep a smaller one: %s",
    async (_, __, read) => {
      const context = setup();

      await read(context, { page: 2, size: 900 });
      await read(context, { page: 1, size: 5 });

      expect(context.params(0)).toEqual({ page: "2", size: "50" });
      expect(context.params(1)).toEqual({ page: "1", size: "5" });
    },
  );

  it("treats a page left to its defaults and one that asks for them as the same query", () => {
    expect(friendshipKeys.friends()).toEqual(
      friendshipKeys.friends({ page: null, size: 20 }),
    );
    expect(friendshipKeys.friends({ size: 80 })).toEqual(
      friendshipKeys.friends({ size: 50 }),
    );
  });

  it("keeps the lists under the one key that a friendship change refreshes", () => {
    for (const key of [
      friendshipKeys.friends(),
      friendshipKeys.incomingRequests(),
      friendshipKeys.outgoingRequests(),
      friendshipKeys.incomingRequestCount(),
      friendshipKeys.searchLearners({ q: "an" }),
      friendshipKeys.relationship("u1"),
      friendshipKeys.wall("u1"),
    ]) {
      expect(key.slice(0, friendshipKeys.all.length)).toEqual(
        friendshipKeys.all,
      );
    }
  });
});

describe("friendshipQueries.incomingRequestCount", () => {
  it("answers the number, not the body it came in", async () => {
    const context = setup(() => Response.json({ count: 3 }));

    await expect(
      context.client.fetchQuery(
        friendshipQueries.incomingRequestCount(context.api),
      ),
    ).resolves.toBe(3);

    expect(context.paths()).toEqual(["/api/friends/requests/incoming/count"]);
  });
});

describe("friendshipQueries.searchLearners", () => {
  it("sends the term as it was typed, with the page of 20 the BFF filled in", async () => {
    const context = setup(() =>
      Response.json({ items: [], page: 0, size: 20 }),
    );

    await context.client.fetchQuery(
      friendshipQueries.searchLearners(context.api, { q: "  An " }),
    );

    expect(context.paths()).toEqual(["/api/friends/search"]);
    expect(context.params()).toEqual({ q: "  An ", page: "0", size: "20" });
  });

  it("keeps a search of another page apart from the first", () => {
    expect(friendshipKeys.searchLearners({ q: "an", page: 1 })).not.toEqual(
      friendshipKeys.searchLearners({ q: "an" }),
    );
  });

  it("fails with SEARCH_TERM_TOO_SHORT for a term the backend refuses", async () => {
    const context = setup(() => refuse(400, "SEARCH_TERM_TOO_SHORT"));

    await expect(
      context.client.fetchQuery(
        friendshipQueries.searchLearners(context.api, { q: "a" }),
      ),
    ).rejects.toMatchObject({
      kind: "BAD_USER_INPUT",
      code: "SEARCH_TERM_TOO_SHORT",
    });
  });
});

describe("friendshipQueries.relationship", () => {
  it("calls the backend's `relationship` field `status`, and a missing request id `null`", async () => {
    const context = setup(() =>
      Response.json({ userId: "u2", relationship: "FRIENDS" }),
    );

    await expect(
      context.client.fetchQuery(
        friendshipQueries.relationship(context.api, "u2"),
      ),
    ).resolves.toEqual({ userId: "u2", status: "FRIENDS", requestId: null });

    expect(context.paths()).toEqual(["/api/friends/relationships/u2"]);
  });

  it("keeps the id of a request the viewer received", async () => {
    const context = setup(() =>
      Response.json({
        userId: "u2",
        relationship: "REQUEST_RECEIVED",
        requestId: "r9",
      }),
    );

    await expect(
      context.client.fetchQuery(
        friendshipQueries.relationship(context.api, "u2"),
      ),
    ).resolves.toEqual({
      userId: "u2",
      status: "REQUEST_RECEIVED",
      requestId: "r9",
    });
  });

  it("makes the id safe for the path", async () => {
    const context = setup(() =>
      Response.json({ userId: "a/b", relationship: "NONE" }),
    );

    await context.client.fetchQuery(
      friendshipQueries.relationship(context.api, "a/b"),
    );

    expect(context.sent().url).toBe(
      "http://api.test/api/friends/relationships/a%2Fb",
    );
  });
});

describe("friendshipQueries.wall", () => {
  const PROFILE = {
    userId: "u2",
    displayName: "An",
    avatarUrl: null,
    bannerUrl: null,
    staff: false,
    joinedAt: "2026-01-02T03:04:05Z",
  };

  /** The one read a wall is made of, answering as told. */
  function wallBackend(
    relationship: { relationship: string; requestId?: string | null },
    friendCount: number | null = 7,
  ) {
    return setup((request) =>
      new URL(request.url).pathname === "/api/friends/users/u2/wall"
        ? Response.json({
            userId: "u2",
            relationship: {
              userId: "u2",
              requestId: null,
              ...relationship,
            },
            friendCount,
            profile: PROFILE,
          })
        : new Response(null, { status: 500 }),
    );
  }

  it("reads the relationship, the friend count and the profile in one request", async () => {
    const context = wallBackend({ relationship: "FRIENDS" });

    await expect(
      context.client.fetchQuery(friendshipQueries.wall(context.api, "u2")),
    ).resolves.toEqual({
      userId: "u2",
      relationship: { userId: "u2", status: "FRIENDS", requestId: null },
      friendCount: 7,
      profile: PROFILE,
    });

    expect(context.paths()).toEqual(["/api/friends/users/u2/wall"]);
  });

  it("names the relationship's status as the Relationship type does, and keeps the request to answer", async () => {
    const context = wallBackend({
      relationship: "REQUEST_RECEIVED",
      requestId: "r1",
    });

    const wall = await context.client.fetchQuery(
      friendshipQueries.wall(context.api, "u2"),
    );

    expect(wall.relationship).toEqual({
      userId: "u2",
      status: "REQUEST_RECEIVED",
      requestId: "r1",
    });
  });

  it("passes on a wall that has no friend count", async () => {
    const context = wallBackend({ relationship: "NOT_APPLICABLE" }, null);

    await expect(
      context.client.fetchQuery(friendshipQueries.wall(context.api, "u2")),
    ).resolves.toMatchObject({
      relationship: { status: "NOT_APPLICABLE" },
      friendCount: null,
      profile: PROFILE,
    });

    expect(context.paths()).toEqual(["/api/friends/users/u2/wall"]);
  });

  it("makes the id safe for the path", async () => {
    const context = setup(() => refuse(404, "USER_NOT_FOUND"));

    await context.client
      .fetchQuery(friendshipQueries.wall(context.api, "a/b"))
      .catch(() => undefined);

    expect(context.sent().url).toBe(
      "http://api.test/api/friends/users/a%2Fb/wall",
    );
  });

  it("fails as a whole with USER_NOT_FOUND for an id that names no account", async () => {
    const context = setup(() => refuse(404, "USER_NOT_FOUND"));

    await expect(
      context.client.fetchQuery(friendshipQueries.wall(context.api, "u2")),
    ).rejects.toMatchObject({ kind: "NOT_FOUND", code: "USER_NOT_FOUND" });

    expect(context.paths()).toEqual(["/api/friends/users/u2/wall"]);
  });

  it("fails as a whole when the backend cannot answer", async () => {
    const context = setup(() => refuse(503));

    await expect(
      context.client.fetchQuery(friendshipQueries.wall(context.api, "u2")),
    ).rejects.toMatchObject({ kind: "BACKEND_UNAVAILABLE" });
  });
});

describe("friendshipMutations", () => {
  const OUTCOME = {
    requestId: "r1",
    userId: "u2",
    status: "PENDING",
    requestedAt: "2026-12-01T00:00:00Z",
    acceptedAt: null,
  };

  it("sends a request to the learner", async () => {
    const context = setup(() => Response.json(OUTCOME));

    await expect(
      run(context, friendshipMutations.sendRequest(context.api), {
        addresseeId: "u2",
      }),
    ).resolves.toEqual(OUTCOME);

    expect(context.sent().method).toBe("POST");
    expect(context.paths()).toEqual(["/api/friends/requests"]);
    expect(await context.sent().json()).toEqual({ addresseeId: "u2" });
  });

  it("accepts a request", async () => {
    const context = setup(() =>
      Response.json({ ...OUTCOME, status: "ACCEPTED" }),
    );

    await expect(
      run(context, friendshipMutations.acceptRequest(context.api), {
        requestId: "r1",
      }),
    ).resolves.toMatchObject({ status: "ACCEPTED" });

    expect(context.sent().method).toBe("POST");
    expect(context.paths()).toEqual(["/api/friends/requests/r1/accept"]);
  });

  it("withdraws a request and answers nothing", async () => {
    const context = setup(() => new Response(null, { status: 204 }));

    await expect(
      run(context, friendshipMutations.withdrawRequest(context.api), {
        requestId: "r1",
      }),
    ).resolves.toBeUndefined();

    expect(context.sent().method).toBe("DELETE");
    expect(context.paths()).toEqual(["/api/friends/requests/r1"]);
  });

  it("ends a friendship and answers nothing, with the id made safe for the path", async () => {
    const context = setup(() => new Response(null, { status: 204 }));

    await expect(
      run(context, friendshipMutations.unfriend(context.api), {
        userId: "a/b",
      }),
    ).resolves.toBeUndefined();

    expect(context.sent().method).toBe("DELETE");
    expect(context.sent().url).toBe("http://api.test/api/friends/a%2Fb");
  });

  it("fails with the backend's code when it refuses", async () => {
    const context = setup(() => refuse(429, "FRIEND_REQUEST_LIMIT"));

    await expect(
      run(context, friendshipMutations.sendRequest(context.api), {
        addresseeId: "u2",
      }),
    ).rejects.toMatchObject({
      kind: "TOO_MANY_REQUESTS",
      code: "FRIEND_REQUEST_LIMIT",
    });
  });
});
