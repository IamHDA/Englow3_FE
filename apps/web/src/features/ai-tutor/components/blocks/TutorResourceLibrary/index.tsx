"use client";

import {
  Alert,
  Button,
  Card,
  Group,
  Pagination,
  Select,
  Stack,
  Text,
} from "@mantine/core";
import { IconPlus } from "@tabler/icons-react";

import { useLanguage } from "@/shared/hooks/useLanguage";

import { RESOURCE_STATUS_FILTERS } from "../../../constants/tutorReview";
import { statusFilterOptions } from "../../../hooks/tutorReviewRules";
import type {
  TutorResource,
  TutorResourcePage,
  TutorViewer,
} from "../../../types";
import { TutorResourceCard } from "./TutorResourceCard";
import { TutorResourceListSkeleton } from "./TutorResourceListSkeleton";

type TutorResourceLibraryProps = {
  /** The page of resources on screen. Undefined until the first load has arrived. */
  resources?: TutorResourcePage;
  loading: boolean;
  failed: boolean;
  viewer: TutorViewer;
  /** Another change is under way: the buttons that would start one wait. */
  busy: boolean;
  /** The status the list is narrowed to. */
  status: string;
  page: number;
  onStatusChange: (status: string | null) => void;
  onPageChange: (page: number) => void;
  onCreate: () => void;
  onOpen: (resource: TutorResource) => void;
  onSubmit: (id: string) => void;
  onPublish: (id: string) => void;
  onRequestChanges: (id: string) => void;
  onRevise: (id: string) => void;
  onWithdraw: (id: string) => void;
};

/** The knowledge library the tutor draws on: a status filter, a button to write a new resource, the cards of the page and its pager. */
export function TutorResourceLibrary({
  resources,
  loading,
  failed,
  viewer,
  busy,
  status,
  page,
  onStatusChange,
  onPageChange,
  onCreate,
  onOpen,
  onSubmit,
  onPublish,
  onRequestChanges,
  onRevise,
  onWithdraw,
}: TutorResourceLibraryProps) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  return (
    <Stack>
      <Group justify="space-between" align="end">
        <Select
          label={tr("Trạng thái học liệu", "Resource status")}
          value={status}
          onChange={onStatusChange}
          data={statusFilterOptions(RESOURCE_STATUS_FILTERS, isVi)}
          maw={300}
        />
        <Button leftSection={<IconPlus size={18} />} onClick={onCreate}>
          {tr("Soạn học liệu", "New resource")}
        </Button>
      </Group>
      <Text size="sm" c="dimmed">
        {tr(
          "Chỉ học liệu đã được Admin duyệt và xuất bản mới được đưa vào câu trả lời AI. Học liệu đã xuất bản phải tạo phiên bản mới để sửa.",
          "Only administrator-approved, published resources are used by the tutor. Create a new version to change a published resource.",
        )}
      </Text>
      {loading && !resources && <TutorResourceListSkeleton />}
      {failed && (
        <Alert color="orange">
          {tr(
            "Chưa tải được học liệu. Bấm Làm mới để thử lại.",
            "Could not load resources. Refresh to retry.",
          )}
        </Alert>
      )}
      {resources && resources.items.length === 0 && !loading && (
        <Card withBorder p="xl">
          <Text>
            {tr(
              "Chưa có học liệu phù hợp. Bạn có thể soạn học liệu đầu tiên để gửi duyệt.",
              "No matching resources. Create a resource to submit for review.",
            )}
          </Text>
        </Card>
      )}
      {resources?.items.map((resource) => (
        <TutorResourceCard
          key={resource.id}
          resource={resource}
          viewer={viewer}
          busy={busy}
          onOpen={onOpen}
          onSubmit={onSubmit}
          onPublish={onPublish}
          onRequestChanges={onRequestChanges}
          onRevise={onRevise}
          onWithdraw={onWithdraw}
        />
      ))}
      {resources && resources.totalPages > 1 && (
        <Pagination
          total={resources.totalPages}
          value={page}
          onChange={onPageChange}
        />
      )}
    </Stack>
  );
}
