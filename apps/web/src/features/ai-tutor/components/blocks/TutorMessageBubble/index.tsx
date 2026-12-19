"use client";
import { useState, type ReactNode } from "react";
import {
  ActionIcon,
  Alert,
  Badge,
  Button,
  Group,
  Stack,
  Text,
  Tooltip,
  VisuallyHidden,
} from "@mantine/core";
import {
  IconCheck,
  IconCopy,
  IconFlag,
  IconFlagFilled,
  IconHistory,
  IconPencil,
  IconPlayerStop,
  IconRefresh,
} from "@tabler/icons-react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { TutorMessageRole, TutorMessageStatus } from "@englow3/api";
import type { TutorMessage } from "../../../types";
import { TutorAvatar } from "./TutorAvatar";
import classes from "./TutorMessageBubble.module.css";
interface Props {
  message: TutorMessage;
  onReport: (id: string) => void;
  onRetry?: (id: string) => void;
  onHistory?: (id: string) => void;
  onBranch?: (id: string, text: string) => void;
  onRegenerate?: (id: string) => void;
  onCancel?: (id: string) => void;
  last?: boolean;
  disabled?: boolean;
}

/** The tutor's side of the thread: its mark on the left, the turn beside it. */
function TutorTurn({
  children,
  label,
}: {
  children: ReactNode;
  /** Read out before the turn when nothing visible names the tutor. */
  label?: string;
}) {
  return (
    <div className={classes.tutorRow}>
      <TutorAvatar />
      <div className={classes.tutorBody}>
        {label && <VisuallyHidden>{label}</VisuallyHidden>}
        {children}
      </div>
    </div>
  );
}

export function TutorMessageBubble({
  message,
  onReport,
  onRetry,
  onHistory,
  onBranch,
  onRegenerate,
  onCancel,
  last,
  disabled,
}: Props) {
  const { isVi } = useLanguage();
  const [copyStatus, setCopyStatus] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const tutorName = tr("Gia sư Englow3", "Englow3 Tutor");
  if (message.role === TutorMessageRole.USER)
    return (
      <div className={classes.userRow}>
        <VisuallyHidden>{tr("Bạn hỏi", "You asked")}</VisuallyHidden>
        <div className={classes.userBubble}>
          <Text className={classes.userText}>
            {message.summary
              ? tr(
                  "Tổng kết và cập nhật ghi nhớ cuộc trò chuyện.",
                  "Summarize and update conversation memory.",
                )
              : message.content}
          </Text>
        </div>
        {onBranch && !message.summary && (
          <Tooltip
            label={tr("Chỉnh sửa ở cuộc mới", "Edit in a new conversation")}
          >
            <ActionIcon
              variant="subtle"
              color="ink"
              size={36}
              radius="xl"
              className={classes.userAction}
              aria-label={tr(
                "Chỉnh sửa ở cuộc mới",
                "Edit in a new conversation",
              )}
              disabled={disabled}
              onClick={() => onBranch(message.id, message.content ?? "")}
            >
              <IconPencil size={17} />
            </ActionIcon>
          </Tooltip>
        )}
      </div>
    );
  if (message.status === TutorMessageStatus.PENDING)
    return (
      <TutorTurn label={tutorName}>
        <Stack gap="xs">
          {message.content && (
            <Text className={classes.streaming}>{message.content}</Text>
          )}
          <Group gap="sm" role="status" aria-live="polite">
            <span className={classes.typing} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <VisuallyHidden>
              {tr(
                "Đã lưu câu hỏi · Gia sư đang chuẩn bị câu trả lời. Bạn có thể rời trang rồi mở lại cuộc trò chuyện.",
                "Question saved · The tutor is preparing a reply. You can leave and reopen this conversation later.",
              )}
            </VisuallyHidden>
          </Group>
          {onCancel && (
            <div>
              <Button
                size="compact-sm"
                variant="default"
                radius="xl"
                leftSection={<IconPlayerStop size={14} />}
                disabled={disabled}
                onClick={() => onCancel(message.id)}
              >
                {tr("Dừng lượt này", "Stop this reply")}
              </Button>
            </div>
          )}
        </Stack>
      </TutorTurn>
    );
  if (
    message.status === TutorMessageStatus.FAILED ||
    message.status === TutorMessageStatus.CANCELLED
  )
    return (
      <TutorTurn label={tutorName}>
        <Alert color="orange" radius="lg" className={classes.notice}>
          <Stack gap="xs">
            <Text size="sm">
              {message.status === TutorMessageStatus.CANCELLED
                ? tr(
                    "Đã dừng trả lời. Câu hỏi vẫn được giữ.",
                    "Reply stopped. Your question is kept.",
                  )
                : tr(
                    "Gia sư chưa trả lời được câu này. Câu hỏi vẫn được giữ.",
                    "The tutor could not answer this question. Your question is kept.",
                  )}
            </Text>
            <Group gap="xs">
              {last &&
                onRetry &&
                !message.summary &&
                (message.restartCount ?? message.revision ?? 0) < 3 && (
                  <Button
                    variant="light"
                    size="sm"
                    radius="xl"
                    disabled={disabled}
                    onClick={() => onRetry(message.id)}
                    leftSection={<IconRefresh size={16} />}
                  >
                    {tr("Thử trả lời lại", "Retry reply")}
                  </Button>
                )}
              {onHistory && message.revision > 0 && (
                <Button
                  variant="subtle"
                  size="sm"
                  radius="xl"
                  onClick={() => onHistory(message.id)}
                >
                  {tr(
                    "Xem và chọn đáp án trước",
                    "View and select an earlier answer",
                  )}
                </Button>
              )}
            </Group>
          </Stack>
        </Alert>
      </TutorTurn>
    );
  const canRegenerate =
    last &&
    onRegenerate &&
    !message.summary &&
    (message.restartCount ?? message.revision ?? 0) < 3;
  const reportLabel = message.reported
    ? tr("Đã báo cáo", "Reported")
    : tr("Báo câu trả lời sai", "Report answer");
  return (
    <TutorTurn>
      <Stack gap="xs">
        <Group gap={6} className={classes.meta}>
          <Text size="sm" fw={700} c="navy.9">
            {tutorName}
          </Text>
          {message.summary && (
            <Badge size="sm" variant="light" color="orange">
              {tr("Tổng kết AI · Có thể sai", "AI summary · May be incorrect")}
            </Badge>
          )}
          {message.sources.length === 0 && (
            <Text size="xs" c="dimmed">
              {tr(
                "Phản hồi AI · chưa có trích dẫn học liệu",
                "AI response · no learning-material citations",
              )}
            </Text>
          )}
        </Group>
        <div className={classes.markdown}>
          <Markdown
            remarkPlugins={[remarkGfm]}
            skipHtml
            urlTransform={(url) =>
              /^https:\/\//i.test(url) || /^\/(?!\/)/.test(url) ? url : ""
            }
            components={{
              img: () => null,
              a: ({ href, children }) =>
                href ? (
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    {children}
                  </a>
                ) : (
                  <span>{children}</span>
                ),
              table: ({ children }) => (
                <div className={classes.tableWrap}>
                  <table>{children}</table>
                </div>
              ),
            }}
          >
            {message.content ?? ""}
          </Markdown>
        </div>
        {message.sources?.length > 0 && (
          <details className={classes.sources}>
            <summary>
              {tr(
                "Học liệu tham khảo tại thời điểm trả lời",
                "Reference material at the time of this reply",
              )}
            </summary>
            <Stack gap="sm" mt="sm">
              {message.sources.map((source) => (
                <div key={source.label}>
                  <Text size="sm" fw={600}>
                    [{source.label}] {source.title} · v{source.versionNumber}
                  </Text>
                  <Text size="sm" c="dimmed">
                    {source.excerpt}
                  </Text>
                </div>
              ))}
            </Stack>
          </details>
        )}
        {message.reportStatus && (
          <Text size="xs" c="dimmed">
            {tr("Báo cáo: ", "Report: ")}
            {(
              {
                OPEN: tr("Đã tiếp nhận", "Received"),
                ASSIGNED: tr("Đang kiểm tra", "Under review"),
                PROPOSED: tr("Đang duyệt kết luận", "Awaiting resolution"),
                RESOLVED: tr("Đã xử lý", "Resolved"),
                DISMISSED: tr("Đã đóng", "Closed"),
              } as Record<string, string>
            )[message.reportStatus] ?? tr("Đã tiếp nhận", "Received")}
          </Text>
        )}
        {message.correction && (
          <Alert
            color="brand"
            radius="lg"
            title={tr(
              "Đính chính từ đội ngũ Englow3",
              "Correction from the Englow3 team",
            )}
          >
            <Text size="sm" style={{ whiteSpace: "pre-wrap" }}>
              {message.correction}
            </Text>
          </Alert>
        )}
        <Group gap={2} className={classes.actions}>
          <Tooltip
            label={
              copied ? tr("Đã sao chép", "Copied") : tr("Sao chép", "Copy")
            }
          >
            <ActionIcon
              variant="subtle"
              color="ink"
              size={36}
              radius="md"
              aria-label={tr("Sao chép", "Copy")}
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(message.content ?? "");
                  setCopied(true);
                  setCopyStatus(tr("Đã sao chép", "Copied"));
                } catch {
                  setCopied(false);
                  setCopyStatus(
                    tr(
                      "Chưa sao chép được. Hãy chọn văn bản để sao chép.",
                      "Could not copy. Select the text to copy it.",
                    ),
                  );
                }
              }}
            >
              {copied ? <IconCheck size={18} /> : <IconCopy size={18} />}
            </ActionIcon>
          </Tooltip>
          {canRegenerate && (
            <Tooltip
              multiline
              maw={260}
              label={tr(
                "Trả lời cách khác · Dùng một lượt AI mới; câu trả lời cũ được lưu lịch sử",
                "Regenerate · Uses a new AI request; the old answer is preserved",
              )}
            >
              <ActionIcon
                variant="subtle"
                color="ink"
                size={36}
                radius="md"
                aria-label={tr("Trả lời cách khác", "Regenerate")}
                disabled={disabled}
                onClick={() => onRegenerate(message.id)}
              >
                <IconRefresh size={18} />
              </ActionIcon>
            </Tooltip>
          )}
          <Tooltip label={reportLabel}>
            <ActionIcon
              variant="subtle"
              color="ink"
              size={36}
              radius="md"
              aria-label={reportLabel}
              disabled={message.reported || disabled}
              onClick={() => onReport(message.id)}
            >
              {message.reported ? (
                <IconFlagFilled size={18} />
              ) : (
                <IconFlag size={18} />
              )}
            </ActionIcon>
          </Tooltip>
          {onHistory && message.revision > 0 && (
            <Tooltip label={tr("Lịch sử đáp án", "Answer history")}>
              <ActionIcon
                variant="subtle"
                color="ink"
                size={36}
                radius="md"
                aria-label={tr("Lịch sử đáp án", "Answer history")}
                onClick={() => onHistory(message.id)}
              >
                <IconHistory size={18} />
              </ActionIcon>
            </Tooltip>
          )}
          {copyStatus && (
            <Text size="xs" c="dimmed" role="status" ml={6}>
              {copyStatus}
            </Text>
          )}
        </Group>
      </Stack>
    </TutorTurn>
  );
}
