import "server-only";

/**
 * Where the Spring backend is, as the web server sees it. Server-only: the
 * browser reaches it through `/api/backend`, which adds the token.
 */
export const backendBaseUrl = (
  process.env.BACKEND_URL ?? "http://localhost:8080"
).replace(/\/+$/, "");
