"use client";

import {
  Alert,
  Button,
  Group,
  Paper,
  Skeleton,
  Stack,
  Title,
} from "@mantine/core";
import {
  dictationKeys,
  dictationMutations,
  dictationQueries,
} from "@englow3/api";
import { requestErrorWords } from "@englow3/contracts";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useCallback, useRef } from "react";

import { api } from "@/lib/api/client";

import { DictationMistakeQueue } from "../../blocks/DictationMistakeQueue";
import { Page } from "@/shared/components/Page";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { useAuth } from "@/features/auth";

/**
 * Những câu người học hay sai, trên toàn bộ bài học chứ không riêng một bài.
 *
 * Trước đây tiêu đề là "Ôn tập câu sai — {lessonTitle}" với `lessonTitle` được
 * route truyền vào bằng chuỗi rỗng, còn danh sách thì là bốn câu viết sẵn.
 * "Câu nào tôi hay sai" là câu hỏi về người học, không phải về một bài, nên
 * giờ nó hỏi đúng như vậy.
 */
export function DictationReviewView() {
  const { isVi } = useLanguage();
  const { session } = useAuth();
  const queryClient = useQueryClient();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const {
    data,
    isFetching: loading,
    error,
  } = useQuery(dictationQueries.mistakes(api));

  const { mutateAsync: submitDictation } = useMutation(
    dictationMutations.submit(api),
  );
  const submissionIds = useRef(
    new Map<string, { answer: string; id: string }>(),
  );

  const mistakes = data ?? [];
  const loadWords = requestErrorWords(
    error,
    {},
    {
      vi: "Kiểm tra kết nối tới backend rồi tải lại trang.",
      en: "Check the connection to the server, then reload the page.",
    },
  );

  /**
   * Chấm trên server, như màn luyện tập. Trước đây màn này chấm ngay trong
   * trình duyệt rồi thôi - không lượt làm nào được ghi, nên câu đã ôn xong vẫn
   * quay lại ở lần mở sau. Gọi hỏng thì ném lỗi, để block nói thẳng là chưa
   * chấm được (đúng lý do) thay vì tự bịa ra một kết quả.
   */
  const checkSentence = useCallback(
    async (sentenceId: string, typed: string) => {
      const key = `${session?.userId ?? ""}:${sentenceId}`;
      const prior = submissionIds.current.get(key);
      const submissionId =
        prior?.answer === typed ? prior.id : crypto.randomUUID();
      submissionIds.current.set(key, { answer: typed, id: submissionId });
      const submission = await submitDictation({
        sentenceId,
        response: typed,
        submissionId,
      });
      if (submission) {
        submissionIds.current.delete(key);
        // Một câu vừa được ghi: danh sách câu sai, thống kê và các bài đang mở
        // đều đã cũ.
        for (const queryKey of [
          dictationKeys.mistakes(),
          dictationKeys.anyStats,
          dictationKeys.anyLesson,
        ]) {
          void queryClient.invalidateQueries({ queryKey });
        }
      }
      return submission;
    },
    [queryClient, session?.userId, submitDictation],
  );

  return (
    <Page>
      <Stack gap="lg">
        <Paper radius="md" p="md" withBorder bg="white">
          <Group justify="space-between" align="center">
            <Button
              component={Link}
              href="/study/dictation"
              variant="subtle"
              color="navy"
              size="xs"
              radius="md"
              leftSection={<ArrowLeft size={14} />}
            >
              {tr("Về thư viện bài học", "Back to the lessons")}
            </Button>

            <Title order={2} size="h5" fw={700} c="ink.9">
              {tr("Những câu bạn hay sai", "Sentences you often miss")}
            </Title>
          </Group>
        </Paper>

        {error && mistakes.length === 0 ? (
          <Alert
            color="warn"
            title={tr(
              "Không tải được danh sách câu sai",
              "Could not load your missed sentences",
            )}
          >
            {tr(loadWords.vi, loadWords.en)}
          </Alert>
        ) : loading && mistakes.length === 0 ? (
          <Skeleton height={420} radius="md" />
        ) : (
          <DictationMistakeQueue
            key={session?.userId ?? "anonymous"}
            mistakes={mistakes}
            onCheck={checkSentence}
          />
        )}
      </Stack>
    </Page>
  );
}
