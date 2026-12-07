"use client";

import { paginationControlProps } from "@/shared/a11y/paginationControls";

import { useLanguage } from "@/shared/hooks/useLanguage";
import Link from "next/link";
import { Button } from "@mantine/core";

import { Alert, Card, Group, Pagination, Stack, Text } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { ShieldAlert } from "lucide-react";
import { useRef, useState } from "react";

import {
  ADMIN_EXAMS_PAGE_SIZE,
  ADMIN_EXAM_GENERIC_ERROR,
} from "../../../constants/adminExams";
import { ADMIN_EXAM_ERROR_MESSAGES } from "@/shared/constants/examAdminErrors";
import {
  AdminExamFilters,
  type AdminExamFiltersState,
} from "../../blocks/AdminExamFilters";
import { AdminExamTable } from "../../blocks/AdminExamTable";
import { AdminExamTableSkeleton } from "../../blocks/AdminExamTable/AdminExamTableSkeleton";
import { RejectExamModal } from "../../blocks/RejectExamModal";

import { useAccountProfile } from "@/features/account";
import {
  examMutations,
  examQueries,
  type AdminExamListItem,
} from "@englow3/api";
import { useMutation, useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api/client";
import { backendCodeOf, errorCodeOf } from "@/shared/network/loadError";
import { Page, PageHeader } from "@/shared/components/Page";

const INITIAL_FILTERS: AdminExamFiltersState = {
  status: null,
  examType: null,
  title: "",
};

/** Loại lỗi của một lời đáp 403 từ backend - tài khoản không có vai trò cần thiết. */
const FORBIDDEN_CODE = "FORBIDDEN";

function isForbidden(error: unknown): boolean {
  return errorCodeOf(error) === FORBIDDEN_CODE;
}

export function AdminExamListView() {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const [filters, setFilters] =
    useState<AdminExamFiltersState>(INITIAL_FILTERS);
  const [page, setPage] = useState(0);
  const [busyExamId, setBusyExamId] = useState<string | null>(null);
  const [rejecting, setRejecting] = useState<AdminExamListItem | null>(null);

  // Shown from what was read before while it is read again: a list another
  // person has been changing is never taken as current.
  const {
    data,
    isFetching: loading,
    error,
    refetch,
  } = useQuery(
    examQueries.adminList(api, {
      status: filters.status,
      examType: filters.examType,
      title: filters.title === "" ? null : filters.title,
      page,
      size: ADMIN_EXAMS_PAGE_SIZE,
    }),
  );

  // Vai trò chỉ để vẽ giao diện. Backend vẫn tự kiểm tra từ token, nên ẩn nút ở
  // đây không phải là lớp bảo vệ - nó chỉ đỡ cho nhân viên nội dung một cú bấm
  // chắc chắn bị 403.
  const { profile } = useAccountProfile();
  const canReview = profile?.role === "ADMIN";

  const publishExam = useMutation(examMutations.publish(api));
  const archiveExam = useMutation(examMutations.archive(api));
  const restoreExam = useMutation(examMutations.restore(api));
  const submitExamForReview = useMutation(examMutations.submitForReview(api));
  const approveExam = useMutation(examMutations.approve(api));
  const rejectExam = useMutation(examMutations.reject(api));

  function handleFiltersChange(next: AdminExamFiltersState) {
    setFilters(next);
    // Lọc lại thì về trang đầu - giữ nguyên trang 3 của bộ lọc cũ sẽ ra rỗng.
    setPage(0);
  }

  const actionPending = useRef(false);

  async function runAction(
    id: string,
    action: () => Promise<unknown>,
    successMessage: string,
  ): Promise<boolean> {
    if (actionPending.current) return false;
    actionPending.current = true;
    setBusyExamId(id);
    try {
      await action();
      notifications.show({ color: "green", message: successMessage });
      await refetch({ throwOnError: true }).catch(() =>
        notifications.show({
          color: "orange",
          message: tr(
            "Thao tác đã lưu; danh sách chưa cập nhật. Hãy tải lại.",
            "Saved, but the list did not refresh. Reload the page.",
          ),
        }),
      );
      return true;
    } catch (actionError) {
      const code = backendCodeOf(actionError);
      const words =
        (code ? ADMIN_EXAM_ERROR_MESSAGES[code] : undefined) ??
        ADMIN_EXAM_GENERIC_ERROR;
      notifications.show({
        color: "warn",
        title: tr("Không thực hiện được", "That did not work"),
        message: isVi ? words.vi : words.en,
      });
      return false;
    } finally {
      actionPending.current = false;
      setBusyExamId(null);
    }
  }

  const exams = data?.items ?? [];
  const totalPages = data?.totalPages ?? 0;

  return (
    <Page>
      <Stack gap="lg">
        <Stack gap={4}>
          <Group justify="space-between">
            <PageHeader title={tr("Quản lý đề thi", "Exams")} />
            <Button component={Link} href="/admin/exams/import">
              {tr("Tạo / Nhập đề", "Create / Import")}
            </Button>
          </Group>
          {!canReview && (
            <Text size="sm" c="ink.6">
              {tr(
                "Bạn soạn và gửi duyệt; quản trị viên là người duyệt hoặc trả lại.",
                "You write and submit; an administrator approves or returns it.",
              )}
            </Text>
          )}
        </Stack>

        <AdminExamFilters value={filters} onChange={handleFiltersChange} />

        <Card radius="lg" withBorder p={0}>
          {isForbidden(error) ? (
            <Alert
              color="warn"
              icon={<ShieldAlert size={18} />}
              title={tr("Không có quyền truy cập", "No access")}
              m="md"
            >
              <Text size="sm">
                {tr(
                  "Tài khoản này không có vai trò quản trị hoặc nhân viên nội dung. Đăng nhập bằng tài khoản phù hợp rồi thử lại.",
                  "This account is not an administrator or content staff. Sign in with the right account and try again.",
                )}
              </Text>
            </Alert>
          ) : error && exams.length === 0 ? (
            <Alert
              color="warn"
              title={tr(
                "Không tải được danh sách đề",
                "Could not load the exams",
              )}
              m="md"
            >
              <Text size="sm">
                {tr(
                  "Kiểm tra kết nối rồi thử lại.",
                  "Check the connection and try again.",
                )}{" "}
                <Button variant="light" onClick={() => void refetch()}>
                  {tr("Thử lại", "Try again")}
                </Button>
              </Text>
            </Alert>
          ) : loading && exams.length === 0 ? (
            <Stack p="md">
              <AdminExamTableSkeleton />
            </Stack>
          ) : exams.length === 0 ? (
            <Stack p="xl" align="center" gap={6}>
              <Text fw={600} c="navy.9">
                {tr(
                  "Không có đề nào khớp bộ lọc",
                  "No exam matches the filters",
                )}
              </Text>
              <Text size="sm" c="ink.5">
                {tr(
                  "Thử bỏ bớt điều kiện lọc hoặc xoá từ khoá tìm kiếm.",
                  "Try removing a filter or clearing the search.",
                )}
              </Text>
            </Stack>
          ) : (
            <AdminExamTable
              exams={exams}
              busyExamId={busyExamId}
              canReview={canReview}
              onSubmitForReview={(id) =>
                runAction(
                  id,
                  () => submitExamForReview.mutateAsync({ id }),
                  tr("Đã gửi đề đi duyệt.", "Submitted for review."),
                )
              }
              onApprove={(id) =>
                runAction(
                  id,
                  () => approveExam.mutateAsync({ id }),
                  tr(
                    "Đã duyệt và phát hành đề thi.",
                    "Approved and published.",
                  ),
                )
              }
              onReject={setRejecting}
              onPublish={(id) =>
                runAction(
                  id,
                  () => publishExam.mutateAsync({ id }),
                  tr("Đã phát hành đề thi.", "Published."),
                )
              }
              onArchive={(id) =>
                runAction(
                  id,
                  () => archiveExam.mutateAsync({ id }),
                  tr("Đã lưu trữ đề thi.", "Archived."),
                )
              }
              onRestore={(id) =>
                runAction(
                  id,
                  () => restoreExam.mutateAsync({ id }),
                  tr("Đã khôi phục đề thi.", "Restored."),
                )
              }
            />
          )}
        </Card>

        {totalPages > 1 && (
          <Group justify="center">
            <Pagination
              getControlProps={paginationControlProps(isVi)}
              total={totalPages}
              value={page + 1}
              onChange={(next) => setPage(next - 1)}
              radius="md"
            />
          </Group>
        )}
      </Stack>

      <RejectExamModal
        key={rejecting?.id ?? "closed"}
        examTitle={rejecting?.title ?? null}
        submitting={rejecting !== null && busyExamId === rejecting.id}
        onCancel={() => {
          if (!busyExamId) setRejecting(null);
        }}
        onConfirm={async (note) => {
          const target = rejecting;
          if (target === null) return false;
          const succeeded = await runAction(
            target.id,
            () => rejectExam.mutateAsync({ id: target.id, note }),
            tr("Đã trả lại đề kèm lý do.", "Returned with a reason."),
          );
          if (succeeded) setRejecting(null);
          return succeeded;
        }}
      />
    </Page>
  );
}
