"use client";

import { useEffect, useState } from "react";
import {
  ActionIcon,
  Alert,
  Badge,
  Button,
  Card,
  Checkbox,
  Drawer,
  Group,
  Menu,
  ScrollArea,
  Select,
  Stack,
  Text,
} from "@mantine/core";
import { useDebouncedValue } from "@mantine/hooks";
import { useApolloClient } from "@apollo/client/react";
import {
  IconArchive,
  IconArrowDown,
  IconDots,
  IconHistory,
  IconPencil,
  IconPlus,
  IconRestore,
} from "@tabler/icons-react";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { useAuth } from "@/features/auth/hooks/useAuth";
import {
  useTutorHistoryQuery,
  useTutorUsageQuery,
  useTutorReplyHistoryQuery,
} from "@/lib/graphql/generated/hooks";
import { Page, PageHeader } from "@/shared/components/Page";
import { TutorAnswerHistoryModal } from "../../blocks/TutorAnswerHistoryModal";
import { TutorBranchModal } from "../../blocks/TutorBranchModal";
import { TutorComposer } from "../../blocks/TutorComposer";
import { TutorVoiceInput } from "../../blocks/TutorVoiceInput";
import { TutorHistoryPanel } from "../../blocks/TutorHistoryPanel";
import { TutorPracticeLinks } from "../../blocks/TutorPracticeLinks";
import { TutorMemoryControls } from "../../blocks/TutorMemoryControls";
import { TutorDataControls } from "../../blocks/TutorDataControls";
import { TutorMessageBubble } from "../../blocks/TutorMessageBubble";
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

export function AiTutorView() {
  const apollo = useApolloClient();
  const { isVi } = useLanguage();
  const { session } = useAuth();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const usage = useTutorUsageQuery({ fetchPolicy: "cache-and-network" });
  const chat = useTutorChat(
    undefined,
    session?.userId,
    usage.data?.tutorUsage.streaming ?? false,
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
  const quota = usage.data?.tutorUsage;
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
  const [privacyEpoch, setPrivacyEpoch] = useState(0);
  const [actionError, setActionError] = useState<string | null>(null);
  const [renaming, setRenaming] = useState<{
    id: string;
    title: string;
  } | null>(null);
  const [reporting, setReporting] = useState<string | null>(null);
  const [answerHistory, setAnswerHistory] = useState<string | null>(null);
  const [branchQuestion, setBranchQuestion] = useState<{
    id: string;
    text: string;
  } | null>(null);
  const versions = useTutorReplyHistoryQuery({
    variables: {
      conversationId: conversationId ?? "",
      messageId: answerHistory ?? "",
    },
    skip: !conversationId || !answerHistory,
    fetchPolicy: "network-only",
  });
  const history = useTutorHistoryQuery({
    variables: {
      page: historyPage - 1,
      size: HISTORY_PAGE_SIZE,
      search: query,
      archived,
    },
    fetchPolicy: "cache-and-network",
  });
  const list = history.data?.tutorHistory;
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
    refetchHistory: history.refetch,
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
    examContext,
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
  useEffect(() => {
    void refetchHistory().catch(() => undefined);
    void refetchUsage().catch(() => undefined);
  }, [updated, refetchHistory, refetchUsage]);

  function chooseConversation(id: string) {
    setDrawer(false);
    choose(id);
  }
  function newConversation() {
    setDrawer(false);
    startNew();
  }
  async function submitBranch(text: string) {
    if (
      branchQuestion &&
      (await chat.branch(branchQuestion.id, text, personalized))
    )
      setBranchQuestion(null);
  }

  const historyPanel = (
    <TutorHistoryPanel
      threads={list?.items}
      totalPages={list?.totalPages ?? 0}
      loading={history.loading}
      failed={!!history.error}
      search={search}
      searched={query}
      archived={archived}
      page={historyPage}
      activeId={conversationId}
      onSearchChange={setSearch}
      onArchivedChange={setArchived}
      onPageChange={setHistoryPage}
      onChoose={chooseConversation}
      onRetry={() => void history.refetch().catch(() => undefined)}
    />
  );

  return (
    <Page>
      <Stack gap="lg">
        <PageHeader
          title={tr("Gia sư AI", "AI Tutor")}
          actions={
            <Group gap="xs">
              <Button
                variant="default"
                className={classes.mobileHistory}
                hiddenFrom="md"
                leftSection={<IconHistory size={18} />}
                onClick={() => setDrawer(true)}
              >
                {tr("Lịch sử", "History")}
              </Button>
              <Button
                leftSection={<IconPlus size={18} />}
                onClick={newConversation}
              >
                {tr("Cuộc trò chuyện mới", "New conversation")}
              </Button>
            </Group>
          }
        />
        <Group justify="space-between" gap="sm">
          <Text c="dimmed" size="sm">
            {tr(
              "Hỏi để hiểu, luyện để nhớ. Gia sư đồng hành cùng từng buổi học.",
              "Understand with explanations. Remember through practice.",
            )}
          </Text>
          {quota ? (
            <Badge
              variant="light"
              color={quota.remaining > 0 ? "brand" : "orange"}
              size="lg"
            >
              {tr("Còn", "Remaining")} {quota.remaining}/{quota.limit}{" "}
              {tr("lượt AI hôm nay", "AI requests today")}
            </Badge>
          ) : (
            <Button
              variant="subtle"
              size="compact-md"
              loading={usage.loading}
              onClick={() => void usage.refetch().catch(() => undefined)}
            >
              {tr("Kiểm tra hạn mức", "Check allowance")}
            </Button>
          )}
        </Group>
        {/* The answer-history modal shows the same error itself; announcing it
            twice would read it out twice. */}
        {actionError && !answerHistory && (
          <Alert color="orange" role="alert">
            {actionError}
          </Alert>
        )}
        {hasStudyContext && quota && contextUnsupported && (
          <Alert color="orange">
            {tr(
              "Môi trường này chưa hỗ trợ loại ngữ cảnh đã chọn. Hãy kiểm tra trạng thái hoặc quay lại sau khi hệ thống cập nhật; nội dung chưa được gửi AI.",
              "This environment does not support the selected study context yet. Refresh availability or return after the system is updated; no content has been sent to AI.",
            )}
          </Alert>
        )}
        {modeUnavailable && (
          <Alert color="orange">
            {tr(
              "Chế độ này đang tạm dừng. Hãy chọn chế độ khác khi tạo cuộc trò chuyện mới.",
              "This mode is paused. Choose another mode for a new conversation.",
            )}
          </Alert>
        )}
        {quota && !quota.enabled && (
          <Alert color="orange">
            {tr(
              "Gia sư đang tạm ngừng nhận câu hỏi mới. Bạn vẫn có thể xem lịch sử.",
              "The tutor is temporarily unavailable. Your conversation history is still accessible.",
            )}
            <Button
              variant="subtle"
              loading={usage.loading}
              onClick={() => void usage.refetch().catch(() => undefined)}
            >
              {tr("Kiểm tra lại trạng thái", "Check availability")}
            </Button>
          </Alert>
        )}
        <div className={classes.layout}>
          <Card
            withBorder
            radius="lg"
            p="md"
            className={classes.desktopHistory}
            visibleFrom="md"
          >
            <Stack gap="md">
              <Text fw={700}>
                {tr("Cuộc trò chuyện của bạn", "Your conversations")}
              </Text>
              {historyPanel}
            </Stack>
          </Card>
          <Card
            withBorder
            radius="lg"
            p={{ base: "sm", sm: "lg" }}
            className={classes.chat}
          >
            <Stack gap="md">
              <Group justify="space-between" wrap="nowrap">
                <Stack gap={2} style={{ minWidth: 0 }}>
                  <Text fw={700} lineClamp={1}>
                    {conversation?.title ??
                      tr(
                        "Bắt đầu một điều bạn muốn hiểu",
                        "Start with something you want to understand",
                      )}
                  </Text>
                  <Text size="xs" c="dimmed">
                    {conversation?.archivedAt
                      ? tr(
                          "Đã lưu trữ · Khôi phục để hỏi tiếp",
                          "Archived · Restore to continue",
                        )
                      : tr(
                          "Câu hỏi được lưu trước khi AI trả lời",
                          "Your question is saved before the tutor answers",
                        )}
                  </Text>
                </Stack>
                {conversationId && conversation && (
                  <Menu position="bottom-end">
                    <Menu.Target>
                      <ActionIcon
                        variant="subtle"
                        size={44}
                        aria-label={tr(
                          "Quản lý cuộc trò chuyện",
                          "Manage conversation",
                        )}
                      >
                        <IconDots size={20} />
                      </ActionIcon>
                    </Menu.Target>
                    <Menu.Dropdown>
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
                            void actions.archive(
                              conversationId,
                              newConversation,
                            )
                          }
                        >
                          {tr("Lưu trữ", "Archive")}
                        </Menu.Item>
                      )}
                    </Menu.Dropdown>
                  </Menu>
                )}
              </Group>
              <ScrollArea.Autosize
                mah={560}
                mih={300}
                styles={{
                  content: { display: "block", width: "100%", minWidth: 0 },
                }}
                viewportRef={viewportRef}
                onScrollPositionChange={onScrollPositionChange}
              >
                <Stack gap="lg" p={{ base: 0, sm: "xs" }}>
                  {chat.hasOlder && (
                    <Button
                      variant="subtle"
                      loading={loading}
                      onClick={() => void keepPositionDuring(chat.loadOlder)}
                    >
                      {tr("Xem tin nhắn trước", "Load earlier messages")}
                    </Button>
                  )}
                  {loading && messages.length === 0 && (
                    <TutorMessageBubbleSkeleton />
                  )}
                  {!loading && messages.length === 0 && !conversationId && (
                    <Stack py="xl" gap="lg">
                      <Text fw={600} size="lg">
                        {tr(
                          "Hôm nay mình cùng luyện gì?",
                          "What would you like to practise?",
                        )}
                      </Text>
                      <TutorStarters
                        disabled={askBlocked}
                        onPick={(text) => void askTutor(text)}
                      />
                    </Stack>
                  )}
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
                  <div ref={bottomRef} />
                </Stack>
              </ScrollArea.Autosize>
              {unseen && (
                <Button
                  variant="light"
                  leftSection={<IconArrowDown size={16} />}
                  onClick={scrollToBottom}
                >
                  {tr(
                    "Có câu trả lời mới · Xuống cuối",
                    "New reply · Scroll down",
                  )}
                </Button>
              )}
              {(error || chat.unconfirmed) && (
                <Alert color="orange" role="alert">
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
              {!conversation?.archivedAt && (
                <Stack gap="sm">
                  <Group align="flex-end">
                    <Select
                      label={tr("Cách học", "Learning mode")}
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
                      style={{ minWidth: 180 }}
                    />
                    <Checkbox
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
                      disabled={sending || waiting}
                    />
                  </Group>
                  {hasStudyContext && (
                    <Card withBorder radius="md" bg="brand.0">
                      <Stack gap="xs">
                        <Text size="sm" fw={600}>
                          {tr(
                            examContext
                              ? "Ngữ cảnh: câu thi đã chấm"
                              : "Ngữ cảnh: một câu Quiz đã nộp",
                            examContext
                              ? "Context: a scored exam question"
                              : "Context: a submitted quiz question",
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
                  {mode === TutorMode.PRACTICE && <TutorPracticeLinks />}
                  <TutorComposer
                    key={`${session?.userId}:${conversationId ?? "new"}:${privacyEpoch}`}
                    draftKey={
                      session?.userId
                        ? `englow:tutor:draft:${session.userId}:${conversationId ?? "new"}`
                        : undefined
                    }
                    onSend={askTutor}
                    disabled={askBlocked}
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
                  <Text size="xs" c="dimmed">
                    {tr(
                      "AI có thể mắc lỗi. Hạn mức dùng chung với chấm Viết và Nói; bấm báo cáo nếu câu trả lời chưa đúng.",
                      "AI can make mistakes. Your allowance is shared with Writing and Speaking; report answers that need correction.",
                    )}
                  </Text>
                </Stack>
              )}
            </Stack>
          </Card>
        </div>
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
          <TutorDataControls
            key={session.userId}
            account={session.userId}
            includeMemory={quota?.memorySupported ?? false}
            disabled={sending || loading || !quota}
            onPurged={() => {
              chat.forget();
              setPrivacyEpoch((value) => value + 1);
              newConversation();
              void apollo
                .clearStore()
                .then(() => Promise.all([history.refetch(), usage.refetch()]))
                .catch(() => undefined);
            }}
          />
        )}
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
          history={versions.data?.tutorReplyHistory}
          loading={versions.loading}
          failed={!!versions.error}
          error={actionError}
          busy={actions.busy}
          onRetry={() => void versions.refetch().catch(() => undefined)}
          onSelect={(revision) => {
            if (answerHistory && versions.data)
              void actions.selectReply(
                answerHistory,
                versions.data.tutorReplyHistory.currentRevision,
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
        >
          {historyPanel}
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
      </Stack>
    </Page>
  );
}
