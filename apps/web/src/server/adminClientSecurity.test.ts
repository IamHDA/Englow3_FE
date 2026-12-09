import { createQueryClient, examQueries } from "@englow3/api";
import { afterEach, expect, it, vi } from "vitest";
import { createBrowserApi } from "@/lib/api/client";
import { refuseCrossSite } from "./csrf";

afterEach(() => vi.unstubAllGlobals());

it.each([["score conversions", examQueries.scoreConversions]] as const)(
  "allows the %s client through the web proxy security check",
  async (_name, query) => {
    const fetcher = vi.fn(async (request: Request) => {
      const refusal = refuseCrossSite(request);
      if (refusal) return refusal;
      return Response.json([]);
    });
    vi.stubGlobal("fetch", fetcher);
    const api = createBrowserApi("https://englow.test/api/backend");
    await expect(
      createQueryClient().fetchQuery(query(api)),
    ).resolves.toBeDefined();
    expect(fetcher).toHaveBeenCalledOnce();
  },
);
