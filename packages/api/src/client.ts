import createClient, { type Client, type ClientOptions } from "openapi-fetch";

import { ApiError } from "./error";
import type { paths } from "./generated/backend";
import { noteServerDate } from "./serverClock";

/** The typed client: `api.GET("/api/...")`, checked against the backend's spec. */
export type ApiClient = Client<paths>;

type Token = string | null | undefined;

export type ApiClientOptions = ClientOptions & {
  baseUrl: string;
  /**
   * Asked before every request; a token it returns goes out as
   * `Authorization: Bearer`, replacing any header of that name. Leave it out
   * where something else adds the token, as the web app's proxy does.
   */
  getToken?: () => Token | Promise<Token>;
};

export function createApiClient({
  getToken,
  ...options
}: ApiClientOptions): ApiClient {
  const baseFetch = options.fetch ?? globalThis.fetch;
  const client = createClient<paths>({
    ...options,
    // Every answer's `Date` header keeps the estimate of the server's clock current; see `serverNow`.
    fetch: async (request: Request) => {
      const sentAt = Date.now();
      const response = await baseFetch(request);
      noteServerDate(response.headers.get("date"), sentAt, Date.now());
      return response;
    },
  });
  if (getToken) {
    client.use({
      async onRequest({ request }) {
        const token = await getToken();
        if (token) request.headers.set("authorization", `Bearer ${token}`);
      },
    });
  }
  return client;
}

/** What `api.GET(...)` and the other methods settle to. */
type Settled = { data?: unknown; error?: unknown; response: Response };

/**
 * The data of the success half of a settled request. The error half is left
 * out by its `data` being optional: inferring from both halves instead gives
 * `undefined`, because the error half declares `data?: never`.
 */
type SuccessData<Result extends Settled> = Extract<
  Result,
  { data: unknown }
>["data"];

/**
 * Turns the `{ data, error, response }` pair into the data, or throws an
 * `ApiError`. Use it as a query or mutation function:
 *
 *     queryFn: ({ signal }) => unwrap(api.GET("/api/...", { signal }))
 *
 * It looks at the status, not at `error`: a failure with an empty body has no
 * `error` at all, and a success with no content (204) has no `data`.
 */
export async function unwrap<Result extends Settled>(
  request: Promise<Result>,
): Promise<SuccessData<Result>> {
  const result = await request;
  if (!result.response.ok) {
    throw ApiError.fromBody(result.response.status, result.error);
  }
  return result.data as SuccessData<Result>;
}
