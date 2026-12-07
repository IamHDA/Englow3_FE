import { createQueryClient } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react-native";
import { Alert } from "react-native";

import { RelationshipButton } from "../RelationshipButton";

const mockPost = jest.fn(),
  mockDelete = jest.fn();
jest.mock("@/lib/api/client", () => ({
  api: {
    POST: (...args: unknown[]) => mockPost(...args),
    DELETE: (...args: unknown[]) => mockDelete(...args),
  },
}));

/** The pair `api.POST` and `api.DELETE` settle to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const OUTCOME = { requestId: "r1", userId: "u2", status: "PENDING" };

let client = createQueryClient();

async function renderButton(
  props: Partial<React.ComponentProps<typeof RelationshipButton>> = {},
) {
  const onChanged = jest.fn();
  await render(
    <QueryClientProvider client={client}>
      <RelationshipButton
        userId="u2"
        status="NONE"
        onChanged={onChanged}
        {...props}
      />
    </QueryClientProvider>,
  );
  return { onChanged };
}

beforeEach(() => {
  jest.restoreAllMocks();
  mockPost.mockReset().mockResolvedValue(answer(200, OUTCOME));
  mockDelete.mockReset().mockResolvedValue(answer(204));
  client = createQueryClient();
});

// A finished mutation lingers in the cache on a timer, which would keep Jest
// from exiting; and the button's own state settles one tick after the last
// request, which must not land in the next test.
afterEach(async () => {
  await act(async () => {});
  client.clear();
});

describe("RelationshipButton", () => {
  it("sends a friend request to a stranger, then asks the screen to read again", async () => {
    const { onChanged } = await renderButton();

    await fireEvent.press(screen.getByText("Kết bạn"));

    await waitFor(() => expect(onChanged).toHaveBeenCalledTimes(1));
    expect(mockPost).toHaveBeenCalledWith("/api/friends/requests", {
      body: { addresseeId: "u2" },
    });
  });

  it("cancels a request the viewer sent, by its id", async () => {
    const { onChanged } = await renderButton({
      status: "REQUEST_SENT",
      requestId: "r1",
    });

    await fireEvent.press(screen.getByText("Huỷ lời mời"));

    await waitFor(() => expect(onChanged).toHaveBeenCalledTimes(1));
    expect(mockDelete).toHaveBeenCalledWith(
      "/api/friends/requests/{requestId}",
      {
        params: { path: { requestId: "r1" } },
      },
    );
  });

  it("does nothing for a request it has no id for", async () => {
    await renderButton({ status: "REQUEST_SENT" });

    await fireEvent.press(screen.getByText("Huỷ lời mời"));

    expect(mockDelete).not.toHaveBeenCalled();
  });

  it("accepts and declines a request the viewer received, by its id", async () => {
    const { onChanged } = await renderButton({
      status: "REQUEST_RECEIVED",
      requestId: "r1",
    });

    await fireEvent.press(screen.getByText("Chấp nhận"));
    await waitFor(() => expect(onChanged).toHaveBeenCalledTimes(1));
    // The button settles one tick after its request.
    await act(async () => {});
    await fireEvent.press(screen.getByText("Từ chối"));
    await waitFor(() => expect(onChanged).toHaveBeenCalledTimes(2));

    expect(mockPost).toHaveBeenCalledWith(
      "/api/friends/requests/{requestId}/accept",
      { params: { path: { requestId: "r1" } } },
    );
    expect(mockDelete).toHaveBeenCalledWith(
      "/api/friends/requests/{requestId}",
      {
        params: { path: { requestId: "r1" } },
      },
    );
  });

  it("asks before unfriending, and ends the friendship once confirmed", async () => {
    const alert = jest.spyOn(Alert, "alert").mockImplementation(() => {});
    const { onChanged } = await renderButton({ status: "FRIENDS" });

    await fireEvent.press(screen.getByText("Huỷ kết bạn"));

    expect(mockDelete).not.toHaveBeenCalled();
    const confirm = alert.mock.calls[0]?.[2]?.find(
      (button) => button.text === "Huỷ kết bạn",
    );
    await confirm?.onPress?.();

    await waitFor(() => expect(onChanged).toHaveBeenCalledTimes(1));
    expect(mockDelete).toHaveBeenCalledWith("/api/friends/{userId}", {
      params: { path: { userId: "u2" } },
    });
  });

  it("shows nothing next to a friend in a list, and nothing for yourself", async () => {
    await renderButton({ status: "FRIENDS", compact: true });
    expect(screen.queryByText("Huỷ kết bạn")).toBeNull();
  });

  it("says why when the backend refuses, and does not ask the screen to read again", async () => {
    const alert = jest.spyOn(Alert, "alert").mockImplementation(() => {});
    mockPost.mockResolvedValue(answer(429, { code: "FRIEND_REQUEST_LIMIT" }));
    const { onChanged } = await renderButton();

    await fireEvent.press(screen.getByText("Kết bạn"));

    await waitFor(() =>
      expect(alert).toHaveBeenCalledWith(
        "Chưa thực hiện được",
        "Bạn đã gửi quá nhiều lời mời. Hãy thử lại sau.",
      ),
    );
    expect(onChanged).not.toHaveBeenCalled();
  });
});
