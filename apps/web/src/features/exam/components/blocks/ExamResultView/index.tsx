"use client";

import {
  CertificateType,
  ExamAttemptMode,
  ExamQuestionType,
  ExamType,
  type ExamSectionType,
  type SectionSitting,
} from "@englow3/api";
import React, { useState } from "react";
import Link from "next/link";
import {
  Accordion,
  Alert,
  Badge,
  Box,
  Button,
  Card,
  Flex,
  Group,
  Paper,
  SegmentedControl,
  SimpleGrid,
  Stack,
  Tabs,
  Text,
  ThemeIcon,
  Title,
} from "@mantine/core";
import { Page } from "@/shared/components/Page";
import {
  Award,
  CheckCircle2,
  XCircle,
  Clock,
  RotateCcw,
  ArrowLeft,
} from "lucide-react";
import type {
  AttemptQuestionReview,
  ExamAttemptResult,
  ExamPaper,
} from "../../../types";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { SECTION_TYPE_LABELS } from "../../../constants/sectionSitting";
import { productiveKindOf } from "../../../sectionResults";
import { groupByPart, PartGroups } from "../../parts/PartGroups";
import { ProductiveReviewItem } from "../../parts/ProductiveReviewItem";
import { QuestionContext } from "../../parts/QuestionContext";
import type { FlatQuestionItem } from "../QuestionPalette";
import { PlacementLevelCard, type PartScore } from "../PlacementLevelCard";
import classes from "./ExamResultView.module.css";

/** The IELTS overall band is out of 9; a TOEIC Listening + Reading total is out of 990. */
const IELTS_TOP_BAND = 9;
const TOEIC_TOP_SCORE = 990;

const ALL = "all";

export interface ExamResultViewProps {
  paper: ExamPaper;
  questions: FlatQuestionItem[];
  /** Lượt thi đã chấm. Điểm, đáp án đúng và giải thích đều lấy từ đây. */
  attempt: ExamAttemptResult;
  /**
   * The marks of the Writing and Speaking answers, from the attempt's sections
   * read (`SectionSitting.answers`): the result carries the review of questions
   * with a key only. Left out where the caller has no such read, as on the
   * result shown on handing in a paper sat in one go.
   */
  productiveAnswers?: SectionSitting["answers"];
  onRetake: () => void;
  /** Where "back" leads: the exam history when the result was opened from it; the library by default. */
  back?: { href: string; label: string };
}

/**
 * Không chọn ô nào và không gõ chữ nào nghĩa là bỏ qua - backend vẫn ghi câu đó
 * với mảng rỗng.
 */
function isSkipped(review: AttemptQuestionReview | undefined): boolean {
  return (
    (review?.selectedOptionIds.length ?? 0) === 0 && !review?.textAnswer?.trim()
  );
}

export function ExamResultView({
  paper,
  questions,
  attempt,
  productiveAnswers,
  onRetake,
  back,
}: ExamResultViewProps) {
  const { t, isVi } = useLanguage();
  const backHref = back?.href ?? "/exams";
  const backLabel = back?.label ?? t.exam.backToLibrary;
  const [filterTab, setFilterTab] = useState<string>(ALL);
  const [skill, setSkill] = useState<string>(ALL);
  const isPractice = attempt.mode === ExamAttemptMode.PRACTICE;

  // Build a lookup map of all questions in paper
  const questionMap = new Map<
    string,
    {
      question: ExamPaper["sections"][number]["parts"][number]["questionSets"][number]["questions"][number];
      partTitle: string;
      sectionType: ExamSectionType;
      /** The list a MATCHING question chose from. */
      setOptions: ExamPaper["sections"][number]["parts"][number]["questionSets"][number]["setOptions"];
      /** Where the question sat, for the material it was about. */
      part: ExamPaper["sections"][number]["parts"][number];
      questionSet: ExamPaper["sections"][number]["parts"][number]["questionSets"][number];
    }
  >();

  paper.sections.forEach((sec) => {
    sec.parts.forEach((part) => {
      part.questionSets.forEach((qs) => {
        qs.questions.forEach((q) => {
          questionMap.set(q.id, {
            question: q,
            partTitle: part.title,
            sectionType: sec.sectionType,
            setOptions: qs.setOptions,
            part,
            questionSet: qs,
          });
        });
      });
    });
  });

  // Chấm điểm là việc của backend - ở đây chỉ tra cứu lại kết quả nó trả về.
  const reviewMap = new Map(
    attempt.questions.map((review) => [review.questionId, review]),
  );

  const evaluatedQuestions = questions.map((item) => {
    const qData = questionMap.get(item.questionId);
    const q = qData?.question;
    const review = reviewMap.get(item.questionId);

    return {
      item,
      question: q,
      review,
      // A written or spoken question is marked against a rubric: it has no key to be right or wrong by.
      productive: q ? productiveKindOf(q) : null,
      partTitle: qData?.partTitle || "",
      sectionType: qData?.sectionType,
      setOptions: qData?.setOptions ?? [],
      part: qData?.part,
      questionSet: qData?.questionSet,
      isAnswered: !isSkipped(review),
      isCorrect: review?.correct === true,
    };
  });
  type EvaluatedQuestion = (typeof evaluatedQuestions)[number];

  /**
   * Right, wrong and skipped are counted over the questions with a key only. A
   * Writing or Speaking answer would otherwise read as skipped (it has no review
   * entry) and, taken from the attempt's question count, as wrong.
   */
  const tally = (list: EvaluatedQuestion[]) => {
    const keyed = list.filter((eq) => !eq.productive);
    return {
      all: list.length,
      keyed: keyed.length,
      correct: keyed.filter((eq) => eq.isCorrect).length,
      incorrect: keyed.filter((eq) => eq.isAnswered && !eq.isCorrect).length,
      skipped: keyed.filter((eq) => !eq.isAnswered).length,
    };
  };
  const overall = tally(evaluatedQuestions);
  const totalQuestions = overall.keyed;
  const correctCount = overall.correct;
  const incorrectCount = overall.incorrect;
  const skippedCount = overall.skipped;

  const skillLabel = (type: ExamSectionType) =>
    isVi ? SECTION_TYPE_LABELS[type].vi : SECTION_TYPE_LABELS[type].en;
  // The skills the paper holds, in paper order; a filter is worth showing for more than one.
  const skills = paper.sections
    .filter((section) =>
      section.parts.some((part) =>
        part.questionSets.some((set) => set.questions.length > 0),
      ),
    )
    .map((section) => section.sectionType);
  // With several skills on the page, "Part 1" alone does not say which one.
  const placeOf = (sectionType: ExamSectionType | undefined, title: string) =>
    skills.length > 1 && sectionType
      ? `${skillLabel(sectionType)} · ${title}`
      : title;
  const inSkill = evaluatedQuestions.filter(
    (eq) => skill === ALL || eq.sectionType === skill,
  );
  // The tabs count what the skill filter leaves, so a tab never promises more than it lists.
  const shown = tally(inSkill);

  const accuracyPercent = Math.round(attempt.scorePercentage ?? 0);
  const bands = (attempt.sections ?? []).filter(
    (section) => section.band !== null && section.band !== undefined,
  );
  const scaledScore = attempt.convertedScore ?? attempt.rawScore ?? 0;
  // The converted score is a band for IELTS and a 10-990 total for TOEIC.
  const maxScore =
    attempt.convertedScore != null
      ? paper.certificateType === CertificateType.IELTS
        ? IELTS_TOP_BAND
        : TOEIC_TOP_SCORE
      : (attempt.maxRawScore ?? paper.maxRawScore);
  const unconvertedToeic =
    paper.certificateType === "TOEIC" &&
    !isPractice &&
    attempt.convertedScore == null;

  // Thời gian làm bài đo bằng hai mốc của server, không bằng đồng hồ máy khách.
  const timeSpentSeconds = attempt.submittedAt
    ? Math.max(
        0,
        Math.round(
          (Date.parse(attempt.submittedAt) - Date.parse(attempt.startedAt)) /
            1000,
        ),
      )
    : 0;
  const minutes = Math.floor(timeSpentSeconds / 60);
  const seconds = timeSpentSeconds % 60;
  const timeFormatted = `${minutes} ${t.exam.minutesText} ${seconds.toString().padStart(2, "0")} ${t.exam.secondsText}`;

  const isPlacement = paper.examType === ExamType.PLACEMENT && !isPractice;
  // Right answers per part, in paper order, for the placement summary.
  const partScores = evaluatedQuestions.reduce<PartScore[]>((parts, eq) => {
    if (eq.productive) return parts;
    const title = eq.partTitle || eq.sectionType || "";
    let part = parts.find((p) => p.title === title);
    if (!part) {
      part = { title, correct: 0, total: 0 };
      parts.push(part);
    }
    part.total += 1;
    if (eq.isCorrect) part.correct += 1;
    return parts;
  }, []);

  const filteredQuestions = inSkill.filter((eq) => {
    if (filterTab === ALL) return true;
    // A written or spoken answer is none of right, wrong or skipped.
    if (eq.productive) return false;
    if (filterTab === "correct") return eq.isCorrect;
    if (filterTab === "incorrect") return eq.isAnswered && !eq.isCorrect;
    if (filterTab === "skipped") return !eq.isAnswered;
    return true;
  });

  // One group per part, in paper order: the list is long, and a part folds away
  // once the learner is done with it. A question the paper no longer holds has
  // nothing to show, so it would only make an empty group.
  const groups = groupByPart(
    filteredQuestions.filter((eq) => eq.question),
    (eq) => ({
      sectionType: eq.sectionType,
      partId: eq.part?.id,
      partTitle: eq.partTitle,
    }),
    (eq) => placeOf(eq.sectionType, eq.partTitle),
  );

  return (
    <Page>
      <Stack gap="xl">
        {/* Breadcrumbs */}
        <Flex align="center" gap="xs">
          <Text
            component={Link}
            href={backHref}
            className={classes.breadcrumbLink}
          >
            <ArrowLeft size={16} />
            {backLabel}
          </Text>
          <Text c="ink.3" size="sm">
            /
          </Text>
          <Text c="navy.9" size="sm" fw={600}>
            {t.exam.resultTitlePrefix} {paper.title}
          </Text>
        </Flex>

        {isPlacement && (
          <PlacementLevelCard
            attemptId={attempt.id}
            scorePercentage={attempt.scorePercentage ?? 0}
            parts={partScores}
          />
        )}

        {/* Hero Score Banner */}
        {unconvertedToeic && (
          <Alert color="orange">
            {isVi
              ? "Đây là điểm bài tập, chưa phải điểm TOEIC quy đổi. Chưa có bảng quy đổi phù hợp cho đề này; kết quả không dùng để xét mốc điểm lộ trình."
              : "These are exercise points, not a converted TOEIC score. No matching conversion table is available; this result cannot settle a roadmap score milestone."}
          </Alert>
        )}
        <Card
          radius="lg"
          p={{ base: "lg", md: "xl" }}
          withBorder
          className={classes.bannerCard}
        >
          <Stack gap="lg">
            <Group justify="space-between" align="flex-start">
              <Stack gap={4}>
                <Badge
                  color="navy"
                  variant="light"
                  size="lg"
                  radius="xl"
                  mb={4}
                >
                  {isPractice
                    ? isVi
                      ? "Luyện tập"
                      : "Practice"
                    : t.exam.finishedBadge}
                </Badge>
                <Title order={1} size="h2" c="navy.9" fw={700}>
                  {paper.title}
                </Title>
                {isPractice && (
                  <Text size="sm" c="ink.6">
                    {(isVi ? "Các part đã luyện: " : "Parts practised: ") +
                      attempt.parts
                        .map((part) => part.title)
                        .filter(Boolean)
                        .join(", ")}
                    {isVi
                      ? " · Không tính vào tiến độ và điểm cao nhất."
                      : " · Not counted toward progress or your best score."}
                  </Text>
                )}
              </Stack>

              {/* Action buttons */}
              <Group gap="xs">
                <Button
                  variant="default"
                  radius="xl"
                  size="sm"
                  leftSection={<RotateCcw size={16} />}
                  onClick={onRetake}
                >
                  {t.exam.retakeCTA}
                </Button>
                <Button
                  component={Link}
                  href={backHref}
                  radius="xl"
                  size="sm"
                  className={classes.libraryBtn}
                >
                  {backLabel}
                </Button>
              </Group>
            </Group>

            {/* Score Grid Cards */}
            <SimpleGrid cols={{ base: 2, sm: 4 }} spacing="md">
              <Card p="md" radius="md" className={classes.scoreCardEstimated}>
                <Group gap="xs" mb={4}>
                  <Award size={20} color="var(--mantine-color-navy-9)" />
                  <Text size="xs" fw={700} c="navy.9">
                    {unconvertedToeic
                      ? isVi
                        ? "Điểm bài tập"
                        : "Exercise points"
                      : t.exam.estimatedScore}
                  </Text>
                </Group>
                <Text size="xl" fw={700} c="navy.9">
                  {scaledScore} / {maxScore}
                </Text>
                <Text size="xs" c="navy.7">
                  {t.exam.accuracyRate} {accuracyPercent}%
                </Text>
              </Card>

              <Card p="md" radius="md" className={classes.scoreCardCorrect}>
                <Group gap="xs" mb={4}>
                  <CheckCircle2
                    size={20}
                    color="var(--mantine-color-green-6)"
                  />
                  <Text size="xs" fw={700} c="green.9">
                    {t.exam.correctAnswersCount}
                  </Text>
                </Group>
                <Text size="xl" fw={700} c="green.9">
                  {correctCount}
                </Text>
                <Text size="xs" c="green.7">
                  {t.exam.outOfTotal.replace("{total}", String(totalQuestions))}
                </Text>
              </Card>

              <Card p="md" radius="md" className={classes.scoreCardIncorrect}>
                <Group gap="xs" mb={4}>
                  <XCircle size={20} color="var(--mantine-color-warn-6)" />
                  <Text size="xs" fw={700} c="warn.9">
                    {t.exam.incorrectAnswersCount}
                  </Text>
                </Group>
                <Text size="xl" fw={700} c="warn.9">
                  {incorrectCount}
                </Text>
                <Text size="xs" c="warn.7">
                  {t.exam.reviewNeeded}
                </Text>
              </Card>

              <Card p="md" radius="md" className={classes.scoreCardTime}>
                <Group gap="xs" mb={4}>
                  <Clock size={20} color="var(--mantine-color-ink-7)" />
                  <Text size="xs" fw={700} c="ink.7">
                    {t.exam.timeSpentLabel}
                  </Text>
                </Group>
                <Text size="md" fw={700} c="ink.9">
                  {timeFormatted}
                </Text>
                <Text size="xs" c="ink.5">
                  {t.exam.skippedCount.replace("{count}", String(skippedCount))}
                </Text>
              </Card>
            </SimpleGrid>

            {/* Estimated certificate band per section - IELTS Listening and
                Reading on a full sitting. The backend converts; we only show. */}
            {bands.length > 0 && (
              <SimpleGrid cols={{ base: 2, sm: 4 }} spacing="md">
                {bands.map((section) => (
                  <Card key={section.sectionType} p="md" radius="md" withBorder>
                    <Text size="xs" c="ink.5" fw={600}>
                      {section.sectionType}
                    </Text>
                    <Text size="xl" fw={800} c="navy.9">
                      {isVi ? "Band " : "Band "}
                      {section.band?.toFixed(1)}
                    </Text>
                    <Text size="xs" c="ink.5">
                      {section.rawScore ?? 0} / {section.maxRawScore}
                      {isVi ? " · ước tính" : " · estimate"}
                    </Text>
                  </Card>
                ))}
              </SimpleGrid>
            )}
          </Stack>
        </Card>

        {/* Detailed Answer Review Section */}
        <Card
          radius="lg"
          p={{ base: "md", md: "xl" }}
          withBorder
          className={classes.reviewCard}
        >
          <Stack gap="md">
            <Group justify="space-between" align="center">
              <Stack gap={2}>
                <Title order={2} size="h3" c="navy.9" fw={700}>
                  {t.exam.explanationsTitle}
                </Title>
                <Text size="xs" c="ink.5">
                  {t.exam.explanationsDesc}
                </Text>
              </Stack>

              {/* Review Filter Tabs */}
              <Tabs
                value={filterTab}
                onChange={(val) => setFilterTab(val || ALL)}
              >
                <Tabs.List>
                  <Tabs.Tab value={ALL}>
                    {t.exam.tabAllReview} ({shown.all})
                  </Tabs.Tab>
                  <Tabs.Tab value="correct">
                    {t.exam.tabCorrect} ({shown.correct})
                  </Tabs.Tab>
                  <Tabs.Tab value="incorrect">
                    {t.exam.tabIncorrect} ({shown.incorrect})
                  </Tabs.Tab>
                  <Tabs.Tab value="skipped">
                    {t.exam.tabSkipped} ({shown.skipped})
                  </Tabs.Tab>
                </Tabs.List>
              </Tabs>
            </Group>

            {/* Skill filter: only a paper with several skills (an IELTS sitting) has one to pick. */}
            {skills.length > 1 && (
              <SegmentedControl
                fullWidth
                maw={480}
                radius="xl"
                aria-label={isVi ? "Lọc theo kỹ năng" : "Filter by skill"}
                value={skill}
                onChange={setSkill}
                data={[
                  { value: ALL, label: t.exam.tabAllReview },
                  ...skills.map((type) => ({
                    value: type,
                    label: skillLabel(type),
                  })),
                ]}
              />
            )}

            {/* Questions Review: one collapsible group per part, each holding its questions' accordion. */}
            <PartGroups groups={groups} tally={tally}>
              {(group) => (
                <Accordion variant="separated" radius="md">
                  {group.items.map(
                    ({
                      item,
                      question,
                      review,
                      productive,
                      sectionType,
                      partTitle,
                      isCorrect,
                      isAnswered,
                      setOptions,
                      part,
                      questionSet,
                    }) => {
                      if (!question) return null;
                      const place = placeOf(sectionType, partTitle);
                      // Writing and Speaking have no key: they show their marking, not right or wrong.
                      if (productive)
                        return (
                          <ProductiveReviewItem
                            key={item.questionId}
                            question={question}
                            kind={productive}
                            label={item.label}
                            place={place}
                            part={part}
                            questionSet={questionSet}
                            answers={productiveAnswers}
                          />
                        );
                      const typedQuestion =
                        question.questionType === ExamQuestionType.TEXT_ENTRY;
                      const choices =
                        question.questionType === ExamQuestionType.MATCHING
                          ? setOptions.map((entry) => ({
                              id: entry.id,
                              letter: entry.label,
                              content: entry.content ?? "",
                            }))
                          : question.options.map((option, index) => ({
                              id: option.id,
                              letter: String.fromCharCode(65 + index),
                              content: option.content,
                            }));

                      // Đáp án đúng và giải thích chỉ tồn tại trong kết quả chấm -
                      // đề người học nhận lúc làm bài đã bị gỡ hết.
                      const optionReview = new Map(
                        review?.options.map((o) => [o.optionId, o]) ?? [],
                      );
                      const correctExplanation = review?.options.find(
                        (o) => o.correct,
                      )?.explanation;

                      return (
                        <Accordion.Item
                          key={item.questionId}
                          value={item.questionId}
                        >
                          <Accordion.Control>
                            <Group justify="space-between" wrap="nowrap">
                              <Group gap="sm">
                                <ThemeIcon
                                  size={26}
                                  radius="xl"
                                  color={
                                    !isAnswered
                                      ? "gray.2"
                                      : isCorrect
                                        ? "teal.1"
                                        : "red.1"
                                  }
                                  c={
                                    !isAnswered
                                      ? "ink.6"
                                      : isCorrect
                                        ? "teal.9"
                                        : "red.9"
                                  }
                                >
                                  <Text size="xs" fw={700}>
                                    {item.label}
                                  </Text>
                                </ThemeIcon>
                                <Stack gap={1}>
                                  <Text
                                    size="sm"
                                    fw={600}
                                    c="navy.9"
                                    lineClamp={1}
                                  >
                                    {question.content}
                                  </Text>
                                  <Text size="xs" c="ink.5">
                                    {place}
                                  </Text>
                                </Stack>
                              </Group>

                              <Badge
                                color={
                                  !isAnswered
                                    ? "gray"
                                    : isCorrect
                                      ? "green"
                                      : "red"
                                }
                                variant="light"
                                size="sm"
                                radius="xl"
                              >
                                {!isAnswered
                                  ? t.exam.tabSkipped
                                  : isCorrect
                                    ? t.exam.tabCorrect
                                    : t.exam.tabIncorrect}
                              </Badge>
                            </Group>
                          </Accordion.Control>

                          <Accordion.Panel>
                            <Stack gap="sm" pt="xs">
                              {part && questionSet && (
                                <QuestionContext
                                  part={part}
                                  questionSet={questionSet}
                                  questionId={item.questionId}
                                  typedAnswers={Object.fromEntries(
                                    questionSet.questions.map((setQuestion) => [
                                      setQuestion.id,
                                      reviewMap.get(setQuestion.id)
                                        ?.textAnswer ?? "",
                                    ]),
                                  )}
                                />
                              )}
                              {typedQuestion && (
                                <Stack gap={4}>
                                  <Text size="sm" c="ink.8">
                                    {isVi ? "Bạn đã gõ: " : "You typed: "}
                                    <Text
                                      component="span"
                                      fw={700}
                                      c={isCorrect ? "teal.9" : "red.9"}
                                    >
                                      {review?.textAnswer?.trim() ||
                                        (isVi ? "(bỏ trống)" : "(blank)")}
                                    </Text>
                                  </Text>
                                  <Text size="sm" c="ink.8">
                                    {isVi
                                      ? "Đáp án được chấp nhận: "
                                      : "Accepted answers: "}
                                    <Text component="span" fw={700} c="teal.9">
                                      {review?.acceptedAnswers.join(" / ")}
                                    </Text>
                                  </Text>
                                </Stack>
                              )}
                              {/* Options List */}
                              <Stack gap="xs">
                                {choices.map((opt) => {
                                  const isUserChoice =
                                    review?.selectedOptionIds.includes(
                                      opt.id,
                                    ) === true;
                                  const isCorrectOpt =
                                    optionReview.get(opt.id)?.correct === true;
                                  const letter = opt.letter;

                                  let bg = "white";
                                  let badgeLabel: string | null = null;

                                  if (isCorrectOpt) {
                                    bg = "var(--mantine-color-green-0)";
                                    badgeLabel = t.exam.correctBadge;
                                  } else if (isUserChoice && !isCorrectOpt) {
                                    bg = "var(--mantine-color-warn-0)";
                                    badgeLabel = t.exam.yourChoiceBadge;
                                  }

                                  return (
                                    <Paper
                                      key={opt.id}
                                      p="xs"
                                      radius="md"
                                      withBorder
                                      bg={bg}
                                    >
                                      <Flex
                                        justify="space-between"
                                        align="center"
                                      >
                                        <Group gap="sm">
                                          <ThemeIcon
                                            size={22}
                                            radius="xl"
                                            color={
                                              isCorrectOpt
                                                ? "teal.7"
                                                : isUserChoice
                                                  ? "red.7"
                                                  : "gray.2"
                                            }
                                            c={
                                              isCorrectOpt || isUserChoice
                                                ? "white"
                                                : "ink.7"
                                            }
                                          >
                                            <Text size="xs" fw={700}>
                                              {letter}
                                            </Text>
                                          </ThemeIcon>
                                          <Text size="sm" c="ink.8">
                                            {opt.content}
                                          </Text>
                                        </Group>

                                        {badgeLabel && (
                                          <Badge
                                            size="xs"
                                            color={
                                              isCorrectOpt ? "green" : "red"
                                            }
                                            variant="filled"
                                          >
                                            {badgeLabel}
                                          </Badge>
                                        )}
                                      </Flex>
                                    </Paper>
                                  );
                                })}
                              </Stack>

                              {review && (
                                <Button
                                  component={Link}
                                  href={`/ai-tutor?examAttempt=${encodeURIComponent(attempt.id)}&examQuestion=${encodeURIComponent(item.questionId)}`}
                                  variant="light"
                                  mih={44}
                                >
                                  {isVi
                                    ? "Nhờ Tutor giải thích câu này"
                                    : "Ask Tutor to explain this question"}
                                </Button>
                              )}
                              {/* Explanation Note */}
                              {(review?.explanation || correctExplanation) && (
                                <Box p="sm" className={classes.explanationBox}>
                                  <Text size="xs" fw={700} c="navy.9" mb={2}>
                                    {t.exam.detailedExplanation}
                                  </Text>
                                  <Text
                                    size="xs"
                                    c="ink.7"
                                    style={{ lineHeight: 1.5 }}
                                  >
                                    {review?.explanation || correctExplanation}
                                  </Text>
                                </Box>
                              )}
                            </Stack>
                          </Accordion.Panel>
                        </Accordion.Item>
                      );
                    },
                  )}
                </Accordion>
              )}
            </PartGroups>
            {groups.length === 0 && (
              <Text size="sm" c="dimmed" ta="center" py="md">
                {isVi ? "Không có câu nào ở mục này." : "No questions here."}
              </Text>
            )}
          </Stack>
        </Card>
      </Stack>
    </Page>
  );
}
