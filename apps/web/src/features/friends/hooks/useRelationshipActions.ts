"use client";

import {
  friendshipKeys,
  friendshipMutations,
  friendshipQueries,
} from "@englow3/api";
import { notifications } from "@mantine/notifications";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useCallback, useRef, useState } from "react";

import { api } from "@/lib/api/client";
import type { FriendsTranslations } from "@/shared/constants/translations";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { backendCodeOf } from "@/shared/network/loadError";

import {
  BACKEND_CODES,
  FRIENDS_MAX_PAGE_SIZE,
  MIN_SEARCH_TERM_LENGTH,
} from "../constants/friends";
import type {
  ConfirmableActionKind,
  PendingRelationshipAction,
  RelationshipActionHandler,
  RelationshipActionKind,
  RelationshipConfirmation,
  RelationshipTarget,
} from "../types";

/** A refusal the screen itself detected, carrying the backend code a real refusal would have had. */
class ActionRefused extends Error {
  constructor(readonly backendCode: string) {
    super(backendCode);
    this.name = "ActionRefused";
  }
}

function isConfirmable(
  kind: RelationshipActionKind,
): kind is ConfirmableActionKind {
  switch (kind) {
    case "unfriend":
      return true;
    case "send":
    case "accept":
    case "decline":
    case "cancel":
      return false;
    default: {
      const unreachable: never = kind;
      return unreachable;
    }
  }
}

/** Which sentence of `success` tells the person it worked. */
type SuccessKey = keyof FriendsTranslations["success"];

function messageFor(error: unknown, copy: FriendsTranslations): string {
  const code =
    error instanceof ActionRefused ? error.backendCode : backendCodeOf(error);
  const sentence =
    code && Object.hasOwn(copy.backendErrors, code)
      ? copy.backendErrors[code as keyof FriendsTranslations["backendErrors"]]
      : copy.genericError;
  return sentence.replace("{min}", String(MIN_SEARCH_TERM_LENGTH));
}

/**
 * Everything a button on a person's row or wall can do: the four friendship
 * mutations, the "are you sure" step for the one that takes something away, the
 * toast for what happened and a refresh of the screens that show who stands
 * where. One action at a time - a second tap while one is in flight is ignored.
 *
 * What is allowed is the backend's to say: a refusal arrives as a code and is
 * shown as a sentence, never decided here.
 */
export function useRelationshipActions() {
  const { t } = useLanguage();
  const copy = t.friends;
  const client = useQueryClient();
  const { mutateAsync: sendRequest } = useMutation(
    friendshipMutations.sendRequest(api),
  );
  const { mutateAsync: acceptRequest } = useMutation(
    friendshipMutations.acceptRequest(api),
  );
  const { mutateAsync: withdrawRequest } = useMutation(
    friendshipMutations.withdrawRequest(api),
  );
  const { mutateAsync: unfriend } = useMutation(
    friendshipMutations.unfriend(api),
  );

  const [pending, setPending] = useState<PendingRelationshipAction | null>(
    null,
  );
  const [confirming, setConfirming] = useState<RelationshipConfirmation | null>(
    null,
  );
  const inFlight = useRef(false);

  /**
   * Refresh only what is on screen and shows a friendship (every query under
   * `friendshipKeys.all`); everything else keeps its data, and a list that is
   * not on screen is refreshed when it is next opened.
   */
  const refreshAffected = useCallback(async () => {
    try {
      await client.invalidateQueries({
        queryKey: friendshipKeys.all,
        refetchType: "active",
      });
    } catch {
      // The action itself went through; a list that fails to refresh shows its
      // own error and retry the next time it is asked.
    }
  }, [client]);

  /**
   * The backend reveals the id of a request only to the person who received
   * it. To cancel one the viewer sent from somewhere that does not list it (a
   * wall, a search result), find it among the sent requests.
   */
  const findSentRequestId = useCallback(
    async (userId: string): Promise<string | null> => {
      for (let page = 0; ; page += 1) {
        // Always asked of the backend, never answered from what a list kept.
        const sent = await client.fetchQuery({
          ...friendshipQueries.outgoingRequests(api, {
            page,
            size: FRIENDS_MAX_PAGE_SIZE,
          }),
          staleTime: 0,
        });
        const found = sent.items.find((item) => item.userId === userId);
        if (found) return found.requestId;
        if (page + 1 >= sent.totalPages) return null;
      }
    },
    [client],
  );

  /** Runs one action and returns which sentence of `success` tells the person it worked. */
  const run = useCallback(
    async (
      kind: RelationshipActionKind,
      target: RelationshipTarget,
    ): Promise<SuccessKey> => {
      const requestId = () => {
        if (!target.requestId) {
          throw new ActionRefused(BACKEND_CODES.friendRequestNotFound);
        }
        return target.requestId;
      };
      switch (kind) {
        case "send": {
          const outcome = await sendRequest({ addresseeId: target.userId });
          return outcome.status === "ACCEPTED" ? "nowFriends" : "send";
        }
        case "accept":
          await acceptRequest({ requestId: requestId() });
          break;
        case "decline":
          await withdrawRequest({ requestId: requestId() });
          break;
        case "cancel": {
          const id =
            target.requestId ?? (await findSentRequestId(target.userId));
          if (!id) throw new ActionRefused(BACKEND_CODES.friendRequestNotFound);
          await withdrawRequest({ requestId: id });
          break;
        }
        case "unfriend":
          await unfriend({ userId: target.userId });
          break;
        default: {
          const unreachable: never = kind;
          return unreachable;
        }
      }
      return kind;
    },
    [sendRequest, acceptRequest, withdrawRequest, unfriend, findSentRequestId],
  );

  const execute = useCallback(
    async (kind: RelationshipActionKind, target: RelationshipTarget) => {
      if (inFlight.current) return;
      inFlight.current = true;
      setPending({ kind, userId: target.userId });
      try {
        const done = await run(kind, target);
        notifications.show({ color: "teal", message: copy.success[done] });
        await refreshAffected();
      } catch (error) {
        notifications.show({
          color: "warn",
          title: copy.actionErrorTitle,
          message: messageFor(error, copy),
        });
        // A refusal by the backend usually means the screen was out of date
        // (the request was already answered, the friendship already gone).
        // A failure with no code - the server unreachable - changed nothing.
        if (error instanceof ActionRefused || backendCodeOf(error)) {
          await refreshAffected();
        }
      } finally {
        inFlight.current = false;
        setPending(null);
      }
    },
    [run, refreshAffected, copy],
  );

  const perform: RelationshipActionHandler = useCallback(
    (kind, target) => {
      if (isConfirmable(kind)) {
        setConfirming({ kind, target });
        return;
      }
      void execute(kind, target);
    },
    [execute],
  );

  const confirm = useCallback(async () => {
    if (!confirming) return;
    await execute(confirming.kind, confirming.target);
    setConfirming(null);
  }, [confirming, execute]);

  const cancelConfirmation = useCallback(() => setConfirming(null), []);

  return {
    perform,
    pending,
    confirmation: {
      confirming,
      loading: pending !== null,
      onConfirm: confirm,
      onCancel: cancelConfirmation,
    },
  };
}
