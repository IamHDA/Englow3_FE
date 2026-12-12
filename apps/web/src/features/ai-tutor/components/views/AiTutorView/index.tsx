"use client";

import { useEffect, useRef, useState } from "react";
import {
  ActionIcon,
  Alert,
  Badge,
  Box,
  Button,
  Card,
  Divider,
  Drawer,
  Group,
  Menu,
  Modal,
  Select,
  Stack,
  Switch,
  Text,
  Title,
  Tooltip,
} from "@mantine/core";
import { useDebouncedValue } from "@mantine/hooks";
import { tutorKeys, tutorQueries } from "@englow3/api";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  IconArchive,
  IconArrowDown,
  IconDots,
  IconLayoutSidebarLeftCollapse,
  IconLayoutSidebarLeftExpand,
  IconMenu2,
  IconPencil,
  IconPlus,
  IconRestore,
  IconShieldLock,
  IconTrash,
} from "@tabler/icons-react";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { api } from "@/lib/api/client";
import { TutorAnswerHistoryModal } from "../../blocks/TutorAnswerHistoryModal";
import { TutorBranchModal } from "../../blocks/TutorBranchModal";
import { TutorComposer } from "../../blocks/TutorComposer";
import { TutorVoiceInput } from "../../blocks/TutorVoiceInput";
import { TutorHistoryPanel } from "../../blocks/TutorHistoryPanel";
import { TutorMemoryControls } from "../../blocks/TutorMemoryControls";
import { TutorDataControls } from "../../blocks/TutorDataControls";
import { TutorDeleteConversationModal } from "../../blocks/TutorDeleteConversationModal";
import { TutorMessageBubble } from "../../blocks/TutorMessageBubble";
import { TutorAvatar } from "../../blocks/TutorMessageBubble/TutorAvatar";
import { TutorMessageBubbleSkeleton } from "../../blocks/TutorMessageBubble/TutorMessageBubbleSkeleton";
import { TutorRenameModal } from "../../blocks/TutorRenameModal";
import { TutorReportModal } from "../../blocks/TutorReportModal";
import { TutorStarters } from "../../blocks/TutorStarters";
import { TUTOR_MODES, TutorMode } from "../../../constants/tutorModes";
import {
  isModePaused,
  tutorAvailability,
} from "../../../hooks/tutorAvailability";
import { useStickToBottom } from "../../../hooks/useStickToBottom";
import { useTutorActions } from "../../../hooks/useTutorActions";
import { useTutorChat } from "../../../hooks/useTutorChat";
import { useTutorUrlState } from "../../../hooks/useTutorUrlState";
import classes from "./AiTutorView.module.css";

const HISTORY_PAGE_SIZE = 15;
const SEARCH_DEBOUNCE_MS = 250;

/**
 * The tutor as a chat app: the conversations in a sidebar (a drawer on a
 * phone), the thread in the middle at a reading width, and the composer
 * docked at the bottom. Memory and data controls live in one dialog.
 */
export function AiTutorView() {
  const client = useQueryClient();
  const { isVi } = useLanguage();
  const { session } = useAuth();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const usage = useQuery(tutorQueries.usage(api));
  const chat = useTutorChat(
    undefined,
    session?.userId,
    usage.data?.streaming ?? false,
  );
  const {
    conversationId,
    conversation,
    messages,
    waiting,
    sending,
    loading,
    error,
    updated,
    open,
    reset,
  } = chat;
  const quota = usage.data;
  const [newMode, setNewMode] = useState<TutorMode>(TutorMode.GENERAL);
  const [learningPreference, setLearningPreference] = useState<{
    id?: string;
    value: boolean;
  } | null>(null);
  const personalized =
    learningPreference && learningPreference.id === conversationId
      ? learningPreference.value
      : (conversation?.useLearningContext ?? true);
  const [search, setSearch] = useState("");
  const [query] = useDebouncedValue(search, SEARCH_DEBOUNCE_MS);
  const [archived, setArchived] = useState(false);
  const [historyPage, setHistoryPage] = useState(1);
  const [drawer, setDrawer] = useState(false);
  const [sidebar, setSidebar] = useState(true);
  // Hiding or showing the sidebar removes the button that was pressed; focus
  // moves to the one that undoes it, so a keyboard user is not dropped.
  const sidebarToggle = useRef<HTMLButtonElement>(null);
  const toggledSidebar = useRef(false);
  useEffect(() => {
    if (!toggledSidebar.current) return;
    toggledSidebar.current = false;
    sidebarToggle.current?.focus();
  }, [sidebar]);
  function toggleSidebar(next: boolean) {
    toggledSidebar.current = true;
    setSidebar(next);
  }
  const [dataPanel, setDataPanel] = useState(false);
  const [privacyEpoch, setPrivacyEpoch] = useState(0);
  const [actionError, setActionError] = useState<string | null>(null);
  const [renaming, setRenaming] = useState<{
    id: string;
    title: string;
  } | null>(null);
  const [reporting, setReporting] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<{
    id: string;
    title: string;
  } | null>(null);
  const [answerHistory, setAnswerHistory] = useState<string | null>(null);
  const [branchQuestion, setBranchQuestion] = useState<{
    id: string;
    text: string;
  } | null>(null);
  // The versions of a reply are always read from the network, and dropped when
  // the window closes: picking one is only safe against what is there now.
  const versions = useQuery({
    ...tutorQueries.replyHistory(
      api,
      conversationId ?? "",
      answerHistory ?? "",
    ),
    enabled: !!conversationId && !!answerHistory,
    gcTime: 0,
  });
  const history = useQuery(
    tutorQueries.history(api, {
      page: historyPage - 1,
      size: HISTORY_PAGE_SIZE,
      search: query,
      archived,
    }),
  );
  const list = history.data;
  const { selectedContext, choose, startNew } = useTutorUrlState({
    userId: session?.userId,
    conversationId,
    open,
    reset,
    onError: setActionError,
  });
  const actions = useTutorActions({
    conversationId,
    open,
    refetchHistory: () => history.refetch({ throwOnError: true }),
    onError: setActionError,
  });
  const {
    viewportRef,
    bottomRef,
    unseen,
    onScrollPositionChange,
    scrollToBottom,
    keepPositionDuring,
  } = useStickToBottom({
    messageCount: messages.length,
    waiting,
    conversationId,
  });
  const {
    mode,
    hasStudyContext,
    contextUnsupported,
    modeUnavailable,
    askBlocked,
  } = tutorAvailability({
    conversation,
    selectedContext,
    newMode,
    quota,
    sending,
    waiting,
    loading,
    unconfirmed: chat.unconfirmed,
  });
  const sendContext = conversationId ? undefined : selectedContext;
  const askTutor = (text: string) =>
    chat.send(text, mode, personalized, sendContext);

  const { refetch: refetchHistory } = history;
  const { refetch: refetchUsage } = usage;
  // Both load by themselves when the screen opens; they are read again each
  // time the conversation changes, which moves the history and the allowance.
  const seenUpdate = useRef(updated);
  useEffect(() => {
    if (seenUpdate.current === updated) return;
    seenUpdate.current = updated;
    void refetchHistory();
    void refetchUsage();
  }, [updated, refetchHistory, refetchUsage]);

  function chooseConversation(id: string) {
    setDrawer(false);
    choose(id);
  }
  function newConversation() {
    setDrawer(false);
    startNew();
  }
  function openDataPanel() {
    setDrawer(false);
    setDataPanel(true);
  }
  function askToDelete(thread: { id: string; title: string }) {
    setDrawer(false);
    setActionError(null);
    setDeleting(thread);
  }
  function deleteConversation(id: string) {
    void actions.remove(id, () => {
      setDeleting(null);
      // Nothing read about it is kept; if it was open, the screen starts afresh.
      client.removeQueries({ queryKey: tutorKeys.conversation(id) });
      client.removeQueries({ queryKey: [...tutorKeys.all, "messages", id] });
      client.removeQueries({ queryKey: tutorKeys.memory(id) });
      if (id === conversationId) {
        chat.forget();
        newConversation();
      }
    });
  }
  async function submitBranch(text: string) {
    if (
      branchQuestion &&
      (await chat.branch(branchQuestion.id, text, personalized))
    )
      setBranchQuestion(null);
  }

  const allowance = quota ? (
    <Tooltip
      label={tr(
        "Hạn mức dùng chung với chấm Viết và Nói",
        "Shared with Writing and Speaking feedback",
      )}
    >
      <Badge
        variant="light"
        color={quota.remaining > 0 ? "brand" : "orange"}
        size="lg"
        className={classes.allowance}
      >
        {tr("Còn", "Remaining")} {quota.remaining}/{quota.limit}{" "}
        {tr("lượt AI hôm nay", "AI requests today")}
      </Badge>
    </Tooltip>
  ) : (
    <Button
      variant="subtle"
      size="compact-sm"
      loading={usage.isFetching}
      onClick={() => void usage.refetch()}
    >
      {tr("Kiểm tra hạn mức", "Check allowance")}
    </Button>
  );

  const sidebarContent = (inDrawer: boolean) => (
    <div className={classes.sidebarInner}>
      <Group gap="xs" wrap="nowrap">
        <Button
          flex={1}
          radius="xl"
          leftSection={<IconPlus size={18} />}
          onClick={newConversation}
        >
          {tr("Cuộc trò chuyện mới", "New conversation")}
        </Button>
        {!inDrawer && (
          <Tooltip label={tr("Thu gọn thanh bên", "Collapse sidebar")}>
            <ActionIcon
              variant="subtle"
              color="ink"
              size={44}
              radius="xl"
              aria-label={tr("Thu gọn thanh bên", "Collapse sidebar")}
              ref={sidebarToggle}
              onClick={() => toggleSidebar(false)}
            >
              <IconLayoutSidebarLeftCollapse size={20} />
            </ActionIcon>
          </Tooltip>
        )}
      </Group>
      <TutorHistoryPanel
        threads={list?.items}
        totalPages={list?.totalPages ?? 0}
        loading={history.isFetching}
        failed={history.isError}
        search={search}
        searched={query}
        archived={archived}
        page={historyPage}
        activeId={conversationId}
        onSearchChange={setSearch}
        onArchivedChange={setArchived}
        onPageChange={setHistoryPage}
        onChoose={chooseConversation}
        onDelete={askToDelete}
        onRetry={() => void history.refetch()}
      />
      <Stack gap={6} className={classes.sidebarFooter}>
        <Box hiddenFrom={inDrawer ? undefined : "sm"}>{allowance}</Box>
        <Button
          variant="subtle"
          color="ink"
          justify="flex-start"
          leftSection={<IconShieldLock size={18} />}
          onClick={openDataPanel}
        >
          {tr("Ghi nhớ và dữ liệu", "Memory and data")}
        </Button>
      </Stack>
    </div>
  );

  const showEmpty = !loading && messages.length === 0 && !conversationId;

  return (
    <div className={classes.shell}>
      {sidebar && (
        <Box component="aside" visibleFrom="md" className={classes.sidebar}>
          {sidebarContent(false)}
        </Box>
      )}
      <section
        className={classes.main}
        aria-label={tr("Trò chuyện với gia sư", "Chat with the tutor")}
      >
        <header className={classes.topbar}>
          <Group gap="xs" wrap="nowrap" className={classes.topbarStart}>
            <ActionIcon
              variant="subtle"
              color="ink"
              size={44}
              radius="xl"
              hiddenFrom="md"
              aria-label={tr("Lịch sử trò chuyện", "Conversation history")}
              onClick={() => setDrawer(true)}
            >
              <IconMenu2 size={20} />
            </ActionIcon>
            {!sidebar && (
              <Tooltip label={tr("Hiện thanh bên", "Show sidebar")}>
                <ActionIcon
                  variant="subtle"
                  color="ink"
                  size={44}
                  radius="xl"
                  visibleFrom="md"
                  aria-label={tr("Hiện thanh bên", "Show sidebar")}
                  ref={sidebarToggle}
                  onClick={() => toggleSidebar(true)}
                >
                  <IconLayoutSidebarLeftExpand size={20} />
                </ActionIcon>
              </Tooltip>
            )}
            <Title order={1} className={classes.heading}>
              {tr("Gia sư AI", "AI Tutor")}
            </Title>
            {conversation && (
              <>
                <Text
                  c="dimmed"
                  aria-hidden="true"
                  className={classes.separator}
                >
                  /
                </Text>
                <Text
                  size="sm"
                  fw={500}
                  lineClamp={1}
                  className={classes.conversationTitle}
                >
                  {conversation.title}
                </Text>
                {conversation.archivedAt && (
                  <Badge variant="light" color="ink" size="sm">
                    {tr("Đã lưu trữ", "Archived")}
                  </Badge>
                )}
              </>
            )}
          </Group>
          <Group gap={4} wrap="nowrap">
            <Box visibleFrom="sm">{allowance}</Box>
            <Tooltip label={tr("Cuộc trò chuyện mới", "New conversation")}>
              <ActionIcon
                variant="subtle"
                color="ink"
                size={44}
                radius="xl"
                hiddenFrom={sidebar ? "md" : undefined}
                aria-label={tr("Cuộc trò chuyện mới", "New conversation")}
                onClick={newConversation}
              >
                <IconPlus size={20} />
              </ActionIcon>
            </Tooltip>
            <Menu position="bottom-end">
              <Menu.Target>
                <ActionIcon
                  variant="subtle"
                  color="ink"
                  size={44}
                  radius="xl"
                  aria-label={tr(
                    "Quản lý cuộc trò chuyện",
                    "Manage conversation",
                  )}
                >
                  <IconDots size={20} />
                </ActionIcon>
              </Menu.Target>
              <Menu.Dropdown>
                {conversationId && conversation && (
                  <>
                    <Menu.Item
                      leftSection={<IconPencil size={16} />}
                      onClick={() =>
                        setRenaming({
                          id: conversationId,
                          title: conversation.title,
                        })
                      }
                    >
                      {tr("Đổi tên", "Rename")}
                    </Menu.Item>
                    {conversation.archivedAt ? (
                      <Menu.Item
                        leftSection={<IconRestore size={16} />}
                        disabled={actions.busy}
                        onClick={() => void actions.restore(conversationId)}
                      >
                        {tr("Khôi phục", "Restore")}
                      </Menu.Item>
                    ) : (
                      <Menu.Item
                        leftSection={<IconArchive size={16} />}
                        disabled={actions.busy}
                        onClick={() =>
                          void actions.archive(conversationId, newConversation)
                        }
                      >
                        {tr("Lưu trữ", "Archive")}
                      </Menu.Item>
                    )}
                    <Menu.Item
                      color="red"
                      leftSection={<IconTrash size={16} />}
                      disabled={actions.busy}
                      onClick={() =>
                        askToDelete({
                          id: conversationId,
                          title: conversation.title,
                        })
                      }
                    >
                      {tr("Xóa cuộc trò chuyện", "Delete conversation")}
                    </Menu.Item>
                    <Menu.Divider />
                  </>
                )}
                <Menu.Item
                  leftSection={<IconShieldLock size={16} />}
                  onClick={openDataPanel}
                >
                  {tr("Ghi nhớ và dữ liệu", "Memory and data")}
                </Menu.Item>
              </Menu.Dropdown>
            </Menu>
          </Group>
        </header>

        <div className={classes.threadArea}>
          <div
            ref={viewportRef}
            className={classes.scroller}
            onScroll={onScrollPositionChange}
          >
            <div className={classes.column} data-empty={showEmpty || undefined}>
              {chat.hasOlder && (
                <Button
                  variant="subtle"
                  radius="xl"
                  loading={loading}
                  onClick={() => void keepPositionDuring(chat.loadOlder)}
                  className={classes.older}
                >
                  {tr("Xem tin nhắn trước", "Load earlier messages")}
                </Button>
              )}
              {loading && messages.length === 0 && (
                <TutorMessageBubbleSkeleton />
              )}
              {showEmpty && (
                <Stack align="center" gap="lg" className={classes.empty}>
                  <TutorAvatar size={64} />
                  <Stack gap={6} align="center">
                    <Title order={2} ta="center" className={classes.greeting}>
                      {tr(
                        "Hôm nay mình cùng luyện gì?",
                        "What would you like to practise?",
                      )}
                    </Title>
                    <Text c="dimmed" ta="center" maw={460}>
                      {tr(
                        "Hỏi để hiểu, luyện để nhớ. Gia sư đồng hành cùng từng buổi học.",
                        "Understand with explanations. Remember through practice.",
                      )}
                    </Text>
                  </Stack>
                  <TutorStarters
                    disabled={askBlocked}
                    onPick={(text) => void askTutor(text)}
                  />
                </Stack>
              )}
              {messages.length > 0 && (
                <Stack gap={28} className={classes.thread}>
                  {messages.map((message, index) => (
                    <TutorMessageBubble
                      key={message.id}
                      message={message}
                      last={
                        index === messages.length - 1 &&
                        !conversation?.archivedAt
                      }
                      disabled={sending || actions.busy}
                      onHistory={setAnswerHistory}
                      onBranch={
                        contextUnsupported
                          ? undefined
                          : (id, text) => setBranchQuestion({ id, text })
                      }
                      onReport={setReporting}
                      onRetry={
                        contextUnsupported
                          ? undefined
                          : (id) => void chat.restart(id)
                      }
                      onRegenerate={
                        contextUnsupported
                          ? undefined
                          : (id) => void chat.restart(id, true)
                      }
                      onCancel={(id) => void chat.cancel(id)}
                    />
                  ))}
                </Stack>
              )}
              <div ref={bottomRef} />
            </div>
          </div>
          {unseen && (
            <Button
              variant="default"
              radius="xl"
              size="sm"
              leftSection={<IconArrowDown size={16} />}
              onClick={scrollToBottom}
              className={classes.jump}
            >
              {tr("Có câu trả lời mới · Xuống cuối", "New reply · Scroll down")}
            </Button>
          )}
        </div>

        <div className={classes.dock}>
          <Stack gap="sm" className={classes.column}>
            {/* The answer-history modal shows the same error itself; announcing it
                twice would read it out twice. */}
            {actionError && !answerHistory && (
              <Alert color="orange" role="alert" radius="lg">
                {actionError}
              </Alert>
            )}
            {hasStudyContext && quota && contextUnsupported && (
              <Alert color="orange" radius="lg">
                {tr(
                  "Môi trường này chưa hỗ trợ loại ngữ cảnh đã chọn. Hãy kiểm tra trạng thái hoặc quay lại sau khi hệ thống cập nhật; nội dung chưa được gửi AI.",
                  "This environment does not support the selected study context yet. Refresh availability or return after the system is updated; no content has been sent to AI.",
                )}
              </Alert>
            )}
            {modeUnavailable && (
              <Alert color="orange" radius="lg">
                {tr(
                  "Chế độ này đang tạm dừng. Hãy chọn chế độ khác khi tạo cuộc trò chuyện mới.",
                  "This mode is paused. Choose another mode for a new conversation.",
                )}
              </Alert>
            )}
            {quota && !quota.enabled && (
              <Alert color="orange" radius="lg">
                {tr(
                  "Gia sư đang tạm ngừng nhận câu hỏi mới. Bạn vẫn có thể xem lịch sử.",
                  "The tutor is temporarily unavailable. Your conversation history is still accessible.",
                )}
                <Button
                  variant="subtle"
                  loading={usage.isFetching}
                  onClick={() => void usage.refetch()}
                >
                  {tr("Kiểm tra lại trạng thái", "Check availability")}
                </Button>
              </Alert>
            )}
            {(error || chat.unconfirmed) && (
              <Alert color="orange" role="alert" radius="lg">
                <Stack gap="xs">
                  <Text size="sm">
                    {error ??
                      tr(
                        "Có yêu cầu chưa xác nhận giao nhận.",
                        "A request is awaiting delivery confirmation.",
                      )}
                  </Text>
                  <Group>
                    {chat.unconfirmed ? (
                      <Button
                        variant="light"
                        loading={sending}
                        onClick={() => void chat.recover()}
                      >
                        {tr("Kiểm tra giao nhận", "Check delivery")}
                      </Button>
                    ) : (
                      conversationId && (
                        <Button
                          variant="light"
                          disabled={sending}
                          onClick={() => void open(conversationId)}
                        >
                          {tr("Kiểm tra câu trả lời", "Check reply")}
                        </Button>
                      )
                    )}
                  </Group>
                </Stack>
              </Alert>
            )}
            {conversation?.archivedAt && conversationId ? (
              <Card withBorder radius="xl" className={classes.archived}>
                <Group justify="space-between" gap="sm">
                  <Text size="sm">
                    {tr(
                      "Đã lưu trữ · Khôi phục để hỏi tiếp",
                      "Archived · Restore to continue",
                    )}
                  </Text>
                  <Button
                    variant="light"
                    radius="xl"
                    leftSection={<IconRestore size={16} />}
                    disabled={actions.busy}
                    onClick={() => void actions.restore(conversationId)}
                  >
                    {tr("Khôi phục", "Restore")}
                  </Button>
                </Group>
              </Card>
            ) : (
              <>
                {hasStudyContext && (
                  <Card withBorder radius="lg" bg="brand.0">
                    <Stack gap="xs">
                      <Text size="sm" fw={600}>
                        {tr(
                          "Ngữ cảnh: câu thi đã chấm",
                          "Context: a scored exam question",
                        )}
                      </Text>
                      <Text size="sm">
                        {tr(
                          "Nhập điều bạn chưa hiểu, hoặc nhờ Tutor giải thích câu này.",
                          "Ask about the part you do not understand, or request an explanation.",
                        )}
                      </Text>
                      {selectedContext && !conversationId && (
                        <Button
                          variant="light"
                          disabled={askBlocked}
                          onClick={() =>
                            void askTutor(
                              tr(
                                "Giải thích câu đã chấm này và lý do của đáp án.",
                                "Explain this completed question and the reason for its answer.",
                              ),
                            )
                          }
                        >
                          {tr("Giải thích câu này", "Explain this question")}
                        </Button>
                      )}
                    </Stack>
                  </Card>
                )}
                <TutorComposer
                  key={`${session?.userId}:${conversationId ?? "new"}:${privacyEpoch}`}
                  draftKey={
                    session?.userId
                      ? `englow:tutor:draft:${session.userId}:${conversationId ?? "new"}`
                      : undefined
                  }
                  onSend={askTutor}
                  disabled={askBlocked}
                  toolbar={
                    <>
                      <Select
                        aria-label={tr("Cách học", "Learning mode")}
                        size="sm"
                        radius="xl"
                        variant="filled"
                        value={mode}
                        allowDeselect={false}
                        onChange={(value) => {
                          const chosen = TUTOR_MODES.find(
                            (option) => option.value === value,
                          );
                          if (chosen) setNewMode(chosen.value);
                        }}
                        disabled={waiting || sending || !!conversationId}
                        data={TUTOR_MODES.map((option) => ({
                          value: option.value,
                          label: tr(option.label.vi, option.label.en),
                          disabled: isModePaused(quota, option.value),
                        }))}
                        comboboxProps={{ width: 220, position: "top-start" }}
                        className={classes.mode}
                      />
                      <Switch
                        size="sm"
                        checked={personalized}
                        onChange={(event) =>
                          setLearningPreference({
                            id: conversationId,
                            value: event.currentTarget.checked,
                          })
                        }
                        label={tr(
                          "Dùng trình độ và mục tiêu học",
                          "Use my level and learning goal",
                        )}
                        classNames={{ label: classes.switchLabel }}
                        disabled={sending || waiting}
                      />
                    </>
                  }
                />
                {quota?.voice && session?.userId && (
                  <TutorVoiceInput
                    key={`${session.userId}:${privacyEpoch}`}
                    account={session.userId}
                    acceptedDelivery={chat.acceptedDelivery}
                    disabled={askBlocked}
                    onConfirm={askTutor}
                  />
                )}
              </>
            )}
            <Text size="xs" c="dimmed" ta="center">
              {tr(
                "AI có thể mắc lỗi. Hạn mức dùng chung với chấm Viết và Nói; bấm báo cáo nếu câu trả lời chưa đúng.",
                "AI can make mistakes. Your allowance is shared with Writing and Speaking; report answers that need correction.",
              )}
            </Text>
          </Stack>
        </div>
      </section>

      {/* Kept mounted while closed: an export in progress carries on, and the
          memory status follows the conversation as it did on the page. */}
      <Modal
        opened={dataPanel}
        onClose={() => setDataPanel(false)}
        title={tr("Ghi nhớ và dữ liệu", "Memory and data")}
        size="lg"
        radius="lg"
        keepMounted
      >
        <Stack gap="lg">
          {conversationId && quota?.memorySupported && (
            <TutorMemoryControls
              key={`${session?.userId}:${conversationId}`}
              conversationId={conversationId}
              busy={sending || waiting || loading || chat.unconfirmed}
              updated={updated}
              archived={!!conversation?.archivedAt}
              canSummarize={
                quota.remaining > 0 && !contextUnsupported && !modeUnavailable
              }
              onSummarize={chat.summarize}
            />
          )}
          {session?.userId && (
            <Stack gap="xs">
              <Divider
                label={tr("Dữ liệu Tutor của bạn", "Your Tutor data")}
                labelPosition="left"
              />
              <TutorDataControls
                key={session.userId}
                account={session.userId}
                includeMemory={quota?.memorySupported ?? false}
                disabled={sending || loading || !quota}
                onPurged={() => {
                  chat.forget();
                  setPrivacyEpoch((value) => value + 1);
                  newConversation();
                  // Everything the tutor read about this learner is dropped, and
                  // what is on screen - the history and the allowance - is read again.
                  void client.resetQueries({ queryKey: tutorKeys.all });
                }}
              />
            </Stack>
          )}
        </Stack>
      </Modal>
      <TutorBranchModal
        opened={!!branchQuestion}
        text={branchQuestion?.text ?? ""}
        busy={sending}
        disabled={chat.unconfirmed || waiting}
        error={error}
        onSubmit={(text) => void submitBranch(text)}
        onClose={() => setBranchQuestion(null)}
      />
      <TutorAnswerHistoryModal
        opened={!!answerHistory}
        history={versions.data}
        loading={versions.isFetching}
        failed={versions.isError}
        error={actionError}
        busy={actions.busy}
        onRetry={() => void versions.refetch()}
        onSelect={(revision) => {
          if (answerHistory && versions.data)
            void actions.selectReply(
              answerHistory,
              versions.data.currentRevision,
              revision,
              () => setAnswerHistory(null),
            );
        }}
        onClose={() => setAnswerHistory(null)}
      />
      <Drawer
        opened={drawer}
        onClose={() => setDrawer(false)}
        title={tr("Lịch sử trò chuyện", "Conversation history")}
        size="sm"
        classNames={{ body: classes.drawerBody }}
      >
        {sidebarContent(true)}
      </Drawer>
      <TutorRenameModal
        opened={renaming !== null}
        title={renaming?.title ?? ""}
        busy={actions.busy}
        onSubmit={(title) => {
          if (renaming)
            void actions.rename(renaming.id, title, () => setRenaming(null));
        }}
        onClose={() => setRenaming(null)}
      />
      <TutorDeleteConversationModal
        opened={deleting !== null}
        title={deleting?.title ?? ""}
        busy={actions.busy}
        error={deleting ? actionError : null}
        onConfirm={() => {
          if (deleting) deleteConversation(deleting.id);
        }}
        onClose={() => setDeleting(null)}
      />
      <TutorReportModal
        opened={reporting !== null}
        busy={actions.busy}
        onSubmit={(reason, note) => {
          if (reporting)
            void actions.report(reporting, reason, note, () =>
              setReporting(null),
            );
        }}
        onClose={() => setReporting(null)}
      />
    </div>
  );
}
