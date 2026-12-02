import { ApolloServer } from "@apollo/server";
import { describe, expect, it, vi } from "vitest";
import { BackendClient } from "../../shared/http/backendClient.js";
import { SupportApi } from "./support.api.js";
import { supportResolvers } from "./support.resolvers.js";
import { typeDefs, resolvers } from "../../graphql/schema.js";
import { makeContext } from "../../test/makeContext.js";
describe("support tickets", () => {
  it("forwards pagination and status to the staff endpoint", async () => {
    const client = new BackendClient("http://backend.test", 1000);
    const get = vi.spyOn(client, "get").mockResolvedValue({ items: [] });
    await new SupportApi(client).queue({
      page: 2,
      size: 20,
      status: "IN_PROGRESS",
    });
    expect(get).toHaveBeenCalledWith(
      "/api/admin/support/tickets?page=2&size=20&status=IN_PROGRESS",
    );
  });
  it("encodes ticket identifiers and forwards concurrency version", async () => {
    const client = new BackendClient("http://backend.test", 1000);
    const put = vi.spyOn(client, "put").mockResolvedValue({});
    const body = { status: "RESOLVED" as const, response: "Fixed", version: 3 };
    await new SupportApi(client).handle("a/b", body);
    expect(put).toHaveBeenCalledWith("/api/admin/support/tickets/a%2Fb", body);
  });
  it("rejects missing authentication before calling the backend", () => {
    const mine = vi.fn();
    expect(() =>
      supportResolvers.Query.mySupportTickets(
        {},
        {},
        makeContext({ token: null, apis: { supportApi: { mine } } }),
      ),
    ).toThrow("Missing or invalid access token");
    expect(mine).not.toHaveBeenCalled();
  });
  it("wires the real schema and keeps optional screenshot and response nullable", async () => {
    const server = new ApolloServer({ typeDefs, resolvers });
    await server.start();
    try {
      const mine = vi.fn().mockResolvedValue({
        items: [
          {
            id: "t1",
            title: "Bug",
            status: "OPEN",
            imageUrl: null,
            response: null,
            version: 0,
          },
        ],
        page: 0,
        size: 20,
        totalItems: 1,
        totalPages: 1,
      });
      const result = await server.executeOperation(
        {
          query:
            "{ mySupportTickets { items { id title status imageUrl response version } } }",
        },
        { contextValue: makeContext({ apis: { supportApi: { mine } } }) },
      );
      expect(result.body.kind).toBe("single");
      if (result.body.kind !== "single")
        throw new Error("Expected single response");
      expect(result.body.singleResult.errors).toBeUndefined();
      expect(mine).toHaveBeenCalledWith({ page: 0, size: 20 });
      expect(result.body.singleResult.data?.mySupportTickets).toMatchObject({
        items: [{ imageUrl: null, response: null }],
      });
    } finally {
      await server.stop();
    }
  });
});
