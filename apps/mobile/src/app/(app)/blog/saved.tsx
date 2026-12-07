import { blogQueries } from "@englow3/api";
import { useQuery } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { useState } from "react";

import { PostCard } from "@/features/blog/PostCard";
import { api } from "@/lib/api/client";
import { EmptyState, Pager, Screen } from "@/ui/components";
import { QueryView } from "@/ui/QueryView";

export default function SavedBlogPostsScreen() {
  const [page, setPage] = useState(0);
  const saved = useQuery(blogQueries.savedList(api, { page, size: 10 }));
  return (
    <Screen
      refreshing={saved.isFetching && Boolean(saved.data)}
      onRefresh={() => void saved.refetch()}
    >
      <Stack.Screen options={{ title: "Bài đã lưu" }} />
      <QueryView
        loading={saved.isFetching}
        error={saved.error}
        data={saved.data}
        onRetry={() => void saved.refetch()}
        isEmpty={(data) => data.items.length === 0}
        empty={
          <EmptyState icon="bookmark-outline" title="Bạn chưa lưu bài nào" />
        }
      >
        {(data) => (
          <>
            {data.items.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
            <Pager
              page={data.page}
              totalPages={data.totalPages}
              onChange={setPage}
            />
          </>
        )}
      </QueryView>
    </Screen>
  );
}
