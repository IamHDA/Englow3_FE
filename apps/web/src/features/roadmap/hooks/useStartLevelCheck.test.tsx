import { createQueryClient } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useStartLevelCheck } from "./useStartLevelCheck";

const mocks = vi.hoisted(() => ({
  push: vi.fn(),
  post: vi.fn(),
}));

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: mocks.push }) }));
vi.mock("@/lib/api/client", () => ({ api: { POST: mocks.post } }));
vi.mock("@/shared/hooks/useLanguage", () => ({
  useLanguage: () => ({ isVi: false }),
}));

/** The pair `api.POST` settles to, as the package's `unwrap` reads it. */
const started = (resumed: boolean) => ({
  data: { examAttemptId: "att-1", examId: "e-1", resumed },
  response: new Response(null, { status: 200 }),
});
const refused = (status: number, code: string) => ({
  error: { code },
  response: new Response(null, { status }),
});

let client = createQueryClient();
const wrapper = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={client}>{children}</QueryClientProvider>
);
const renderStart = () => renderHook(useStartLevelCheck, { wrapper });
const SKIP_SPEAKING = "/api/exam-attempts/{id}/sections/{sectionType}/skip";

/** Answers the start with `start` and the skip with `skip`: both are POSTs through the same client. */
function backend({
  start,
  skip = { data: {}, response: new Response(null, { status: 200 }) },
}: {
  start: unknown;
  skip?: unknown;
}) {
  mocks.post.mockImplementation(async (path: string) =>
    path === SKIP_SPEAKING ? skip : start,
  );
}
const skips = () =>
  mocks.post.mock.calls.filter(([path]) => path === SKIP_SPEAKING);

beforeEach(() => {
  mocks.push.mockReset();
  mocks.post.mockReset();
  client = createQueryClient();
});
afterEach(() => client.clear());

describe("useStartLevelCheck", () => {
  it("opens the section screen without skipping when Speaking is chosen", async () => {
    backend({ start: started(false) });
    const { result } = renderStart();

    await act(() => result.current.begin(true));

    expect(skips()).toHaveLength(0);
    expect(mocks.push).toHaveBeenCalledWith("/exams/sections/att-1");
  });

  it("skips the Speaking section right after starting when it is declined", async () => {
    backend({ start: started(false) });
    const { result } = renderStart();

    await act(() => result.current.begin(false));

    expect(skips()).toHaveLength(1);
    expect(skips()[0]?.[1].params.path).toEqual({
      id: "att-1",
      sectionType: "SPEAKING",
    });
    expect(mocks.push).toHaveBeenCalledWith("/exams/sections/att-1");
  });

  it("stays on the start screen with a message when a new attempt cannot be skipped", async () => {
    backend({
      start: started(false),
      skip: refused(409, "SECTION_NOT_SKIPPABLE"),
    });
    const { result } = renderStart();

    await act(() => result.current.begin(false));

    expect(mocks.push).not.toHaveBeenCalled();
    expect(result.current.errorMessage).toContain("can no longer be skipped");
  });

  it("carries on with an attempt that was already open when it can no longer be skipped", async () => {
    backend({
      start: started(true),
      skip: refused(409, "SECTION_NOT_SKIPPABLE"),
    });
    const { result } = renderStart();

    await act(() => result.current.begin(false));

    expect(mocks.push).toHaveBeenCalledWith("/exams/sections/att-1");
    expect(result.current.errorMessage).toBeNull();
  });

  it("does not skip or navigate when the level check cannot be started", async () => {
    mocks.post.mockRejectedValue(new Error("network"));
    const { result } = renderStart();

    await act(() => result.current.begin(false));

    expect(skips()).toHaveLength(0);
    expect(mocks.push).not.toHaveBeenCalled();
    expect(result.current.errorMessage).toBeTruthy();
  });

  it("says why the backend refused to start it, in words the learner can act on", async () => {
    mocks.post.mockResolvedValue(refused(404, "LEVEL_CHECK_PAPER_NOT_FOUND"));
    const { result } = renderStart();

    await act(() => result.current.begin(true));

    expect(mocks.push).not.toHaveBeenCalled();
    expect(result.current.errorMessage).toContain("not ready yet");
  });
});
