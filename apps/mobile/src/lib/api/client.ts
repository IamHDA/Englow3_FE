import { createApiClient } from "@englow3/api";

import { env } from "../env";
import { accessToken, notifyUnauthenticated } from "../session";

/**
 * The typed client for Spring. Unlike the web app there is no server of ours
 * in between: the phone calls the backend directly, with the learner's Supabase
 * token as a Bearer header.
 */
export const api = createApiClient({
  baseUrl: env.apiUrl,
  getToken: accessToken,
});

// A 401 means the token is no longer good, and the app signs the learner out.
// It lives here, once, so no screen has to remember to look for it.
api.use({
  onResponse({ response }) {
    if (response.status === 401) notifyUnauthenticated();
  },
});
