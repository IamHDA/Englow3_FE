import { api } from "../client";

const mockAccessToken = jest.fn<Promise<string | null>, []>();
const mockNotifyUnauthenticated = jest.fn();
jest.mock("../../session", () => ({
  accessToken: () => mockAccessToken(),
  notifyUnauthenticated: () => mockNotifyUnauthenticated(),
}));

const fetchMock = jest.fn();

beforeEach(() => {
  mockNotifyUnauthenticated.mockReset();
  mockAccessToken.mockReset().mockResolvedValue("the-token");
  fetchMock.mockReset().mockImplementation(
    async () =>
      new Response(JSON.stringify({ completed: true }), {
        headers: { "content-type": "application/json" },
      }),
  );
});

describe("the mobile API client", () => {
  it("calls Spring directly with the learner's token", async () => {
    const { data } = await api.GET("/api/user/me/tour", { fetch: fetchMock });

    expect(data).toEqual({ completed: true });
    const request = fetchMock.mock.calls[0][0];
    expect(request.url).toBe("http://api.test/api/user/me/tour");
    expect(request.headers.get("authorization")).toBe("Bearer the-token");
  });

  it("asks for the token on every call, so a refreshed one is used", async () => {
    mockAccessToken
      .mockReset()
      .mockResolvedValueOnce("first")
      .mockResolvedValueOnce("second");

    await api.GET("/api/user/me/tour", { fetch: fetchMock });
    await api.GET("/api/user/me/tour", { fetch: fetchMock });

    expect(fetchMock.mock.calls[0][0].headers.get("authorization")).toBe(
      "Bearer first",
    );
    expect(fetchMock.mock.calls[1][0].headers.get("authorization")).toBe(
      "Bearer second",
    );
  });

  it("sends no Authorization header when signed out", async () => {
    mockAccessToken.mockResolvedValue(null);

    await api.GET("/api/blog/posts", { fetch: fetchMock });

    expect(fetchMock.mock.calls[0][0].headers.has("authorization")).toBe(false);
  });

  it("signs the learner out when the backend says the token is no good", async () => {
    fetchMock.mockImplementation(async () =>
      Response.json({ code: "UNAUTHENTICATED" }, { status: 401 }),
    );

    const { response } = await api.GET("/api/user/me/tour", {
      fetch: fetchMock,
    });

    expect(response.status).toBe(401);
    expect(mockNotifyUnauthenticated).toHaveBeenCalledTimes(1);
  });

  it.each([200, 403, 404, 500])(
    "does not sign the learner out for a %i",
    async (status) => {
      fetchMock.mockImplementation(async () => new Response("{}", { status }));

      await api.GET("/api/user/me/tour", { fetch: fetchMock });

      expect(mockNotifyUnauthenticated).not.toHaveBeenCalled();
    },
  );
});
