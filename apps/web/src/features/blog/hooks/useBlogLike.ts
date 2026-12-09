"use client";

import { blogMutations } from "@englow3/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useCallback, useRef, useState } from "react";

import { api } from "@/lib/api/client";

import { writeLikeState, type LikeState } from "./blogCache";

/** What a like button needs to know of a post to turn it the other way. */
export type LikeablePost = {
  id: string;
  likedByMe: boolean;
  likeCount: number;
};

type Options = {
  /** The like or unlike was refused or never got there: the state is back as it was. */
  onError: (error: unknown) => void;
};

/**
 * Liking and unliking a post, optimistically: the heart and the count turn at
 * once, then take the state the backend answers with (a count somebody else
 * moved in the meantime), and go back to what they were if the call fails. The
 * state is written to every cached copy of the post - the card in a list, the
 * saved list, a wall or the recommendations, and the page that reads it - and
 * the rollback is written to the same ones, so it cannot be missed on any path
 * of failure.
 *
 * One call at a time: a second tap while one is in flight is ignored.
 */
export function useBlogLike({ onError }: Options) {
  const client = useQueryClient();
  const like = useMutation(blogMutations.likePost(api));
  const unlike = useMutation(blogMutations.unlikePost(api));
  const [pendingId, setPendingId] = useState<string | null>(null);
  const inFlight = useRef(false);
  const { mutateAsync: sendLike } = like;
  const { mutateAsync: sendUnlike } = unlike;

  const toggle = useCallback(
    async (post: LikeablePost) => {
      if (inFlight.current) return;
      inFlight.current = true;
      setPendingId(post.id);
      const liking = !post.likedByMe;
      const before: LikeState = {
        liked: post.likedByMe,
        likeCount: post.likeCount,
      };
      writeLikeState(client, post.id, {
        liked: liking,
        likeCount: Math.max(0, post.likeCount + (liking ? 1 : -1)),
      });
      try {
        const state = await (liking ? sendLike : sendUnlike)({ id: post.id });
        writeLikeState(client, post.id, state);
      } catch (error) {
        writeLikeState(client, post.id, before);
        onError(error);
      } finally {
        inFlight.current = false;
        setPendingId(null);
      }
    },
    [client, sendLike, sendUnlike, onError],
  );

  return { toggle, pendingId };
}
