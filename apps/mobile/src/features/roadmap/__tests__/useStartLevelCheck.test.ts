import { createQueryClient } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook } from "@testing-library/react-native";
import { createElement, type ReactNode } from "react";

import { useStartLevelCheck } from "../useStartLevelCheck";

const mocks = {
  push: jest.fn(),
  post: jest.fn(),
};

jest.mock("expo-router", () => ({
  router: { push: (...args: unknown[]) => mocks.push(...args) },
}));
jest.mock("@/lib/api/client", () => ({
  api: { POST: (...args: unknown[]) => mocks.post(...args) },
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
const skipped = () => ({
  data: undefined,
  response: new Response(null, { status: 204 }),
});
/** The start answers `start`; the skip, which goes to the exam's own endpoint, answers `skip`. */
function answers(start: unknown, skip: unknown = skipped()) {
  mocks.post.mockImplementation(async (path: string) =>
    path === SKIP_SPEAKING_PATH ? skip : start,
  );
}

let client = createQueryClient();
const wrapper = ({ children }: { children: ReactNode }) =>
  createElement(QueryClientProvider, { client }, children);
const renderStart = () => renderHook(() => useStartLevelCheck(), { wrapper });
const SKIP_SPEAKING_PATH =
  "/api/exam-attempts/{id}/sections/{sectionType}/skip";
const SITTING = {
  pathname: "/exams/sections/[attemptId]",
  params: { attemptId: "att-1" },
};

beforeEach(() => {
  mocks.push.mockReset();
  mocks.post.mockReset();
  client = createQueryClient();
});

// A finished mutation lingers in the cache on a five-minute timer, which would
// keep Jest from exiting.
afterEach(() => client.clear());

describe("useStartLevelCheck", () => {
  it("opens the section screen without skipping when Speaking is chosen", async () => {
    answers(started(false));
    const { result } = await renderStart();

    await act(async () => result.current.begin(true));

    expect(mocks.post).toHaveBeenCalledTimes(1);
    expect(mocks.post).not.toHaveBeenCalledWith(
      SKIP_SPEAKING_PATH,
      expect.anything(),
    );
    expect(mocks.push).toHaveBeenCalledWith(SITTING);
  });

  it("skips the Speaking section right after starting when it is declined", async () => {
    answers(started(false));
    const { result } = await renderStart();

    await act(async () => result.current.begin(false));

    expect(mocks.post).toHaveBeenCalledWith(
      SKIP_SPEAKING_PATH,
      expect.objectContaining({
        params: { path: { id: "att-1", sectionType: "SPEAKING" } },
      }),
    );
    expect(mocks.push).toHaveBeenCalledWith(SITTING);
  });

  it("stays on the start screen when a new attempt cannot be skipped", async () => {
    answers(started(false), refused(409, "SECTION_NOT_SKIPPABLE"));
    const { result } = await renderStart();

    await act(async () => result.current.begin(false));

    expect(mocks.push).not.toHaveBeenCalled();
    expect(result.current.error).toContain("Không bỏ qua được");
  });

  it("carries on with an attempt that was already open", async () => {
    answers(started(true), refused(409, "SECTION_NOT_SKIPPABLE"));
    const { result } = await renderStart();

    await act(async () => result.current.begin(false));

    expect(mocks.push).toHaveBeenCalledWith(SITTING);
    expect(result.current.error).toBeNull();
  });

  it("says why the backend refused to start it", async () => {
    mocks.post.mockResolvedValue(refused(404, "LEVEL_CHECK_PAPER_NOT_FOUND"));
    const { result } = await renderStart();

    await act(async () => result.current.begin(true));

    expect(mocks.push).not.toHaveBeenCalled();
    expect(result.current.error).toContain("chưa sẵn sàng");
  });
});
