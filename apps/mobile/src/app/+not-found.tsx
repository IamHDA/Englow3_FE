import { Redirect } from "expo-router";

import { useAuth } from "@/features/auth/AuthProvider";

/**
 * A link that matches no screen - one with no path, or a stale one - sends the
 * person to where they belong instead of the framework's "Unmatched Route".
 * The sign-in routes are closed to a signed-in learner and the app routes to
 * everyone else, so each side goes to the screen that is open to it.
 */
export default function NotFound() {
  const { session } = useAuth();
  return <Redirect href={session ? "/" : "/login"} />;
}
