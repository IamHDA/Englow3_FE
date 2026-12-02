import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { RestError } from "@/shared/network/rest";

import { useStartLevelCheck } from "./useStartLevelCheck";

const mocks = vi.hoisted(() => ({
  push: vi.fn(),
  start: vi.fn(),
  rest: vi.fn(),
}));

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: mocks.push }) }));
vi.mock("@/lib/graphql/generated/hooks", () => ({
  useStartLevelCheckMutation: () => [mocks.start, { loading: false }],
}));
vi.mock("@/shared/hooks/useLanguage", () => ({
  useLanguage: () => ({ isVi: false }),
}));
vi.mock("@/shared/network/rest", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/shared/network/rest")>()),
  rest: mocks.rest,
}));

const started = (resumed: boolean) => ({
  data: { startLevelCheck: { examAttemptId: "att-1", examId: "e-1", resumed } },
});
const SKIP_SPEAKING = "/exam-attempts/att-1/sections/SPEAKING/skip";

beforeEach(() => {
  mocks.push.mockReset();
  mocks.start.mockReset();
  mocks.rest.mockReset().mockResolvedValue({});
});

describe("useStartLevelCheck", () => {
  it("opens the section screen without skipping when Speaking is chosen", async () => {
    mocks.start.mockResolvedValue(started(false));
    const { result } = renderHook(useStartLevelCheck);

    await act(() => result.current.begin(true));

    expect(mocks.rest).not.toHaveBeenCalled();
    expect(mocks.push).toHaveBeenCalledWith("/exams/sections/att-1");
  });

  it("skips the Speaking section right after starting when it is declined", async () => {
    mocks.start.mockResolvedValue(started(false));
    const { result } = renderHook(useStartLevelCheck);

    await act(() => result.current.begin(false));

    expect(mocks.rest).toHaveBeenCalledWith(SKIP_SPEAKING, { method: "POST" });
    expect(mocks.push).toHaveBeenCalledWith("/exams/sections/att-1");
  });

  it("stays on the start screen with a message when a new attempt cannot be skipped", async () => {
    mocks.start.mockResolvedValue(started(false));
    mocks.rest.mockRejectedValue(new RestError("SECTION_NOT_SKIPPABLE", 409));
    const { result } = renderHook(useStartLevelCheck);

    await act(() => result.current.begin(false));

    expect(mocks.push).not.toHaveBeenCalled();
    expect(result.current.errorMessage).toContain("can no longer be skipped");
  });

  it("carries on with an attempt that was already open when it can no longer be skipped", async () => {
    mocks.start.mockResolvedValue(started(true));
    mocks.rest.mockRejectedValue(new RestError("SECTION_NOT_SKIPPABLE", 409));
    const { result } = renderHook(useStartLevelCheck);

    await act(() => result.current.begin(false));

    expect(mocks.push).toHaveBeenCalledWith("/exams/sections/att-1");
    expect(result.current.errorMessage).toBeNull();
  });

  it("does not skip or navigate when the level check cannot be started", async () => {
    mocks.start.mockRejectedValue(new Error("network"));
    const { result } = renderHook(useStartLevelCheck);

    await act(() => result.current.begin(false));

    expect(mocks.rest).not.toHaveBeenCalled();
    expect(mocks.push).not.toHaveBeenCalled();
    expect(result.current.errorMessage).toBeTruthy();
  });
});
