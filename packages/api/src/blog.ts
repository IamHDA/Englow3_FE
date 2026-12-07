import { mutationOptions, queryOptions } from "@tanstack/react-query";

import { unwrap, type ApiClient } from "./client";
import type { components, operations } from "./generated/backend";

type Schemas = components["schemas"];

/** `T` with some of its fields replaced: how a plain `string` becomes the set of values it can hold. */
type With<T, Fields> = Omit<T, keyof Fields> & Fields;

/*
 * Fixed sets. Spring builds these with `enum.name()` (or computes them, for a
 * target's status), so the generated types carry a plain `string`: the sets are
 * spelled out here, each as a value and a type of the same name, so a screen
 * can both read `BlogPostSort.NEWEST` and type a prop as a `BlogPostSort`.
 */

export const BlogPostStatus = {
  PUBLISHED: "PUBLISHED",
  HIDDEN: "HIDDEN",
  REMOVED: "REMOVED",
} as const;
export type BlogPostStatus =
  (typeof BlogPostStatus)[keyof typeof BlogPostStatus];

export const BlogCommentStatus = {
  VISIBLE: "VISIBLE",
  HIDDEN: "HIDDEN",
  REMOVED: "REMOVED",
} as const;
export type BlogCommentStatus =
  (typeof BlogCommentStatus)[keyof typeof BlogCommentStatus];

export const BlogTagKind = {
  SKILL: "SKILL",
  LEVEL: "LEVEL",
  CERTIFICATE: "CERTIFICATE",
} as const;
export type BlogTagKind = (typeof BlogTagKind)[keyof typeof BlogTagKind];

export const BlogReportReason = {
  SPAM: "SPAM",
  HARASSMENT: "HARASSMENT",
  INAPPROPRIATE: "INAPPROPRIATE",
  MISINFORMATION: "MISINFORMATION",
  OTHER: "OTHER",
} as const;
export type BlogReportReason =
  (typeof BlogReportReason)[keyof typeof BlogReportReason];

export const BlogReportStatus = {
  OPEN: "OPEN",
  RESOLVED: "RESOLVED",
  DISMISSED: "DISMISSED",
} as const;
export type BlogReportStatus =
  (typeof BlogReportStatus)[keyof typeof BlogReportStatus];

/** What a report or a moderation is about. */
export const BlogTargetType = {
  POST: "POST",
  COMMENT: "COMMENT",
} as const;
export type BlogTargetType =
  (typeof BlogTargetType)[keyof typeof BlogTargetType];

/** A piece of reported content's state: a post is `PUBLISHED`, a comment `VISIBLE`, and either may be gone for good (`DELETED`). */
export const BlogTargetStatus = {
  PUBLISHED: "PUBLISHED",
  VISIBLE: "VISIBLE",
  HIDDEN: "HIDDEN",
  REMOVED: "REMOVED",
  DELETED: "DELETED",
} as const;
export type BlogTargetStatus =
  (typeof BlogTargetStatus)[keyof typeof BlogTargetStatus];

export const BlogRecommendationKind = {
  PROFILE: "PROFILE",
  POPULAR_THIS_WEEK: "POPULAR_THIS_WEEK",
  LATEST: "LATEST",
} as const;
export type BlogRecommendationKind =
  (typeof BlogRecommendationKind)[keyof typeof BlogRecommendationKind];

export const BlogPostSort = {
  NEWEST: "NEWEST",
  MOST_LIKED: "MOST_LIKED",
} as const;
export type BlogPostSort = (typeof BlogPostSort)[keyof typeof BlogPostSort];

export const BlogQueueSort = {
  OLDEST: "OLDEST",
  MOST_REPORTED: "MOST_REPORTED",
} as const;
export type BlogQueueSort = (typeof BlogQueueSort)[keyof typeof BlogQueueSort];

export const BlogModerationAction = {
  HIDE: "HIDE",
  RESTORE: "RESTORE",
  REMOVE: "REMOVE",
  DISMISS: "DISMISS",
} as const;
export type BlogModerationAction =
  (typeof BlogModerationAction)[keyof typeof BlogModerationAction];

/** The person behind a post, a comment or a report. Wherever one appears it may be `null`: the account was erased. */
export type BlogAuthor =
  Schemas["com.englow3.blog.dto.response.BlogAuthorResponse"];
export type BlogTag = With<
  Schemas["com.englow3.blog.dto.response.BlogTagResponse"],
  { kind: BlogTagKind }
>;
export type BlogTagInput = Schemas["com.englow3.blog.dto.request.TagRequest"];
export type BlogImage =
  Schemas["com.englow3.blog.dto.response.BlogImageResponse"];
/** The words a post may be tagged with. They change only with a release. */
export type BlogTagCatalogue =
  Schemas["com.englow3.blog.dto.response.BlogTagCatalogueResponse"];

/** A post as a card shows it, in a list or on a wall. */
export type BlogPostSummary = With<
  Schemas["com.englow3.blog.dto.response.BlogPostSummaryResponse"],
  { status: BlogPostStatus; tags: BlogTag[] }
>;
export type BlogPostPage = With<
  Schemas["com.englow3.shared.page.PageResponseCom.englow3.blog.dto.response.BlogPostSummaryResponse"],
  { items: BlogPostSummary[] }
>;
/** A post in full: to read, and to edit. Send `version` back with the next save. */
export type BlogPost = With<
  Schemas["com.englow3.blog.dto.response.BlogPostDetailResponse"],
  { status: BlogPostStatus; tags: BlogTag[] }
>;
export type BlogComment = With<
  Schemas["com.englow3.blog.dto.response.BlogCommentResponse"],
  { status: BlogCommentStatus }
>;
export type BlogCommentPage = With<
  Schemas["com.englow3.shared.page.PageResponseCom.englow3.blog.dto.response.BlogCommentResponse"],
  { items: BlogComment[] }
>;
/** A post with why it is recommended: the REST answer nests the reason, here it is flat. */
export type BlogRecommendation = {
  post: BlogPostSummary;
  kind: BlogRecommendationKind;
  matchedTags: BlogTag[];
};
export type BlogLikeState =
  Schemas["com.englow3.blog.dto.response.LikeStateResponse"];
/** Whether a post is saved now; the REST answer is the state alone, so the post it is about is named. */
export type BlogSaveState = { postId: string; saved: boolean };
/** Where to PUT an image, and the reference to write into the post's text. */
export type BlogImageUpload =
  Schemas["com.englow3.blog.dto.response.BlogImageUploadResponse"];
export type BlogReport = With<
  Schemas["com.englow3.blog.dto.response.BlogReportResponse"],
  {
    targetType: BlogTargetType;
    reason: BlogReportReason;
    status: BlogReportStatus;
  }
>;

/** One piece of content with open reports, as a row of the moderators' queue. */
export type ModerationQueueItem = With<
  Schemas["com.englow3.blog.dto.response.ModerationQueueItemResponse"],
  {
    targetType: BlogTargetType;
    targetStatus: BlogTargetStatus;
    reasons: BlogReportReason[];
  }
>;
export type ModerationQueuePage = With<
  Schemas["com.englow3.shared.page.PageResponseCom.englow3.blog.dto.response.ModerationQueueItemResponse"],
  { items: ModerationQueueItem[] }
>;
/** What a reported post or comment said: `null` as a whole once its author deleted it. */
export type ModerationTargetContent = With<
  Schemas["com.englow3.blog.dto.response.ModerationTargetResponse.Content"],
  { tags: BlogTag[] }
>;
export type ModerationReport = With<
  Schemas["com.englow3.blog.dto.response.ModerationTargetResponse.Report"],
  { reason: BlogReportReason; status: BlogReportStatus }
>;
export type ModerationTarget = With<
  Schemas["com.englow3.blog.dto.response.ModerationTargetResponse"],
  {
    targetType: BlogTargetType;
    targetStatus: BlogTargetStatus;
    content: ModerationTargetContent | null;
    reports: ModerationReport[];
  }
>;

/** What a post is saved with. */
export type SaveBlogPostInput = {
  title: string;
  body: string;
  tags: BlogTagInput[];
};

export type BlogPageParams = { page?: number | null; size?: number | null };
/** Every filter is optional: one that is unset - `null` or "" - is not sent. */
export type BlogPostsParams = BlogPageParams & {
  q?: string | null;
  /** A value of the catalogue's `skills`; the backend refuses one it does not know. */
  skill?: string | null;
  level?: string | null;
  certificate?: string | null;
  authorId?: string | null;
  sort?: BlogPostSort | null;
};
export type BlogWallPostsParams = BlogPageParams & { userId: string };
export type BlogCommentsParams = BlogPageParams & { postId: string };
export type BlogRecommendationsParams = { limit?: number | null };
export type BlogSearchSuggestParams = { q: string; size?: number | null };
export type BlogQueueParams = BlogPageParams & {
  type?: BlogTargetType | null;
  sort?: BlogQueueSort | null;
};

/** Pages the lists show when a screen does not say. */
const DEFAULT_PAGE_SIZE = 20;
/** The backend's own cap on every list of the blog, enforced here as the BFF did. */
const MAX_PAGE_SIZE = 50;
/** `BlogRecommendationServiceImpl` answers 3 unless asked and never more than 10. */
const DEFAULT_RECOMMENDATIONS = 3;
const MAX_RECOMMENDATIONS = 10;

/** The page as it is asked for: the defaults filled in and the size capped. Requests and cache keys are built from it. */
function pageOf({ page, size }: BlogPageParams) {
  return {
    page: page ?? 0,
    size: Math.min(size ?? DEFAULT_PAGE_SIZE, MAX_PAGE_SIZE),
  };
}

type PostsQuery = NonNullable<operations["list"]["parameters"]["query"]>;

/**
 * The post list's query as it is sent. The tag values arrive as the strings
 * the catalogue holds, so they are not checked here: which values exist is the
 * backend's to say, and it refuses one it does not know.
 */
function postsQuery(params: BlogPostsParams) {
  const query: {
    q?: string;
    skill?: string;
    level?: string;
    certificate?: string;
    authorId?: string;
    sort?: BlogPostSort;
    page: number;
    size: number;
  } = pageOf(params);
  if (params.q) query.q = params.q;
  if (params.skill) query.skill = params.skill;
  if (params.level) query.level = params.level;
  if (params.certificate) query.certificate = params.certificate;
  if (params.authorId) query.authorId = params.authorId;
  if (params.sort) query.sort = params.sort;
  return query;
}

function queueQuery(params: BlogQueueParams) {
  const query: { type?: BlogTargetType; sort?: BlogQueueSort } & ReturnType<
    typeof pageOf
  > = pageOf(params);
  if (params.type) query.type = params.type;
  if (params.sort) query.sort = params.sort;
  return query;
}

function recommendationLimit({ limit }: BlogRecommendationsParams) {
  return Math.min(limit ?? DEFAULT_RECOMMENDATIONS, MAX_RECOMMENDATIONS);
}

function readPosts(
  api: ApiClient,
  params: BlogPostsParams,
  signal?: AbortSignal,
) {
  return unwrap(
    api.GET("/api/blog/posts", {
      params: { query: postsQuery(params) as PostsQuery },
      signal,
    }),
  ) as Promise<BlogPostPage>;
}

function readPost(api: ApiClient, id: string, signal?: AbortSignal) {
  return unwrap(
    api.GET("/api/blog/posts/{id}", { params: { path: { id } }, signal }),
  ) as Promise<BlogPost>;
}

/**
 * The admin routes take the type of content in the path, in lower case the way
 * a URL does; the queue's query takes the enum's own name. This is the one
 * place that difference is handled.
 */
const targetPath = (type: BlogTargetType, id: string) => ({
  type: type.toLowerCase(),
  id,
});

/**
 * Query keys, shared by the web app and the phone. Everything starts with
 * `all`. Each kind of read has a plural that is the prefix of every one of
 * them (`postLists` for every filter and page of the feed), which is what a
 * write that changes the answer of a whole group refreshes or edits.
 */
export const blogKeys = {
  all: ["blog"] as const,
  /** Every page of the feed, whatever its filters. */
  postLists: () => [...blogKeys.all, "post-list"] as const,
  postList: (params: BlogPostsParams = {}) =>
    [...blogKeys.postLists(), postsQuery(params)] as const,
  /** Every page of every wall's posts. */
  wallLists: () => [...blogKeys.all, "wall-list"] as const,
  wallList: ({ userId, ...page }: BlogWallPostsParams) =>
    [...blogKeys.wallLists(), userId, pageOf(page)] as const,
  /** Every page of the saved posts. */
  savedLists: () => [...blogKeys.all, "saved-list"] as const,
  savedList: (params: BlogPageParams = {}) =>
    [...blogKeys.savedLists(), pageOf(params)] as const,
  savedCount: () => [...blogKeys.all, "saved-count"] as const,
  /** Every post read in full. */
  postDetails: () => [...blogKeys.all, "post"] as const,
  postDetail: (id: string) => [...blogKeys.postDetails(), id] as const,
  /** The post as its editor reads it: a read of its own, so it is never the copy a reader left in the cache. */
  postForEdit: (id: string) => [...blogKeys.all, "post-for-edit", id] as const,
  /** Every page of one post's comments. */
  commentLists: (postId: string) =>
    [...blogKeys.all, "comment-list", postId] as const,
  commentList: ({ postId, ...page }: BlogCommentsParams) =>
    [...blogKeys.commentLists(postId), pageOf(page)] as const,
  tagCatalogue: () => [...blogKeys.all, "tag-catalogue"] as const,
  /** Every recommendation list, whatever its length. */
  recommendationLists: () => [...blogKeys.all, "recommendations"] as const,
  recommendations: (params: BlogRecommendationsParams = {}) =>
    [
      ...blogKeys.recommendationLists(),
      { limit: recommendationLimit(params) },
    ] as const,
  searchSuggestions: ({ q, size }: BlogSearchSuggestParams) =>
    [
      ...blogKeys.all,
      "search-suggestions",
      { q, size: pageOf({ size }).size },
    ] as const,
  /** Every page of the moderators' queue, whatever its filters. */
  adminQueues: () => [...blogKeys.all, "admin-queue"] as const,
  adminQueue: (params: BlogQueueParams = {}) =>
    [...blogKeys.adminQueues(), queueQuery(params)] as const,
  adminTarget: (type: BlogTargetType, id: string) =>
    [...blogKeys.all, "admin-target", type, id] as const,
};

export const blogQueries = {
  /** The feed: every learner's published posts, narrowed and ordered as asked. */
  postList: (api: ApiClient, params: BlogPostsParams = {}) =>
    queryOptions({
      queryKey: blogKeys.postList(params),
      queryFn: ({ signal }) => readPosts(api, params, signal),
    }),

  /**
   * One account's posts, newest first, as its wall lists them. Which posts the
   * viewer may see is the backend's to decide: their own wall also holds the
   * ones a moderator hid or removed.
   */
  wallList: (api: ApiClient, params: BlogWallPostsParams) =>
    queryOptions({
      queryKey: blogKeys.wallList(params),
      queryFn: ({ signal }) =>
        readPosts(
          api,
          { authorId: params.userId, sort: "NEWEST", ...pageOf(params) },
          signal,
        ),
    }),

  /** The posts the viewer saved and may still read, the latest save first. */
  savedList: (api: ApiClient, params: BlogPageParams = {}) =>
    queryOptions({
      queryKey: blogKeys.savedList(params),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/blog/saved-posts", {
            params: { query: pageOf(params) },
            signal,
          }),
        ) as Promise<BlogPostPage>,
    }),

  /** How many posts the viewer saved: a page of one, for its total. */
  savedCount: (api: ApiClient) =>
    queryOptions({
      queryKey: blogKeys.savedCount(),
      queryFn: async ({ signal }) =>
        (
          await unwrap(
            api.GET("/api/blog/saved-posts", {
              params: { query: { page: 0, size: 1 } },
              signal,
            }),
          )
        ).totalItems,
    }),

  /** One post in full. The backend answers `BLOG_POST_NOT_FOUND` for one that is not there or that the viewer may not see. */
  postDetail: (api: ApiClient, id: string) =>
    queryOptions({
      queryKey: blogKeys.postDetail(id),
      queryFn: ({ signal }) => readPost(api, id, signal),
    }),

  /**
   * The post to edit. The `version` a save is made against is the server's, so
   * a screen reads this with `gcTime: 0` and keeps the first answer it gets:
   * nothing is left to be shown for the next edit before the server answers.
   */
  postForEdit: (api: ApiClient, id: string) =>
    queryOptions({
      queryKey: blogKeys.postForEdit(id),
      queryFn: ({ signal }) => readPost(api, id, signal),
    }),

  /** A page of a post's comments, oldest first. */
  commentList: (api: ApiClient, params: BlogCommentsParams) =>
    queryOptions({
      queryKey: blogKeys.commentList(params),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/blog/posts/{id}/comments", {
            params: { path: { id: params.postId }, query: pageOf(params) },
            signal,
          }),
        ) as Promise<BlogCommentPage>,
    }),

  /** The words a post may be tagged with. A screen that can do without a fresh copy sets `staleTime: Infinity`. */
  tagCatalogue: (api: ApiClient) =>
    queryOptions({
      queryKey: blogKeys.tagCatalogue(),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/blog/tags", { signal }),
        ) as Promise<BlogTagCatalogue>,
    }),

  /** The best posts for the viewer, each with why; 3 unless asked for more, 10 at most. Empty when nothing qualifies. */
  recommendations: (api: ApiClient, params: BlogRecommendationsParams = {}) =>
    queryOptions({
      queryKey: blogKeys.recommendations(params),
      queryFn: async ({ signal }): Promise<BlogRecommendation[]> => {
        const recommendations = await unwrap(
          api.GET("/api/blog/recommendations", {
            params: { query: { limit: recommendationLimit(params) } },
            signal,
          }),
        );
        return recommendations.map(({ post, reason }) => ({
          post: post as BlogPostSummary,
          kind: reason.kind as BlogRecommendationKind,
          matchedTags: reason.matchedTags as BlogTag[],
        }));
      },
    }),

  /** The first few titles that match a word, newest first, and how many there are in all. */
  searchSuggestions: (api: ApiClient, params: BlogSearchSuggestParams) =>
    queryOptions({
      queryKey: blogKeys.searchSuggestions(params),
      queryFn: ({ signal }) =>
        readPosts(
          api,
          { q: params.q, sort: "NEWEST", page: 0, size: params.size },
          signal,
        ),
    }),

  /** Moderators only: what has been reported and waits, one row for each piece of content. */
  adminQueue: (api: ApiClient, params: BlogQueueParams = {}) =>
    queryOptions({
      queryKey: blogKeys.adminQueue(params),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/admin/blog/queue", {
            params: { query: queueQuery(params) },
            signal,
          }),
        ) as Promise<ModerationQueuePage>,
    }),

  /** Moderators only: one reported post or comment, in any state, with every report about it. */
  adminTarget: (api: ApiClient, type: BlogTargetType, id: string) =>
    queryOptions({
      queryKey: blogKeys.adminTarget(type, id),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/admin/blog/targets/{type}/{id}", {
            params: { path: targetPath(type, id) },
            signal,
          }),
        ) as Promise<ModerationTarget>,
    }),
};

function postRequest({ title, body, tags }: SaveBlogPostInput) {
  return {
    title,
    body,
    tags: tags.map(({ kind, value }) => ({ kind, value })),
  };
}

/**
 * None of them touches the cache: the screen that writes decides what to
 * refresh or edit, as the GraphQL screens did. What GraphQL kept fresh by
 * itself - a post or a comment replacing what the cache held under its id - is
 * the caller's `setQueryData` now.
 */
export const blogMutations = {
  /** Refused with `BLOG_TITLE_INVALID`, `BLOG_BODY_INVALID`, `BLOG_TOO_MANY_TAGS`, `BLOG_TAG_INVALID`, `BLOG_TOO_MANY_IMAGES` or `BLOG_IMAGE_NOT_UPLOADED`. */
  createPost: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...blogKeys.all, "create-post"],
      mutationFn: async (input: SaveBlogPostInput) =>
        (await unwrap(
          api.POST("/api/blog/posts", { body: postRequest(input) }),
        )) as BlogPost,
    }),

  /** Refused with `BLOG_POST_STALE` when the post changed since the `version` the save was made against, and with the codes of `createPost`. */
  updatePost: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...blogKeys.all, "update-post"],
      mutationFn: async ({
        id,
        input,
        version,
      }: {
        id: string;
        input: SaveBlogPostInput;
        version: number;
      }) =>
        (await unwrap(
          api.PUT("/api/blog/posts/{id}", {
            params: { path: { id } },
            body: { ...postRequest(input), version },
          }),
        )) as BlogPost,
    }),

  /** Answers with no content. */
  deletePost: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...blogKeys.all, "delete-post"],
      mutationFn: ({ id }: { id: string }) =>
        unwrap(
          api.DELETE("/api/blog/posts/{id}", { params: { path: { id } } }),
        ),
    }),

  likePost: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...blogKeys.all, "like-post"],
      mutationFn: ({ id }: { id: string }) =>
        unwrap(
          api.PUT("/api/blog/posts/{id}/like", { params: { path: { id } } }),
        ),
    }),

  unlikePost: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...blogKeys.all, "unlike-post"],
      mutationFn: ({ id }: { id: string }) =>
        unwrap(
          api.DELETE("/api/blog/posts/{id}/like", {
            params: { path: { id } },
          }),
        ),
    }),

  savePost: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...blogKeys.all, "save-post"],
      mutationFn: async ({ id }: { id: string }): Promise<BlogSaveState> => {
        const { saved } = await unwrap(
          api.PUT("/api/blog/posts/{id}/save", { params: { path: { id } } }),
        );
        return { postId: id, saved };
      },
    }),

  unsavePost: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...blogKeys.all, "unsave-post"],
      mutationFn: async ({ id }: { id: string }): Promise<BlogSaveState> => {
        const { saved } = await unwrap(
          api.DELETE("/api/blog/posts/{id}/save", {
            params: { path: { id } },
          }),
        );
        return { postId: id, saved };
      },
    }),

  /** Refused with `BLOG_COMMENT_INVALID`. */
  createComment: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...blogKeys.all, "create-comment"],
      mutationFn: async ({ postId, body }: { postId: string; body: string }) =>
        (await unwrap(
          api.POST("/api/blog/posts/{id}/comments", {
            params: { path: { id: postId } },
            body: { body },
          }),
        )) as BlogComment,
    }),

  updateComment: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...blogKeys.all, "update-comment"],
      mutationFn: async ({ id, body }: { id: string; body: string }) =>
        (await unwrap(
          api.PUT("/api/blog/comments/{commentId}", {
            params: { path: { commentId: id } },
            body: { body },
          }),
        )) as BlogComment,
    }),

  /** Answers with no content. */
  deleteComment: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...blogKeys.all, "delete-comment"],
      mutationFn: ({ id }: { id: string }) =>
        unwrap(
          api.DELETE("/api/blog/comments/{commentId}", {
            params: { path: { commentId: id } },
          }),
        ),
    }),

  /** Asks for an address to PUT an image to; the type and size are bound into it. Refused with `BLOG_IMAGE_INVALID`. */
  startImageUpload: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...blogKeys.all, "start-image-upload"],
      mutationFn: ({
        contentType,
        contentLength,
      }: {
        contentType: string;
        contentLength: number;
      }) =>
        unwrap(
          api.POST("/api/blog/images", {
            body: { contentType, contentLength },
          }),
        ),
    }),

  /** A second report of the same post by the same person while theirs is open answers with the open one. */
  reportPost: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...blogKeys.all, "report-post"],
      mutationFn: async ({
        id,
        reason,
        detail,
      }: {
        id: string;
        reason: BlogReportReason;
        detail?: string | null;
      }) =>
        (await unwrap(
          api.POST("/api/blog/posts/{id}/reports", {
            params: { path: { id } },
            body: { reason, detail: detail ?? undefined },
          }),
        )) as BlogReport,
    }),

  reportComment: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...blogKeys.all, "report-comment"],
      mutationFn: async ({
        id,
        reason,
        detail,
      }: {
        id: string;
        reason: BlogReportReason;
        detail?: string | null;
      }) =>
        (await unwrap(
          api.POST("/api/blog/comments/{id}/reports", {
            params: { path: { id } },
            body: { reason, detail: detail ?? undefined },
          }),
        )) as BlogReport,
    }),

  /** Moderators only. Answers with the content as it is afterwards. */
  moderate: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...blogKeys.all, "moderate"],
      mutationFn: async ({
        type,
        id,
        action,
        reason,
      }: {
        type: BlogTargetType;
        id: string;
        action: BlogModerationAction;
        reason: string;
      }) =>
        (await unwrap(
          api.POST("/api/admin/blog/targets/{type}/{id}/actions", {
            params: { path: targetPath(type, id) },
            body: { action, reason },
          }),
        )) as ModerationTarget,
    }),
};
