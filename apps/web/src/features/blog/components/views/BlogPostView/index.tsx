"use client";

import { blogKeys, blogMutations, blogQueries } from "@englow3/api";
import { Button, Divider, Stack } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { api } from "@/lib/api/client";
import { LoadErrorState } from "@/shared/components/LoadErrorState";
import { useLanguage } from "@/shared/hooks/useLanguage";

import { BLOG_ROUTES } from "../../../constants/blog";
import { dropPostFromLists } from "../../../hooks/blogCache";
import { useBlogErrorMessage } from "../../../hooks/useBlogErrorMessage";
import { useBlogLike } from "../../../hooks/useBlogLike";
import { ownershipOf, useBlogViewer } from "../../../hooks/useBlogViewer";
import { PostArticle } from "../../blocks/PostArticle";
import { PostArticleSkeleton } from "../../blocks/PostArticle/PostArticleSkeleton";
import { ReportDialog } from "../../blocks/ReportDialog";
import { BlogLoadError } from "../../parts/BlogLoadError";
import { ConfirmModal } from "@/shared/components/ConfirmModal";

import { CommentsSection } from "./CommentsSection";

/**
 * /blog/[postId]: one post, read - the text with its images, the likes, and the
 * comments under it. A post that is not there, is hidden from the viewer or is
 * by someone they have a block with is the same "not found" page: nothing says
 * which. The author who opens their own hidden or removed post sees why, and can
 * still delete it; the likes and comments are shut for it (`canInteract`).
 */
export function BlogPostView({ postId }: { postId: string }) {
  const { t } = useLanguage();
  const copy = t.blog;
  const router = useRouter();
  const messageFor = useBlogErrorMessage();
  const viewer = useBlogViewer();

  const client = useQueryClient();
  // Set once the post is deleted: it is not to be read again, and what the page
  // shows meanwhile is the skeleton, as it was once the record was evicted.
  const [gone, setGone] = useState(false);
  const { data, error, refetch } = useQuery({
    ...blogQueries.postDetail(api, postId),
    enabled: !gone,
  });
  const like = useBlogLike({
    onError: (failure) =>
      notifications.show({
        color: "warn",
        title: copy.actionErrorTitle,
        message: messageFor(failure),
      }),
  });
  const deletePost = useMutation(blogMutations.deletePost(api));
  const reportPost = useMutation(blogMutations.reportPost(api));
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [reporting, setReporting] = useState(false);

  const post = gone ? undefined : data;
  const back = { href: BLOG_ROUTES.list, label: copy.backToList };

  if (!post) {
    return error ? (
      <LoadErrorState
        error={error}
        thing={copy.thing}
        back={back}
        notFoundDescription={copy.notFoundDescription}
        onRetry={() => void refetch()}
      />
    ) : (
      <PostArticleSkeleton />
    );
  }

  const ownership = ownershipOf(viewer, post.author?.userId);

  async function remove() {
    try {
      await deletePost.mutateAsync({ id: postId });
      // The post is gone from every answer that held it, and the lists on
      // screen are asked again for the page it left.
      setGone(true);
      client.removeQueries({ queryKey: blogKeys.postDetail(postId) });
      client.removeQueries({ queryKey: blogKeys.postForEdit(postId) });
      dropPostFromLists(client, postId);
      for (const queryKey of [blogKeys.postLists(), blogKeys.wallLists()]) {
        void client.invalidateQueries({ queryKey, refetchType: "active" });
      }
      notifications.show({ color: "teal", message: copy.post.deleted });
      router.push(BLOG_ROUTES.list);
    } catch (failure) {
      setConfirmingDelete(false);
      notifications.show({
        color: "warn",
        title: copy.actionErrorTitle,
        message: messageFor(failure),
      });
    }
  }

  return (
    <Stack gap="xl">
      <Button
        component={Link}
        href={BLOG_ROUTES.list}
        variant="subtle"
        color="ink"
        size="compact-md"
        w="fit-content"
        leftSection={<ArrowLeft size={16} aria-hidden="true" />}
      >
        {copy.backToList}
      </Button>

      {/* Without the viewer's own account, what is theirs cannot be told: the controls that depend on it stay out, and this says so. */}
      {viewer.status === "failed" && (
        <BlogLoadError
          title={copy.viewer.errorTitle}
          description={copy.viewer.errorDescription}
          retryLabel={copy.viewer.retry}
          onRetry={viewer.retry}
        />
      )}

      <PostArticle
        post={post}
        ownership={ownership}
        likePending={like.pendingId === post.id}
        onToggleLike={() => void like.toggle(post)}
        onReport={() => setReporting(true)}
        onDelete={() => setConfirmingDelete(true)}
      />

      {/* A hidden or removed post takes no comments, and its author has no use for the box; the list stays for the ones they wrote. */}
      <Divider />
      <CommentsSection
        postId={post.id}
        viewer={viewer}
        canInteract={post.canInteract}
      />

      <ConfirmModal
        opened={confirmingDelete}
        title={copy.post.confirmDelete.title}
        body={copy.post.confirmDelete.body}
        confirmLabel={copy.post.confirmDelete.confirmLabel}
        cancelLabel={copy.post.confirmDelete.cancelLabel}
        danger
        loading={deletePost.isPending}
        onConfirm={() => void remove()}
        onCancel={() => setConfirmingDelete(false)}
      />
      <ReportDialog
        opened={reporting}
        target="post"
        onSubmit={async ({ reason, detail }) => {
          await reportPost.mutateAsync({ id: postId, reason, detail });
          notifications.show({
            color: "teal",
            title: copy.report.thanksTitle,
            message: copy.report.thanks,
          });
        }}
        onClose={() => setReporting(false)}
      />
    </Stack>
  );
}
