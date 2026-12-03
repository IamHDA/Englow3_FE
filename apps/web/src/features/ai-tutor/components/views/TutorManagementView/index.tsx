"use client";
import { useState } from "react";
import { Alert, Button, Stack, Tabs, Text } from "@mantine/core";
import { IconBook, IconFlag, IconRefresh } from "@tabler/icons-react";
import { ADMIN_ROLE, useAuth } from "@/features/auth";
import { useAccountProfile } from "@/features/account";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { Page, PageHeader } from "@/shared/components/Page";
import {
  useTutorOperationsQuery,
  useTutorResourcesQuery,
  useTutorReportsQuery,
  useTutorStaffMembersQuery,
} from "@/lib/graphql/generated/hooks";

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
  const operations = useTutorOperationsQuery({
    skip: !admin,
    fetchPolicy: "cache-and-network",
  });
  const resources = useTutorResourcesQuery({
    variables: resourceFilter.variables,
    fetchPolicy: "cache-and-network",
    skip: tab !== TutorManagementTab.RESOURCES,
  });
  const reports = useTutorReportsQuery({
    variables: reportFilter.variables,
    fetchPolicy: "cache-and-network",
    skip: tab !== TutorManagementTab.REPORTS,
  });
  const staff = useTutorStaffMembersQuery({
    skip: !admin,
    fetchPolicy: "cache-and-network",
  });
  const resourceActions = useTutorResourceActions({
    run,
    onError: setError,
    refetch: resources.refetch,
    showStatus: resourceFilter.changeStatus,
  });
  const review = useTutorReportReview({
    run,
    onError: setError,
    refetchReports: reports.refetch,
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
                    ? resources.refetch()
                    : reports.refetch(),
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
            operations={operations.data?.tutorOperations}
            loading={operations.loading}
            failed={!!operations.error}
            onRefresh={() => void operations.refetch().catch(() => undefined)}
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
              reports={reports.data?.tutorReports}
              loading={reports.loading}
              failed={!!reports.error}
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
              resources={resources.data?.tutorResources}
              loading={resources.loading}
              failed={!!resources.error}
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
          reviewers={staff.data?.tutorStaffMembers}
          reviewersFailed={!!staff.error}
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
