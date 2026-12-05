import type {
  ContentKind,
  QueryAdminContentArgs,
} from "../../generated/graphql.js";
import type { BackendClient } from "../../shared/http/backendClient.js";
import { toQueryString } from "../../shared/http/queryParams.js";
import type {
  AdminOverviewResponse,
  ContentReviewPageResponse,
  ContentReviewResponse,
} from "./contentManagement.types.js";

/**
 * Where each content kind lives on the backend. One map rather than a switch in
 * five methods: adding a fourth kind then means one line here, and the five
 * review actions pick it up for free.
 */
const ADMIN_CONTENT_PATHS: Record<ContentKind, string> = {
  FLASHCARD_SET: "/api/admin/flashcards/sets",
  QUIZ: "/api/admin/quizzes",
  DICTATION_LESSON: "/api/admin/dictation/lessons",
};

export class ContentManagementApi {
  constructor(private readonly client: BackendClient) {}

  getAdminOverview(): Promise<AdminOverviewResponse> {
    return this.client.get("/api/admin/overview");
  }

  /** The authoring list, at every status. Omitting status asks for all of them. */
  searchContentForAuthoring(
    params: QueryAdminContentArgs,
  ): Promise<ContentReviewPageResponse> {
    const query = toQueryString({
      status: params.status,
      title: params.title,
      page: params.page ?? 0,
      size: params.size ?? 20,
    });

    return this.client.get(`${ADMIN_CONTENT_PATHS[params.kind]}?${query}`);
  }

  /** One helper behind all five review actions, so the mapping lives in one place. */
  private contentAction(
    kind: ContentKind,
    id: string,
    action: string,
    body?: unknown,
  ): Promise<ContentReviewResponse> {
    return this.client.post(
      `${ADMIN_CONTENT_PATHS[kind]}/${encodeURIComponent(id)}/${action}`,
      body,
    );
  }

  submitContentForReview(
    kind: ContentKind,
    id: string,
  ): Promise<ContentReviewResponse> {
    return this.contentAction(kind, id, "submit-for-review");
  }

  approveContent(
    kind: ContentKind,
    id: string,
  ): Promise<ContentReviewResponse> {
    return this.contentAction(kind, id, "approve");
  }

  /** The note travels as given - the rule that it must say something is the backend entity. */
  rejectContent(
    kind: ContentKind,
    id: string,
    note: string,
  ): Promise<ContentReviewResponse> {
    return this.contentAction(kind, id, "reject", { note });
  }

  publishContent(
    kind: ContentKind,
    id: string,
  ): Promise<ContentReviewResponse> {
    return this.contentAction(kind, id, "publish");
  }

  archiveContent(
    kind: ContentKind,
    id: string,
  ): Promise<ContentReviewResponse> {
    return this.contentAction(kind, id, "archive");
  }

  restoreContent(
    kind: ContentKind,
    id: string,
  ): Promise<ContentReviewResponse> {
    return this.contentAction(kind, id, "restore");
  }
}
