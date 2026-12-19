"use client";

import { Alert, Badge, Button, Card, Group, Stack, Text } from "@mantine/core";

import { useLanguage } from "@/shared/hooks/useLanguage";

import {
  resourceRights,
  tutorStatusLabel,
} from "../../../../hooks/tutorReviewRules";
import type { TutorResource, TutorViewer } from "../../../../types";

type TutorResourceCardProps = {
  resource: TutorResource;
  viewer: TutorViewer;
  /** Another change is under way: the buttons that would start one wait. */
  busy: boolean;
  /** Receives the resource to read, or to edit where the viewer may. */
  onOpen: (resource: TutorResource) => void;
  onSubmit: (id: string) => void;
  onPublish: (id: string) => void;
  /** Asks for a reason before a submitted resource is sent back. */
  onRequestChanges: (id: string) => void;
  onRevise: (id: string) => void;
  /** Asks for a reason before a published resource is taken out of use. */
  onWithdraw: (id: string) => void;
};

/** One resource of the library: where it stands, what it says so far, and what this viewer can do with it. */
export function TutorResourceCard({
  resource,
  viewer,
  busy,
  onOpen,
  onSubmit,
  onPublish,
  onRequestChanges,
  onRevise,
  onWithdraw,
}: TutorResourceCardProps) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const { canEdit, canSubmit, canDecide, canRevise, canWithdraw } =
    resourceRights(resource, viewer);
  return (
    <Card withBorder radius="md" p="md">
      <Stack gap="sm">
        <Group justify="space-between">
          <Text fw={700}>{resource.title}</Text>
          <Badge variant="light">
            {tutorStatusLabel(resource.status, isVi)} · v
            {resource.versionNumber}
          </Badge>
        </Group>
        {resource.reviewNote && (
          <Alert color="orange">{resource.reviewNote}</Alert>
        )}
        <Text size="sm" lineClamp={3} style={{ whiteSpace: "pre-wrap" }}>
          {resource.body}
        </Text>
        <Group>
          <Button variant="default" onClick={() => onOpen(resource)}>
            {canEdit
              ? tr("Mở và chỉnh sửa", "Open and edit")
              : tr("Đọc học liệu", "Read resource")}
          </Button>
          {canSubmit && (
            <Button disabled={busy} onClick={() => onSubmit(resource.id)}>
              {tr("Gửi duyệt", "Submit for review")}
            </Button>
          )}
          {canDecide && (
            <>
              <Button disabled={busy} onClick={() => onPublish(resource.id)}>
                {tr("Duyệt và xuất bản", "Approve and publish")}
              </Button>
              <Button
                variant="light"
                color="orange"
                onClick={() => onRequestChanges(resource.id)}
              >
                {tr("Yêu cầu sửa", "Request changes")}
              </Button>
            </>
          )}
          {canRevise && (
            <>
              <Button
                variant="light"
                disabled={busy}
                onClick={() => onRevise(resource.id)}
              >
                {tr("Tạo phiên bản mới", "Create revision")}
              </Button>
              {canWithdraw && (
                <Button
                  variant="subtle"
                  color="orange"
                  onClick={() => onWithdraw(resource.id)}
                >
                  {tr("Thu hồi", "Withdraw")}
                </Button>
              )}
            </>
          )}
        </Group>
      </Stack>
    </Card>
  );
}
