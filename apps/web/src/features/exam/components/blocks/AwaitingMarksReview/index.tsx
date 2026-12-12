"use client";

import Link from "next/link";
import {
  Accordion,
  Alert,
  Badge,
  Button,
  Card,
  Group,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { ArrowLeft, Info } from "lucide-react";
import {
  ExamAttemptStatus,
  type ExamSectionType,
  type SectionSitting,
} from "@englow3/api";
import { awaitingAnswers } from "@englow3/contracts";

import { Page } from "@/shared/components/Page";
import { EXAM_HISTORY_PATH } from "@/shared/constants/examNavigation";
import { useLanguage } from "@/shared/hooks/useLanguage";
import {
  SECTION_STATUS_LABELS,
  SECTION_TYPE_LABELS,
  SITTING_STATUS_LABELS,
} from "../../../constants/sectionSitting";
import { questionNumberLabel } from "../../../examAnswers";
import { productiveKindOf } from "../../../sectionResults";
import type { ExamPaper } from "../../../types";
import { groupByPart, PartGroups } from "../../parts/PartGroups";
import { ProductiveReviewItem } from "../../parts/ProductiveReviewItem";
import { SittingResultSummary } from "../SittingResultSummary";

export interface AwaitingMarksReviewProps {
  /** The attempt's sections read: its status, the section marks and the Writing/Speaking answers. */
  sitting: SectionSitting;
  /** The paper, for the prompts the written and spoken answers were given to. */
  paper: ExamPaper;
}

/**
 * A closed attempt that has no scored result yet (waiting for the AI or a
 * teacher to mark Writing and Speaking, or expired before every section was
 * handed in), read from the sections. The result carries the answer key only
 * once the whole attempt is scored, so Listening and Reading are not reviewable
 * here; what is reviewable already is each section's state and every written
 * and spoken answer with its marks so far.
 */
export function AwaitingMarksReview({
  sitting,
  paper,
}: AwaitingMarksReviewProps) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const practice = sitting.mode === "PRACTICE";
  const awaiting = awaitingAnswers(sitting.answers, paper);
  const status = SITTING_STATUS_LABELS[sitting.status];

  // The written and spoken questions in paper order, each with the material it sat in.
  const productive = paper.sections.flatMap((section) =>
    section.parts.flatMap((part) =>
      part.questionSets.flatMap((questionSet) =>
        questionSet.questions.flatMap((question) => {
          const kind = productiveKindOf(question);
          return kind
            ? [
                {
                  question,
                  kind,
                  sectionType: section.sectionType,
                  part,
                  questionSet,
                },
              ]
            : [];
        }),
      ),
    ),
  );

  // The skill is always named here: the list holds Writing and Speaking, never "Part 1" alone.
  const placeOf = (sectionType: ExamSectionType, title: string) =>
    `${tr(
      SECTION_TYPE_LABELS[sectionType].vi,
      SECTION_TYPE_LABELS[sectionType].en,
    )} · ${title}`;
  // One group per part (IELTS Writing has two tasks, Speaking three), as the full review has.
  const groups = groupByPart(
    productive,
    ({ sectionType, part }) => ({
      sectionType,
      partId: part.id,
      partTitle: part.title,
    }),
    ({ sectionType, part }) => placeOf(sectionType, part.title),
  );

  return (
    <Page>
      <Stack gap="xl">
        <Group>
          <Button
            component={Link}
            href={EXAM_HISTORY_PATH}
            variant="subtle"
            color="gray"
            leftSection={<ArrowLeft size={16} aria-hidden="true" />}
          >
            {tr("Về lịch sử làm đề", "Back to exam history")}
          </Button>
        </Group>

        <Card radius="lg" p={{ base: "lg", md: "xl" }} withBorder>
          <Stack gap="lg">
            <Stack gap={6}>
              <Group gap="xs">
                <Badge color="navy" variant="light" radius="sm">
                  {practice
                    ? tr("Luyện tập", "Practice")
                    : tr("Thi thật", "Full exam")}
                </Badge>
                <Badge
                  color={
                    sitting.status === ExamAttemptStatus.AWAITING_GRADES
                      ? "yellow"
                      : "gray"
                  }
                  variant="light"
                  radius="sm"
                >
                  {tr(status.vi, status.en)}
                </Badge>
              </Group>
              <Title order={1} size="h2" c="navy.9" lh={1.2}>
                {sitting.title}
              </Title>
            </Stack>

            <SittingResultSummary
              overallBand={sitting.overallBand}
              estimated={sitting.estimated}
              gradingDeadlineAt={sitting.gradingDeadlineAt}
              awaiting={awaiting}
            />

            <Alert
              color="gray"
              icon={<Info size={18} aria-hidden="true" />}
              role="note"
            >
              {sitting.status === ExamAttemptStatus.EXPIRED
                ? tr(
                    "Lượt thi đã hết hạn trước khi nộp đủ các phần nên không có kết quả tổng. Các bài Viết và Nói đã nộp vẫn hiện bên dưới cùng điểm của chúng.",
                    "This attempt expired before every section was handed in, so it has no overall result. The Writing and Speaking answers you did hand in are below with their marks.",
                  )
                : tr(
                    "Đáp án và kết quả đúng/sai của Listening và Reading sẽ hiện khi cả bài được chấm xong. Bài Viết và Nói đã nộp xem được ngay bên dưới.",
                    "Your Listening and Reading answers, and which were right or wrong, appear once the whole attempt is marked. Your Writing and Speaking answers are below already.",
                  )}
            </Alert>

            <SimpleGrid cols={{ base: 1, xs: 2, md: 4 }} spacing="md">
              {sitting.sections.map((section) => (
                <Card key={section.type} p="md" radius="md" withBorder>
                  <Stack gap="xs">
                    <Text fw={700} c="navy.9">
                      {tr(
                        SECTION_TYPE_LABELS[section.type].vi,
                        SECTION_TYPE_LABELS[section.type].en,
                      )}
                    </Text>
                    <Group gap={6}>
                      <Badge
                        variant="light"
                        color={
                          section.status === "SUBMITTED" ? "green" : "gray"
                        }
                      >
                        {tr(
                          SECTION_STATUS_LABELS[section.status].vi,
                          SECTION_STATUS_LABELS[section.status].en,
                        )}
                      </Badge>
                      {awaiting.some(
                        (answer) => answer.place?.sectionType === section.type,
                      ) ? (
                        <Badge variant="light" color="yellow">
                          {tr("Đang chấm", "Marking")}
                        </Badge>
                      ) : null}
                    </Group>
                    {section.band != null ? (
                      <Text fw={700} c="navy.9">
                        Band {section.band.toFixed(1)}
                      </Text>
                    ) : null}
                  </Stack>
                </Card>
              ))}
            </SimpleGrid>
          </Stack>
        </Card>

        {productive.length > 0 && (
          <Card radius="lg" p={{ base: "md", md: "xl" }} withBorder>
            <Stack gap="md">
              <Title order={2} size="h3" c="navy.9" fw={700}>
                {tr("Bài Viết và Nói của bạn", "Your Writing and Speaking")}
              </Title>
              <PartGroups groups={groups}>
                {(group) => (
                  <Accordion variant="separated" radius="md">
                    {group.items.map(
                      ({ question, kind, sectionType, part, questionSet }) => (
                        <ProductiveReviewItem
                          key={question.id}
                          question={question}
                          kind={kind}
                          label={questionNumberLabel(question)}
                          place={placeOf(sectionType, part.title)}
                          part={part}
                          questionSet={questionSet}
                          answers={sitting.answers}
                        />
                      ),
                    )}
                  </Accordion>
                )}
              </PartGroups>
            </Stack>
          </Card>
        )}
      </Stack>
    </Page>
  );
}
