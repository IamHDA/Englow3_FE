"use client";

import { blogMutations } from "@englow3/api";
import {
  useMutation,
  useQueryClient,
  type QueryKey,
} from "@tanstack/react-query";
import { useCallback, useRef, useState } from "react";

import { api } from "@/lib/api/client";

import { writeSavedState } from "./blogCache";

/** What a bookmark needs to know of a post to turn it the other way. */
export type SavablePost = {
  id: string;
  savedByMe: boolean;
};

type Options = {
  /** The save or unsave was refused or never got there: the bookmark is back as it was. */
  onError: (error: unknown) => void;
  /**
   * The queries on the screen that a save changes the answer of - the count on
   * the "Đã lưu" button, the saved list, the recommendations, which leave out
   * what is saved - as the key every one of them starts with. Those that are on
   * screen are asked again once the call went through.
   */
  refetch: readonly QueryKey[];
};

/**
 * Saving and unsaving a post, optimistically: the bookmark turns at once, takes
 * the state the backend answers with, and goes back to what it was if the call
 * fails. The state is written to every cached card of the post, and the
 * rollback to the same ones, so it cannot be missed on any path of failure.
 *
 * One call at a time: a second tap while one is in flight is ignored.
 */
export function useBlogSave({ onError, refetch }: Options) {
  const client = useQueryClient();
  const save = useMutation(blogMutations.savePost(api));
  const unsave = useMutation(blogMutations.unsavePost(api));
  const [pendingId, setPendingId] = useState<string | null>(null);
  const inFlight = useRef(false);
  const { mutateAsync: sendSave } = save;
  const { mutateAsync: sendUnsave } = unsave;

  const toggle = useCallback(
    async (post: SavablePost) => {
      if (inFlight.current) return;
      inFlight.current = true;
      setPendingId(post.id);
      const saving = !post.savedByMe;
      writeSavedState(client, post.id, saving);
      try {
        const state = await (saving ? sendSave : sendUnsave)({ id: post.id });
        writeSavedState(client, post.id, state.saved);
        for (const queryKey of refetch) {
          void client.invalidateQueries({ queryKey, refetchType: "active" });
        }
      } catch (error) {
        writeSavedState(client, post.id, post.savedByMe);
        onError(error);
      } finally {
        inFlight.current = false;
        setPendingId(null);
      }
    },
    [client, sendSave, sendUnsave, onError, refetch],
  );

  return { toggle, pendingId };
}
