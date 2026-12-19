import { ApiError, createQueryClient } from "@englow3/api";
import { QueryClientProvider, QueryObserver } from "@tanstack/react-query";
import { render } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const availability = vi.hoisted(() => ({
  recovered: undefined as (() => void) | undefined,
  unsubscribe: vi.fn(),
  unmount: vi.fn(),
}));

vi.mock("@/shared/network/serviceAvailability", () => ({
  onBackendRecovered: (listener: () => void) => {
    availability.recovered = listener;
    return availability.unsubscribe;
  },
  mountServiceChecks: () => availability.unmount,
}));

import { ServiceRecovery } from ".";

beforeEach(() => {
  availability.recovered = undefined;
  vi.clearAllMocks();
});

describe("ServiceRecovery", () => {
  it("reloads a screen that failed because the backend was down, once it is back", async () => {
    const client = createQueryClient();
    let up = false;
    const observer = new QueryObserver(client, {
      queryKey: ["exam", "list"],
      queryFn: async () => {
        if (!up) throw new ApiError({ status: 503 });
        return "back";
      },
    });
    const stop = observer.subscribe(() => {});
    await observer.refetch().catch(() => {});
    render(
      <QueryClientProvider client={client}>
        <ServiceRecovery />
      </QueryClientProvider>,
    );
    up = true;

    availability.recovered?.();

    await vi.waitFor(() =>
      expect(observer.getCurrentResult().data).toBe("back"),
    );
    stop();
  });

  it("stops listening and checking when it leaves", () => {
    const view = render(
      <QueryClientProvider client={createQueryClient()}>
        <ServiceRecovery />
      </QueryClientProvider>,
    );

    view.unmount();

    expect(availability.unsubscribe).toHaveBeenCalledOnce();
    expect(availability.unmount).toHaveBeenCalledOnce();
  });
});
