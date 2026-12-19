import {
  blogKeys,
  type BlogPost,
  type BlogPostPage,
  type BlogPostSummary,
  type BlogRecommendation,
} from "@englow3/api";
import type { QueryClient } from "@tanstack/react-query";

/** A card of a post, as the lists hold it. */
export function summary(
  id: string,
  change: Partial<BlogPostSummary> = {},
): BlogPostSummary {
  return {
    id,
    title: `Post ${id}`,
    excerpt: "",
    author: null,
    status: "PUBLISHED",
    tags: [],
    likeCount: 5,
    commentCount: 0,
    likedByMe: false,
    savedByMe: false,
    createdAt: "2026-01-01T00:00:00Z",
    editedAt: null,
    ...change,
  };
}

export function page(...items: BlogPostSummary[]): BlogPostPage {
  return {
    items,
    page: 0,
    size: 10,
    totalItems: items.length,
    totalPages: 1,
  };
}

/** A post in full. */
export function post(id: string, change: Partial<BlogPost> = {}): BlogPost {
  return {
    id,
    title: `Post ${id}`,
    body: "Body",
    images: [],
    author: null,
    tags: [],
    status: "PUBLISHED",
    version: 1,
    likeCount: 5,
    commentCount: 0,
    likedByMe: false,
    canEdit: false,
    canInteract: true,
    createdAt: "2026-01-01T00:00:00Z",
    editedAt: null,
    moderationNote: null,
    ...change,
  };
}

/** Every answer that holds the post "p1" as a card or in full, with the likes and the bookmark it starts from. */
export function seed(
  client: QueryClient,
  start: { likedByMe: boolean; likeCount: number; savedByMe: boolean },
) {
  const card = summary("p1", start);
  client.setQueryData(blogKeys.postList(), page(card, summary("p2")));
  client.setQueryData(blogKeys.savedList(), page(card));
  client.setQueryData(blogKeys.wallList({ userId: "u1" }), page(card));
  client.setQueryData<BlogRecommendation[]>(blogKeys.recommendations(), [
    { post: card, kind: "LATEST", matchedTags: [] },
  ]);
  client.setQueryData(
    blogKeys.postDetail("p1"),
    post("p1", { likedByMe: start.likedByMe, likeCount: start.likeCount }),
  );
}

/** Every card of "p1" that is cached, whichever answer holds it, and the post in full. */
export function cardsOf(client: QueryClient, id = "p1") {
  const pages = [
    client.getQueryData<BlogPostPage>(blogKeys.postList()),
    client.getQueryData<BlogPostPage>(blogKeys.savedList()),
    client.getQueryData<BlogPostPage>(blogKeys.wallList({ userId: "u1" })),
  ];
  const recommended = client.getQueryData<BlogRecommendation[]>(
    blogKeys.recommendations(),
  );
  return {
    cards: [
      ...pages.map((entry) => entry?.items.find((card) => card.id === id)),
      recommended?.find((entry) => entry.post.id === id)?.post,
    ],
    detail: client.getQueryData<BlogPost>(blogKeys.postDetail(id)),
  };
}
