import { QueryClient, type MutationOptions } from "@tanstack/react-query";
import { describe, expect, it, vi } from "vitest";

import { createApiClient } from "./client";
import {
  GradingStatus,
  gradingKeys,
  gradingMutations,
  gradingQueries,
} from "./grading";

function setup(
  respond: (request: Request) => Response | Promise<Response> = () =>
    Response.json({ ok: true }),
) {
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
  const body = async (call = 0) => sent(call).clone().json();
  return { api, client, sent, paths, params, body };
}

type Context = ReturnType<typeof setup>;

function run<Data, Variables>(
  context: Context,
  options: MutationOptions<Data, Error, Variables>,
  variables: Variables,
) {
  return context.client
    .getMutationCache()
    .build(context.client, options)
    .execute(variables);
}

const ID = "11111111-1111-4111-8111-111111111111";
const PAGE = { items: [], page: 0, size: 20, totalItems: 0, totalPages: 0 };

describe("the marking queue", () => {
  it("asks for the markings waiting for a person, first page of 20, when no status is said", async () => {
    const context = setup(() => Response.json(PAGE));

    await context.client.fetchQuery(gradingQueries.queue(context.api));

    expect(context.paths()).toEqual(["/api/admin/gradings"]);
    expect(context.params()).toEqual({
      status: "NEEDS_REVIEW",
      page: "0",
      size: "20",
    });
  });

  it("sends the status and page it is given and caps the page size at 100", async () => {
    const context = setup(() => Response.json(PAGE));

    await context.client.fetchQuery(
      gradingQueries.queue(context.api, {
        status: GradingStatus.COMPLETED,
        page: 4,
        size: 1000,
      }),
    );

    expect(context.params()).toEqual({
      status: "COMPLETED",
      page: "4",
      size: "100",
    });
  });

  it("sends the skill when one is chosen and leaves it out when none is", async () => {
    const context = setup(() => Response.json(PAGE));

    await context.client.fetchQuery(
      gradingQueries.queue(context.api, { skill: "SPEAKING" }),
    );
    expect(context.params()).toMatchObject({ skill: "SPEAKING" });

    context.client.clear();
    await context.client.fetchQuery(gradingQueries.queue(context.api));
    expect(context.params(1)).not.toHaveProperty("skill");
  });

  it("keeps Writing and Speaking pages apart in the cache", () => {
    expect(gradingKeys.queue({ skill: "WRITING" })).not.toEqual(
      gradingKeys.queue({ skill: "SPEAKING" }),
    );
  });

  it("keys a page by what is sent, under the prefix every page shares", () => {
    expect(gradingKeys.queue()).toEqual(
      gradingKeys.queue({ status: "NEEDS_REVIEW", page: 0, size: 20 }),
    );
    expect(gradingKeys.queue({ status: "FAILED" })).not.toEqual(
      gradingKeys.queue(),
    );
    expect(gradingKeys.queue({ page: 2 }).slice(0, 2)).toEqual(
      gradingKeys.queues(),
    );
  });

  it("reads the reviewers and one marking", async () => {
    const context = setup();

    await context.client.fetchQuery(gradingQueries.reviewers(context.api));
    await context.client.fetchQuery(gradingQueries.detail(context.api, ID));

    expect(context.paths()).toEqual([
      "/api/admin/gradings/reviewers",
      `/api/admin/gradings/${ID}`,
    ]);
  });
});

describe("handing a marking in", () => {
  const input = {
    revision: 3,
    note: "Checked the band",
    report: '{"summary":"ok"}',
    transcript: null,
  };

  it("sends a review against the revision it was made on, without a null transcript", async () => {
    const context = setup();

    await run(context, gradingMutations.review(context.api), {
      id: ID,
      ...input,
    });

    expect(context.sent().method).toBe("POST");
    expect(context.paths()).toEqual([`/api/admin/gradings/${ID}/review`]);
    expect(await context.body()).toEqual({
      revision: 3,
      note: "Checked the band",
      report: '{"summary":"ok"}',
    });
  });

  it("corrects a finished marking with the same body, at its own address", async () => {
    const context = setup();

    await run(context, gradingMutations.correct(context.api), {
      id: ID,
      ...input,
      transcript: "I went",
    });

    expect(context.paths()).toEqual([`/api/admin/gradings/${ID}/correct`]);
    expect((await context.body()).transcript).toBe("I went");
  });

  it("assigns a marking, naming who held it, and leaves that out when no one did", async () => {
    const context = setup();

    await run(context, gradingMutations.assign(context.api), {
      id: ID,
      revision: 1,
      expectedAssignee: null,
      reviewer: "r1",
      note: "mine",
    });
    await run(context, gradingMutations.assign(context.api), {
      id: ID,
      revision: 2,
      expectedAssignee: "r0",
      reviewer: "r1",
      note: "mine",
    });

    expect(context.paths()).toEqual([
      `/api/admin/gradings/${ID}/assign`,
      `/api/admin/gradings/${ID}/assign`,
    ]);
    expect(await context.body(0)).toEqual({
      revision: 1,
      reviewer: "r1",
      note: "mine",
    });
    expect((await context.body(1)).expectedAssignee).toBe("r0");
  });

  it("surfaces a change made meanwhile as the code the editor words", async () => {
    const context = setup(() =>
      Response.json({ code: "CONTENT_CHANGED" }, { status: 409 }),
    );

    await expect(
      run(context, gradingMutations.review(context.api), { id: ID, ...input }),
    ).rejects.toMatchObject({ kind: "CONFLICT", code: "CONTENT_CHANGED" });
  });
});
