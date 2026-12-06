import type {
  ContentStatus,
  OverviewContentKind,
} from "../../generated/graphql.js";
import type { paths } from "../../generated/backend-openapi.js";

// mirrors the admin content review and overview contracts exactly as the backend returns them.

type RawAdminOverviewResponse =
  paths["/api/admin/overview"]["get"]["responses"][200]["content"]["application/json"];

// mirrors AdminOverviewResponse from GET /api/admin/overview. `content[].kind`
// is a plain `String` on the backend (see AdminOverviewResponse.java) - one
// counts row per content kind, keyed by a string rather than its own enum.
export type AdminOverviewResponse = Omit<
  RawAdminOverviewResponse,
  "content"
> & {
  content: (Omit<RawAdminOverviewResponse["content"][number], "kind"> & {
    kind: OverviewContentKind;
  })[];
};

// mirrors ContentReviewResponse exactly as the backend returns it. Flashcard
// and dictation each declare their own identical record (a
// persistence-adjacent type does not cross a module boundary on the backend);
// dictation's stands in for both here.
type RawContentReviewPageResponse =
  paths["/api/admin/dictation/lessons"]["get"]["responses"][200]["content"]["application/json"];
type RawContentReviewResponse = RawContentReviewPageResponse["items"][number];

/**
 * `status` is a plain `String` on both backend records (see e.g.
 * dictation/dto/response/ContentReviewResponse.java) - the two status enums are
 * separate Java types with identical values, so springdoc can't narrow it.
 * The GraphQL enum above is what actually validates it.
 */
export type ContentReviewResponse = Omit<RawContentReviewResponse, "status"> & {
  status: ContentStatus;
};

export type ContentReviewPageResponse = Omit<
  RawContentReviewPageResponse,
  "items"
> & {
  items: ContentReviewResponse[];
};
