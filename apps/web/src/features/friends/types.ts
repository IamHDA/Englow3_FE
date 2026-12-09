import type {
  Friend,
  FriendRequest,
  LearnerSearchResult,
  WallProfile,
} from "@englow3/api";

export type FriendItem = Friend;
export type FriendRequestItem = FriendRequest;
export type LearnerSearchItem = LearnerSearchResult;
export type { WallProfile };

/**
 * What a button on someone's row or wall can ask for. Five wishes, four
 * mutations: declining a request someone sent and cancelling one you sent are
 * both a withdrawal on the backend, but they say different things to the person.
 */
export type RelationshipActionKind =
  "send" | "accept" | "decline" | "cancel" | "unfriend";

/** The kinds that ask "are you sure?" first: the one that takes something away. */
export type ConfirmableActionKind = Extract<RelationshipActionKind, "unfriend">;

/** What the person has been asked to confirm, and about whom. */
export type RelationshipConfirmation = {
  kind: ConfirmableActionKind;
  target: RelationshipTarget;
};

/** Who an action is about, as much as the screen that shows them knows. */
export type RelationshipTarget = {
  userId: string;
  displayName: string;
  /**
   * The request to answer. The backend gives it only for a request the viewer
   * received (relationships, search) - for one the viewer sent it is absent
   * outside the "sent" list, and cancelling then looks it up.
   */
  requestId?: string | null;
};

/** The action in flight, and whose it is: only that person's buttons spin. */
export type PendingRelationshipAction = {
  kind: RelationshipActionKind;
  userId: string;
};

export type RelationshipActionHandler = (
  kind: RelationshipActionKind,
  target: RelationshipTarget,
) => void;
