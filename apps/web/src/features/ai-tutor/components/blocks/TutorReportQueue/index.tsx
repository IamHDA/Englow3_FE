"use client";

import {
  Alert,
  Badge,
  Button,
  Card,
  Pagination,
  Select,
  Stack,
  Table,
  Text,
} from "@mantine/core";

import { useLanguage } from "@/shared/hooks/useLanguage";

import { REPORT_STATUS_FILTERS } from "../../../constants/tutorReview";
import {
  reportRowNumber,
  statusFilterOptions,
  tutorStatusLabel,
} from "../../../hooks/tutorReviewRules";
import type { TutorReportPage } from "../../../types";
import { TutorReportListSkeleton } from "./TutorReportListSkeleton";

type TutorReportQueueProps = {
  /** The page of reports on screen. Undefined until the first load has arrived. */
  reports?: TutorReportPage;
  loading: boolean;
  failed: boolean;
  /** An administrator sees every report; staff only the ones assigned to them, and the empty message says which. */
  admin: boolean;
  /** The status the list is narrowed to. */
  status: string;
  page: number;
  onStatusChange: (status: string | null) => void;
  onPageChange: (page: number) => void;
  /** Receives the id of the report to open. */
  onOpen: (id: string) => void;
};

/** The learners' reports on tutor answers: a status filter, the table of the page and its pager. */
export function TutorReportQueue({
  reports,
  loading,
  failed,
  admin,
  status,
  page,
  onStatusChange,
  onPageChange,
  onOpen,
}: TutorReportQueueProps) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  return (
    <Stack>
      <Select
        label={tr("Trạng thái báo cáo", "Report status")}
        value={status}
        onChange={onStatusChange}
        data={statusFilterOptions(REPORT_STATUS_FILTERS, isVi)}
        maw={300}
      />
      {loading && !reports && <TutorReportListSkeleton />}
      {failed && (
        <Alert color="orange">
          {tr(
            "Chưa tải được báo cáo. Bấm Làm mới để thử lại.",
            "Could not load reports. Refresh to retry.",
          )}
        </Alert>
      )}
      {reports && reports.items.length === 0 && !loading && (
        <Card withBorder p="xl">
          <Text>
            {admin
              ? tr(
                  "Chưa có báo cáo phù hợp bộ lọc.",
                  "No reports match this filter.",
                )
              : tr(
                  "Chưa có báo cáo phù hợp được phân công cho bạn.",
                  "No matching reports have been assigned to you.",
                )}
          </Text>
        </Card>
      )}
      {reports && reports.items.length > 0 && (
        <Table.ScrollContainer minWidth={580}>
          <Table striped highlightOnHover>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>{tr("Báo cáo", "Report")}</Table.Th>
                <Table.Th>{tr("Trạng thái", "Status")}</Table.Th>
                <Table.Th>{tr("Tiếp nhận", "Received")}</Table.Th>
                <Table.Th />
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {reports.items.map((report, index) => (
                <Table.Tr key={report.id}>
                  <Table.Td>
                    {tr("Câu trả lời cần kiểm tra", "Answer to review")}{" "}
                    {reportRowNumber(reports, index)}
                  </Table.Td>
                  <Table.Td>
                    <Badge variant="light">
                      {tutorStatusLabel(report.status, isVi)}
                    </Badge>
                  </Table.Td>
                  <Table.Td>
                    {new Date(report.createdAt).toLocaleString(
                      isVi ? "vi-VN" : "en-GB",
                    )}
                  </Table.Td>
                  <Table.Td>
                    <Button variant="light" onClick={() => onOpen(report.id)}>
                      {tr("Xem báo cáo", "Review")}
                    </Button>
                  </Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>
      )}
      {reports && reports.totalPages > 1 && (
        <Pagination
          total={reports.totalPages}
          value={page}
          onChange={onPageChange}
        />
      )}
    </Stack>
  );
}
