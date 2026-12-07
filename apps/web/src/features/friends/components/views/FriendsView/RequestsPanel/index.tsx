"use client";

import { friendshipQueries } from "@englow3/api";
import { useQuery } from "@tanstack/react-query";

import { api } from "@/lib/api/client";
import { useLanguage } from "@/shared/hooks/useLanguage";

import {
  FRIENDS_PAGE_SIZE,
  type RequestDirection,
} from "../../../../constants/friends";
import { usePageNumber } from "../../../../hooks/usePageNumber";
import type {
  PendingRelationshipAction,
  RelationshipActionHandler,
} from "../../../../types";
import { FriendRequestList } from "../../../blocks/FriendRequestList";
import { FriendRequestListSkeleton } from "../../../blocks/FriendRequestList/FriendRequestListSkeleton";
import { PeoplePanel } from "../../../blocks/PeoplePanel";
import { ListLoadError } from "../../../parts/ListLoadError";

type RequestsPanelProps = {
  /** "incoming" is "Lời mời nhận được", "outgoing" is "Lời mời đã gửi". */
  direction: RequestDirection;
  pending: PendingRelationshipAction | null;
  onAction: RelationshipActionHandler;
};

/**
 * One of the two request lists: the requests the viewer received, or the ones
 * they sent. The view keys it by list, so each starts on its own first page.
 */
export function RequestsPanel({
  direction,
  pending,
  onAction,
}: RequestsPanelProps) {
  const { sections } = useLanguage().t.friends;
  const { page, setPage, fitTo } = usePageNumber();
  const incoming = direction === "incoming";

  // Only the list on show is asked for.
  const paging = { page: page - 1, size: FRIENDS_PAGE_SIZE };
  const incomingQuery = useQuery({
    ...friendshipQueries.incomingRequests(api, paging),
    enabled: incoming,
  });
  const outgoingQuery = useQuery({
    ...friendshipQueries.outgoingRequests(api, paging),
    enabled: !incoming,
  });

  const query = incoming ? incomingQuery : outgoingQuery;
  const requests = query.data;
  fitTo(requests?.totalPages);

  const title = incoming ? sections.requests : sections.sent;

  if (!requests) {
    return (
      <PeoplePanel title={title}>
        {query.error && !query.isFetching ? (
          <ListLoadError onRetry={() => void query.refetch()} />
        ) : (
          <FriendRequestListSkeleton />
        )}
      </PeoplePanel>
    );
  }

  return (
    <PeoplePanel title={title} count={requests.totalItems}>
      <FriendRequestList
        direction={direction}
        items={requests.items}
        page={page}
        totalPages={requests.totalPages}
        onPageChange={setPage}
        pending={pending}
        onAction={onAction}
      />
    </PeoplePanel>
  );
}
