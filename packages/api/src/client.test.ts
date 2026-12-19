import { describe, expect, expectTypeOf, it, vi } from "vitest";

import { createApiClient, unwrap, type ApiClientOptions } from "./client";
import { ApiError } from "./error";
import { serverNow } from "./serverClock";

const fetchMock = vi.fn<(request: Request) => Promise<Response>>();

function client(options: Partial<ApiClientOptions> = {}) {
  // A fresh response per call: a body can be read once.
  fetchMock
    .mockReset()
    .mockImplementation(async () => Response.json({ completed: true }));
  return createApiClient({
    baseUrl: "https://api.example/",
    fetch: fetchMock,
    ...options,
  });
}

function sentRequest(): Request {
  return fetchMock.mock.calls[0][0];
}

describe("createApiClient", () => {
  it("joins the base URL and the path", async () => {
    const api = client();

    await api.GET("/api/user/me/tour");

    expect(sentRequest().method).toBe("GET");
    expect(sentRequest().url).toBe("https://api.example/api/user/me/tour");
  });

  it("sends a JSON body with its content type", async () => {
    const api = client();

    await api.POST("/api/user/me/erase", {
      body: { confirmEmail: "a@example.com" },
    });

    const request = sentRequest();
    expect(request.method).toBe("POST");
    expect(request.headers.get("content-type")).toBe("application/json");
    expect(await request.text()).toBe('{"confirmEmail":"a@example.com"}');
  });

  it("sends the token as a Bearer header, asking for it on every request", async () => {
    const getToken = vi
      .fn<() => Promise<string>>()
      .mockResolvedValueOnce("first")
      .mockResolvedValueOnce("second");
    const api = client({ getToken });

    await api.GET("/api/user/me/tour");
    await api.GET("/api/user/me/tour");

    expect(fetchMock.mock.calls[0][0].headers.get("authorization")).toBe(
      "Bearer first",
    );
    expect(fetchMock.mock.calls[1][0].headers.get("authorization")).toBe(
      "Bearer second",
    );
  });

  it.each([null, undefined, ""])(
    "sends no Authorization header for the token %j",
    async (token) => {
      const api = client({ getToken: () => token });

      await api.GET("/api/user/me/tour");

      expect(sentRequest().headers.has("authorization")).toBe(false);
    },
  );

  it("replaces an Authorization header set by the caller", async () => {
    const api = client({
      getToken: () => "real",
      headers: { authorization: "Bearer forged" },
    });

    await api.GET("/api/user/me/tour");

    expect(sentRequest().headers.get("authorization")).toBe("Bearer real");
  });

  it("sends no Authorization header when no token source is given", async () => {
    const api = client();

    await api.GET("/api/user/me/tour");

    expect(sentRequest().headers.has("authorization")).toBe(false);
  });

  it("sends the headers it was created with", async () => {
    const api = client({ headers: { "x-englow-request": "1" } });

    await api.GET("/api/user/me/tour");

    expect(sentRequest().headers.get("x-englow-request")).toBe("1");
  });

  it("sets the server clock from an answer's Date header", async () => {
    const api = client();
    const ahead = Date.now() + 120_000;
    fetchMock.mockImplementation(async () =>
      Response.json(
        { completed: true },
        { headers: { date: new Date(ahead).toUTCString() } },
      ),
    );

    await api.GET("/api/user/me/tour");

    expect(serverNow() - Date.now()).toBeGreaterThan(110_000);
  });
});

describe("unwrap", () => {
  it("returns the data of a success", async () => {
    const api = client();

    await expect(unwrap(api.GET("/api/user/me/tour"))).resolves.toEqual({
      completed: true,
    });
  });

  it("types the data from the endpoint's response", () => {
    const api = client();

    expectTypeOf(unwrap(api.GET("/api/user/me/tour"))).resolves.toEqualTypeOf<{
      completed: boolean;
    }>();
  });

  it("types a success with no content as undefined", () => {
    const api = client();

    expectTypeOf(
      unwrap(
        api.POST("/api/user/me/erase", { body: { confirmEmail: "a@b.c" } }),
      ),
    ).resolves.toEqualTypeOf<undefined>();
  });

  it("returns undefined for a success with no content", async () => {
    const api = client();
    fetchMock.mockResolvedValue(new Response(null, { status: 204 }));

    await expect(
      unwrap(
        api.POST("/api/user/me/erase", { body: { confirmEmail: "a@b.c" } }),
      ),
    ).resolves.toBeUndefined();
  });

  it("throws an ApiError with the backend's code, status and field errors", async () => {
    const api = client();
    fetchMock.mockResolvedValue(
      Response.json(
        {
          code: "VALIDATION_FAILED",
          message: "Invalid",
          fieldErrors: { confirmEmail: "does not match" },
          traceId: "t-1",
        },
        { status: 400 },
      ),
    );

    const failure = await unwrap(
      api.POST("/api/user/me/erase", { body: { confirmEmail: "x" } }),
    ).catch((error: unknown) => error);

    expect(failure).toBeInstanceOf(ApiError);
    expect(failure).toMatchObject({
      status: 400,
      code: "VALIDATION_FAILED",
      message: "Invalid",
      fieldErrors: { confirmEmail: "does not match" },
      traceId: "t-1",
    });
  });

  it("throws an ApiError for a failure with an empty body", async () => {
    const api = client();
    // `Content-Length: 0` is what makes the client report no `error` at all.
    fetchMock.mockResolvedValue(
      new Response(null, { status: 500, headers: { "content-length": "0" } }),
    );

    await expect(unwrap(api.GET("/api/user/me/tour"))).rejects.toMatchObject({
      name: "ApiError",
      status: 500,
      code: "UNKNOWN",
    });
  });

  it("throws an ApiError for a failure whose body is not JSON", async () => {
    const api = client();
    fetchMock.mockResolvedValue(
      new Response("<html>Bad gateway</html>", {
        status: 502,
        headers: { "content-type": "text/html" },
      }),
    );

    await expect(unwrap(api.GET("/api/user/me/tour"))).rejects.toMatchObject({
      name: "ApiError",
      status: 502,
      code: "UNKNOWN",
    });
  });

  it("lets a request that got no answer fail as it did, not as an ApiError", async () => {
    const api = client();
    const offline = new TypeError("Failed to fetch");
    fetchMock.mockRejectedValue(offline);

    await expect(unwrap(api.GET("/api/user/me/tour"))).rejects.toBe(offline);
  });
});
