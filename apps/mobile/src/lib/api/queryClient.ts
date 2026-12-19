import { createQueryClient } from "@englow3/api";

/**
 * The cache for `@englow3/api` calls. One for the app's lifetime; AuthProvider
 * empties it on sign-out. Its defaults are shared with the web app; see
 * `createQueryClient`.
 */
export const queryClient = createQueryClient();
