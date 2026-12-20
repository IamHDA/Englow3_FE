"use client";

import {
  Accordion,
  Alert,
  Badge,
  Button,
  Divider,
  Flex,
  Grid,
  Group,
  Loader,
  Modal,
  NumberInput,
  Paper,
  ScrollArea,
  Select,
  Stack,
  Text,
  Textarea,
  Title,
} from "@mantine/core";
import {
  ArrowLeft,
  Check,
  ClipboardCheck,
  FileText,
  Mic,
  UserRound,
} from "lucide-react";
import type { Grading } from "@englow3/api";
import { criterionLabels } from "@englow3/contracts";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { GRADING_STATUS_LABELS } from "../../../constants/queue";
import {
  GRADING_CRITERION_EN,
  GRADING_REVIEW_COPY,
  REVIEWABLE_STATUS,
} from "../../../constants/review";
import type { GradingReviewEditorModel } from "../../../hooks/useGradingReview";
import { GradingReviewersSkeleton } from "./GradingReviewersSkeleton";
import classes from "./GradingReviewEditor.module.css";

export function GradingReviewEditor({
  grading,
  actor,
  admin,
  model,
}: {
  grading: Grading;
  actor: string;
  admin: boolean;
  model: GradingReviewEditorModel;
}) {
  const { isVi } = useLanguage();
  const language = isVi ? "vi" : "en";
  const copy = GRADING_REVIEW_COPY[language];
  const speaking = grading.skill === "SPEAKING";
  const disabled = model.busy || !model.canEdit;
  let prompt: Record<string, unknown> = {};
  try {
    const parsed: unknown = JSON.parse(grading.promptSnapshot);
    if (parsed && typeof parsed === "object")
      prompt = parsed as Record<string, unknown>;
  } catch {
    /* Older records may have an invalid prompt snapshot. */
  }
  const instructions = typeof prompt.prompt === "string" ? prompt.prompt : "";
  const rubricNotes =
    typeof prompt.rubricNotes === "string" ? prompt.rubricNotes : "";
  const sampleAnswer =
    typeof prompt.sampleAnswer === "string" ? prompt.sampleAnswer : "";

  return (
    <>
      <Flex
        component="form"
        direction="column"
        h="100%"
        miw={0}
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          void model.save();
        }}
      >
        <Flex
          className={classes.heading}
          px={{ base: "md", sm: "lg" }}
          py="md"
          align="center"
          justify="space-between"
          wrap="wrap"
          gap="md"
          flex="none"
        >
          <Stack gap={5} miw={0}>
            <Group gap="sm">
              <Button
                type="button"
                variant="subtle"
                size="xs"
                px={0}
                disabled={model.busy}
                onClick={model.close}
                leftSection={<ArrowLeft size={15} aria-hidden="true" />}
              >
                {copy.back}
              </Button>
              <Text size="xs" c="dimmed">
                / {grading.skill} · #{grading.id.slice(0, 8)}
              </Text>
            </Group>
            <Group gap="sm">
              <Title order={2} size="h3">
                {copy.title}{" "}
                {grading.skill === "WRITING" ? "Writing" : "Speaking"}
              </Title>
              <Badge
                color={
                  grading.status === REVIEWABLE_STATUS ? "orange" : "brand"
                }
              >
                {GRADING_STATUS_LABELS[grading.status][language]}
              </Badge>
            </Group>
            <Text size="xs" c="dimmed">
              {new Date(grading.createdAt).toLocaleString(
                isVi ? "vi-VN" : "en-US",
              )}{" "}
              · {isVi ? "Phiên bản" : "Revision"} {grading.revision}
            </Text>
          </Stack>
          <Group gap="sm">
            <Group gap={6}>
              <UserRound size={16} aria-hidden="true" />
              <Text size="sm">
                {grading.assignedTo === actor
                  ? copy.mine
                  : grading.assignedTo
                    ? copy.assigned
                    : copy.unassigned}
              </Text>
            </Group>
            {/* Staff may take a grading nobody holds; one held by someone else is not theirs to take. */}
            {grading.status === REVIEWABLE_STATUS &&
              (admin || !grading.assignedTo) && (
                <Button
                  type="button"
                  variant="default"
                  size="sm"
                  disabled={model.busy}
                  onClick={model.openAssignment}
                >
                  {admin ? copy.assign : copy.claim}
                </Button>
              )}
          </Group>
        </Flex>
        <Flex
          direction="column"
          className={classes.workspaceBody}
          flex={1}
          mih={0}
        >
          <Grid
            gap="lg"
            p={{ base: "md", sm: "lg" }}
            className={classes.columns}
          >
            <Grid.Col span={{ base: 12, md: 7 }} className={classes.column}>
              <ScrollArea
                className={classes.readingScroll}
                offsetScrollbars
                type="auto"
              >
                <Stack gap="md">
                  <Paper withBorder p="lg" bg="white">
                    <Stack gap="sm">
                      <Group gap="xs">
                        <FileText size={17} aria-hidden="true" />
                        <Title order={3} size="h5">
                          {copy.prompt}
                        </Title>
                      </Group>
                      <Text size="sm" className={classes.multiline}>
                        {instructions || copy.noAnswer}
                      </Text>
                      {(rubricNotes || sampleAnswer) && (
                        <Accordion
                          variant="default"
                          className={classes.reference}
                        >
                          <Accordion.Item value="guide">
                            <Accordion.Control>
                              {copy.reference}
                            </Accordion.Control>
                            <Accordion.Panel>
                              <Stack gap="sm">
                                {rubricNotes && (
                                  <Text size="sm" className={classes.multiline}>
                                    {rubricNotes}
                                  </Text>
                                )}
                                {rubricNotes && sampleAnswer && <Divider />}
                                {sampleAnswer && (
                                  <Text
                                    size="sm"
                                    c="dimmed"
                                    className={classes.multiline}
                                  >
                                    {sampleAnswer}
                                  </Text>
                                )}
                              </Stack>
                            </Accordion.Panel>
                          </Accordion.Item>
                        </Accordion>
                      )}
                    </Stack>
                  </Paper>
                  <Paper withBorder p="lg" bg="white">
                    <Stack gap="lg">
                      <Group justify="space-between">
                        <Group gap="xs">
                          {speaking ? (
                            <Mic size={18} aria-hidden="true" />
                          ) : (
                            <FileText size={18} aria-hidden="true" />
                          )}
                          <Title order={3} size="h5">
                            {copy.answer}
                          </Title>
                        </Group>
                        {!speaking && grading.answerText?.trim() && (
                          <Badge color="gray">
                            {grading.answerText.trim().split(/\s+/).length}{" "}
                            {copy.words}
                          </Badge>
                        )}
                      </Group>
                      <Divider />
                      {speaking ? (
                        <>
                          {grading.audioUrl ? (
                            <Stack gap="xs">
                              <Text size="sm" fw={600}>
                                {copy.recording}
                              </Text>
                              <audio
                                className={classes.audio}
                                aria-label={copy.recording}
                                controls
                                preload="metadata"
                                src={grading.audioUrl}
                              />
                            </Stack>
                          ) : (
                            <Alert color="orange">{copy.noAudio}</Alert>
                          )}
                          <Textarea
                            label={copy.transcript}
                            description={copy.transcriptHint}
                            value={model.draft.value.transcript}
                            disabled={disabled}
                            onChange={(event) =>
                              model.changeText(
                                "transcript",
                                event.currentTarget.value,
                              )
                            }
                            autosize
                            minRows={10}
                            maxLength={30000}
                          />
                        </>
                      ) : (
                        <Text className={classes.essay}>
                          {grading.answerText || copy.noAnswer}
                        </Text>
                      )}
                    </Stack>
                  </Paper>
                </Stack>
              </ScrollArea>
            </Grid.Col>
            <Grid.Col span={{ base: 12, md: 5 }} className={classes.column}>
              <Paper withBorder bg="white" className={classes.reviewPanel}>
                <Stack gap={0} h="100%">
                  <Group
                    justify="space-between"
                    gap="xs"
                    px="lg"
                    py="md"
                    className={classes.panelHeading}
                  >
                    <Group gap="xs">
                      <ClipboardCheck size={18} aria-hidden="true" />
                      <Title order={3} size="h5">
                        {copy.rubric}
                      </Title>
                    </Group>
                    <Text size="xs" c="dimmed">
                      {copy.scored
                        .replace("{count}", String(model.scoredCount))
                        .replace(
                          "{total}",
                          String(model.draft.value.criteria.length),
                        )}
                    </Text>
                  </Group>
                  <ScrollArea
                    className={classes.reviewContents}
                    type="auto"
                    offsetScrollbars
                  >
                    <Stack gap="lg" p="lg">
                      {grading.status === REVIEWABLE_STATUS &&
                        grading.aiDraft && (
                          <Alert color="brand">
                            {copy.aiDraft.replace(
                              "{overall}",
                              grading.aiDraft.overall.toFixed(1),
                            )}
                          </Alert>
                        )}
                      {grading.status === REVIEWABLE_STATUS &&
                        !grading.aiDraft &&
                        model.canEdit && (
                          <Stack gap="xs">
                            {model.arrivedDraft ? (
                              <Alert color="brand">
                                <Stack gap="xs">
                                  <Text size="sm">
                                    {copy.aiDraftArrived.replace(
                                      "{overall}",
                                      model.arrivedDraft.overall.toFixed(1),
                                    )}
                                  </Text>
                                  <Group>
                                    <Button
                                      type="button"
                                      size="xs"
                                      variant="light"
                                      disabled={model.busy}
                                      onClick={model.applyAiDraft}
                                    >
                                      {copy.useAiDraft}
                                    </Button>
                                  </Group>
                                </Stack>
                              </Alert>
                            ) : model.aiWaiting ? (
                              <Alert color="brand">
                                <Group gap="sm" wrap="nowrap">
                                  <Loader size="xs" />
                                  <Text size="sm">{copy.aiWaiting}</Text>
                                </Group>
                              </Alert>
                            ) : (
                              <Group gap="sm" wrap="wrap">
                                <Button
                                  type="button"
                                  size="xs"
                                  variant="light"
                                  disabled={model.busy}
                                  onClick={() => void model.askAi()}
                                >
                                  {copy.askAi}
                                </Button>
                                <Text size="xs" c="dimmed">
                                  {copy.askAiHint}
                                </Text>
                              </Group>
                            )}
                            {(model.aiError || model.aiTimedOut) && (
                              <Alert color="warn" role="alert">
                                {model.aiError ?? copy.aiFailed}
                              </Alert>
                            )}
                          </Stack>
                        )}
                      {model.draft.restored && (
                        <Alert color="brand">{copy.restored}</Alert>
                      )}
                      {model.draft.storageError && (
                        <Alert color="orange">{copy.storageError}</Alert>
                      )}
                      {!model.canEdit && (
                        <Alert color="brand">{copy.readOnly}</Alert>
                      )}
                      <Accordion
                        variant="separated"
                        value={model.activeCriterion}
                        onChange={model.setActiveCriterion}
                        className={classes.criteria}
                      >
                        {model.draft.value.criteria.map((criterion, index) => {
                          const label =
                            (isVi ? criterionLabels : GRADING_CRITERION_EN)[
                              criterion.key
                            ] ?? criterion.key;
                          return (
                            <Accordion.Item
                              value={criterion.key}
                              key={criterion.key}
                            >
                              <Accordion.Control>
                                <Group
                                  justify="space-between"
                                  wrap="nowrap"
                                  gap="sm"
                                >
                                  <Text size="sm" fw={600}>
                                    {label}
                                  </Text>
                                  <Badge color="brand" flex="none">
                                    {criterion.score === ""
                                      ? "—"
                                      : criterion.score.toFixed(1)}{" "}
                                    / 9
                                  </Badge>
                                </Group>
                              </Accordion.Control>
                              <Accordion.Panel>
                                <Stack gap="md">
                                  <NumberInput
                                    label={copy.score}
                                    aria-label={`${copy.score}: ${label}`}
                                    min={0}
                                    max={9}
                                    step={0.5}
                                    decimalScale={1}
                                    w={150}
                                    value={criterion.score}
                                    disabled={disabled}
                                    onChange={(value) =>
                                      model.changeCriterion(
                                        index,
                                        "score",
                                        value,
                                      )
                                    }
                                    error={
                                      model.error &&
                                      !model.scoredKeys.includes(criterion.key)
                                        ? copy.scoreError
                                        : undefined
                                    }
                                  />
                                  <Textarea
                                    label={copy.feedback}
                                    aria-label={`${copy.feedback}: ${label}`}
                                    value={criterion.feedback}
                                    disabled={disabled}
                                    onChange={(event) =>
                                      model.changeCriterion(
                                        index,
                                        "feedback",
                                        event.currentTarget.value,
                                      )
                                    }
                                    autosize
                                    minRows={2}
                                    maxLength={3000}
                                    error={
                                      model.error && !criterion.feedback.trim()
                                        ? copy.required
                                        : undefined
                                    }
                                  />
                                </Stack>
                              </Accordion.Panel>
                            </Accordion.Item>
                          );
                        })}
                      </Accordion>
                      <Divider />
                      <Textarea
                        label={copy.summary}
                        description={copy.summaryHint}
                        value={model.draft.value.summary}
                        disabled={disabled}
                        onChange={(event) =>
                          model.changeText("summary", event.currentTarget.value)
                        }
                        autosize
                        minRows={3}
                        maxLength={4000}
                        error={
                          model.error && !model.draft.value.summary.trim()
                            ? copy.required
                            : undefined
                        }
                      />
                      <Textarea
                        label={copy.note}
                        required
                        placeholder={copy.notePlaceholder}
                        value={model.draft.value.note}
                        disabled={disabled}
                        onChange={(event) =>
                          model.changeText("note", event.currentTarget.value)
                        }
                        autosize
                        minRows={2}
                        maxLength={2000}
                        error={
                          model.error && !model.draft.value.note.trim()
                            ? copy.required
                            : undefined
                        }
                      />
                    </Stack>
                  </ScrollArea>
                </Stack>
              </Paper>
            </Grid.Col>
          </Grid>
        </Flex>
        <Stack
          className={classes.footer}
          px={{ base: "md", sm: "lg" }}
          py="md"
          gap="sm"
        >
          {model.error && (
            <Alert color="warn" role="alert">
              {model.error}
            </Alert>
          )}
          <Flex align="center" justify="space-between" gap="md" wrap="wrap">
            <Group gap="lg">
              <Stack gap={2}>
                <Text size="xs" c="dimmed">
                  {copy.provisional}
                </Text>
                <Group gap={6} align="baseline">
                  <Text size="xl" fw={700} c="navy.9">
                    {model.average}
                  </Text>
                  <Text size="sm" c="dimmed">
                    / 9
                  </Text>
                </Group>
              </Stack>
              <Stack gap={2}>
                <Text size="sm" c="dimmed">
                  {model.draft.dirty ? copy.dirty : copy.draft}
                </Text>
                <Text size="xs" c="dimmed">
                  {copy.estimateHint}
                </Text>
              </Stack>
            </Group>
            <Group gap="sm">
              <Button
                type="button"
                variant="default"
                disabled={model.busy}
                onClick={model.close}
              >
                {copy.close}
              </Button>
              {model.canEdit && (
                <Button
                  type="submit"
                  color="navy"
                  loading={model.busy}
                  leftSection={<Check size={17} aria-hidden="true" />}
                >
                  {model.correcting ? copy.correct : copy.finish}
                </Button>
              )}
            </Group>
          </Flex>
        </Stack>
      </Flex>
      <Modal
        opened={model.assignmentOpen}
        onClose={model.closeAssignment}
        closeOnClickOutside={!model.busy}
        closeOnEscape={!model.busy}
        withCloseButton={!model.busy}
        title={copy.assignmentTitle}
        centered
      >
        <Stack gap="md">
          {admin ? (
            model.reviewersLoading ? (
              <GradingReviewersSkeleton />
            ) : model.reviewersError ? (
              <Alert color="warn" role="alert">
                <Stack gap="sm">
                  <Text size="sm">{copy.reviewersError}</Text>
                  <Button
                    type="button"
                    variant="light"
                    onClick={model.retryReviewers}
                  >
                    {copy.retry}
                  </Button>
                </Stack>
              </Alert>
            ) : (
              <Select
                label={copy.teacher}
                allowDeselect={false}
                value={model.reviewer}
                disabled={model.busy}
                onChange={(value) => model.setReviewer(value ?? actor)}
                data={model.reviewers.map((item) => ({
                  value: item.id,
                  label: item.displayName,
                }))}
              />
            )
          ) : (
            <Text size="sm">{copy.claim}</Text>
          )}
          {model.assignmentError && (
            <Alert color="warn" role="alert">
              {model.assignmentError}
            </Alert>
          )}
          <Group justify="flex-end">
            <Button
              type="button"
              variant="default"
              disabled={model.busy}
              onClick={model.closeAssignment}
            >
              {copy.cancel}
            </Button>
            <Button
              type="button"
              loading={model.busy}
              disabled={
                admin &&
                (model.reviewersLoading ||
                  model.reviewersError ||
                  !model.reviewers.some((item) => item.id === model.reviewer))
              }
              onClick={() => void model.assign()}
            >
              {copy.apply}
            </Button>
          </Group>
        </Stack>
      </Modal>
    </>
  );
}
