import { ApiError, createQueryClient, userKeys } from "@englow3/api";
import {
  QueryObserver,
  type QueryClient,
  type QueryKey,
} from "@tanstack/react-query";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { isServiceFailure, refetchAfterRecovery } from "./refetchAfterRecovery";

describe("isServiceFailure", () => {
  it.each([500, 501, 502, 503, 504])("is true for a %i", (status) => {
    expect(isServiceFailure(new ApiError({ status }))).toBe(true);
  });

  it.each([400, 401, 403, 404, 409, 422, 429])(
    "is false for a %i, which is an answer",
    (status) => {
      expect(isServiceFailure(new ApiError({ status }))).toBe(false);
    },
  );

  it("is true for a request that never got an answer", () => {
    expect(isServiceFailure(new TypeError("Failed to fetch"))).toBe(true);
    expect(
      isServiceFailure(new DOMException("Timed out", "TimeoutError")),
    ).toBe(true);
    expect(isServiceFailure(new DOMException("Aborted", "AbortError"))).toBe(
      true,
    );
  });
});

describe("refetchAfterRecovery", () => {
  let client: QueryClient;
  const watching: Array<() => void> = [];

  /** A query that has settled to `outcome`, watched by a screen unless `observed` is false. */
  async function settle(
    key: QueryKey,
    outcome: unknown,
    { observed = true, enabled = true } = {},
  ) {
    const calls = vi.fn(async () => {
      if (outcome instanceof Error || outcome instanceof DOMException)
        throw outcome;
      return outcome;
    });
    const observer = new QueryObserver(client, {
      queryKey: key,
      queryFn: calls,
      enabled,
    });
    if (observed) watching.push(observer.subscribe(() => {}));
    if (enabled) await observer.refetch().catch(() => {});
    if (!observed)
      await client
        .fetchQuery({ queryKey: key, queryFn: calls })
        .catch(() => {});
    calls.mockClear();
    return calls;
  }

  beforeEach(() => {
    client = createQueryClient();
  });

  afterEach(() => {
    watching.splice(0).forEach((stop) => stop());
    client.clear();
  });

  it.each([
    [
      "a 503 from the proxy",
      new ApiError({ status: 503, code: "BACKEND_UNAVAILABLE" }),
    ],
    ["a 502", new ApiError({ status: 502 })],
    ["a 500", new ApiError({ status: 500 })],
    ["a network failure", new TypeError("Failed to fetch")],
    ["a timeout", new DOMException("Timed out", "TimeoutError")],
  ])(
    "asks again for an on-screen query that failed with %s",
    async (_, error) => {
      const calls = await settle(["exam", "list"], error);

      await refetchAfterRecovery(client);

      expect(calls).toHaveBeenCalledOnce();
    },
  );

  it.each([400, 401, 403, 404, 409, 429])(
    "leaves a query that failed with a %i alone",
    async (status) => {
      const calls = await settle(["exam", "list"], new ApiError({ status }));

      await refetchAfterRecovery(client);

      expect(calls).not.toHaveBeenCalled();
    },
  );

  it("leaves a healthy query alone", async () => {
    const calls = await settle(["exam", "list"], { items: [] });

    await refetchAfterRecovery(client);

    expect(calls).not.toHaveBeenCalled();
  });

  it("leaves a failed query that nothing is watching alone", async () => {
    const calls = await settle(
      ["exam", "list"],
      new ApiError({ status: 503 }),
      {
        observed: false,
      },
    );

    await refetchAfterRecovery(client);

    expect(calls).not.toHaveBeenCalled();
  });

  it("leaves a disabled query alone", async () => {
    const calls = await settle(
      ["exam", "list"],
      new ApiError({ status: 503 }),
      {
        enabled: false,
      },
    );

    await refetchAfterRecovery(client);

    expect(calls).not.toHaveBeenCalled();
  });

  it("leaves the profile to AccountProvider, however it failed", async () => {
    const calls = await settle(userKeys.me(), new ApiError({ status: 503 }));

    await refetchAfterRecovery(client);

    expect(calls).not.toHaveBeenCalled();
  });

  it("asks again for each failed query and only those", async () => {
    const down = await settle(
      ["flashcard", "sets"],
      new ApiError({ status: 503 }),
    );
    const offline = await settle(
      ["blog", "posts"],
      new TypeError("Failed to fetch"),
    );
    const refused = await settle(
      ["exam", "mine"],
      new ApiError({ status: 403 }),
    );
    const fine = await settle(["roadmap"], { stages: [] });

    await refetchAfterRecovery(client);

    expect(down).toHaveBeenCalledOnce();
    expect(offline).toHaveBeenCalledOnce();
    expect(refused).not.toHaveBeenCalled();
    expect(fine).not.toHaveBeenCalled();
  });

  it("shows the data once the query answers, and never replays a mutation", async () => {
    let up = false;
    const queryFn = vi.fn(async () => {
      if (!up) throw new ApiError({ status: 503 });
      return "back";
    });
    const observer = new QueryObserver(client, {
      queryKey: ["exam", "list"],
      queryFn,
    });
    watching.push(observer.subscribe(() => {}));
    await observer.refetch().catch(() => {});
    expect(observer.getCurrentResult().status).toBe("error");
    const mutate = vi.fn(async () => {
      throw new ApiError({ status: 503 });
    });
    await client
      .getMutationCache()
      .build(client, { mutationFn: mutate })
      .execute(undefined)
      .catch(() => {});

    up = true;
    await refetchAfterRecovery(client);

    expect(observer.getCurrentResult().data).toBe("back");
    expect(observer.getCurrentResult().status).toBe("success");
    expect(mutate).toHaveBeenCalledOnce();
  });
});
