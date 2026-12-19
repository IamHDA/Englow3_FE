"use client";

import { blogQueries, friendshipQueries } from "@englow3/api";
import { Stack } from "@mantine/core";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState } from "react";

import { isBackOfficeRole, useAuth } from "@/features/auth";
import {
  WALL_POSTS_PAGE_SIZE,
  WallPosts,
  WallPostsSkeleton,
} from "@/features/blog/wall";
import { api } from "@/lib/api/client";
import { LoadErrorState } from "@/shared/components/LoadErrorState";
import { useLanguage } from "@/shared/hooks/useLanguage";

import { FRIENDS_ROUTES } from "../../../constants/friends";
import { useRelationshipActions } from "../../../hooks/useRelationshipActions";
import { RelationshipConfirmModal } from "../../blocks/RelationshipConfirmModal";
import { WallHeader } from "../../blocks/WallHeader";
import { WallSkeleton } from "../../blocks/WallSkeleton";
import { RelationshipActions } from "../../parts/RelationshipActions";

/**
 * /people/[userId]: the wall of one account. How the viewer stands with it, its
 * friend count and its profile come from the REST API as one read
 * (`friendshipQueries.wall`). The posts are the blog's own REST read, asked at
 * the same time; the wall is drawn once both have answered - and if the posts
 * fail it is drawn all the same, with the posts section saying so.
 */
export function WallView({ userId }: { userId: string }) {
  const { t } = useLanguage();
  const copy = t.friends.wall;
  const back = { href: FRIENDS_ROUTES.home, label: copy.backLabel };
  const { session } = useAuth();
  const [postsPage, setPostsPage] = useState(1);
  // Who stands where changes without this screen's help, so a visit always asks
  // again and shows what it has meanwhile.
  const wallQuery = useQuery(friendshipQueries.wall(api, userId));
  // Asking for another page of posts is a new query: until it answers, the
  // posts that were on screen are what is shown.
  const postsQuery = useQuery({
    ...blogQueries.wallList(api, {
      userId,
      page: postsPage - 1,
      size: WALL_POSTS_PAGE_SIZE,
    }),
    placeholderData: keepPreviousData,
  });
  const actions = useRelationshipActions();
  const retry = () => {
    void wallQuery.refetch();
    void postsQuery.refetch();
  };

  const wall = wallQuery.data;
  const posts = postsQuery.data;
  const changingPage = postsQuery.isPlaceholderData;
  // The posts have a verdict once they arrived or failed: a failure is the
  // posts section's to show, not the page's.
  const postsSettled = posts !== undefined || postsQuery.isError;
  if (!wall || !postsSettled) {
    // Neither the wall nor a verdict yet: loading, or the wall failed (an id
    // that names no account, or a malformed one, is "not found": nothing could
    // ever be there).
    const error = wallQuery.error;
    const loading = wallQuery.isFetching || postsQuery.isFetching;
    return loading || !error ? (
      <Stack gap="xl">
        <WallSkeleton />
        <WallPostsSkeleton />
      </Stack>
    ) : (
      <LoadErrorState
        error={error}
        thing={copy.thing}
        back={back}
        notFoundDescription={copy.notFoundDescription}
        onRetry={retry}
      />
    );
  }

  const { relationship, profile, friendCount } = wall;
  const target = {
    userId,
    displayName: profile.displayName,
    requestId: relationship.requestId,
  };
  const buttons = (
    <RelationshipActions
      status={relationship.status}
      target={target}
      pending={actions.pending}
      onAction={actions.perform}
      showFriendsLink={!isBackOfficeRole(session?.role)}
    />
  );

  return (
    <Stack gap="xl">
      <WallHeader
        profile={profile}
        // Staff have no friends to count. The backend says so for everyone but
        // staff's own wall, where it answers 0, and a 0 there would read as
        // "no friends" rather than "not applicable".
        friendCount={profile.staff ? null : friendCount}
        actions={buttons}
      />
      <WallPosts
        posts={posts ?? null}
        isOwn={relationship.status === "SELF"}
        loading={changingPage}
        page={postsPage}
        onPageChange={(next) => {
          setPostsPage(next);
          window.scrollTo({ top: 0 });
        }}
        onRetry={retry}
      />
      <RelationshipConfirmModal {...actions.confirmation} />
    </Stack>
  );
}
