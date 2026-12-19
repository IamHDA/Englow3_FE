"use client";

import {
  Alert,
  Badge,
  Button,
  Card,
  Group,
  Loader,
  Progress,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { Check, Flag, Lock } from "lucide-react";
import Link from "next/link";
import { roadmapMutations, roadmapQueries } from "@englow3/api";
import { BACKEND_ERROR_MESSAGES, requestErrorWords } from "@englow3/contracts";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useAccountProfile } from "@/features/account";
import { useOnboarding } from "@/features/onboarding";

import { api } from "@/lib/api/client";
import { Page, PageHeader } from "@/shared/components/Page";
import { LEVEL_CHECK_START_HREF } from "@/shared/constants/levelCheck";
import { useLanguage } from "@/shared/hooks/useLanguage";

import {
  ADJUSTMENT_LABELS,
  CONTENT_KIND_LABELS,
  ROADMAP_ERROR_MESSAGES,
} from "../../../constants/roadmap";
import type { Roadmap, RoadmapStage } from "../../../types";
import { RoadmapItemLink } from "../../blocks/RoadmapItemLink";

type Stage = RoadmapStage;

/** How often to look again while the AI is planning. */
const POLL_MS = 5000;

function isWaiting(roadmap: Roadmap | null | undefined) {
  return (
    roadmap != null && (roadmap.status === "GENERATING" || roadmap.adjusting)
  );
}

function formatDate(value: string | null | undefined, isVi: boolean) {
  if (!value) return "";
  return new Date(`${value}T00:00:00`).toLocaleDateString(
    isVi ? "vi-VN" : "en-GB",
    { day: "2-digit", month: "2-digit", year: "numeric" },
  );
}

/**
 * Lộ trình của người học: mục tiêu, các giai đoạn (mỗi giai đoạn gồm các bài
 * cần làm và một mốc kiểm tra cuối), và lý do lộ trình đổi gần đây. Tiến độ
 * từng bài tính từ hoạt động thật mỗi lần mở trang.
 */
export function RoadmapView() {
  const { profile } = useAccountProfile();
  const onboarding = useOnboarding();
  const setup = profile?.onboardingState;
  const noHigherGoal =
    setup?.certificateLearner === false &&
    setup.currentLevel === "C2" &&
    !setup.targetLevel;
  const needsGoal =
    setup != null &&
    (setup.currentLevel == null ||
      (setup.certificateLearner
        ? setup.targetScore == null || setup.targetCertificateType == null
        : !setup.targetLevel));
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Looks again every few seconds while the AI is planning, and not at all
  // while the tab is hidden.
  const {
    data,
    isLoading: loading,
    error,
    refetch,
  } = useQuery({
    ...roadmapQueries.current(api),
    refetchInterval: (query) => (isWaiting(query.state.data) ? POLL_MS : false),
    refetchIntervalInBackground: false,
  });
  const { mutateAsync: createRoadmap, isPending: creating } = useMutation(
    roadmapMutations.create(api),
  );
  const { mutateAsync: abandonRoadmap, isPending: abandoning } = useMutation(
    roadmapMutations.abandon(api),
  );

  // `undefined` is "not answered yet"; `null` is "answered: no roadmap".
  const roadmap = data ?? null;
  // Why the last plan or adjustment did not happen; a past target date needs a new goal date.
  const failure = roadmap?.failureCode
    ? BACKEND_ERROR_MESSAGES[roadmap.failureCode]
    : undefined;
  const datePassed = roadmap?.failureCode === "ROADMAP_TARGET_DATE_PASSED";

  function explain(failure: unknown) {
    const words = requestErrorWords(failure, ROADMAP_ERROR_MESSAGES);
    setErrorMessage(isVi ? words.vi : words.en);
  }

  async function handleCreate() {
    setErrorMessage(null);
    try {
      await createRoadmap();
      await refetch({ throwOnError: true });
    } catch (failure) {
      explain(failure);
    }
  }

  async function handleAbandon() {
    if (
      !window.confirm(
        tr(
          "Tắt lộ trình? Việc cần làm hôm nay sẽ quay về gợi ý chung.",
          "Turn the roadmap off? Today's tasks go back to general suggestions.",
        ),
      )
    ) {
      return;
    }
    setErrorMessage(null);
    try {
      await abandonRoadmap();
      await refetch({ throwOnError: true });
    } catch (failure) {
      explain(failure);
    }
  }

  const header = (
    <PageHeader
      title={tr("Lộ trình học", "Learning roadmap")}
      actions={
        roadmap?.status === "ACTIVE" && (
          <Button
            variant="subtle"
            color="gray"
            loading={abandoning}
            onClick={() => void handleAbandon()}
          >
            {tr("Tắt lộ trình", "Turn off")}
          </Button>
        )
      }
    />
  );

  if (loading) {
    return (
      <Page>
        {header}
        <Group justify="center" py="xl">
          <Loader />
        </Group>
      </Page>
    );
  }

  if (error && data === undefined) {
    return (
      <Page>
        {header}
        <Alert color="warn" radius="lg">
          {tr("Không tải được lộ trình.", "Could not load your roadmap.")}
          <Button variant="light" ml="sm" onClick={() => void refetch()}>
            {tr("Thử lại", "Retry")}
          </Button>
        </Alert>
      </Page>
    );
  }

  const errorAlert = errorMessage && (
    <Alert color="warn" radius="md">
      {errorMessage}
    </Alert>
  );

  if (
    roadmap == null ||
    roadmap.status === "ABANDONED" ||
    roadmap.status === "SUPERSEDED" ||
    roadmap.status === "FAILED"
  ) {
    const failed = roadmap?.status === "FAILED";
    return (
      <Page>
        {header}
        <Card withBorder radius="lg">
          <Stack gap="md" align="flex-start">
            <Title order={2} size="h3">
              {failed
                ? tr("Chưa tạo được lộ trình", "Your roadmap could not be made")
                : tr(
                    "Lộ trình theo mục tiêu của bạn",
                    "A roadmap to your goal",
                  )}
            </Title>
            <Text c="dimmed">
              {failed && failure
                ? tr(failure.vi, failure.en)
                : failed
                  ? tr(
                      "Hệ thống chưa lập được kế hoạch hợp lệ cho mục tiêu này. Bạn có thể thử lại.",
                      "The system could not make a valid plan for this goal. You can try again.",
                    )
                  : tr(
                      "Hệ thống chia đường tới mục tiêu thành các giai đoạn, chọn bài học vừa với thời gian bạn có mỗi ngày, và đặt một bài kiểm tra cuối mỗi giai đoạn.",
                      "The system splits the way to your goal into stages, picks lessons that fit your daily time, and closes each stage with a test.",
                    )}
            </Text>
            {errorAlert}
            {!noHigherGoal && (
              <Button
                color="orange"
                loading={creating}
                onClick={() =>
                  needsGoal || (failed && datePassed)
                    ? onboarding.open()
                    : void handleCreate()
                }
              >
                {needsGoal
                  ? tr("Hoàn tất mục tiêu", "Complete your goal")
                  : failed && datePassed
                    ? tr("Đặt ngày mục tiêu mới", "Set a new target date")
                    : failed
                      ? tr("Thử tạo lại", "Try again")
                      : tr("Tạo lộ trình", "Make my roadmap")}
              </Button>
            )}
            {noHigherGoal && (
              <Text>
                {tr(
                  "Bạn đang ở mức C2. Hãy tiếp tục tự luyện hoặc chọn mục tiêu chứng chỉ trong hồ sơ.",
                  "You are at C2. Keep practising or choose a certificate goal in your profile.",
                )}
              </Text>
            )}
            <Button component={Link} href="/study/daily-path" variant="subtle">
              {tr("Tự luyện trong thư viện", "Practise in the library")}
            </Button>
          </Stack>
        </Card>
      </Page>
    );
  }

  if (roadmap.status === "GENERATING") {
    return (
      <Page>
        {header}
        <Card withBorder radius="lg">
          <Group gap="md">
            <Loader size="sm" />
            <Text>
              {tr(
                "Đang lập lộ trình. Bạn có thể tự luyện trong lúc chờ và quay lại sau.",
                "Your roadmap is being prepared. You can keep practising and return later.",
              )}
            </Text>
          </Group>
          <Button
            component={Link}
            href="/study/daily-path"
            variant="subtle"
            mt="md"
          >
            {tr("Mở thư viện", "Open library")}
          </Button>
        </Card>
      </Page>
    );
  }

  const goal =
    roadmap.goalType === "CERTIFICATE"
      ? `${roadmap.targetCertificate} ${roadmap.targetScore}`
      : `${tr("Trình độ", "Level")} ${roadmap.targetLevel}`;
  const current = roadmap.stages.find((stage) => stage.status === "CURRENT");

  return (
    <Page>
      {header}
      <Stack gap="lg">
        <Card withBorder radius="lg">
          <Group justify="space-between" align="flex-start">
            <Stack gap={4}>
              <Text size="sm" c="dimmed">
                {tr("Mục tiêu", "Goal")}
              </Text>
              <Title order={2} size="h3">
                {roadmap.startLevel} → {goal}
              </Title>
              <Text size="sm" c="dimmed">
                {roadmap.targetDate
                  ? `${tr("Hạn", "Deadline")}: ${formatDate(roadmap.targetDate, isVi)} · `
                  : ""}
                {roadmap.dailyMinutes ?? 30}{" "}
                {tr("phút mỗi ngày", "minutes a day")}
              </Text>
            </Stack>
            <Group gap="xs">
              {roadmap.status === "COMPLETED" ? (
                <Badge color="teal" size="lg">
                  {tr("Đã hoàn thành", "Completed")}
                </Badge>
              ) : roadmap.schedule === "BEHIND" ? (
                <Badge color="yellow" size="lg">
                  {tr("Chậm hơn kế hoạch", "Behind schedule")}
                </Badge>
              ) : (
                <Badge color="teal" variant="light" size="lg">
                  {tr("Đúng kế hoạch", "On track")}
                </Badge>
              )}
            </Group>
          </Group>
        </Card>

        {roadmap.adjusting && (
          <Alert color="blue" radius="md" icon={<Loader size="xs" />}>
            {tr(
              "Đang điều chỉnh các giai đoạn còn lại. Bạn vẫn học theo lộ trình hiện tại trong lúc chờ.",
              "Adjusting the remaining stages. Keep going with the current plan meanwhile.",
            )}
          </Alert>
        )}
        {roadmap.status === "ACTIVE" && roadmap.failureCode && (
          <Alert color="warn" radius="md">
            <Stack gap="xs" align="flex-start">
              <Text size="sm">
                {failure
                  ? tr(failure.vi, failure.en)
                  : tr(
                      "Chưa điều chỉnh được lộ trình. Bạn vẫn học theo lộ trình hiện tại.",
                      "The roadmap could not be adjusted. Keep going with the current plan.",
                    )}
              </Text>
              {datePassed && (
                <Button variant="light" onClick={() => onboarding.open()}>
                  {tr("Đặt ngày mục tiêu mới", "Set a new target date")}
                </Button>
              )}
            </Stack>
          </Alert>
        )}
        {roadmap.status === "COMPLETED" && (
          <Card withBorder radius="lg">
            <Group justify="space-between">
              <Text>
                {tr(
                  "Bạn đã đạt mục tiêu này. Đặt mục tiêu mới để có lộ trình tiếp theo.",
                  "You reached this goal. Set a new goal for your next roadmap.",
                )}
              </Text>
              <Button color="orange" onClick={() => onboarding.open()}>
                {tr("Tạo lộ trình mới", "Make a new roadmap")}
              </Button>
            </Group>
          </Card>
        )}
        {errorAlert}

        {roadmap.stages.map((stage) => (
          <StageCard
            key={stage.id}
            stage={stage}
            isCurrent={stage.id === current?.id}
          />
        ))}

        {roadmap.adjustments.length > 0 && (
          <Card withBorder radius="lg">
            <Stack gap="xs">
              <Title order={3} size="h4">
                {tr("Lộ trình đã thay đổi", "How your roadmap changed")}
              </Title>
              {roadmap.adjustments.map((adjustment) => (
                <Group
                  key={`${adjustment.reason}-${adjustment.createdAt}`}
                  justify="space-between"
                >
                  <Text size="sm">
                    {isVi
                      ? ADJUSTMENT_LABELS[adjustment.reason].vi
                      : ADJUSTMENT_LABELS[adjustment.reason].en}
                  </Text>
                  <Text size="xs" c="dimmed">
                    {new Date(adjustment.createdAt).toLocaleDateString(
                      isVi ? "vi-VN" : "en-GB",
                    )}
                  </Text>
                </Group>
              ))}
            </Stack>
          </Card>
        )}
      </Stack>
    </Page>
  );
}

type StageCardProps = {
  stage: Stage;
  isCurrent: boolean;
};

function StageCard({ stage, isCurrent }: StageCardProps) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const passed = stage.status === "PASSED";
  const locked = stage.status === "LOCKED";
  const milestone = stage.milestone;
  const firstUndone = stage.items.find((item) => !item.done);

  return (
    <Card
      withBorder
      radius="lg"
      style={
        isCurrent ? { borderColor: "var(--mantine-color-orange-6)" } : undefined
      }
    >
      <Stack gap="sm">
        <Group justify="space-between" align="flex-start">
          <Stack gap={2}>
            <Group gap="xs">
              {passed ? (
                <Check size={16} aria-hidden="true" />
              ) : locked ? (
                <Lock size={16} aria-hidden="true" />
              ) : null}
              <Title order={3} size="h4">
                {tr("Giai đoạn", "Stage")} {stage.orderNo}: {stage.title}
              </Title>
            </Group>
            <Text size="xs" c="dimmed">
              {stage.fromLevel} → {stage.toLevel} ·{" "}
              {formatDate(stage.plannedStart, isVi)} -{" "}
              {formatDate(stage.plannedEnd, isVi)}
            </Text>
          </Stack>
          <Badge
            color={passed ? "teal" : isCurrent ? "orange" : "gray"}
            variant={isCurrent ? "filled" : "light"}
          >
            {passed
              ? tr("Đã qua", "Passed")
              : isCurrent
                ? tr("Đang học", "Current")
                : tr("Sắp tới", "Upcoming")}
          </Badge>
        </Group>

        {stage.summary && (
          <Text size="sm" c="dimmed">
            {stage.summary}
          </Text>
        )}
        {!locked && (
          <Progress
            value={stage.percentDone}
            color={passed ? "teal" : "orange"}
            aria-label={tr("Tiến độ giai đoạn", "Stage progress")}
          />
        )}

        {!locked && (
          <Stack gap={6}>
            {stage.items.map((item) => (
              <Group key={item.id} justify="space-between" wrap="nowrap">
                <Group gap="xs" wrap="nowrap">
                  {item.done ? (
                    <Check size={14} aria-hidden="true" />
                  ) : (
                    <Text size="xs" c="dimmed" w={14}>
                      •
                    </Text>
                  )}
                  <RoadmapItemLink item={item} as="anchor" done={item.done}>
                    {item.title}
                  </RoadmapItemLink>
                  <Text size="xs" c="dimmed">
                    {isVi
                      ? CONTENT_KIND_LABELS[item.kind].vi
                      : CONTENT_KIND_LABELS[item.kind].en}
                    {item.required ? "" : ` · ${tr("thêm", "extra")}`}
                  </Text>
                </Group>
                <Text size="xs" c="dimmed">
                  {tr("Tuần", "Week")} {item.plannedWeek} · {item.percentDone}%
                </Text>
              </Group>
            ))}
          </Stack>
        )}

        {milestone && (
          <Card radius="md" bg="gray.0" p="sm">
            <Group justify="space-between" align="center">
              <Group gap="xs" wrap="nowrap">
                <Flag size={16} aria-hidden="true" />
                <Stack gap={0}>
                  <Text size="sm" fw={600}>
                    {milestone.kind === "CERTIFICATE_MOCK"
                      ? tr(
                          `Thi thử đạt ${milestone.requiredScore}`,
                          `Mock test: reach ${milestone.requiredScore}`,
                        )
                      : tr(
                          `Bài đo trình độ đạt ${milestone.requiredLevel}`,
                          `Level test: reach ${milestone.requiredLevel}`,
                        )}
                  </Text>
                  {milestone.status !== "PENDING" && (
                    <Text size="xs" c="dimmed">
                      {tr("Lần gần nhất", "Last result")}:{" "}
                      {milestone.resultScore ?? milestone.resultLevel}
                      {milestone.status === "FAILED"
                        ? ` · ${tr("chưa đạt", "not yet")}`
                        : ` · ${tr("đạt", "passed")}`}
                    </Text>
                  )}
                  {isCurrent && !milestone.ready && (
                    <Text size="xs" c="dimmed">
                      {tr(
                        "Nên làm xong các bài bắt buộc trước, nhưng bạn có thể thi sớm nếu đã đủ trình độ.",
                        "Finish the required lessons first, or take it early if you feel ready.",
                      )}
                    </Text>
                  )}
                </Stack>
              </Group>
              {isCurrent &&
                milestone.status !== "PASSED" &&
                (milestone.kind === "CERTIFICATE_MOCK" && milestone.examId ? (
                  <Button
                    component={Link}
                    href={`/exams/${milestone.examId}`}
                    color="orange"
                    variant={milestone.ready ? "filled" : "outline"}
                  >
                    {milestone.ready
                      ? tr("Làm đề thi thử", "Take the mock test")
                      : tr("Thi sớm", "Take it early")}
                  </Button>
                ) : milestone.kind === "LEVEL_CHECK" ? (
                  <Button
                    component={Link}
                    href={LEVEL_CHECK_START_HREF}
                    color="orange"
                    variant={milestone.ready ? "filled" : "outline"}
                  >
                    {milestone.ready
                      ? tr("Làm bài đo trình độ", "Take the level test")
                      : tr("Thi sớm", "Take it early")}
                  </Button>
                ) : null)}
            </Group>
          </Card>
        )}

        {isCurrent && firstUndone && !milestone?.ready && (
          <Group>
            <RoadmapItemLink item={firstUndone} as="button">
              {tr("Học tiếp", "Continue")}: {firstUndone.title}
            </RoadmapItemLink>
          </Group>
        )}
      </Stack>
    </Card>
  );
}
