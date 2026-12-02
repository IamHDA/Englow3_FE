import { act, renderHook } from "@testing-library/react-native";

import { RestError } from "@/lib/rest";

import { useStartLevelCheck } from "../useStartLevelCheck";

const mocks = {
  push: jest.fn(),
  start: jest.fn(),
  rest: jest.fn(),
};

jest.mock("expo-router", () => ({
  router: { push: (...args: unknown[]) => mocks.push(...args) },
}));
jest.mock("@/lib/graphql/generated", () => ({
  ...jest.requireActual("@/lib/graphql/generated"),
  useStartLevelCheckMutation: () => [
    (...args: unknown[]) => mocks.start(...args),
    { loading: false },
  ],
}));
jest.mock("@/lib/rest", () => {
  class MockRestError extends Error {
    code: string;
    status: number;
    constructor(code: string, status: number) {
      super(code);
      this.code = code;
      this.status = status;
    }
  }
  return {
    RestError: MockRestError,
    rest: (...args: unknown[]) => mocks.rest(...args),
  };
});

const started = (resumed: boolean) => ({
  data: { startLevelCheck: { examAttemptId: "att-1", examId: "e-1", resumed } },
});
const SKIP_SPEAKING = "/exam-attempts/att-1/sections/SPEAKING/skip";
const SITTING = {
  pathname: "/exams/sections/[attemptId]",
  params: { attemptId: "att-1" },
};

beforeEach(() => {
  mocks.push.mockReset();
  mocks.start.mockReset();
  mocks.rest.mockReset().mockResolvedValue({});
});

describe("useStartLevelCheck", () => {
  it("opens the section screen without skipping when Speaking is chosen", async () => {
    mocks.start.mockResolvedValue(started(false));
    const { result } = await renderHook(() => useStartLevelCheck());

    await act(async () => result.current.begin(true));

    expect(mocks.rest).not.toHaveBeenCalled();
    expect(mocks.push).toHaveBeenCalledWith(SITTING);
  });

  it("skips the Speaking section right after starting when it is declined", async () => {
    mocks.start.mockResolvedValue(started(false));
    const { result } = await renderHook(() => useStartLevelCheck());

    await act(async () => result.current.begin(false));

    expect(mocks.rest).toHaveBeenCalledWith(SKIP_SPEAKING, { method: "POST" });
    expect(mocks.push).toHaveBeenCalledWith(SITTING);
  });

  it("stays on the start screen when a new attempt cannot be skipped", async () => {
    mocks.start.mockResolvedValue(started(false));
    mocks.rest.mockRejectedValue(new RestError("SECTION_NOT_SKIPPABLE", 409));
    const { result } = await renderHook(() => useStartLevelCheck());

    await act(async () => result.current.begin(false));

    expect(mocks.push).not.toHaveBeenCalled();
    expect(result.current.error).toContain("Không bỏ qua được");
  });

  it("carries on with an attempt that was already open", async () => {
    mocks.start.mockResolvedValue(started(true));
    mocks.rest.mockRejectedValue(new RestError("SECTION_NOT_SKIPPABLE", 409));
    const { result } = await renderHook(() => useStartLevelCheck());

    await act(async () => result.current.begin(false));

    expect(mocks.push).toHaveBeenCalledWith(SITTING);
    expect(result.current.error).toBeNull();
  });
});
