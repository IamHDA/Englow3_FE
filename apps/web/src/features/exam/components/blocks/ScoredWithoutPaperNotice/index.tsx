"use client";

import { Alert, Button, Card, Stack, Text, Title } from "@mantine/core";
import { useLanguage } from "@/shared/hooks/useLanguage";
import type { ExamAttemptResult } from "../../../types";

export interface ScoredWithoutPaperNoticeProps {
  result: Pick<
    ExamAttemptResult,
    "rawScore" | "maxRawScore" | "correctAnswerCount" | "questionCount"
  >;
  onRetake: () => void;
  onReturnToLibrary: () => void;
}

/** The score of an attempt the server has marked, when the paper itself could not be loaded to review it. */
export function ScoredWithoutPaperNotice({
  result,
  onRetake,
  onReturnToLibrary,
}: ScoredWithoutPaperNoticeProps) {
  const { t, isVi } = useLanguage();

  return (
    <Stack>
      <Title order={1}>{isVi ? "Kết quả bài thi" : "Exam result"}</Title>
      <Card withBorder>
        <Text fw={700} size="xl">
          {result.rawScore ?? 0} / {result.maxRawScore}
        </Text>
        <Text>
          {result.correctAnswerCount ?? 0} / {result.questionCount}{" "}
          {isVi ? "câu đúng" : "correct answers"}
        </Text>
      </Card>
      <Alert color="blue">
        {isVi
          ? "Lượt thi đã được chấm trên máy chủ. Không tải được nội dung đề để hiển thị chi tiết câu hỏi."
          : "The server has scored your attempt. The paper is unavailable for the detailed question review."}
      </Alert>
      <Button onClick={onRetake}>
        {isVi ? "Về màn bắt đầu" : "Return to exam briefing"}
      </Button>
      <Button variant="light" onClick={onReturnToLibrary}>
        {t.exam.returnToLibrary}
      </Button>
    </Stack>
  );
}
