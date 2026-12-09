import type {
  BlogAuthor,
  BlogComment,
  BlogImage,
  BlogPost,
  BlogPostPage,
  BlogPostSummary,
  BlogRecommendation,
  BlogTag,
  BlogTagCatalogue,
  LearnerSearchResult,
  ModerationQueueItem,
  ModerationTarget,
} from "@englow3/api";

/** The person behind a post or a comment. Null wherever one appears: the account was erased. */
export type BlogAuthorData = BlogAuthor;

export type BlogTagData = BlogTag;

/** A post as a card shows it, in a list or on a wall. */
export type BlogPostSummaryData = BlogPostSummary;

export type BlogPostPageData = BlogPostPage;

/** A post in full: to read, and to edit. */
export type BlogPostData = BlogPost;

export type BlogImageData = BlogImage;

export type BlogCommentData = BlogComment;

export type BlogTagCatalogueData = BlogTagCatalogue;

export type ModerationQueueItemData = ModerationQueueItem;

export type ModerationTargetData = ModerationTarget;

/** A post with the reason it is recommended. */
export type BlogRecommendationData = BlogRecommendation;

/** A post in the search box's dropdown: its title, tags and date. */
export type PostSuggestionData = BlogPostSummary;

/** A person in the search box's dropdown, as the friends search finds them. */
export type PersonSuggestionData = LearnerSearchResult;

/** One group of the dropdown: still loading, failed, or the first few and how many there are in all. */
export type SuggestionGroup<Item> =
  | { status: "loading" }
  | { status: "failed" }
  | { status: "ready"; items: Item[]; total: number };
