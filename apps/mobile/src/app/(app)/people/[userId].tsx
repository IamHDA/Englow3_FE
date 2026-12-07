import { blogQueries, friendshipQueries } from "@englow3/api";
import { useQuery } from "@tanstack/react-query";
import { Stack, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Image, View } from "react-native";

import { PostCard } from "@/features/blog/PostCard";
import { RelationshipButton } from "@/features/friends/RelationshipButton";
import { Avatar } from "@/features/shared/Avatar";
import { formatDate } from "@/features/shared/labels";
import { api } from "@/lib/api/client";
import {
  AppText,
  Badge,
  Card,
  Pager,
  Row,
  Screen,
  Section,
} from "@/ui/components";
import { QueryView } from "@/ui/QueryView";
import { colors, radius, spacing } from "@/ui/theme";

export default function UserWallScreen() {
  const { userId } = useLocalSearchParams<{ userId: string }>();
  const [page, setPage] = useState(0);
  // The wall is two reads asked together: how the viewer stands with the
  // account, its friend count and its profile (one request), and the blog's
  // posts of the account. Either one failing fails the screen, as one query
  // did.
  const wall = useQuery(friendshipQueries.wall(api, userId));
  const posts = useQuery(blogQueries.wallList(api, { userId, page, size: 10 }));
  const ready =
    wall.data && posts.data ? { ...wall.data, posts: posts.data } : null;
  const loading = wall.isFetching || posts.isFetching;
  const refetch = () => {
    void wall.refetch();
    void posts.refetch();
  };

  return (
    <Screen
      refreshing={loading && Boolean(ready)}
      onRefresh={refetch}
      padded={false}
    >
      <Stack.Screen
        options={{
          title: wall.data?.profile.displayName ?? "Trang cá nhân",
        }}
      />
      <QueryView
        loading={loading}
        error={wall.error ?? posts.error}
        data={ready}
        onRetry={refetch}
      >
        {(data) => (
          <>
            {data.profile.bannerUrl ? (
              <Image
                source={{ uri: data.profile.bannerUrl }}
                style={{ width: "100%", height: 140 }}
                resizeMode="cover"
              />
            ) : (
              <View
                style={{ height: 100, backgroundColor: colors.primarySoft }}
              />
            )}
            <View style={{ padding: spacing.lg, marginTop: -40 }}>
              <View
                style={{
                  borderRadius: radius.pill,
                  borderWidth: 3,
                  borderColor: colors.surface,
                  alignSelf: "flex-start",
                }}
              >
                <Avatar
                  url={data.profile.avatarUrl}
                  name={data.profile.displayName}
                  size={80}
                />
              </View>
              <Row style={{ marginTop: spacing.sm }}>
                <AppText variant="title">{data.profile.displayName}</AppText>
                {data.profile.staff ? <Badge label="Đội ngũ Englow3" /> : null}
              </Row>
              <AppText tone="muted">
                {data.friendCount} bạn bè · tham gia{" "}
                {formatDate(data.profile.joinedAt)}
              </AppText>
              <View style={{ marginTop: spacing.md }}>
                <RelationshipButton
                  userId={data.userId}
                  status={data.relationship.status}
                  requestId={data.relationship.requestId}
                  onChanged={refetch}
                />
              </View>

              <Section title="Bài viết">
                {data.posts.items.length === 0 ? (
                  <Card>
                    <AppText tone="muted">Chưa có bài viết nào.</AppText>
                  </Card>
                ) : (
                  <>
                    {data.posts.items.map((post) => (
                      <PostCard key={post.id} post={post} />
                    ))}
                    <Pager
                      page={data.posts.page}
                      totalPages={data.posts.totalPages}
                      onChange={setPage}
                    />
                  </>
                )}
              </Section>
            </View>
          </>
        )}
      </QueryView>
    </Screen>
  );
}
