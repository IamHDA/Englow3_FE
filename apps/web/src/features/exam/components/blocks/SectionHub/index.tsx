"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import {
  Badge,
  Button,
  Card,
  Group,
  SimpleGrid,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from "@mantine/core";
import {
  ArrowLeft,
  BookOpen,
  Clock,
  Headphones,
  Mic,
  PenLine,
  type LucideIcon,
} from "lucide-react";
import {
  sectionLock,
  type AwaitingAnswer,
  type SectionLock,
} from "@englow3/contracts";
import type { ExamSectionType, SectionSitting } from "@englow3/api";

import { useLanguage } from "@/shared/hooks/useLanguage";
import {
  SECTION_STATUS_LABELS,
  SECTION_TYPE_LABELS,
  SITTING_STATUS_LABELS,
} from "../../../constants/sectionSitting";
import { SittingResultSummary } from "../SittingResultSummary";
import classes from "./SectionHub.module.css";

const SECTION_ICONS: Record<ExamSectionType, LucideIcon> = {
  LISTENING: Headphones,
  READING: BookOpen,
  WRITING: PenLine,
  SPEAKING: Mic,
};

const SECONDS_PER_MINUTE = 60;

const LOCK_REASONS: Record<SectionLock, { vi: string; en: string }> = {
  CLOSED: {
    vi: "Đã quá hạn nộp bài.",
    en: "Past the hand-in deadline.",
  },
  ANOTHER_RUNNING: {
    vi: "Nộp phần đang làm trước đã.",
    en: "Hand in the section in progress first.",
  },
  EARLIER_FIRST: {
    vi: "Làm lần lượt theo thứ tự của đề.",
    en: "Take the skills in the paper's order.",
  },
  SPEAKING_BETWEEN: {
    vi: "Speaking làm trước hoặc sau cả Listening, Reading, Writing.",
    en: "Speaking comes before or after Listening, Reading and Writing.",
  },
};

export interface SectionHubProps {
  sitting: SectionSitting;
  /** Each section's own clock on the paper, in seconds; empty until the paper loads. */
  sectionLimits: Partial<Record<ExamSectionType, number | null>>;
  awaiting: AwaitingAnswer[];
  busy: boolean;
  /** A failed save or open, shown above the sections. */
  alert?: ReactNode;
  onOpen: (type: ExamSectionType) => void;
}

/**
 * The sections of an attempt handed in one at a time: what each one is, its
 * clock, how far it got, and the way into it. The sitting itself - header,
 * parts, palette - is the same one every exam uses.
 */
export function SectionHub({
  sitting,
  sectionLimits,
  awaiting,
  busy,
  alert,
  onOpen,
}: SectionHubProps) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const practice = sitting.mode === "PRACTICE";
  const untimed = practice && sitting.timeLimitSeconds == null;
  const at = (iso: string | null) =>
    iso ? new Date(iso).toLocaleString(isVi ? "vi-VN" : "en-US") : "—";
  const minutes = (seconds: number) => Math.round(seconds / SECONDS_PER_MINUTE);

  const timing = untimed
    ? tr(
        `Bài luyện tập không giới hạn thời gian: không có đồng hồ đếm ngược ở phần nào. Bài mở đến ${at(sitting.deadlineAt)}; sau đó hệ thống nộp bản nháp đã lưu.`,
        `This practice is untimed: no section counts down. It stays open until ${at(sitting.deadlineAt)}, then the last saved draft is handed in.`,
      )
    : practice
      ? tr(
          `Bài luyện tập có ${minutes(sitting.timeLimitSeconds ?? 0)} phút cho tất cả các phần đã chọn, tính từ lúc bắt đầu (hết giờ lúc ${at(sitting.deadlineAt)}). Hết giờ, hệ thống nộp bản nháp đã lưu.`,
          `This practice has ${minutes(sitting.timeLimitSeconds ?? 0)} minutes for all the chosen parts, counted from the start (until ${at(sitting.deadlineAt)}). When time runs out the last saved draft is handed in.`,
        )
      : tr(
          `Như bài thi IELTS thật: Listening, Reading, Writing làm liền nhau theo thứ tự, nộp phần này là vào ngay phần sau; Speaking làm trước hoặc sau cả ba. Mỗi kỹ năng có giờ riêng, chạy từ lúc bắt đầu và không dừng khi bạn rời trang; hết giờ, hệ thống nộp bản nháp đã lưu. Nộp đủ trước ${at(sitting.deadlineAt)}.`,
          `As in the real IELTS: Listening, Reading and Writing run back to back in order, each hand-in going straight into the next; Speaking comes before or after all three. Each skill has its own clock, running from its start and not stopping if you leave the page; when it runs out the last saved draft is handed in. Hand everything in by ${at(sitting.deadlineAt)}.`,
        );

  const clockOf = (section: SectionSitting["sections"][number]) => {
    if (untimed) return tr("Không giới hạn", "No time limit");
    if (section.status === "IN_PROGRESS")
      return tr(
        `Hết giờ lúc ${at(section.expiresAt)}`,
        `Ends at ${at(section.expiresAt)}`,
      );
    if (section.status !== "NOT_STARTED") return null;
    if (practice)
      return tr(
        `Chung ${minutes(sitting.timeLimitSeconds ?? 0)} phút`,
        `Shared ${minutes(sitting.timeLimitSeconds ?? 0)} minutes`,
      );
    const limit = sectionLimits[section.type];
    return limit
      ? tr(`${minutes(limit)} phút`, `${minutes(limit)} minutes`)
      : null;
  };

  return (
    <Stack gap="lg">
      <Group gap="xs">
        <Text
          component={Link}
          href={`/exams/${sitting.examId}`}
          className={classes.breadcrumbLink}
        >
          <ArrowLeft size={16} />
          {tr("Về trang đề thi", "Back to the exam")}
        </Text>
      </Group>

      <Card
        radius="lg"
        p={{ base: "lg", md: "xl" }}
        withBorder
        className={classes.heroCard}
      >
        <Stack gap="lg">
          <Stack gap={6}>
            <Group gap="xs">
              <Badge color="navy" variant="light" radius="sm">
                {practice
                  ? tr("Luyện tập", "Practice")
                  : tr("Thi thật", "Full exam")}
              </Badge>
              <Badge variant="outline" color="gray" radius="sm">
                {tr(
                  SITTING_STATUS_LABELS[sitting.status].vi,
                  SITTING_STATUS_LABELS[sitting.status].en,
                )}
              </Badge>
            </Group>
            <Title order={1} size="h2" c="navy.9" lh={1.2}>
              {sitting.title}
            </Title>
            <Text c="ink.6" size="sm">
              {timing}
            </Text>
          </Stack>

          <SittingResultSummary
            overallBand={sitting.overallBand}
            estimated={sitting.estimated}
            gradingDeadlineAt={sitting.gradingDeadlineAt}
            awaiting={awaiting}
          />

          {alert}

          <SimpleGrid cols={{ base: 1, xs: 2, md: 4 }} spacing="md">
            {sitting.sections.map((section) => {
              const Icon = SECTION_ICONS[section.type];
              const clock = clockOf(section);
              const lock = sectionLock(sitting, section.type);
              const marking = awaiting.some(
                (answer) => answer.place?.sectionType === section.type,
              );
              return (
                <Card
                  key={section.type}
                  p="md"
                  radius="md"
                  withBorder
                  className={classes.sectionCard}
                >
                  <Stack gap="sm" h="100%" justify="space-between">
                    <Stack gap="xs">
                      <Group gap="xs" wrap="nowrap">
                        <ThemeIcon
                          size="lg"
                          radius="xl"
                          color="navy.1"
                          c="navy.9"
                        >
                          <Icon size={18} />
                        </ThemeIcon>
                        <Text fw={700} c="navy.9">
                          {tr(
                            SECTION_TYPE_LABELS[section.type].vi,
                            SECTION_TYPE_LABELS[section.type].en,
                          )}
                        </Text>
                      </Group>
                      <Group gap={6}>
                        <Badge
                          variant="light"
                          color={
                            section.status === "IN_PROGRESS"
                              ? "blue"
                              : section.status === "NOT_STARTED"
                                ? "gray"
                                : "green"
                          }
                        >
                          {tr(
                            SECTION_STATUS_LABELS[section.status].vi,
                            SECTION_STATUS_LABELS[section.status].en,
                          )}
                        </Badge>
                        {marking ? (
                          <Badge variant="light" color="yellow">
                            {tr("Đang chấm", "Marking")}
                          </Badge>
                        ) : null}
                      </Group>
                      <Text size="sm" c="ink.6">
                        {tr(
                          `${section.questionCount} câu`,
                          `${section.questionCount} questions`,
                        )}
                      </Text>
                      {clock ? (
                        <Group gap={6} wrap="nowrap">
                          <Clock size={14} color="var(--mantine-color-ink-5)" />
                          <Text size="sm" c="ink.6">
                            {clock}
                          </Text>
                        </Group>
                      ) : null}
                      {section.band != null ? (
                        <Text fw={700} c="navy.9">
                          Band {section.band.toFixed(1)}
                        </Text>
                      ) : null}
                    </Stack>
                    {lock ? (
                      <Text size="sm" c="ink.6">
                        {tr(LOCK_REASONS[lock].vi, LOCK_REASONS[lock].en)}
                      </Text>
                    ) : null}
                    <Button
                      radius="xl"
                      disabled={busy || lock !== null}
                      variant={
                        section.status === "NOT_STARTED" ||
                        section.status === "IN_PROGRESS"
                          ? "filled"
                          : "light"
                      }
                      onClick={() => onOpen(section.type)}
                    >
                      {section.status === "NOT_STARTED"
                        ? tr("Bắt đầu", "Start")
                        : section.status === "IN_PROGRESS"
                          ? tr("Tiếp tục", "Continue")
                          : tr("Xem bài", "Review")}
                    </Button>
                  </Stack>
                </Card>
              );
            })}
          </SimpleGrid>
        </Stack>
      </Card>
    </Stack>
  );
}
