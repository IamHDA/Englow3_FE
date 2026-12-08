import {
  CertificateType,
  ExamAttemptMode,
  ExamSortBy,
  ExamType,
  examMutations,
  examQueries,
  onboardingMutations,
  onboardingQueries,
  roadmapMutations,
  type CefrLevel,
  type LearningGoalVariables,
  type LearningSkill,
  type OnboardingStep,
  type TargetCertificate,
} from "@englow3/api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { router } from "expo-router";
import { useState } from "react";
import { View } from "react-native";

import { useAuth } from "@/features/auth/AuthProvider";
import {
  CEFR_LABELS,
  CEFR_ORDER,
  CERTIFICATE_SCORE_RANGE,
  SKILL_LABELS,
} from "@/features/shared/labels";
import { pickIeltsMockPaper } from "@/features/onboarding/ieltsMockPaper";
import {
  purposeSelection,
  type PurposeSelection,
} from "@/features/onboarding/purposeSelection";
import { api } from "@/lib/api/client";
import { backendCodeOf, errorMessage } from "@/lib/errors";
import {
  AppText,
  Badge,
  Button,
  Choice,
  Notice,
  Row,
  Screen,
  Spacer,
  TextField,
} from "@/ui/components";
import { QueryView } from "@/ui/QueryView";
import { spacing } from "@/ui/theme";

/**
 * The IELTS mock tests onboarding picks from: published four-section papers
 * (the catalogue lists no other IELTS paper), newest first.
 */
const IELTS_MOCK_PAPERS = {
  examType: ExamType.MOCK,
  certificateType: CertificateType.IELTS,
  sortBy: ExamSortBy.NEWEST,
  page: 0,
  size: 20,
} as const;

const STEP_ORDER: readonly OnboardingStep[] = [
  "LEARNING_PURPOSES",
  "CERTIFICATE_TARGET",
  "CURRENT_LEVEL",
  "LEARNING_GOAL",
  "TARGET_SKILLS",
];

const NO_PLACEMENT_EXAM =
  "Chưa có bài kiểm tra xếp trình độ. Hãy tự chọn trình độ của bạn.";

const ONBOARDING_ERRORS: Record<string, string> = {
  ONBOARDING_PURPOSE_REQUIRED: "Hãy chọn ít nhất một mục tiêu học.",
  TARGET_LEVEL_NOT_ABOVE_CURRENT:
    "Trình độ mục tiêu phải cao hơn trình độ hiện tại.",
  PLACEMENT_NOT_AVAILABLE:
    "Chưa có bài kiểm tra xếp trình độ. Hãy tự chọn trình độ của bạn.",
  LEVEL_CHECK_NOT_AVAILABLE:
    "Chưa có bài kiểm tra xếp trình độ. Hãy tự chọn trình độ của bạn.",
};

/**
 * The five set-up questions. The backend decides which step comes next and
 * returns it with every answer; the profile is re-read so the whole app sees
 * the new state.
 */
export default function OnboardingScreen() {
  const { me, refetchMe } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const purposesState = useMutation(
    onboardingMutations.selectLearningPurposes(api),
  );
  const certificateState = useMutation(
    onboardingMutations.setCertificateTarget(api),
  );
  const levelState = useMutation(onboardingMutations.setCurrentLevel(api));
  const goalState = useMutation(onboardingMutations.setLearningGoal(api));
  const skillsState = useMutation(onboardingMutations.selectTargetSkills(api));
  const completeState = useMutation(onboardingMutations.complete(api));
  const { mutateAsync: createRoadmap } = useMutation(
    roadmapMutations.create(api),
  );
  const client = useQueryClient();
  // One of the "take a test" reads is on its way. They are made one after the
  // other, so one flag covers them all.
  const [reading, setReading] = useState(false);
  const { mutateAsync: startExamAttempt, isPending: examStarting } =
    useMutation(examMutations.startAttempt(api));

  const pending =
    purposesState.isPending ||
    certificateState.isPending ||
    levelState.isPending ||
    goalState.isPending ||
    skillsState.isPending ||
    completeState.isPending;
  const startingTest = reading || examStarting;

  if (!me) return null;
  const step = me.onboardingStep;
  const state = me.onboardingState;

  if (step === "COMPLETED") {
    return (
      <Screen>
        <AppText variant="heading">Lộ trình của bạn đã sẵn sàng 🎉</AppText>
        <AppText tone="muted" style={{ marginVertical: spacing.md }}>
          Englow3 sẽ gợi ý bài học mỗi ngày theo mục tiêu bạn vừa chọn.
        </AppText>
        <Button title="Bắt đầu học" onPress={() => router.back()} />
      </Screen>
    );
  }

  async function run(mutate: () => Promise<unknown>) {
    setError(null);
    try {
      await mutate();
      await refetchMe();
    } catch (failure) {
      setError(errorMessage(failure, ONBOARDING_ERRORS));
    }
  }

  function leaveFor(href: Parameters<typeof router.push>[0]) {
    router.back();
    router.push(href);
  }

  async function takePlacementTest() {
    setError(null);
    setReading(true);
    try {
      if (state?.targetCertificateType === "IELTS") {
        // An IELTS mock test: one four-section paper, sat section by section.
        // With none published - or none that could be read - the general
        // placement test stands in. Read from the server every time, since
        // which of the papers the learner has sat changes.
        const papers = await client
          .fetchQuery({
            ...examQueries.library(api, IELTS_MOCK_PAPERS),
            staleTime: 0,
          })
          .then(
            (page) => page.items,
            () => [],
          );
        const chosen = pickIeltsMockPaper(papers);
        if (chosen) {
          const attempt = await startExamAttempt({
            examId: chosen.id,
            input: { mode: ExamAttemptMode.FULL },
          });
          leaveFor(
            attempt.deadlineAt
              ? {
                  pathname: "/exams/sections/[attemptId]",
                  params: { attemptId: attempt.id },
                }
              : { pathname: "/exams/[id]", params: { id: chosen.id } },
          );
          return;
        }
      }
      if (state?.certificateLearner) {
        try {
          const placement = await client.fetchQuery({
            ...examQueries.placement(api),
            staleTime: 0,
          });
          leaveFor({
            pathname: "/exams/[id]",
            params: { id: placement.id },
          });
        } catch (failure) {
          // A 404 here means no placement paper is published yet.
          setError(
            backendCodeOf(failure) === "NOT_FOUND"
              ? NO_PLACEMENT_EXAM
              : (ONBOARDING_ERRORS[backendCodeOf(failure) ?? ""] ??
                  errorMessage(failure)),
          );
        }
        return;
      }
      // The level check screen asks whether to do Speaking, then opens the
      // attempt on the section screen.
      leaveFor({ pathname: "/study/level-check", params: { start: "1" } });
    } catch (failure) {
      setError(errorMessage(failure, ONBOARDING_ERRORS));
    } finally {
      setReading(false);
    }
  }

  const visibleSteps = STEP_ORDER.filter(
    (item) => item !== "CERTIFICATE_TARGET" || state?.certificateLearner,
  );
  const stepNumber = Math.max(1, visibleSteps.indexOf(step) + 1);

  return (
    <Screen>
      <Row
        style={{ justifyContent: "space-between", marginBottom: spacing.md }}
      >
        <Badge label={`Bước ${stepNumber}/${visibleSteps.length}`} />
        <Button
          title="Để sau"
          variant="ghost"
          size="sm"
          onPress={() => router.back()}
        />
      </Row>
      <Notice message={error} />

      {step === "LEARNING_PURPOSES" ? (
        <PurposesStep
          pending={pending}
          onContinue={(selection) =>
            run(() => purposesState.mutateAsync(selection))
          }
        />
      ) : null}

      {step === "CERTIFICATE_TARGET" ? (
        <CertificateStep
          initial={state?.targetCertificateType ?? null}
          pending={pending}
          onContinue={(certificateType) =>
            run(() => certificateState.mutateAsync({ certificateType }))
          }
        />
      ) : null}

      {step === "CURRENT_LEVEL" ? (
        <CurrentLevelStep
          initial={state?.currentLevel ?? null}
          pending={pending}
          startingTest={startingTest}
          certificateLearner={Boolean(state?.certificateLearner)}
          ieltsLearner={state?.targetCertificateType === "IELTS"}
          onContinue={(level) => run(() => levelState.mutateAsync({ level }))}
          onTakeTest={takePlacementTest}
        />
      ) : null}

      {step === "LEARNING_GOAL" ? (
        <LearningGoalStep
          certificateLearner={Boolean(state?.certificateLearner)}
          certificate={state?.targetCertificateType ?? "IELTS"}
          currentLevel={state?.currentLevel ?? null}
          initialScore={state?.targetScore ?? null}
          initialDate={state?.targetDate ?? null}
          initialLevel={state?.targetLevel ?? null}
          initialMinutes={state?.dailyStudyMinutes ?? null}
          pending={pending}
          onContinue={(input) => run(() => goalState.mutateAsync(input))}
        />
      ) : null}

      {step === "TARGET_SKILLS" ? (
        <TargetSkillsStep
          initial={state?.targetSkills ?? []}
          pending={pending}
          onContinue={(skills) =>
            run(async () => {
              await skillsState.mutateAsync({ skills });
              const done = await completeState.mutateAsync();
              const hasGoal = done.certificateLearner
                ? done.targetScore != null
                : done.targetLevel != null;
              // The roadmap is a convenience; onboarding is finished either way.
              if (hasGoal) void createRoadmap().catch(() => undefined);
            })
          }
        />
      ) : null}
    </Screen>
  );
}

function StepTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <View style={{ marginBottom: spacing.lg }}>
      <AppText variant="heading">{title}</AppText>
      <AppText tone="muted">{subtitle}</AppText>
    </View>
  );
}

function PurposesStep({
  pending,
  onContinue,
}: {
  pending: boolean;
  onContinue: (selection: PurposeSelection) => void;
}) {
  const purposes = useQuery(onboardingQueries.learningPurposes(api));
  const [selected, setSelected] = useState<number[]>([]);
  const [primaryId, setPrimaryId] = useState<number | null>(null);
  const selection = purposeSelection(selected, primaryId);
  const chosen = (purposes.data ?? []).filter((purpose) =>
    selected.includes(purpose.id),
  );
  return (
    <>
      <StepTitle
        title="Mục tiêu học tiếng Anh của bạn là gì?"
        subtitle="Điều này giúp chúng tôi cá nhân hoá lộ trình học hằng ngày cho bạn. Có thể chọn nhiều mục."
      />
      <QueryView
        loading={purposes.isFetching}
        error={purposes.error}
        data={purposes.data}
        onRetry={() => void purposes.refetch()}
      >
        {(items) =>
          items.map((purpose) => (
            <Choice
              key={purpose.id}
              label={purpose.displayName}
              selected={selected.includes(purpose.id)}
              onPress={() =>
                setSelected((current) =>
                  current.includes(purpose.id)
                    ? current.filter((id) => id !== purpose.id)
                    : [...current, purpose.id],
                )
              }
            />
          ))
        }
      </QueryView>
      {chosen.length > 1 ? (
        <View style={{ marginTop: spacing.lg }}>
          <StepTitle
            title="Mục đích nào quan trọng nhất?"
            subtitle="Lộ trình và bài kiểm tra trình độ sẽ ưu tiên mục đích này."
          />
          {chosen.map((purpose) => (
            <Choice
              key={purpose.id}
              label={purpose.displayName}
              selected={primaryId === purpose.id}
              onPress={() => setPrimaryId(purpose.id)}
            />
          ))}
        </View>
      ) : null}
      <Spacer />
      <Button
        title="Tiếp tục"
        loading={pending}
        disabled={selection === null}
        onPress={() => selection && onContinue(selection)}
      />
    </>
  );
}

function CertificateStep({
  initial,
  pending,
  onContinue,
}: {
  initial: TargetCertificate | null;
  pending: boolean;
  onContinue: (certificate: TargetCertificate) => void;
}) {
  const [selected, setSelected] = useState<TargetCertificate | null>(initial);
  return (
    <>
      <StepTitle
        title="Bạn muốn luyện chứng chỉ nào?"
        subtitle="Lộ trình sẽ bám theo định dạng đề của chứng chỉ này."
      />
      {(["IELTS", "TOEIC"] as const).map((certificate) => (
        <Choice
          key={certificate}
          label={certificate}
          selected={selected === certificate}
          onPress={() => setSelected(certificate)}
        />
      ))}
      <Spacer />
      <Button
        title="Tiếp tục"
        loading={pending}
        disabled={!selected}
        onPress={() => selected && onContinue(selected)}
      />
    </>
  );
}

function CurrentLevelStep({
  initial,
  pending,
  startingTest,
  certificateLearner,
  ieltsLearner,
  onContinue,
  onTakeTest,
}: {
  initial: CefrLevel | null;
  pending: boolean;
  startingTest: boolean;
  certificateLearner: boolean;
  /** An IELTS learner is placed by an IELTS mock test instead of the placement test. */
  ieltsLearner: boolean;
  onContinue: (level: CefrLevel) => void;
  onTakeTest: () => void;
}) {
  const [selected, setSelected] = useState<CefrLevel | null>(initial);
  return (
    <>
      <StepTitle
        title="Trình độ hiện tại của bạn?"
        subtitle="Chọn mức gần đúng nhất, hoặc làm bài kiểm tra để Englow3 xếp trình độ cho bạn."
      />
      {CEFR_ORDER.map((level) => (
        <Choice
          key={level}
          label={`${CEFR_LABELS[level].label} · ${CEFR_LABELS[level].description}`}
          selected={selected === level}
          onPress={() => setSelected(level)}
        />
      ))}
      <Spacer />
      <Button
        title="Tiếp tục"
        loading={pending}
        disabled={!selected || startingTest}
        onPress={() => selected && onContinue(selected)}
      />
      <Spacer size={spacing.sm} />
      {ieltsLearner ? (
        <AppText
          variant="caption"
          tone="muted"
          style={{ marginBottom: spacing.sm }}
        >
          Đề thi thử IELTS gồm 4 kỹ năng (Listening, Reading, Writing,
          Speaking), làm từng phần qua nhiều lượt trong thời hạn nộp bài. Xong
          Listening và Reading là có band tạm; band chính thức có khi Writing và
          Speaking được chấm.
        </AppText>
      ) : null}
      <Button
        title={
          ieltsLearner
            ? "Làm đề thi thử IELTS"
            : certificateLearner
              ? "Làm bài kiểm tra xếp trình độ"
              : "Làm bài kiểm tra trình độ"
        }
        variant="secondary"
        icon="clipboard-outline"
        loading={startingTest}
        disabled={pending}
        onPress={onTakeTest}
      />
    </>
  );
}

function LearningGoalStep({
  certificateLearner,
  certificate,
  currentLevel,
  initialScore,
  initialDate,
  initialLevel,
  initialMinutes,
  pending,
  onContinue,
}: {
  certificateLearner: boolean;
  certificate: TargetCertificate;
  currentLevel: CefrLevel | null;
  initialScore: number | null;
  initialDate: string | null;
  initialLevel: CefrLevel | null;
  initialMinutes: number | null;
  pending: boolean;
  onContinue: (input: LearningGoalVariables) => void;
}) {
  const levelChoices = CEFR_ORDER.filter(
    (level) =>
      currentLevel == null ||
      CEFR_ORDER.indexOf(level) > CEFR_ORDER.indexOf(currentLevel),
  );
  const [score, setScore] = useState(
    initialScore == null ? "" : String(initialScore),
  );
  const [date, setDate] = useState(initialDate ?? "");
  const [level, setLevel] = useState<CefrLevel | null>(initialLevel);
  const [minutes, setMinutes] = useState(
    initialMinutes == null ? "30" : String(initialMinutes),
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const range = CERTIFICATE_SCORE_RANGE[certificate];

  function submit() {
    const next: Record<string, string> = {};
    const scoreValue = score.trim() === "" ? null : Number(score);
    if (certificateLearner) {
      if (scoreValue == null)
        next.score = `Lộ trình cần mốc điểm đích. Thang ${certificate}: ${range.min} - ${range.max}.`;
      else if (
        Number.isNaN(scoreValue) ||
        scoreValue < range.min ||
        scoreValue > range.max
      )
        next.score = `Điểm ${certificate} từ ${range.min} đến ${range.max}.`;
      else if (Math.round(scoreValue / range.step) * range.step !== scoreValue)
        next.score = `Điểm ${certificate} theo bước ${range.step}.`;
    } else if (levelChoices.length > 0 && !level) {
      next.level = "Chọn trình độ bạn muốn đạt";
    }
    if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date))
      next.date = "Ngày theo dạng YYYY-MM-DD.";
    else if (date && date <= new Date().toISOString().slice(0, 10))
      next.date = "Ngày mục tiêu phải ở tương lai.";
    const minutesValue = minutes.trim() === "" ? null : Number(minutes);
    if (
      minutesValue != null &&
      (!Number.isInteger(minutesValue) ||
        minutesValue < 10 ||
        minutesValue > 240)
    )
      next.minutes = "Thời gian học mỗi ngày từ 10 đến 240 phút";
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    onContinue({
      certificateType: certificate,
      targetScore: certificateLearner ? scoreValue : null,
      targetDate: date || null,
      targetLevel: certificateLearner ? null : level,
      dailyStudyMinutes: minutesValue,
    });
  }

  return (
    <>
      <StepTitle
        title="Đặt mục tiêu cho lộ trình"
        subtitle="Englow3 chia lộ trình thành từng giai đoạn để bạn đạt mục tiêu đúng hạn."
      />
      {certificateLearner ? (
        <TextField
          label={`Điểm ${certificate} mục tiêu`}
          value={score}
          onChangeText={setScore}
          keyboardType="decimal-pad"
          hint={`Thang ${range.min} - ${range.max}`}
          error={errors.score}
        />
      ) : levelChoices.length > 0 ? (
        <>
          <AppText variant="label" style={{ marginBottom: spacing.xs }}>
            Trình độ muốn đạt
          </AppText>
          {levelChoices.map((choice) => (
            <Choice
              key={choice}
              label={CEFR_LABELS[choice].label}
              selected={level === choice}
              onPress={() => setLevel(choice)}
            />
          ))}
          {errors.level ? (
            <AppText variant="caption" tone="danger">
              {errors.level}
            </AppText>
          ) : null}
          <Spacer />
        </>
      ) : null}
      <TextField
        label="Ngày muốn đạt (không bắt buộc)"
        value={date}
        onChangeText={setDate}
        placeholder="YYYY-MM-DD"
        keyboardType="numbers-and-punctuation"
        maxLength={10}
        error={errors.date}
      />
      <TextField
        label="Số phút học mỗi ngày"
        value={minutes}
        onChangeText={setMinutes}
        keyboardType="number-pad"
        hint="Từ 10 đến 240 phút"
        error={errors.minutes}
      />
      <Button title="Tiếp tục" loading={pending} onPress={submit} />
    </>
  );
}

function TargetSkillsStep({
  initial,
  pending,
  onContinue,
}: {
  initial: LearningSkill[];
  pending: boolean;
  onContinue: (skills: LearningSkill[]) => void;
}) {
  const [selected, setSelected] = useState<LearningSkill[]>(initial);
  return (
    <>
      <StepTitle
        title="Bạn muốn tập trung kỹ năng nào?"
        subtitle="Chọn một hoặc nhiều kỹ năng."
      />
      {(Object.keys(SKILL_LABELS) as LearningSkill[]).map((skill) => (
        <Choice
          key={skill}
          label={SKILL_LABELS[skill]}
          selected={selected.includes(skill)}
          onPress={() =>
            setSelected((current) =>
              current.includes(skill)
                ? current.filter((item) => item !== skill)
                : [...current, skill],
            )
          }
        />
      ))}
      <Spacer />
      <Button
        title="Hoàn tất"
        loading={pending}
        disabled={selected.length === 0}
        onPress={() => onContinue(selected)}
      />
    </>
  );
}
