"use client";

import {
  ActionIcon,
  Alert,
  Button,
  Pagination,
  Stack,
  Switch,
  Text,
  TextInput,
  UnstyledButton,
} from "@mantine/core";
import { IconSearch, IconTrash } from "@tabler/icons-react";

import { useLanguage } from "@/shared/hooks/useLanguage";

import type { TutorConversationSummary } from "../../../types";
import { TutorHistoryListSkeleton } from "./TutorHistoryListSkeleton";
import classes from "./TutorHistoryPanel.module.css";

const MAX_SEARCH_LENGTH = 200;

type TutorHistoryPanelProps = {
  /** The conversations of the current page. Undefined until the first load has arrived. */
  threads?: Pick<TutorConversationSummary, "id" | "title" | "messageCount">[];
  totalPages: number;
  loading: boolean;
  failed: boolean;
  /** What is typed in the search box. */
  search: string;
  /** The search the list on screen was filtered by; it can trail `search` while typing settles. */
  searched: string;
  archived: boolean;
  page: number;
  activeId?: string;
  onSearchChange: (search: string) => void;
  onArchivedChange: (archived: boolean) => void;
  onPageChange: (page: number) => void;
  onChoose: (id: string) => void;
  /** Asks to delete a conversation for good; the row shows no delete button without it. */
  onDelete?: (thread: { id: string; title: string }) => void;
  onRetry: () => void;
};

/**
 * The learner's conversations: search, the archived switch, the page of
 * threads and its pager. Fills the height it is given and scrolls the list
 * inside it, so it can sit in a sidebar or a drawer.
 */
export function TutorHistoryPanel({
  threads,
  totalPages,
  loading,
  failed,
  search,
  searched,
  archived,
  page,
  activeId,
  onSearchChange,
  onArchivedChange,
  onPageChange,
  onChoose,
  onDelete,
  onRetry,
}: TutorHistoryPanelProps) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  return (
    <div className={classes.panel}>
      <Stack gap="xs" className={classes.filters}>
        <TextInput
          aria-label={tr("Tìm cuộc trò chuyện", "Find a conversation")}
          placeholder={tr("Tìm cuộc trò chuyện", "Find a conversation")}
          leftSection={<IconSearch size={16} />}
          radius="xl"
          value={search}
          maxLength={MAX_SEARCH_LENGTH}
          onChange={(event) => {
            onSearchChange(event.currentTarget.value);
            onPageChange(1);
          }}
        />
        <Switch
          size="sm"
          checked={archived}
          label={tr("Xem mục đã lưu trữ", "Show archived")}
          classNames={{ label: classes.switchLabel }}
          onChange={(event) => {
            onArchivedChange(event.currentTarget.checked);
            onPageChange(1);
          }}
        />
      </Stack>
      {failed && (
        <Alert color="orange" radius="md" p="sm">
          <Text size="sm">
            {tr("Không tải được lịch sử.", "Could not load history.")}
          </Text>
          <Button variant="subtle" size="compact-sm" onClick={onRetry}>
            {tr("Thử lại", "Try again")}
          </Button>
        </Alert>
      )}
      <Text size="xs" fw={700} c="dimmed" className={classes.heading}>
        {archived
          ? tr("Đã lưu trữ", "Archived")
          : tr("Cuộc trò chuyện của bạn", "Your conversations")}
      </Text>
      <div className={classes.list} aria-busy={loading}>
        {loading && !threads && <TutorHistoryListSkeleton />}
        {!loading && threads?.length === 0 && (
          <Text size="sm" c="dimmed" px="sm" py="md">
            {searched
              ? tr(
                  "Không có cuộc trò chuyện phù hợp.",
                  "No matching conversations.",
                )
              : tr(
                  "Chưa có cuộc trò chuyện ở mục này.",
                  "No conversations in this view yet.",
                )}
          </Text>
        )}
        {threads?.map((thread) => {
          const active = activeId === thread.id;
          return (
            <div
              key={thread.id}
              className={classes.row}
              data-active={active || undefined}
            >
              <UnstyledButton
                className={classes.thread}
                aria-current={active ? "true" : undefined}
                onClick={() => onChoose(thread.id)}
              >
                <Text
                  size="sm"
                  fw={active ? 600 : 500}
                  lineClamp={1}
                  className={classes.title}
                >
                  {thread.title}
                </Text>
                <Text size="xs" c="dimmed">
                  {thread.messageCount} {tr("tin nhắn", "messages")}
                </Text>
              </UnstyledButton>
              {onDelete && (
                <ActionIcon
                  variant="subtle"
                  color="red"
                  size={36}
                  radius="xl"
                  className={classes.delete}
                  aria-label={tr(
                    `Xóa cuộc trò chuyện “${thread.title}”`,
                    `Delete conversation “${thread.title}”`,
                  )}
                  onClick={() =>
                    onDelete({ id: thread.id, title: thread.title })
                  }
                >
                  <IconTrash size={16} />
                </ActionIcon>
              )}
            </div>
          );
        })}
      </div>
      {threads && totalPages > 1 && (
        <Pagination
          total={totalPages}
          value={page}
          onChange={onPageChange}
          size="sm"
          siblings={0}
          boundaries={1}
          className={classes.pager}
        />
      )}
    </div>
  );
}
