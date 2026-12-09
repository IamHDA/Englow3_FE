"use client";

import { Alert, Button, Card, Radio, Stack, Text, Title } from "@mantine/core";

import { useLanguage } from "@/shared/hooks/useLanguage";

type LevelCheckStartProps = {
  includeSpeaking: boolean;
  onIncludeSpeakingChange: (include: boolean) => void;
  pending: boolean;
  errorMessage: string | null;
  onStart: () => void;
};

const WITH_SPEAKING = "speaking";
const WITHOUT_SPEAKING = "written";

/**
 * Before the level check opens, the learner chooses whether to do its Speaking
 * part. Speaking needs a microphone and is graded afterwards, so the level
 * without it comes straight away from Reading and Listening.
 */
export function LevelCheckStart({
  includeSpeaking,
  onIncludeSpeakingChange,
  pending,
  errorMessage,
  onStart,
}: LevelCheckStartProps) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);

  return (
    <Card withBorder radius="lg">
      <Stack gap="md">
        <Text c="dimmed">
          {tr(
            "Bài đo gồm từ vựng và ngữ pháp, nghe, và nói. Bạn làm từng phần ngay trên màn thi, mỗi phần có đồng hồ riêng.",
            "The test covers vocabulary and grammar, listening and speaking. You sit each part on the exam screen, each with its own clock.",
          )}
        </Text>
        <Radio.Group
          value={includeSpeaking ? WITH_SPEAKING : WITHOUT_SPEAKING}
          onChange={(value) => onIncludeSpeakingChange(value === WITH_SPEAKING)}
          label={
            <Title order={3} size="h4" component="span">
              {tr(
                "Bạn có muốn làm phần Nói không?",
                "Do you want to do the Speaking part?",
              )}
            </Title>
          }
        >
          <Stack gap="sm" mt="sm">
            <Radio
              value={WITH_SPEAKING}
              disabled={pending}
              label={tr("Có, làm phần Nói", "Yes, do Speaking")}
              description={tr(
                "Cần micro. Kết quả chính thức có sau vài phút, khi bài nói được chấm.",
                "Needs a microphone. The result comes a few minutes later, once your answer is graded.",
              )}
            />
            <Radio
              value={WITHOUT_SPEAKING}
              disabled={pending}
              label={tr("Không, bỏ qua phần Nói", "No, skip Speaking")}
              description={tr(
                "Trình độ được tính ngay từ từ vựng, ngữ pháp và nghe.",
                "Your level is worked out right away from vocabulary, grammar and listening.",
              )}
            />
          </Stack>
        </Radio.Group>
        {errorMessage && (
          <Alert color="warn" radius="md">
            {errorMessage}
          </Alert>
        )}
        <Button color="orange" loading={pending} onClick={onStart} maw={280}>
          {tr("Bắt đầu bài đo", "Start the level test")}
        </Button>
      </Stack>
    </Card>
  );
}
