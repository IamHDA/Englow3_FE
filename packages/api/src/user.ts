import { mutationOptions, queryOptions } from "@tanstack/react-query";

import { unwrap, type ApiClient } from "./client";
import { ApiError } from "./error";
import type { components } from "./generated/backend";
import type { OnboardingState } from "./onboarding";

type Schemas = components["schemas"];

export type UserInformation =
  Schemas["com.englow3.user.dto.response.UserInformationResponse"];
export type Gender = NonNullable<UserInformation["gender"]>;
/** What the account may do. For drawing the interface only: the backend enforces every gate. */
export type Role = UserInformation["role"];
/**
 * The signed-in learner: who they are, and where they stand in setting up
 * their goals. `onboardingState` is `null` when the backend has none.
 */
export type Me = UserInformation & { onboardingState: OnboardingState | null };
/** A profile picture to choose from. */
export type AvatarPreset =
  Schemas["com.englow3.user.dto.response.AvatarPresetResponse"];
export type AdminUser =
  Schemas["com.englow3.user.dto.response.AdminUserResponse"];
export type AdminUserPage =
  Schemas["com.englow3.shared.page.PageResponseCom.englow3.user.dto.response.AdminUserResponse"];

export type UpdateProfileVariables = {
  fullName: string;
  displayName: string;
  gender?: Gender | null;
  birthDate?: string | null;
};
export type AdminUsersParams = {
  term?: string;
  role?: Role | null;
  page?: number;
};
export type ChangeRoleVariables = {
  id: string;
  /** What the administrator saw, so two of them changing the same person do not overwrite each other. */
  expectedRole: Role;
  role: Role;
};

const ADMIN_USERS_PAGE_SIZE = 20;

/**
 * A rollout in which the backend does not have the bootstrap endpoint yet
 * answers 404 or 405; only then are the two reads it replaced made instead.
 * A missing account is also a 404 (`NOT_FOUND`), and the fallback reads then
 * fail the same way. Authentication failures and outages are not retried.
 */
function lacksBootstrap(error: unknown) {
  return (
    error instanceof ApiError && (error.status === 404 || error.status === 405)
  );
}

async function readMe(api: ApiClient, signal: AbortSignal): Promise<Me> {
  try {
    const bootstrap = await unwrap(
      api.GET("/api/user/me/bootstrap", { signal }),
    );
    return {
      ...bootstrap.user,
      onboardingState: bootstrap.onboardingState ?? null,
    };
  } catch (error) {
    if (!lacksBootstrap(error)) throw error;
  }
  const [user, onboardingState] = await Promise.all([
    unwrap(api.GET("/api/user/me", { signal })),
    unwrap(api.GET("/api/onboarding/current-state", { signal })),
  ]);
  return { ...user, onboardingState };
}

/**
 * Query keys, shared by the web app and the phone. Everything starts with
 * `all`, so one call can drop or refresh the whole module.
 */
export const userKeys = {
  all: ["user"] as const,
  me: () => [...userKeys.all, "me"] as const,
  avatarPresets: () => [...userKeys.all, "avatar-presets"] as const,
  tour: () => [...userKeys.all, "tour"] as const,
  anyAdminUsers: ["user", "admin-users"] as const,
  adminUsers: (params: AdminUsersParams = {}) =>
    [...userKeys.anyAdminUsers, adminUsersQuery(params)] as const,
};

/**
 * The query as it is sent, with the page size the BFF used to fill in. Both the
 * request and the cache key are built from it.
 */
function adminUsersQuery({ term = "", role, page = 0 }: AdminUsersParams) {
  return {
    term,
    page,
    size: ADMIN_USERS_PAGE_SIZE,
    ...(role ? { role } : {}),
  };
}

export const userQueries = {
  /**
   * The signed-in learner, in one request: the bootstrap endpoint answers with
   * the account and its onboarding state together.
   */
  me: (api: ApiClient) =>
    queryOptions({
      queryKey: userKeys.me(),
      queryFn: ({ signal }) => readMe(api, signal),
    }),

  /** The pictures a profile can wear. The same list for everyone, so it is read once and kept. */
  avatarPresets: (api: ApiClient) =>
    queryOptions({
      queryKey: userKeys.avatarPresets(),
      staleTime: Infinity,
      queryFn: ({ signal }) =>
        unwrap(api.GET("/api/user/avatar-presets", { signal })),
    }),

  /** Whether the learner has finished the product tour. */
  tourStatus: (api: ApiClient) =>
    queryOptions({
      queryKey: userKeys.tour(),
      queryFn: ({ signal }) => unwrap(api.GET("/api/user/me/tour", { signal })),
    }),

  /** Administrators only: accounts by name or email, and optionally by role. */
  adminUsers: (api: ApiClient, params: AdminUsersParams = {}) =>
    queryOptions({
      queryKey: userKeys.adminUsers(params),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/admin/users", {
            params: { query: adminUsersQuery(params) },
            signal,
          }),
        ),
    }),
};

/**
 * None of them invalidates anything: a screen that shows the profile says what
 * to refresh after it, as the GraphQL screens did with `refetch()`.
 */
export const userMutations = {
  updateProfile: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...userKeys.all, "update-profile"],
      mutationFn: (input: UpdateProfileVariables) =>
        unwrap(
          api.PUT("/api/user/me/profile", {
            // Sent as the form gave it: an empty gender or birth date is `null`,
            // which the generated type has no word for.
            body: input as Schemas["com.englow3.user.dto.request.UpdateUserBasicInfoRequest"],
          }),
        ),
    }),

  /** Wears one of the preset pictures. Refused with `AVATAR_PRESET_UNKNOWN` for an id that names none. */
  chooseAvatar: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...userKeys.all, "choose-avatar"],
      mutationFn: ({ preset }: { preset: string }) =>
        unwrap(api.PUT("/api/user/me/profile/avatar", { body: { preset } })),
    }),

  completeTour: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...userKeys.all, "complete-tour"],
      mutationFn: () => unwrap(api.PUT("/api/user/me/tour")),
    }),

  /** Administrators only. Refused when the person's role is no longer `expectedRole`. */
  changeRole: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...userKeys.all, "change-role"],
      mutationFn: ({ id, expectedRole, role }: ChangeRoleVariables) =>
        unwrap(
          api.PUT("/api/admin/users/{id}/role", {
            params: { path: { id } },
            body: { expectedRole, role },
          }),
        ),
    }),
};

/**
 * A person's own data: a copy of it and its erasure. Mutations rather than
 * queries because neither is something a cache should hold - an export that
 * lingered would be the learner's whole history sitting in memory. `gcTime: 0`
 * drops the answer once nothing watches it; a screen that kept the export
 * (`data`) calls `reset()` when it has saved the file.
 */
export const accountMutations = {
  /**
   * The whole export as a file's worth of JSON, exactly as the backend wrote
   * it: for a screen that saves it as a file. Gathering a long history is the
   * slowest thing the backend does.
   */
  exportFile: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...userKeys.all, "export-file"],
      gcTime: 0,
      mutationFn: () =>
        unwrap(api.GET("/api/user/me/export", { parseAs: "blob" })),
    }),

  /** The same export, read into an object: for a screen that writes it out itself. */
  exportData: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...userKeys.all, "export-data"],
      gcTime: 0,
      mutationFn: () => unwrap(api.GET("/api/user/me/export")),
    }),

  /**
   * Removes the account, after the learner has typed its email. The web app's
   * proxy ends the session once this succeeds. Refusals carry the backend's
   * code: `ACCOUNT_CONFIRMATION_MISMATCH`, `ACCOUNT_AI_WORK_PENDING`,
   * `ACCOUNT_ERASURE_NOT_SELF_SERVICE`.
   */
  erase: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...userKeys.all, "erase"],
      gcTime: 0,
      mutationFn: ({ confirmEmail }: { confirmEmail: string }) =>
        unwrap(
          api.POST("/api/user/me/erase", {
            body: { confirmEmail: confirmEmail.trim() },
          }),
        ),
    }),
};
