import { createQueryClient, userKeys } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react-native";
import { Pressable, Text } from "react-native";

import { AuthProvider, useAuth } from "../AuthProvider";

const mockGet = jest.fn();
const mockGetSession = jest.fn();
let signedOut: (() => void) | undefined;

jest.mock("@/lib/api/client", () => ({
  api: { GET: (...args: unknown[]) => mockGet(...args) },
}));
jest.mock("@/lib/session", () => ({ setUnauthenticatedHandler: jest.fn() }));
jest.mock("expo-linking", () => ({
  createURL: (path: string) => `englow3://${path}`,
  parse: () => ({ queryParams: {}, path: "" }),
  getInitialURL: async () => null,
  addEventListener: () => ({ remove: jest.fn() }),
}));
jest.mock("expo-web-browser", () => ({ maybeCompleteAuthSession: jest.fn() }));
jest.mock("@/lib/supabase", () => ({
  supabase: {
    auth: {
      getSession: () => mockGetSession(),
      onAuthStateChange: (
        listener: (event: string, session: unknown) => void,
      ) => {
        signedOut = () => listener("SIGNED_OUT", null);
        return { data: { subscription: { unsubscribe: jest.fn() } } };
      },
    },
  },
}));

/** The pair `api.GET` settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const USER = {
  id: "u1",
  email: "learner@example.com",
  role: "LEARNER",
  fullName: "Nguyen Van A",
  displayName: "vana",
  onboardingStep: "COMPLETED",
};
const STATE = { step: "COMPLETED", currentLevel: "B1" };

let client = createQueryClient();
let refetchFailure: unknown;

function Probe() {
  const { me, meLoading, meError, refetchMe } = useAuth();
  return (
    <>
      <Text testID="state">
        {meLoading
          ? "loading"
          : me
            ? `${me.displayName}:${me.onboardingStep}`
            : meError
              ? "failed"
              : "none"}
      </Text>
      <Text testID="level">{me?.onboardingState?.currentLevel ?? "-"}</Text>
      <Pressable
        testID="refetch"
        onPress={() => {
          refetchMe().catch((error: unknown) => {
            refetchFailure = error;
          });
        }}
      />
    </>
  );
}

async function renderProvider() {
  await render(
    <QueryClientProvider client={client}>
      <AuthProvider>
        <Probe />
      </AuthProvider>
    </QueryClientProvider>,
  );
}

beforeEach(() => {
  client = createQueryClient();
  refetchFailure = undefined;
  mockGet
    .mockReset()
    .mockImplementation(async () =>
      answer(200, { user: USER, onboardingState: STATE }),
    );
  mockGetSession
    .mockReset()
    .mockResolvedValue({ data: { session: { user: { id: "auth-1" } } } });
});
// A finished query lingers in the cache on a timer, which would keep Jest from
// exiting.
afterEach(() => client.clear());

describe("AuthProvider me", () => {
  it("reads the signed-in account and its goals in one request", async () => {
    await renderProvider();

    await waitFor(() =>
      expect(screen.getByTestId("state").props.children).toBe("vana:COMPLETED"),
    );
    expect(screen.getByTestId("level").props.children).toBe("B1");
    expect(mockGet).toHaveBeenCalledTimes(1);
    expect(mockGet).toHaveBeenCalledWith(
      "/api/user/me/bootstrap",
      expect.anything(),
    );
  });

  it("asks for nothing while nobody is signed in", async () => {
    mockGetSession.mockResolvedValue({ data: { session: null } });
    await renderProvider();

    await waitFor(() =>
      expect(screen.getByTestId("state").props.children).toBe("none"),
    );
    expect(mockGet).not.toHaveBeenCalled();
  });

  it("says the profile failed to load, without a profile", async () => {
    mockGet.mockImplementation(async () => answer(503));
    await renderProvider();

    await waitFor(() =>
      expect(screen.getByTestId("state").props.children).toBe("failed"),
    );
  });

  it("reads the profile again on request, and a failed read rejects", async () => {
    await renderProvider();
    await waitFor(() =>
      expect(screen.getByTestId("state").props.children).toBe("vana:COMPLETED"),
    );

    mockGet.mockImplementation(async () => answer(503));
    await fireEvent.press(screen.getByTestId("refetch"));

    await waitFor(() => expect(refetchFailure).toBeDefined());
    expect(mockGet).toHaveBeenCalledTimes(2);
  });

  it("drops the cached profile when the person signs out", async () => {
    await renderProvider();
    await waitFor(() =>
      expect(screen.getByTestId("state").props.children).toBe("vana:COMPLETED"),
    );

    await act(async () => signedOut?.());

    await waitFor(() =>
      expect(screen.getByTestId("state").props.children).toBe("none"),
    );
    expect(client.getQueryData(userKeys.me())).toBeUndefined();
  });
});
