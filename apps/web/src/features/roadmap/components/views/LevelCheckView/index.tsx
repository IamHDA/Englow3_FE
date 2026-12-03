"use client";

import { Alert, Button, Stack, Text } from "@mantine/core";
import { useEffect, useState } from "react";

import { useAccountProfile } from "@/features/account";
import { useOnboarding } from "@/features/onboarding";
import { LevelCheckStatus } from "@/lib/graphql/generated/schemaTypes";
// Import thẳng từ "hooks" chứ không qua barrel: barrel cố ý không re-export
// hooks để Server Component không kéo theo "@apollo/client/react".
import { useLatestLevelCheckQuery } from "@/lib/graphql/generated/hooks";
import { Page, PageHeader } from "@/shared/components/Page";
import { useLanguage } from "@/shared/hooks/useLanguage";

import { useStartLevelCheck } from "../../../hooks/useStartLevelCheck";
import { LevelCheckStart } from "../../blocks/LevelCheckStart";
import { LevelCheckStatus as LevelCheckStatusBlock } from "../../blocks/LevelCheckStatus";
import { LevelCheckViewSkeleton } from "./LevelCheckViewSkeleton";

/** How often to look again while the spoken answer is being graded. */
const POLL_MS = 8000;

/**
 * Bài đo trình độ là một lượt thi đề LEVEL_CHECK (từ vựng/ngữ pháp, nghe, nói),
 * làm trên màn thi theo section. Trang này là nơi bắt đầu (kèm lựa chọn có làm
 * phần Nói hay không) và nơi xem kết quả: đang làm, chờ chấm Nói với trình độ
 * tạm tính, hoặc trình độ chính thức. Backend tự ghi trình độ khi lượt thi
 * được chấm.
 */
export function LevelCheckView({ startNew }: { startNew: boolean }) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const { open, requiresOnboarding } = useOnboarding();
  const { refresh } = useAccountProfile();
  const [choosing, setChoosing] = useState(startNew);
  const [includeSpeaking, setIncludeSpeaking] = useState(true);
  const start = useStartLevelCheck();

  const { data, loading, error, refetch, startPolling, stopPolling } =
    useLatestLevelCheckQuery({ fetchPolicy: "network-only" });

  const check = data?.latestLevelCheck ?? null;
  const awaitingGrades = check?.status === LevelCheckStatus.AWAITING_GRADES;
  useEffect(() => {
    if (awaitingGrades) startPolling(POLL_MS);
    else stopPolling();
    return () => stopPolling();
  }, [awaitingGrades, startPolling, stopPolling]);

  if (loading && !data) return <LevelCheckViewSkeleton />;

  if (error && !data) {
    return (
      <Page width="focus">
        <Alert color="warn" radius="lg">
          {tr(
            "Không tải được bài đo trình độ.",
            "Could not load the level test.",
          )}
          <Button
            variant="light"
            ml="sm"
            onClick={() => void refetch().catch(() => {})}
          >
            {tr("Thử lại", "Retry")}
          </Button>
        </Alert>
      </Page>
    );
  }

  // An open attempt is continued, never started over; a finished or expired
  // one makes way for a new start only when the learner asked for it.
  const isOpen =
    check != null &&
    (check.status === LevelCheckStatus.IN_PROGRESS ||
      check.status === LevelCheckStatus.AWAITING_GRADES);
  const showStart = !isOpen && (check == null || choosing);

  function handleContinueSetup() {
    void refresh();
    open();
  }

  return (
    <Page width="focus">
      <PageHeader
        title={tr("Bài đo trình độ", "Level test")}
        actions={
          awaitingGrades && (
            <Button
              variant="subtle"
              onClick={() => void refetch().catch(() => {})}
            >
              {tr("Cập nhật kết quả", "Refresh results")}
            </Button>
          )
        }
      />
      <Stack gap="lg">
        {showStart ? (
          <LevelCheckStart
            includeSpeaking={includeSpeaking}
            onIncludeSpeakingChange={setIncludeSpeaking}
            pending={start.pending}
            errorMessage={start.errorMessage}
            onStart={() => void start.begin(includeSpeaking)}
          />
        ) : check ? (
          <LevelCheckStatusBlock
            check={check}
            settingUp={requiresOnboarding}
            onContinueSetup={handleContinueSetup}
            onTakeAgain={() => setChoosing(true)}
          />
        ) : (
          <Text c="dimmed">
            {tr("Chưa có bài đo trình độ.", "No level test yet.")}
          </Text>
        )}
      </Stack>
    </Page>
  );
}
