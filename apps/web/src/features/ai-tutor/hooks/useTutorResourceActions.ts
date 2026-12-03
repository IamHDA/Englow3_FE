"use client";

import { useState } from "react";

import {
  useCreateTutorResourceMutation,
  useReviewTutorResourceMutation,
  useUpdateTutorResourceMutation,
} from "@/lib/graphql/generated/hooks";

import {
  NEW_RESOURCE,
  NEW_RESOURCE_ROW_VERSION,
  TutorResourceAction,
  TutorResourceStatus,
  type NewResource,
  type TutorDecisionAction,
} from "../constants/tutorReview";
import type { TutorResource } from "../types";

type TutorResourceActionsOptions = {
  /** Runs one task at a time and reports whether it finished. */
  run: (task: () => Promise<unknown>) => Promise<boolean>;
  /** Reports the banner message to show - or null to clear it. */
  onError: (message: string | null) => void;
  /** Reloads the list of resources on screen. */
  refetch: () => Promise<unknown>;
  /**
   * Narrows the list to one status, from its first page. Returns whether that
   * moved the list: if so, the list query loads the new one by itself.
   */
  showStatus: (status: string) => boolean;
};

/**
 * Everything done to the knowledge library: writing a resource in the editor,
 * sending it to be reviewed, publishing it, giving a reason when it is sent
 * back or withdrawn, and starting a new version of a published one.
 *
 * Each action runs as one guarded task and, once the backend has accepted it,
 * reloads the list. A failed save leaves the editor open, so the draft stays.
 * A new version also switches the list to drafts and opens that version for
 * editing, because that is where it now lives. Switching loads the drafts by
 * itself; the list is reloaded here only when it was already showing them.
 */
export function useTutorResourceActions({
  run,
  onError,
  refetch,
  showStatus,
}: TutorResourceActionsOptions) {
  /** The resource in the editor window; null while it is closed. */
  const [editor, setEditor] = useState<TutorResource | NewResource | null>(
    null,
  );
  /** The resource waiting for a written reason, and what is to be done with it. */
  const [decision, setDecision] = useState<{
    id: string;
    action: TutorDecisionAction;
  } | null>(null);
  const [createResource] = useCreateTutorResourceMutation();
  const [updateResource] = useUpdateTutorResourceMutation();
  const [reviewResource] = useReviewTutorResourceMutation();

  function edit(resource: TutorResource | NewResource) {
    setEditor(resource);
    onError(null);
  }

  const closeEditor = () => setEditor(null);

  const save = (title: string, body: string) =>
    run(async () => {
      if (editor === NEW_RESOURCE)
        await createResource({
          variables: {
            input: { title, body, rowVersion: NEW_RESOURCE_ROW_VERSION },
          },
        });
      else if (editor)
        await updateResource({
          variables: {
            id: editor.id,
            input: { title, body, rowVersion: editor.rowVersion },
          },
        });
      setEditor(null);
      await refetch();
    });

  const review = (id: string, action: TutorResourceAction) =>
    run(async () => {
      await reviewResource({ variables: { id, input: { action } } });
      await refetch();
    });

  const submit = (id: string) => review(id, TutorResourceAction.SUBMIT);

  const publish = (id: string) => review(id, TutorResourceAction.PUBLISH);

  const revise = (id: string) =>
    run(async () => {
      const result = await reviewResource({
        variables: { id, input: { action: TutorResourceAction.REVISION } },
      });
      const moved = showStatus(TutorResourceStatus.DRAFT);
      if (result.data) edit(result.data.reviewTutorResource);
      // Once the list has moved to the drafts it loads by itself, and this
      // `refetch` is the one from before the move: it would reload the list
      // that has just left the screen. Only a list already on the first page
      // of drafts has to be asked again.
      if (!moved) await refetch();
    });

  const askDecision = (id: string, action: TutorDecisionAction) =>
    setDecision({ id, action });

  const closeDecision = () => setDecision(null);

  const confirmDecision = async (note: string) => {
    if (!decision) return false;
    return run(async () => {
      await reviewResource({
        variables: {
          id: decision.id,
          input: { action: decision.action, note },
        },
      });
      setDecision(null);
      await refetch();
    });
  };

  return {
    editor,
    decision,
    edit,
    closeEditor,
    save,
    submit,
    publish,
    revise,
    askDecision,
    closeDecision,
    confirmDecision,
  };
}
