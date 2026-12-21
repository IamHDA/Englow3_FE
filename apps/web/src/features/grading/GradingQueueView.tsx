"use client";
import { useState } from "react";
import {
  Alert,
  Badge,
  Button,
  Card,
  Center,
  Divider,
  Flex,
  Group,
  Input,
  Modal,
  Pagination,
  Select,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from "@mantine/core";
import { ClipboardCheck, Mic, PenLine, RefreshCw } from "lucide-react";
import type { Grading } from "@englow3/api";
import { reachedServer, requestErrorWords } from "@englow3/contracts";
import { useAccountProfile } from "@/features/account";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { paginationControlProps } from "@/shared/a11y/paginationControls";
import { gradingQueries } from "@englow3/api";
import { useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api/client";
import { Page, PageHeader } from "@/shared/components/Page";
import {
  DEFAULT_GRADING_SKILL,
  DEFAULT_GRADING_STATUS,
  GRADING_QUEUE_COPY,
  GRADING_SKILLS,
  GRADING_STATUS_LABELS,
  type GradingSkill,
  type GradingStatus,
} from "./constants/queue";
import { useGradingQueue } from "./hooks/useGradingQueue";
import { GradingQueueSkeleton } from "./components/blocks/GradingQueueSkeleton";
import { GradingReviewView } from "./components/views/GradingReviewView";
import { GradingReviewSkeleton } from "./components/views/GradingReviewView/GradingReviewSkeleton";

export function GradingQueueView() {
  const {
    profile: me,
    loading: meLoading,
    refresh: refreshMe,
  } = useAccountProfile();
  const { isVi } = useLanguage();
  const copy = GRADING_QUEUE_COPY[isVi ? "vi" : "en"];
  const language = isVi ? "vi" : "en";
  const [status, setStatus] = useState<GradingStatus>(DEFAULT_GRADING_STATUS);
  const [skill, setSkill] = useState<GradingSkill>(DEFAULT_GRADING_SKILL);
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<Grading | null>(null);
  const [openingId, setOpeningId] = useState<string | null>(null);
  const [openError, setOpenError] = useState(false);
  const { data, loading, refreshing, error, failure, refresh } =
    useGradingQueue(status, skill, page);
  const skillLabel = (value: GradingSkill) =>
    value === "WRITING" ? copy.writing : copy.speaking;
  // Máy chủ đã trả lời thì nói theo mã; không thì dùng câu "kiểm tra kết nối" của màn.
  const failureWords = reachedServer(failure)
    ? requestErrorWords(failure)
    : null;
  const client = useQueryClient();

  async function open(id: string) {
    if (openingId) return;
    setOpeningId(id);
    setOpenError(false);
    try {
      // Always read afresh: the marking may have changed since the queue was.
      setSelected(
        await client.fetchQuery({
          ...gradingQueries.detail(api, id),
          staleTime: 0,
        }),
      );
    } catch {
      setOpenError(true);
    } finally {
      setOpeningId(null);
    }
  }

  return (
    <Page>
      <PageHeader title={copy.title} description={copy.description} />
      <Card p="lg">
        <Flex
          direction={{ base: "column", sm: "row" }}
          align={{ base: "stretch", sm: "flex-end" }}
          justify="space-between"
          gap="md"
        >
          <Stack gap={4}>
            {/* Same label as the status select's, so the two columns read alike. */}
            <Input.Label id="grading-skill-label">{copy.skill}</Input.Label>
            <Group gap="xs" role="group" aria-labelledby="grading-skill-label">
              {GRADING_SKILLS.map((value) => (
                <Button
                  key={value}
                  variant={skill === value ? "filled" : "default"}
                  aria-pressed={skill === value}
                  leftSection={
                    value === "WRITING" ? (
                      <PenLine size={16} aria-hidden="true" />
                    ) : (
                      <Mic size={16} aria-hidden="true" />
                    )
                  }
                  onClick={() => {
                    if (skill === value) return;
                    setSkill(value);
                    setPage(0);
                    setOpenError(false);
                  }}
                >
                  {skillLabel(value)}
                </Button>
              ))}
            </Group>
          </Stack>
          <Select
            label={copy.status}
            value={status}
            w={{ base: "100%", sm: 280 }}
            allowDeselect={false}
            data={Object.entries(GRADING_STATUS_LABELS).map(
              ([value, labels]) => ({ value, label: labels[language] }),
            )}
            onChange={(value) => {
              if (value) {
                setStatus(value as GradingStatus);
                setPage(0);
                setOpenError(false);
              }
            }}
          />
          <Button
            onClick={refresh}
            loading={refreshing}
            variant="light"
            leftSection={<RefreshCw size={16} aria-hidden="true" />}
          >
            {copy.refresh}
          </Button>
        </Flex>
      </Card>
      {openError && (
        <Alert color="warn" role="alert">
          {copy.openError}
        </Alert>
      )}
      <Card p={{ base: "lg", sm: "xl" }}>
        <Stack gap="lg">
          <Group justify="space-between" gap="sm">
            <Title order={2} size="h3">
              {copy.queue}
            </Title>
            {data && (
              <Badge variant="light" color="brand">
                {copy.total.replace("{count}", String(data.totalItems))}
              </Badge>
            )}
          </Group>
          <Divider />
          {loading ? (
            <GradingQueueSkeleton />
          ) : error ? (
            <Alert color="warn" title={copy.queueErrorTitle} role="alert">
              <Stack gap="sm" align="flex-start">
                <Text size="sm">
                  {failureWords ? failureWords[language] : copy.queueError}
                </Text>
                <Button variant="light" onClick={refresh}>
                  {copy.refresh}
                </Button>
              </Stack>
            </Alert>
          ) : data?.items.length === 0 ? (
            <Center py={{ base: "xl", sm: 48 }}>
              <Stack align="center" gap="md" maw={500}>
                <ThemeIcon size={52} radius="xl" variant="light" color="brand">
                  <ClipboardCheck size={26} aria-hidden="true" />
                </ThemeIcon>
                <Title order={3} size="h4" ta="center">
                  {copy.emptyTitle}
                </Title>
                <Text size="sm" c="dimmed" ta="center">
                  {copy.emptyDescription
                    .replace(
                      "{skill}",
                      skillLabel(skill).toLocaleLowerCase(language),
                    )
                    .replace(
                      "{status}",
                      GRADING_STATUS_LABELS[status][language],
                    )}
                </Text>
              </Stack>
            </Center>
          ) : (
            <Stack gap="lg">
              {data?.items.map((grading, index) => (
                <Stack gap="lg" key={grading.id}>
                  {index > 0 && <Divider />}
                  <Flex
                    direction={{ base: "column", sm: "row" }}
                    justify="space-between"
                    align={{ base: "stretch", sm: "center" }}
                    gap="md"
                  >
                    <Stack gap="xs" miw={0}>
                      <Group gap="sm">
                        <ThemeIcon variant="light" color="brand" radius="md">
                          {grading.skill === "WRITING" ? (
                            <PenLine size={17} aria-hidden="true" />
                          ) : (
                            <Mic size={17} aria-hidden="true" />
                          )}
                        </ThemeIcon>
                        <Text fw={600} c="navy.9">
                          {grading.skill === "WRITING"
                            ? copy.writing
                            : copy.speaking}
                        </Text>
                        <Badge
                          variant="light"
                          color={
                            grading.status === "FAILED"
                              ? "warn"
                              : grading.status === "COMPLETED"
                                ? "green"
                                : "brand"
                          }
                        >
                          {GRADING_STATUS_LABELS[grading.status][language]}
                        </Badge>
                      </Group>
                      <Text size="sm" c="dimmed">
                        {copy.submittedAt}:{" "}
                        {new Date(grading.createdAt).toLocaleString(
                          isVi ? "vi-VN" : "en-US",
                        )}
                      </Text>
                      <Text size="sm" c="dimmed">
                        {copy.revision} {grading.revision} ·{" "}
                        {grading.assignedTo ? copy.assigned : copy.unassigned}
                      </Text>
                    </Stack>
                    <Button
                      loading={openingId === grading.id}
                      disabled={openingId !== null && openingId !== grading.id}
                      onClick={() => void open(grading.id)}
                    >
                      {copy.open}
                    </Button>
                  </Flex>
                </Stack>
              ))}
              {data && data.totalPages > 1 && (
                <Pagination
                  getControlProps={paginationControlProps(isVi)}
                  total={data.totalPages}
                  value={page + 1}
                  onChange={(value) => setPage(value - 1)}
                />
              )}
            </Stack>
          )}
        </Stack>
      </Card>
      {selected && me ? (
        <GradingReviewView
          key={`${selected.id}:${selected.revision}`}
          grading={selected}
          actor={me.id}
          admin={me.role === "ADMIN"}
          onClose={() => setSelected(null)}
          onChanged={(grading) => {
            setSelected(grading);
            refresh();
          }}
        />
      ) : (
        <Modal
          opened={!!selected}
          onClose={() => setSelected(null)}
          title={copy.reviewTitle}
          size="xl"
        >
          {meLoading ? (
            <GradingReviewSkeleton />
          ) : selected ? (
            <Alert color="warn">
              <Stack gap="sm">
                <Text size="sm">{copy.userError}</Text>
                <Button variant="light" onClick={() => void refreshMe()}>
                  {copy.refresh}
                </Button>
              </Stack>
            </Alert>
          ) : null}
        </Modal>
      )}
    </Page>
  );
}
