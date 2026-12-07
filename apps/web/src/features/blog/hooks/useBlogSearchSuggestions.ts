"use client";

import { blogQueries, friendshipQueries } from "@englow3/api";
import { useQuery } from "@tanstack/react-query";

import { api } from "@/lib/api/client";

import { SUGGESTED_PEOPLE, SUGGESTED_POSTS } from "../constants/blog";
import type {
  PersonSuggestionData,
  PostSuggestionData,
  SuggestionGroup,
} from "../types";

export type BlogSearchSuggestions = {
  posts: SuggestionGroup<PostSuggestionData>;
  /**
   * Null when there are no people to look for: a Staff or Admin account is not
   * a learner, the backend refuses the search for it, so nothing is asked.
   */
  people: SuggestionGroup<PersonSuggestionData> | null;
};

/**
 * What the search box's dropdown lists for a settled term: the first few posts
 * by title and, for a learner, the first few people by name. The two are asked
 * at the same time and each answers for itself - one failing leaves the other.
 * Nothing is asked for no term.
 */
export function useBlogSearchSuggestions(
  term: string | null,
  includePeople: boolean,
): BlogSearchSuggestions {
  // A term's titles are asked once and then kept, as a query with no policy of
  // its own was.
  const posts = useQuery({
    ...blogQueries.searchSuggestions(api, {
      q: term ?? "",
      size: SUGGESTED_POSTS,
    }),
    enabled: term !== null,
    staleTime: Infinity,
  });
  // A relationship moves as people are befriended or unfriended, so a settled
  // term is always asked again and the answer kept meanwhile is shown.
  const people = useQuery({
    ...friendshipQueries.searchLearners(api, {
      q: term ?? "",
      size: SUGGESTED_PEOPLE,
    }),
    enabled: term !== null && includePeople,
  });

  return {
    posts: posts.data
      ? {
          status: "ready",
          items: posts.data.items,
          total: posts.data.totalItems,
        }
      : posts.error
        ? { status: "failed" }
        : { status: "loading" },
    people: !includePeople
      ? null
      : people.data
        ? {
            status: "ready",
            items: people.data.items,
            total: people.data.totalItems,
          }
        : people.error
          ? { status: "failed" }
          : { status: "loading" },
  };
}
