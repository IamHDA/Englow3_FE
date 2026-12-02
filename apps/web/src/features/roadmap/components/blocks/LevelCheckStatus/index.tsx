"use client";

import {
  Badge,
  Button,
  Card,
  Group,
  Loader,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import Link from "next/link";

import type { LevelCheckFieldsFragment } from "@/lib/graphql/generated";
import { LevelCheckStatus as Status } from "@/lib/graphql/generated/schemaTypes";
import { useLanguage } from "@/shared/hooks/useLanguage";

type LevelCheckStatusProps = {
  check: LevelCheckFieldsFragment;
  /** The learner is still setting up their goals: the result leads back there. */
  settingUp: boolean;
  onContinueSetup: () => void;
  onTakeAgain: () => void;
};

const ROADMAP_HREF = "/study/roadmap";
const sectionSittingHref = (attemptId: string) =>
  `/exams/sections/${attemptId}`;

/** Where the level check stands: being sat, waiting on Speaking marks, or done. */
export function LevelCheckStatus({
  check,
  settingUp,
  onContinueSetup,
  onTakeAgain,
}: LevelCheckStatusProps) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);

  const speaking =
    check.speakingLevel ??
    (check.speakingSkipped
      ? tr("Đã bỏ qua", "Skipped")
      : check.status === Status.AWAITING_GRADES
        ? tr("Đang chờ chấm", "Awaiting grade")
        : "—");

  return (
    <Card withBorder radius="lg">
      <Stack gap="md">
        <Group justify="space-between">
          <Title order={3} size="h4">
            {tr("Kết quả từng phần", "Result by part")}
          </Title>
          <Badge
            variant="light"
            color={check.status === Status.SCORED ? "teal" : "gray"}
          >
            {statusLabel(check.status, tr)}
          </Badge>
        </Group>
        <Stack gap={4}>
          <Text size="sm">
            {tr("Từ vựng và ngữ pháp", "Vocabulary and grammar")}:{" "}
            <b>{check.vocabLevel ?? "—"}</b>
          </Text>
          <Text size="sm">
            {tr("Nghe", "Listening")}: <b>{check.listeningLevel ?? "—"}</b>
          </Text>
          <Text size="sm">
            {tr("Nói", "Speaking")}: <b>{speaking}</b>
          </Text>
        </Stack>
        <Body
          check={check}
          settingUp={settingUp}
          onContinueSetup={onContinueSetup}
          onTakeAgain={onTakeAgain}
        />
      </Stack>
    </Card>
  );
}

function statusLabel(
  status: Status,
  tr: (vi: string, en: string) => string,
): string {
  switch (status) {
    case Status.IN_PROGRESS:
      return tr("Đang làm", "In progress");
    case Status.AWAITING_GRADES:
      return tr("Đang chờ chấm", "Awaiting grades");
    case Status.SCORED:
      return tr("Đã có kết quả", "Scored");
    case Status.EXPIRED:
      return tr("Đã hết hạn", "Expired");
  }
}

function Body({
  check,
  settingUp,
  onContinueSetup,
  onTakeAgain,
}: LevelCheckStatusProps) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const sitting = sectionSittingHref(check.examAttemptId);

  switch (check.status) {
    case Status.IN_PROGRESS:
      return (
        <>
          <Text size="sm" c="dimmed">
            {tr(
              "Bạn đang làm dở bài đo. Làm tiếp và nộp từng phần để có kết quả.",
              "You have a level test open. Carry on and submit each part to get a result.",
            )}
          </Text>
          <Group>
            <Button component={Link} href={sitting} color="orange">
              {tr("Làm tiếp", "Continue")}
            </Button>
          </Group>
        </>
      );
    case Status.AWAITING_GRADES:
      return (
        <>
          {check.provisionalLevel && (
            <Group gap="sm">
              <Text size="sm">
                {tr(
                  "Tạm tính từ phần đã chấm",
                  "So far, from the graded parts",
                )}
                :
              </Text>
              <Badge size="lg" color="blue">
                {check.provisionalLevel}
              </Badge>
            </Group>
          )}
          <Group gap="sm" wrap="nowrap" align="flex-start">
            <Loader size="xs" mt={4} />
            <Text size="sm" c="dimmed">
              {tr(
                "Bài nói đang được chấm, thường mất vài phút. Kết quả chính thức hiện ở đây khi chấm xong.",
                "Your spoken answer is being graded, usually a few minutes. The final result shows here once it is done.",
              )}
            </Text>
          </Group>
          <Group>
            <Button component={Link} href={sitting} variant="light">
              {tr("Xem bài làm", "View the attempt")}
            </Button>
          </Group>
        </>
      );
    case Status.SCORED:
      return (
        <>
          <Group gap="sm">
            <Text>{tr("Trình độ của bạn", "Your level")}</Text>
            <Badge size="xl" color="teal">
              {check.resultLevel}
            </Badge>
          </Group>
          <Group>
            {settingUp ? (
              <Button color="orange" onClick={onContinueSetup}>
                {tr("Tiếp tục đặt mục tiêu", "Continue to your goal")}
              </Button>
            ) : (
              <Button component={Link} href={ROADMAP_HREF} color="orange">
                {tr("Về lộ trình", "Back to your roadmap")}
              </Button>
            )}
            <Button variant="subtle" onClick={onTakeAgain}>
              {tr("Làm lại bài đo", "Take the test again")}
            </Button>
          </Group>
        </>
      );
    case Status.EXPIRED:
      return (
        <>
          <Text size="sm" c="dimmed">
            {tr(
              "Lượt làm này đã hết hạn nên không có kết quả. Bạn có thể làm lại.",
              "This attempt ran out of time and has no result. You can take it again.",
            )}
          </Text>
          <Group>
            <Button color="orange" onClick={onTakeAgain}>
              {tr("Làm lại bài đo", "Take the test again")}
            </Button>
          </Group>
        </>
      );
  }
}
