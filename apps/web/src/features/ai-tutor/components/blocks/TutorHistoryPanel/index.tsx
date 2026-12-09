"use client";

import {
  Alert,
  Button,
  Checkbox,
  Group,
  Pagination,
  ScrollArea,
  Stack,
  Text,
  TextInput,
  UnstyledButton,
} from "@mantine/core";
import { IconMessage, IconSearch } from "@tabler/icons-react";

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
  onRetry: () => void;
};

/** The learner's conversations: search, the archived switch, the page of threads and its pager. */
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
  onRetry,
}: TutorHistoryPanelProps) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  return (
    <Stack gap="sm">
      <TextInput
        label={tr("Tìm cuộc trò chuyện", "Find a conversation")}
        placeholder={tr("Tìm theo tiêu đề", "Search by title")}
        leftSection={<IconSearch size={16} />}
        value={search}
        maxLength={MAX_SEARCH_LENGTH}
        onChange={(event) => {
          onSearchChange(event.currentTarget.value);
          onPageChange(1);
        }}
      />
      <Checkbox
        checked={archived}
        label={tr("Xem mục đã lưu trữ", "Show archived")}
        onChange={(event) => {
          onArchivedChange(event.currentTarget.checked);
          onPageChange(1);
        }}
      />
      {failed && (
        <Alert color="orange">
          <Text size="sm">
            {tr("Không tải được lịch sử.", "Could not load history.")}
          </Text>
          <Button variant="subtle" onClick={onRetry}>
            {tr("Thử lại", "Try again")}
          </Button>
        </Alert>
      )}
      <ScrollArea.Autosize mah={460}>
        <Stack gap={4} aria-busy={loading}>
          {loading && !threads && <TutorHistoryListSkeleton />}
          {!loading && threads?.length === 0 && (
            <Text size="sm" c="dimmed" py="lg">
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
          {threads?.map((thread) => (
            <UnstyledButton
              key={thread.id}
              className={classes.thread}
              data-active={activeId === thread.id || undefined}
              onClick={() => onChoose(thread.id)}
            >
              <Group wrap="nowrap" align="flex-start">
                <IconMessage size={18} aria-hidden />
                <Stack gap={3} style={{ minWidth: 0 }}>
                  <Text
                    size="sm"
                    fw={activeId === thread.id ? 700 : 500}
                    lineClamp={2}
                  >
                    {thread.title}
                  </Text>
                  <Text size="xs" c="dimmed">
                    {thread.messageCount} {tr("tin nhắn", "messages")}
                  </Text>
                </Stack>
              </Group>
            </UnstyledButton>
          ))}
        </Stack>
      </ScrollArea.Autosize>
      {threads && totalPages > 1 && (
        <Pagination
          total={totalPages}
          value={page}
          onChange={onPageChange}
          size="sm"
          siblings={0}
          boundaries={1}
        />
      )}
    </Stack>
  );
}
