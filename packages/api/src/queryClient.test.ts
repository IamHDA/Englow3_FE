import { onlineManager, QueryObserver } from "@tanstack/react-query";
import { afterEach, describe, expect, it, vi } from "vitest";

import { createQueryClient } from "./queryClient";

afterEach(() => {
  onlineManager.setOnline(true);
  vi.useRealTimers();
});

describe("createQueryClient", () => {
  it("asks the server once and reports the failure, with no retry", async () => {
    const client = createQueryClient();
    const queryFn = vi.fn().mockRejectedValue(new Error("down"));

    await expect(
      client.fetchQuery({ queryKey: ["a"], queryFn }),
    ).rejects.toThrow("down");

    expect(queryFn).toHaveBeenCalledOnce();
  });

  it("does not retry a failed mutation", async () => {
    const client = createQueryClient();
    const mutationFn = vi.fn().mockRejectedValue(new Error("down"));

    await expect(
      client
        .getMutationCache()
        .build(client, { mutationFn })
        .execute(undefined),
    ).rejects.toThrow("down");

    expect(mutationFn).toHaveBeenCalledOnce();
  });

  it("asks the server again when a screen mounts, showing the cached data meanwhile", async () => {
    const client = createQueryClient();
    const queryFn = vi.fn().mockResolvedValue("data");
    await client.fetchQuery({ queryKey: ["a"], queryFn });

    const observer = new QueryObserver(client, { queryKey: ["a"], queryFn });
    const unsubscribe = observer.subscribe(() => undefined);

    expect(observer.getCurrentResult()).toMatchObject({
      data: "data",
      isFetching: true,
    });
    await vi.waitFor(() => expect(queryFn).toHaveBeenCalledTimes(2));
    unsubscribe();
  });

  it("keeps cached data for the whole session, as Apollo's cache does", async () => {
    vi.useFakeTimers();
    const client = createQueryClient();
    await client.fetchQuery({ queryKey: ["a"], queryFn: () => "data" });

    vi.advanceTimersByTime(24 * 60 * 60 * 1000);

    expect(client.getQueryData(["a"])).toBe("data");
  });

  it("sends the request while the browser says it is offline", async () => {
    onlineManager.setOnline(false);
    const client = createQueryClient();

    await expect(
      client.fetchQuery({ queryKey: ["a"], queryFn: () => "data" }),
    ).resolves.toBe("data");
  });
});
