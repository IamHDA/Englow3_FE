import { QueryClient, type MutationOptions } from "@tanstack/react-query";
import { describe, expect, it, vi } from "vitest";

import { createApiClient } from "./client";
import { ApiError } from "./error";
import { accountMutations, userKeys, userMutations, userQueries } from "./user";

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
  return { api, client, sent, paths };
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

const USER = { id: "u1", email: "a@b.c", role: "LEARNER" };
const STATE = { step: "COMPLETED", currentLevel: "B1" };
const notFound = (code?: string) =>
  Response.json(code ? { code } : {}, { status: 404 });

describe("userQueries.me", () => {
  it("reads the account and its onboarding state in one request", async () => {
    const context = setup(() =>
      Response.json({ user: USER, onboardingState: STATE }),
    );

    await expect(
      context.client.fetchQuery(userQueries.me(context.api)),
    ).resolves.toEqual({ ...USER, onboardingState: STATE });

    expect(context.paths()).toEqual(["/api/user/me/bootstrap"]);
  });

  it("answers `null` for an onboarding state the backend left out", async () => {
    const context = setup(() => Response.json({ user: USER }));

    await expect(
      context.client.fetchQuery(userQueries.me(context.api)),
    ).resolves.toEqual({ ...USER, onboardingState: null });
  });

  it.each([
    ["a 404 that is not USER_NOT_FOUND", () => notFound()],
    ["a 404 with another code", () => notFound("NO_SUCH_ROUTE")],
    ["a 405", () => new Response(null, { status: 405 })],
  ])(
    "falls back to the two reads it replaced on %s (a backend without bootstrap)",
    async (_, refuse) => {
      const context = setup((request) => {
        const { pathname } = new URL(request.url);
        if (pathname === "/api/user/me/bootstrap") return refuse();
        if (pathname === "/api/user/me") return Response.json(USER);
        return Response.json(STATE);
      });

      await expect(
        context.client.fetchQuery(userQueries.me(context.api)),
      ).resolves.toEqual({ ...USER, onboardingState: STATE });

      expect(context.paths().sort()).toEqual([
        "/api/onboarding/current-state",
        "/api/user/me",
        "/api/user/me/bootstrap",
      ]);
    },
  );

  it.each([
    ["a missing account", () => notFound("USER_NOT_FOUND"), 404],
    [
      "an expired token",
      () => Response.json({ code: "UNAUTHENTICATED" }, { status: 401 }),
      401,
    ],
    ["an outage", () => new Response(null, { status: 503 }), 503],
  ])("does not fall back on %s", async (_, refuse, status) => {
    const context = setup(refuse);

    const failure = await context.client
      .fetchQuery(userQueries.me(context.api))
      .catch((error: unknown) => error);

    expect(failure).toBeInstanceOf(ApiError);
    expect(failure).toMatchObject({ status });
    expect(context.paths()).toEqual(["/api/user/me/bootstrap"]);
  });
});

describe("other reads", () => {
  it("lists the avatar presets", async () => {
    const context = setup(() => Response.json([{ id: "a", url: "/a.png" }]));

    await expect(
      context.client.fetchQuery(userQueries.avatarPresets(context.api)),
    ).resolves.toEqual([{ id: "a", url: "/a.png" }]);

    expect(context.sent().url).toBe("http://api.test/api/user/avatar-presets");
  });

  it("reads whether the tour is finished", async () => {
    const context = setup(() => Response.json({ completed: true }));

    await expect(
      context.client.fetchQuery(userQueries.tourStatus(context.api)),
    ).resolves.toEqual({ completed: true });

    expect(context.sent().url).toBe("http://api.test/api/user/me/tour");
  });
});

describe("userQueries.adminUsers", () => {
  it("asks for the first page of 20 with an empty search, as the BFF did", async () => {
    const context = setup();

    await context.client.fetchQuery(userQueries.adminUsers(context.api));

    expect(
      Object.fromEntries(new URL(context.sent().url).searchParams),
    ).toEqual({ term: "", page: "0", size: "20" });
  });

  it("sends the term, the role and the page", async () => {
    const context = setup();

    await context.client.fetchQuery(
      userQueries.adminUsers(context.api, {
        term: "ann",
        role: "STAFF",
        page: 3,
      }),
    );

    expect(
      Object.fromEntries(new URL(context.sent().url).searchParams),
    ).toEqual({ term: "ann", role: "STAFF", page: "3", size: "20" });
  });

  it("leaves a role of null or empty out", async () => {
    const context = setup();

    await context.client.fetchQuery(
      userQueries.adminUsers(context.api, { role: null }),
    );

    expect(new URL(context.sent().url).searchParams.has("role")).toBe(false);
  });

  it("treats asking for a default explicitly as the same query", () => {
    expect(userKeys.adminUsers({})).toEqual(
      userKeys.adminUsers({ term: "", page: 0, role: null }),
    );
  });
});

describe("userMutations", () => {
  it("saves the profile as the form gave it, nulls included", async () => {
    const context = setup(() => Response.json(USER));

    await expect(
      run(context, userMutations.updateProfile(context.api), {
        fullName: "A B",
        displayName: "A",
        gender: null,
        birthDate: "2000-01-31",
      }),
    ).resolves.toEqual(USER);

    expect(context.sent().method).toBe("PUT");
    expect(context.sent().url).toBe("http://api.test/api/user/me/profile");
    await expect(context.sent().json()).resolves.toEqual({
      fullName: "A B",
      displayName: "A",
      gender: null,
      birthDate: "2000-01-31",
    });
  });

  it("wears a preset picture", async () => {
    const context = setup(() => Response.json(USER));

    await run(context, userMutations.chooseAvatar(context.api), {
      preset: "fox",
    });

    expect(context.sent().method).toBe("PUT");
    expect(context.sent().url).toBe(
      "http://api.test/api/user/me/profile/avatar",
    );
    await expect(context.sent().json()).resolves.toEqual({ preset: "fox" });
  });

  it("refuses a picture that is not a preset with the backend's code", async () => {
    const context = setup(() =>
      Response.json({ code: "AVATAR_PRESET_UNKNOWN" }, { status: 400 }),
    );

    await expect(
      run(context, userMutations.chooseAvatar(context.api), { preset: "x" }),
    ).rejects.toMatchObject({ code: "AVATAR_PRESET_UNKNOWN" });
  });

  it("finishes the tour", async () => {
    const context = setup(() => Response.json({ completed: true }));

    await expect(
      run(context, userMutations.completeTour(context.api), undefined),
    ).resolves.toEqual({ completed: true });

    expect(context.sent().method).toBe("PUT");
    expect(context.sent().url).toBe("http://api.test/api/user/me/tour");
  });

  it("changes a role, naming the role the administrator saw", async () => {
    const context = setup(() => Response.json({ id: "u1", role: "STAFF" }));

    await run(context, userMutations.changeRole(context.api), {
      id: "u1",
      expectedRole: "LEARNER",
      role: "STAFF",
    });

    expect(context.sent().method).toBe("PUT");
    expect(context.sent().url).toBe("http://api.test/api/admin/users/u1/role");
    await expect(context.sent().json()).resolves.toEqual({
      expectedRole: "LEARNER",
      role: "STAFF",
    });
  });
});

describe("accountMutations", () => {
  it("exports the data as a file's worth of text", async () => {
    const context = setup(
      () =>
        new Response('{"account":[]}', {
          headers: { "content-type": "application/json" },
        }),
    );

    const file = await run(
      context,
      accountMutations.exportFile(context.api),
      undefined,
    );

    expect(file).toBeInstanceOf(Blob);
    await expect(file.text()).resolves.toBe('{"account":[]}');
    expect(context.sent().method).toBe("GET");
    expect(context.sent().url).toBe("http://api.test/api/user/me/export");
  });

  it("exports the data as an object for a screen that writes the file itself", async () => {
    const context = setup(
      () =>
        new Response('{"account":[{"id":"mine"}]}', {
          headers: { "content-type": "application/json" },
        }),
    );

    await expect(
      run(context, accountMutations.exportData(context.api), undefined),
    ).resolves.toEqual({ account: [{ id: "mine" }] });
    expect(context.sent().url).toBe("http://api.test/api/user/me/export");
  });

  it("does not hold the export or the erasure in the cache once nothing watches them", () => {
    const api = setup().api;

    expect(accountMutations.exportFile(api).gcTime).toBe(0);
    expect(accountMutations.exportData(api).gcTime).toBe(0);
    expect(accountMutations.erase(api).gcTime).toBe(0);
  });

  it("sends only the trimmed confirmation email when erasing, and settles without content", async () => {
    const context = setup(() => new Response(null, { status: 204 }));

    await expect(
      run(context, accountMutations.erase(context.api), {
        confirmEmail: "  me@example.com ",
      }),
    ).resolves.toBeUndefined();

    expect(context.sent().method).toBe("POST");
    expect(context.sent().url).toBe("http://api.test/api/user/me/erase");
    await expect(context.sent().json()).resolves.toEqual({
      confirmEmail: "me@example.com",
    });
  });

  it("hands back the backend's refusal", async () => {
    const context = setup(() =>
      Response.json({ code: "ACCOUNT_AI_WORK_PENDING" }, { status: 409 }),
    );

    await expect(
      run(context, accountMutations.erase(context.api), {
        confirmEmail: "me@example.com",
      }),
    ).rejects.toMatchObject({
      status: 409,
      kind: "CONFLICT",
      code: "ACCOUNT_AI_WORK_PENDING",
    });
  });
});
