import {
  ExamAttemptStatus,
  examQueries,
  type ExamAttempt,
  type ExamPaper,
  type ExamSectionType,
  type SectionSitting,
} from "@englow3/api";
import { awaitingAnswers } from "@englow3/contracts";
import { Ionicons } from "@expo/vector-icons";
import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import { Stack, router, useLocalSearchParams } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { View } from "react-native";

import { flattenPaper } from "@/features/exam/answers";
import {
  isProductive,
  type ProductiveAnswers,
} from "@/features/exam/QuestionReview";
import { ReviewGroups } from "@/features/exam/ReviewGroups";
import {
  SECTION_LABELS,
  SECTION_STATUS_LABELS,
  SITTING_POLL_INTERVAL_MS,
  SITTING_STATUS_LABELS,
} from "@/features/exam/sectionLabels";
import { SittingSummary } from "@/features/exam/SittingSummary";
import { formatDuration } from "@/features/shared/labels";
import { api } from "@/lib/api/client";
import { backendCodeOf } from "@/lib/errors";
import {
  AppText,
  Badge,
  Button,
  Card,
  Chip,
  ChipRow,
  LoadingState,
  Notice,
  ProgressBar,
  Row,
  Screen,
  Section,
} from "@/ui/components";
import { QueryView } from "@/ui/QueryView";
import { colors, spacing } from "@/ui/theme";

/** What the result answers while Writing or Speaking is still being marked. */
const RESULT_NOT_READY = "ATTEMPT_RESULT_NOT_READY";

/**
 * Whether the sitting still changes under the learner: open, waiting for marks,
 * or holding an answer whose mark has not arrived. Only then is it read again.
 */
const stillChanging = (sitting: SectionSitting | undefined) =>
  !!sitting &&
  (sitting.status === ExamAttemptStatus.IN_PROGRESS ||
    sitting.status === ExamAttemptStatus.AWAITING_GRADES ||
    awaitingAnswers(sitting.answers, undefined).length > 0);

/**
 * Every finished attempt is read back here, whatever its state: scored, waiting
 * for Writing and Speaking to be marked, or timed out. An open one is sent back
 * to be sat.
 */
export default function ExamResultScreen() {
  const { attemptId } = useLocalSearchParams<{ attemptId: string }>();
  // Read afresh on every visit: what an earlier read left behind may be from
  // before the attempt was handed in, and the review is the answer key.
  const result = useQuery({
    ...examQueries.result(api, attemptId),
    gcTime: 0,
  });
  const attempt = result.data;
  const scored =
    attempt &&
    (attempt.status === ExamAttemptStatus.SCORED ||
      attempt.status === ExamAttemptStatus.EXPIRED)
      ? attempt
      : null;
  // The server refuses the review until every answer is marked; the sections
  // still say where the sitting stands.
  const notReady = backendCodeOf(result.error) === RESULT_NOT_READY;
  const waiting =
    !scored &&
    (notReady || attempt?.status === ExamAttemptStatus.AWAITING_GRADES);

  // An open attempt belongs to its sitting. Only a read that has finished says
  // so: one still running may be answering from before the hand-in.
  const resume =
    !result.isFetching && attempt?.status === ExamAttemptStatus.IN_PROGRESS
      ? attempt.deadlineAt
        ? "sections"
        : "sitting"
      : null;
  useEffect(() => {
    if (resume === "sections")
      router.replace({
        pathname: "/exams/sections/[attemptId]",
        params: { attemptId },
      });
    else if (resume === "sitting")
      router.replace({
        pathname: "/exams/sitting/[attemptId]",
        params: { attemptId },
      });
  }, [resume, attemptId]);

  // Writing and Speaking answers, and the state of a sitting still being marked,
  // come from the sections; only a sectioned attempt has them, but a result that
  // is not ready is asked for them whatever it says about itself.
  const sections = useQuery({
    ...examQueries.sections(api, attemptId),
    // Read beside the result rather than after it: one after the other, the
    // three reads made the screen wait for the sum of their times.
    enabled: !resume,
    refetchInterval: (query) =>
      stillChanging(query.state.data) ? SITTING_POLL_INTERVAL_MS : false,
  });
  // The paper says what each question is (type, prompt, option texts). Its media
  // links are signed and expire, so it is not kept after the visit.
  const paper = useQuery({
    ...examQueries.paper(api, attemptId),
    gcTime: 0,
    enabled: !resume,
  });

  // The last mark arrived: the result that was refused is there to read now.
  const sittingStatus = sections.data?.status;
  const { refetch: refetchResult } = result;
  useEffect(() => {
    if (sittingStatus === ExamAttemptStatus.SCORED && !scored)
      void refetchResult();
  }, [sittingStatus, scored, refetchResult]);

  return (
    <Screen>
      <Stack.Screen options={{ title: "Kết quả" }} />
      {scored ? (
        <ScoredReview
          attempt={scored}
          paper={paper}
          sections={sections}
          sectionsWanted={!!scored.deadlineAt}
        />
      ) : waiting ? (
        <QueryView
          loading={sections.isFetching}
          error={sections.error}
          data={sections.data}
          onRetry={() => void sections.refetch()}
        >
          {(sitting) => <WaitingReview sitting={sitting} paper={paper} />}
        </QueryView>
      ) : (
        // Loading, failed, or being sent back to the sitting.
        <QueryView
          loading={result.isFetching}
          error={result.error}
          data={undefined}
          onRetry={() => void result.refetch()}
        >
          {() => null}
        </QueryView>
      )}
    </Screen>
  );
}

/** Where the attempt's questions come from: the paper, which a review cannot do without. */
function usePaperEntries(paper: UseQueryResult<ExamPaper>) {
  return useMemo(
    () => (paper.data ? flattenPaper(paper.data) : []),
    [paper.data],
  );
}

/** The paper the questions are read from, while it is not there to read. */
function PaperGate({ paper }: { paper: UseQueryResult<ExamPaper> }) {
  if (paper.data) return null;
  return paper.error ? (
    <>
      <Notice message="Không tải được đề bài." />
      <Button title="Thử lại" onPress={() => void paper.refetch()} />
    </>
  ) : (
    <LoadingState label="Đang tải đề bài…" />
  );
}

function ScoredReview({
  attempt,
  paper,
  sections,
  sectionsWanted,
}: {
  attempt: ExamAttempt;
  paper: UseQueryResult<ExamPaper>;
  sections: UseQueryResult<SectionSitting>;
  /** A sectioned attempt keeps its Writing and Speaking answers on the sections. */
  sectionsWanted: boolean;
}) {
  const [skill, setSkill] = useState<ExamSectionType | null>(null);
  const percent = Math.round(attempt.scorePercentage ?? 0);
  const entries = usePaperEntries(paper);
  const reviews = useMemo(
    () =>
      new Map(attempt.questions.map((review) => [review.questionId, review])),
    [attempt.questions],
  );
  const skills = [...new Set(entries.map((e) => e.section.sectionType))];
  const shown = skill
    ? entries.filter((entry) => entry.section.sectionType === skill)
    : entries;
  const answers: ProductiveAnswers = sections.data
    ? sections.data.answers
    : !sectionsWanted
      ? []
      : sections.error
        ? "failed"
        : "loading";
  const awaiting = awaitingAnswers(sections.data?.answers ?? [], paper.data);
  return (
    <>
      <Card style={{ alignItems: "center", marginBottom: spacing.lg }}>
        <Ionicons name="ribbon" size={40} color={colors.accent} />
        <AppText variant="heading">{attempt.examTitle}</AppText>
        {attempt.convertedScore != null ? (
          <AppText variant="title" tone="primary">
            {attempt.convertedScore}
          </AppText>
        ) : (
          <AppText variant="title" tone="primary">
            {percent}%
          </AppText>
        )}
        <AppText tone="muted">
          {attempt.correctAnswerCount ?? 0}/{attempt.questionCount} câu đúng ·{" "}
          {attempt.rawScore ?? 0}/{attempt.maxRawScore} điểm
        </AppText>
        {attempt.status === ExamAttemptStatus.EXPIRED ? (
          <Badge label="Hết giờ - tính theo bài đã lưu" tone="accent" />
        ) : null}
      </Card>

      {attempt.sections && attempt.sections.length > 0 ? (
        <Section title="Theo kỹ năng">
          {attempt.sections.map((section) => (
            <View
              key={section.sectionType}
              style={{ marginBottom: spacing.sm }}
            >
              <Row style={{ justifyContent: "space-between" }}>
                <AppText variant="label">
                  {SECTION_LABELS[section.sectionType]}
                </AppText>
                <AppText>
                  {section.band != null
                    ? `Band ${section.band}`
                    : `${section.rawScore}/${section.maxRawScore}`}
                </AppText>
              </Row>
              <ProgressBar
                value={
                  section.maxRawScore > 0
                    ? (section.rawScore ?? 0) / section.maxRawScore
                    : 0
                }
              />
              <AppText variant="caption" tone="muted">
                {section.correctAnswerCount}/{section.questionCount} câu đúng
              </AppText>
            </View>
          ))}
        </Section>
      ) : null}

      {awaiting.length > 0 ? (
        // A mark that is still on its way: the band above does not count it yet.
        <SittingSummary
          overallBand={null}
          estimated={false}
          gradingDeadlineAt={sections.data?.gradingDeadlineAt ?? null}
          awaiting={awaiting}
        />
      ) : null}

      <Section title="Xem lại bài làm">
        {skills.length > 1 ? (
          <ChipRow>
            <Chip
              label="Tất cả"
              selected={skill === null}
              onPress={() => setSkill(null)}
            />
            {skills.map((type) => (
              <Chip
                key={type}
                label={SECTION_LABELS[type]}
                selected={skill === type}
                onPress={() => setSkill(type)}
              />
            ))}
          </ChipRow>
        ) : null}
        <PaperGate paper={paper} />
        {answers === "failed" ? (
          <>
            <Notice message="Chưa tải được bài viết và bài nói của bạn." />
            <Button title="Thử lại" onPress={() => void sections.refetch()} />
          </>
        ) : null}
        <ReviewGroups
          entries={shown}
          reviews={reviews}
          answers={answers}
          withSkill={skills.length > 1}
        />
      </Section>

      {attempt.timeLimitSeconds != null ? (
        <AppText
          variant="caption"
          tone="muted"
          style={{ marginBottom: spacing.md }}
        >
          Thời gian cho phép: {formatDuration(attempt.timeLimitSeconds)}
        </AppText>
      ) : null}
      <ResultActions examId={attempt.examId} />
    </>
  );
}

/**
 * A sitting handed in but not marked: Writing and Speaking are with the AI or a
 * teacher, and Listening and Reading are held back with them. What can be shown
 * is the state of each section and the learner's own Writing and Speaking.
 */
function WaitingReview({
  sitting,
  paper,
}: {
  sitting: SectionSitting;
  paper: UseQueryResult<ExamPaper>;
}) {
  const entries = usePaperEntries(paper);
  const awaiting = awaitingAnswers(sitting.answers, paper.data);
  // Named by the paper's skills, not by the Writing and Speaking that are shown.
  const withSkill =
    new Set(entries.map((entry) => entry.section.sectionType)).size > 1;
  return (
    <>
      <View style={{ gap: spacing.sm, marginBottom: spacing.md }}>
        <AppText variant="heading">{sitting.title}</AppText>
        <View style={{ alignSelf: "flex-start" }}>
          <Badge label={SITTING_STATUS_LABELS[sitting.status]} tone="accent" />
        </View>
      </View>
      <SittingSummary
        overallBand={sitting.overallBand}
        estimated={sitting.estimated}
        gradingDeadlineAt={sitting.gradingDeadlineAt}
        awaiting={awaiting}
      />
      <Section title="Theo kỹ năng">
        {sitting.sections.map((state) => (
          <Row
            key={state.id}
            style={{
              justifyContent: "space-between",
              marginBottom: spacing.sm,
            }}
          >
            <AppText variant="label">{SECTION_LABELS[state.type]}</AppText>
            <AppText tone="muted">
              {SECTION_STATUS_LABELS[state.status]}
              {awaiting.some((a) => a.place?.sectionType === state.type)
                ? " · đang chấm"
                : ""}
              {state.band != null ? ` · Band ${state.band.toFixed(1)}` : ""}
            </AppText>
          </Row>
        ))}
      </Section>
      <Notice
        tone="info"
        message="Đáp án và kết quả đúng/sai của Listening, Reading sẽ hiện khi cả bài được chấm xong."
      />
      <Section title="Bài viết và bài nói của bạn">
        <PaperGate paper={paper} />
        <ReviewGroups
          entries={entries.filter((entry) => isProductive(entry.question))}
          answers={sitting.answers}
          withSkill={withSkill}
        />
      </Section>
      <ResultActions examId={sitting.examId} />
    </>
  );
}

function ResultActions({ examId }: { examId: string }) {
  return (
    <Row gap={spacing.sm}>
      <Button
        title="Làm lại đề"
        variant="secondary"
        style={{ flex: 1 }}
        onPress={() =>
          router.replace({
            pathname: "/exams/[id]",
            params: { id: examId },
          })
        }
      />
      <Button
        title="Xong"
        style={{ flex: 1 }}
        onPress={() => router.dismissTo("/exams")}
      />
    </Row>
  );
}
