import {
  blogKeys,
  type BlogPost,
  type BlogPostPage,
  type BlogPostSummary,
  type BlogRecommendation,
} from "@englow3/api";
import type { QueryClient } from "@tanstack/react-query";

/*
 * A post lives in several answers at once: a card of the feed, of the saved
 * list, of a wall and of the recommendations is a summary of it, and the page
 * that reads it holds it in full. Each answer holds its own copy, so a write
 * that changes the post - a like, a save, a delete - reaches the copies
 * the way these functions say.
 */

const PAGE_PREFIXES = () => [
  blogKeys.postLists(),
  blogKeys.savedLists(),
  blogKeys.wallLists(),
];

/** Changes the summary of one post wherever a card of it is cached. */
function patchSummaries(
  client: QueryClient,
  postId: string,
  change: Partial<BlogPostSummary>,
): void {
  const patch = (post: BlogPostSummary): BlogPostSummary =>
    post.id === postId ? { ...post, ...change } : post;
  for (const queryKey of PAGE_PREFIXES()) {
    client.setQueriesData<BlogPostPage>(
      { queryKey },
      (page) => page && { ...page, items: page.items.map(patch) },
    );
  }
  client.setQueriesData<BlogRecommendation[]>(
    { queryKey: blogKeys.recommendationLists() },
    (recommendations) =>
      recommendations?.map((entry) => ({ ...entry, post: patch(entry.post) })),
  );
}

/** What a like button shows of a post: whether the viewer likes it and how many do. */
export type LikeState = { liked: boolean; likeCount: number };

/** The likes of a post, on the card of every answer that holds one and on the post itself. */
export function writeLikeState(
  client: QueryClient,
  postId: string,
  { liked, likeCount }: LikeState,
): void {
  patchSummaries(client, postId, { likedByMe: liked, likeCount });
  client.setQueryData<BlogPost>(
    blogKeys.postDetail(postId),
    (post) => post && { ...post, likedByMe: liked, likeCount },
  );
}

/** Whether a post is saved, on the card of every answer that holds one. A post read in full does not say. */
export function writeSavedState(
  client: QueryClient,
  postId: string,
  saved: boolean,
): void {
  patchSummaries(client, postId, { savedByMe: saved });
}

/**
 * A post that is gone: its card leaves every answer that held one, as an
 * evicted record left every list that pointed at it. The pages keep their
 * counts until they are read again.
 */
export function dropPostFromLists(client: QueryClient, postId: string): void {
  for (const queryKey of PAGE_PREFIXES()) {
    client.setQueriesData<BlogPostPage>(
      { queryKey },
      (page) =>
        page && {
          ...page,
          items: page.items.filter((post) => post.id !== postId),
        },
    );
  }
  client.setQueriesData<BlogRecommendation[]>(
    { queryKey: blogKeys.recommendationLists() },
    (recommendations) =>
      recommendations?.filter((entry) => entry.post.id !== postId),
  );
}
