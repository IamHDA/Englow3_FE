import { supabase } from "./supabase";

/** Called when the backend says the token is no longer good; set by the auth provider. */
let onUnauthenticated: () => void = () => {};

export function setUnauthenticatedHandler(handler: () => void) {
  onUnauthenticated = handler;
}

/** For a call that sees a 401, such as `lib/api`'s: the app signs the learner out. */
export function notifyUnauthenticated() {
  onUnauthenticated();
}

/**
 * The learner's current access token. `getSession` refreshes an expired token
 * before answering, so a request after the app sat in the background still
 * goes out with a valid one.
 */
export async function accessToken(): Promise<string | null> {
  const { data } = await supabase.auth.getSession();
  return data.session?.access_token ?? null;
}
