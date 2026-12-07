"use client";
import { useState } from "react";
import { Alert, Button, Stack, Tabs, Text } from "@mantine/core";
import { IconBook, IconFlag, IconRefresh } from "@tabler/icons-react";
import { tutorQueries } from "@englow3/api";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api/client";
import { ADMIN_ROLE, useAuth } from "@/features/auth";
import { useAccountProfile } from "@/features/account";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { Page, PageHeader } from "@/shared/components/Page";

import { TutorDecisionModal } from "../../blocks/TutorDecisionModal";
import { TutorPolicyControls } from "../../blocks/TutorPolicyControls";
import { TutorQueueStatus } from "../../blocks/TutorQueueStatus";
import { TutorReportQueue } from "../../blocks/TutorReportQueue";
import { TutorReportReviewModal } from "../../blocks/TutorReportReviewModal";
import { TutorResourceEditorModal } from "../../blocks/TutorResourceEditorModal";
import { TutorResourceLibrary } from "../../blocks/TutorResourceLibrary";
import {
  NEW_RESOURCE,
  TutorManagementTab,
  TutorResourceAction,
} from "../../../constants/tutorReview";
import { useStatusFilter } from "../../../hooks/useStatusFilter";
import { useTutorManagementTask } from "../../../hooks/useTutorManagementTask";
import { useTutorReportReview } from "../../../hooks/useTutorReportReview";
import { useTutorResourceActions } from "../../../hooks/useTutorResourceActions";

export function TutorManagementView() {
  const { isVi } = useLanguage();
  const { session } = useAuth();
  const { profile } = useAccountProfile();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const admin = session?.role === ADMIN_ROLE;
  const viewer = { admin, profileId: profile?.id };
  const [tab, setTab] = useState<string | null>(TutorManagementTab.REPORTS);
  const { busy, error, setError, run } = useTutorManagementTask();
  const reportFilter = useStatusFilter();
  const resourceFilter = useStatusFilter();
  const operations = useQuery({
    ...tutorQueries.operations(api),
    enabled: admin,
  });
  const resources = useQuery({
    ...tutorQueries.resources(api, resourceFilter.variables),
    enabled: tab === TutorManagementTab.RESOURCES,
  });
  const reports = useQuery({
    ...tutorQueries.reports(api, reportFilter.variables),
    enabled: tab === TutorManagementTab.REPORTS,
  });
  const staff = useQuery({ ...tutorQueries.staff(api), enabled: admin });
  // A reload a task waits for has to fail the task when it fails: `refetch`
  // alone settles with the error instead of throwing it.
  const reloadResources = () => resources.refetch({ throwOnError: true });
  const reloadReports = () => reports.refetch({ throwOnError: true });
  const resourceActions = useTutorResourceActions({
    run,
    onError: setError,
    refetch: reloadResources,
    showStatus: resourceFilter.changeStatus,
  });
  const review = useTutorReportReview({
    run,
    onError: setError,
    refetchReports: reloadReports,
  });
  return (
    <Page>
      <Stack gap="lg">
        <PageHeader
          title={tr("Quản lý Gia sư AI", "AI Tutor management")}
          actions={
            <Button
              variant="default"
              leftSection={<IconRefresh size={16} />}
              onClick={() =>
                void run(() =>
                  tab === TutorManagementTab.RESOURCES
                    ? reloadResources()
                    : reloadReports(),
                )
              }
            >
              {tr("Làm mới", "Refresh")}
            </Button>
          }
        />
        <Text c="dimmed" size="sm">
          {admin
            ? tr(
                "Duyệt học liệu và kết luận các báo cáo về câu trả lời của gia sư.",
                "Publish reviewed learning resources and resolve tutor answer reports.",
              )
            : tr(
                "Soạn học liệu và xử lý các báo cáo được phân công. Bạn chỉ xem phần hội thoại liên quan đến báo cáo.",
                "Author learning resources and review assigned reports. Only report-related conversation excerpts are available.",
              )}
        </Text>
        {admin && <TutorPolicyControls />}
        {admin && (
          <TutorQueueStatus
            operations={operations.data}
            loading={operations.isFetching}
            failed={operations.isError}
            onRefresh={() => void operations.refetch()}
          />
        )}
        {error && (
          <Alert color="orange" role="alert">
            {error}
          </Alert>
        )}
        <Tabs value={tab} onChange={setTab}>
          <Tabs.List>
            <Tabs.Tab
              value={TutorManagementTab.REPORTS}
              leftSection={<IconFlag size={18} />}
            >
              {tr("Báo cáo câu trả lời", "Answer reports")}
            </Tabs.Tab>
            <Tabs.Tab
              value={TutorManagementTab.RESOURCES}
              leftSection={<IconBook size={18} />}
            >
              {tr("Kho kiến thức", "Knowledge library")}
            </Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value={TutorManagementTab.REPORTS} pt="lg">
            <TutorReportQueue
              reports={reports.data}
              loading={reports.isFetching}
              failed={reports.isError}
              admin={admin}
              status={reportFilter.status}
              page={reportFilter.page}
              onStatusChange={reportFilter.changeStatus}
              onPageChange={reportFilter.setPage}
              onOpen={(id) => void review.open(id)}
            />
          </Tabs.Panel>
          <Tabs.Panel value={TutorManagementTab.RESOURCES} pt="lg">
            <TutorResourceLibrary
              resources={resources.data}
              loading={resources.isFetching}
              failed={resources.isError}
              viewer={viewer}
              busy={busy}
              status={resourceFilter.status}
              page={resourceFilter.page}
              onStatusChange={resourceFilter.changeStatus}
              onPageChange={resourceFilter.setPage}
              onCreate={() => resourceActions.edit(NEW_RESOURCE)}
              onOpen={resourceActions.edit}
              onSubmit={(id) => void resourceActions.submit(id)}
              onPublish={(id) => void resourceActions.publish(id)}
              onRequestChanges={(id) =>
                resourceActions.askDecision(id, TutorResourceAction.REJECT)
              }
              onRevise={(id) => void resourceActions.revise(id)}
              onWithdraw={(id) =>
                resourceActions.askDecision(id, TutorResourceAction.ARCHIVE)
              }
            />
          </Tabs.Panel>
        </Tabs>
        <TutorResourceEditorModal
          opened={resourceActions.editor !== null}
          resource={resourceActions.editor}
          viewer={viewer}
          busy={busy}
          error={error}
          onSubmit={(title, body) => void resourceActions.save(title, body)}
          onClose={resourceActions.closeEditor}
        />
        <TutorDecisionModal
          opened={resourceActions.decision !== null}
          busy={busy}
          onSubmit={(note) => void resourceActions.confirmDecision(note)}
          onClose={resourceActions.closeDecision}
        />
        <TutorReportReviewModal
          opened={review.selected !== null}
          report={review.report}
          loading={review.loading}
          error={error}
          busy={busy}
          admin={admin}
          reviewers={staff.data}
          reviewersFailed={staff.isError}
          draft={review.draft}
          onDraftChange={review.changeDraft}
          onAssign={() => void review.assign()}
          onPropose={() => void review.propose()}
          onResolve={() => void review.resolve()}
          onDismiss={() => void review.dismiss()}
          onClose={review.close}
        />
      </Stack>
    </Page>
  );
}
