import { QueryClient, type MutationOptions } from "@tanstack/react-query";
import { describe, expect, it, vi } from "vitest";

import { createApiClient } from "./client";
import { ApiError } from "./error";
import {
  SupportTicketStatus,
  supportKeys,
  supportMutations,
  supportQueries,
} from "./support";

function setup(respond: () => Response = () => Response.json({ ok: true })) {
  const fetchMock = vi.fn<(request: Request) => Promise<Response>>(async () =>
    respond(),
  );
  const api = createApiClient({ baseUrl: "http://api.test", fetch: fetchMock });
  const client = new QueryClient();
  const sent = (call = 0) => {
    const request = fetchMock.mock.calls[call]?.[0];
    if (!request) throw new Error(`no request #${call}`);
    return request;
  };
  const params = (call = 0) =>
    Object.fromEntries(new URL(sent(call).url).searchParams);
  const pathname = (call = 0) => new URL(sent(call).url).pathname;
  const body = async (call = 0) => JSON.parse(await sent(call).clone().text());
  return { api, client, sent, params, pathname, body };
}

type Context = ReturnType<typeof setup>;

/** Runs a mutation the way `useMutation` would, without React. */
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

describe("supportQueries.mine", () => {
  it("reads the sender's own reports, the first 20 by default", async () => {
    const context = setup(() => Response.json(PAGE));

    await expect(
      context.client.fetchQuery(supportQueries.mine(context.api)),
    ).resolves.toEqual(PAGE);

    expect(context.sent().method).toBe("GET");
    expect(context.pathname()).toBe("/api/support/tickets");
    expect(context.params()).toEqual({ page: "0", size: "20" });
  });

  it("caps a page at 50 as the BFF did", async () => {
    const context = setup(() => Response.json(PAGE));

    await context.client.fetchQuery(
      supportQueries.mine(context.api, { page: 2, size: 500 }),
    );

    expect(context.params()).toEqual({ page: "2", size: "50" });
  });

  it("keys a read by what is sent, so a default and an explicit default are one read", () => {
    expect(supportKeys.mine()).toEqual(supportKeys.mine({ page: 0, size: 20 }));
    expect(supportKeys.mine({ page: 1 })).not.toEqual(supportKeys.mine());
    expect(supportKeys.mine().slice(0, 2)).toEqual(supportKeys.mines());
  });
});

describe("supportQueries.queue", () => {
  it("reads the staff queue from the admin resource, at every status", async () => {
    const context = setup(() => Response.json(PAGE));

    await context.client.fetchQuery(
      supportQueries.queue(context.api, { status: null }),
    );

    expect(context.pathname()).toBe("/api/admin/support/tickets");
    expect(context.params()).toEqual({ page: "0", size: "20" });
  });

  it("narrows the queue to a status", async () => {
    const context = setup(() => Response.json(PAGE));

    await context.client.fetchQuery(
      supportQueries.queue(context.api, {
        status: SupportTicketStatus.IN_PROGRESS,
        page: 1,
      }),
    );

    expect(context.params()).toEqual({
      status: "IN_PROGRESS",
      page: "1",
      size: "20",
    });
  });

  it("keeps the learner's reports and the queue under different keys", () => {
    expect(supportKeys.queue()).not.toEqual(supportKeys.mine());
    expect(supportKeys.queue().slice(0, 2)).toEqual(supportKeys.queues());
  });

  it("fails as a refusal the screen can tell apart when the account is not staff", async () => {
    const context = setup(() =>
      Response.json({ code: "ACCESS_DENIED" }, { status: 403 }),
    );

    const failure = await context.client
      .fetchQuery(supportQueries.queue(context.api))
      .catch((error: unknown) => error);

    expect(failure).toBeInstanceOf(ApiError);
    expect(failure).toMatchObject({ kind: "FORBIDDEN", status: 403 });
  });
});

describe("supportMutations", () => {
  it("sends a report without a screenshot, leaving imageId out", async () => {
    const context = setup(() => Response.json({ id: ID }));

    await run(context, supportMutations.create(context.api), {
      title: "Bug",
      description: "Steps",
    });

    expect(context.sent().method).toBe("POST");
    expect(context.pathname()).toBe("/api/support/tickets");
    expect(await context.body()).toEqual({
      title: "Bug",
      description: "Steps",
    });
  });

  it("sends a report with the screenshot that was uploaded for it", async () => {
    const context = setup(() => Response.json({ id: ID }));

    await run(context, supportMutations.create(context.api), {
      title: "Bug",
      description: "Steps",
      imageId: ID,
    });

    expect(await context.body()).toEqual({
      title: "Bug",
      description: "Steps",
      imageId: ID,
    });
  });

  it("asks where to put a screenshot", async () => {
    const context = setup(() =>
      Response.json({
        imageId: ID,
        uploadUrl: "https://s.test/u",
        contentType: "image/png",
      }),
    );

    await expect(
      run(context, supportMutations.startImageUpload(context.api), {
        contentType: "image/png",
        contentLength: 1024,
      }),
    ).resolves.toMatchObject({ imageId: ID });

    expect(context.pathname()).toBe("/api/support/tickets/image-uploads");
    expect(await context.body()).toEqual({
      contentType: "image/png",
      contentLength: 1024,
    });
  });

  it("answers a report with the status, the answer and the version that was read", async () => {
    const context = setup(() => Response.json({ id: ID }));

    await run(context, supportMutations.handle(context.api), {
      id: ID,
      status: SupportTicketStatus.RESOLVED,
      response: "Fixed",
      version: 3,
    });

    expect(context.sent().method).toBe("PUT");
    expect(context.pathname()).toBe(`/api/admin/support/tickets/${ID}`);
    expect(await context.body()).toEqual({
      status: "RESOLVED",
      response: "Fixed",
      version: 3,
    });
  });

  it("leaves a missing answer out rather than sending null", async () => {
    const context = setup(() => Response.json({ id: ID }));

    await run(context, supportMutations.handle(context.api), {
      id: ID,
      status: SupportTicketStatus.CLOSED,
      response: null,
      version: 1,
    });

    expect(await context.body()).toEqual({ status: "CLOSED", version: 1 });
  });

  it("surfaces a change made by someone else as a conflict with the backend's code", async () => {
    const context = setup(() =>
      Response.json({ code: "SUPPORT_TICKET_CHANGED" }, { status: 409 }),
    );

    const failure = await run(context, supportMutations.handle(context.api), {
      id: ID,
      status: SupportTicketStatus.OPEN,
      version: 1,
    }).catch((error: unknown) => error);

    expect(failure).toBeInstanceOf(ApiError);
    expect(failure).toMatchObject({
      kind: "CONFLICT",
      code: "SUPPORT_TICKET_CHANGED",
    });
  });
});
