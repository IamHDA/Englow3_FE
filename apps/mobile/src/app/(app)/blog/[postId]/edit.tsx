import { blogQueries } from "@englow3/api";
import { useQuery } from "@tanstack/react-query";
import { Stack, useLocalSearchParams } from "expo-router";

import { PostEditor } from "@/features/blog/PostEditor";
import { api } from "@/lib/api/client";
import { EmptyState, Screen } from "@/ui/components";
import { QueryView } from "@/ui/QueryView";

export default function EditBlogPostScreen() {
  const { postId } = useLocalSearchParams<{ postId: string }>();
  // The `version` a save is made against is the server's, so what is read here
  // is never what a reader left in the cache and nothing of it is kept once the
  // screen is left: the next edit starts from the server's answer.
  const post = useQuery({
    ...blogQueries.postForEdit(api, postId),
    gcTime: 0,
  });
  return (
    <>
      <Stack.Screen options={{ title: "Sửa bài" }} />
      {post.data ? (
        post.data.canEdit ? (
          <PostEditor
            initial={{
              id: post.data.id,
              version: post.data.version,
              title: post.data.title,
              body: post.data.body,
              tags: post.data.tags.map((tag) => ({
                kind: tag.kind,
                value: tag.value,
              })),
            }}
          />
        ) : (
          <Screen>
            <EmptyState
              icon="lock-closed-outline"
              title="Bạn không sửa được bài này"
            />
          </Screen>
        )
      ) : (
        <Screen>
          <QueryView
            loading={post.isFetching}
            error={post.error}
            data={post.data}
            onRetry={() => void post.refetch()}
          >
            {() => null}
          </QueryView>
        </Screen>
      )}
    </>
  );
}
