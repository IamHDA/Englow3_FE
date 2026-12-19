"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Alert, Box, Button, Card, Grid, Group, Text } from "@mantine/core";
import { isSubmittedAnswers, writingTaskOf } from "@englow3/contracts";

import {
  ExamQuestionType,
  type ExamAnswerInput,
  type SectionSitting,
} from "@englow3/api";
import { FocusMode } from "@/shared/components/SiteHeader/FocusMode";
import { Page } from "@/shared/components/Page";
import { useLanguage } from "@/shared/hooks/useLanguage";
import {
  LOCAL_DRAFT_MAX_AGE_MS,
  LONG_TURN_RECORDING_SECONDS,
  SECTION_TYPE_LABELS,
  SPEAKING_LONG_TURN_PART_NO,
  SPEAKING_RECORDING_SECONDS,
} from "../../../constants/sectionSitting";
import {
  answerSlots,
  fromDraftAnswers,
  isExamAnswerPresent,
  recordedUploadId,
  sanitizeExamAnswers,
  toAnswerInputs,
  type ExamAnswers,
} from "../../../examAnswers";
import {
  flattenPaper,
  partIndexOf,
  partsOf,
  questionScrollAnchorId,
} from "../../../examParts";
import { useExamAnswers } from "../../../hooks/useExamAnswers";
import { useExamNavigation } from "../../../hooks/useExamNavigation";
import type { ExamPaper, ExamPaperQuestion } from "../../../types";
import { ExamSittingHeader } from "../../blocks/ExamSittingHeader";
import { PartSheet } from "../../blocks/PartSheet";
import { PartTabs } from "../../blocks/PartTabs";
import { ProductiveAnswerResult } from "../../blocks/ProductiveAnswerResult";
import { QuestionPalette } from "../../blocks/QuestionPalette";
import { ResponseRecorder } from "../../blocks/ResponseRecorder";
import { SubmitModal } from "../../blocks/SubmitModal";

type SectionState = SectionSitting["sections"][number];

export interface SectionWorkspaceProps {
  owner: string;
  attemptId: string;
  paper: ExamPaper;
  section: ExamPaper["sections"][number];
  state: SectionState;
  practice: boolean;
  /** An untimed practice: no countdown is shown. */
  untimed: boolean;
  /** The saved draft of the whole attempt; this section takes its own questions from it. */
  draftAnswers: ExamAnswerInput[];
  results: SectionSitting["answers"];
  timer: {
    formattedTime: string;
    isWarning: boolean;
    isCritical: boolean;
    remainingSeconds: number;
  };
  /** An open, a hand-in or a recording is in flight. */
  busy: boolean;
  /** A failed save or hand-in, shown above the sheet. */
  alert?: ReactNode;
  uploadRecording: (questionId: string, recording: Blob) => Promise<string>;
  onChange: (answers: ExamAnswerInput[]) => void;
  onSubmit: (answers: ExamAnswerInput[]) => void;
  /** The clock ran out: hand these answers in without asking. Called again on later renders; the sitting sends it once. */
  onExpire: (answers: ExamAnswerInput[]) => void;
  onBusy: (busy: boolean) => void;
  onExit: () => void;
}

/**
 * One section of an attempt handed in section by section, sat on the same
 * screen as every other exam: the exam header with this section's clock, the
 * part tabs, one part per sheet and the question palette. Once the section is
 * handed in the same screen shows what was answered, and the marks of Writing
 * and Speaking answers as they arrive.
 */
export function SectionWorkspace({
  owner,
  attemptId,
  paper,
  section,
  state,
  practice,
  untimed,
  draftAnswers,
  results,
  timer,
  busy,
  alert,
  uploadRecording,
  onChange,
  onSubmit,
  onExpire,
  onBusy,
  onExit,
}: SectionWorkspaceProps) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const sectionLabel = tr(
    SECTION_TYPE_LABELS[state.type].vi,
    SECTION_TYPE_LABELS[state.type].en,
  );

  // The sheet, tabs and palette work on a paper; this one holds only the section.
  const sectionPaper = useMemo(
    () => ({ ...paper, sections: [section] }),
    [paper, section],
  );
  const slots = useMemo(() => answerSlots(sectionPaper), [sectionPaper]);
  const { flatQuestions, questionById, indexByQuestionId } = useMemo(
    () => flattenPaper(sectionPaper),
    [sectionPaper],
  );
  const parts = useMemo(() => partsOf(flatQuestions), [flatQuestions]);

  const handedIn = state.status !== "IN_PROGRESS";
  const timeUp = !untimed && timer.remainingSeconds <= 0;
  const closed = handedIn || timeUp;

  const { currentIndex, arrival, navigate, openPart, focusQuestion } =
    useExamNavigation(indexByQuestionId);
  const [initialAnswers] = useState(() =>
    sanitizeExamAnswers(slots, fromDraftAnswers(draftAnswers)),
  );
  const {
    answers,
    flaggedIds,
    setAnswers,
    handleSelectOption,
    handleChangeText,
    handleToggleFlag,
  } = useExamAnswers({
    questionById,
    isLocked: () => closed,
    focusQuestion,
    initialAnswers,
  });
  const valid = useMemo(
    () => sanitizeExamAnswers(slots, answers),
    [slots, answers],
  );
  const submitted = (): ExamAnswerInput[] => toAnswerInputs(valid);

  // A copy on this device, so a refresh or a dropped connection loses no typing.
  const key = `englow3:section:${owner}:${attemptId}:${section.id}`;
  const [recovery, setRecovery] = useState<ExamAnswers | null>(null);
  const [storageError, setStorageError] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return;
      const saved = JSON.parse(raw);
      const age = Date.now() - saved.at;
      if (
        age >= 0 &&
        age < LOCAL_DRAFT_MAX_AGE_MS &&
        isSubmittedAnswers(saved.answers)
      )
        queueMicrotask(() =>
          setRecovery(
            sanitizeExamAnswers(slots, fromDraftAnswers(saved.answers)),
          ),
        );
    } catch {
      queueMicrotask(() => setStorageError(true));
    }
    // One recovery read for this section; background polling never replaces a local edit.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  // Every edit goes to the server draft (debounced by the sitting) and to the
  // device copy. The answers the sitting opened with are already saved.
  const sent = useRef(answers);
  useEffect(() => {
    if (sent.current === answers) return;
    sent.current = answers;
    const next = toAnswerInputs(sanitizeExamAnswers(slots, answers));
    onChange(next);
    let stored = true;
    try {
      localStorage.setItem(
        key,
        JSON.stringify({ at: Date.now(), answers: next }),
      );
    } catch {
      stored = false;
    }
    // Reported after the write, as the recovery read above reports its own.
    queueMicrotask(() => setStorageError(!stored));
  }, [answers, slots, key, onChange]);

  // Time up: the answers on screen go in, not only the last saved draft. A
  // recording still in flight (busy) is waited for, as the submit button does.
  useEffect(() => {
    if (timeUp && !handedIn && !busy) onExpire(toAnswerInputs(valid));
  }, [timeUp, handedIn, busy, valid, onExpire]);

  const recorded = useCallback(
    (questionId: string, uploadId: string) => {
      if (closed) return;
      setAnswers((previous) => ({
        ...previous,
        [questionId]: { audioUploadId: uploadId },
      }));
    },
    [closed, setAnswers],
  );

  const currentItem =
    flatQuestions[
      Math.min(currentIndex, Math.max(0, flatQuestions.length - 1))
    ];
  const currentPart = currentItem ? section.parts[currentItem.partIndex] : null;
  const currentPartPosition = currentItem
    ? partIndexOf(parts, currentItem.globalIndex)
    : -1;
  const currentPartEntry = parts[currentPartPosition];

  const responseFor = (question: ExamPaperQuestion) => {
    const written = question.questionType === ExamQuestionType.WRITTEN_RESPONSE;
    const spoken = question.questionType === ExamQuestionType.SPOKEN_RESPONSE;
    if (!written && !spoken) return undefined;
    const result = results.find((answer) => answer.questionId === question.id);
    if (handedIn)
      return (
        <ProductiveAnswerResult
          kind={written ? "WRITING" : "SPEAKING"}
          task={written ? writingTaskOf(question) : null}
          result={result}
          maxRawScore={question.maxRawScore}
        />
      );
    if (!spoken) return undefined;
    return (
      <ResponseRecorder
        storageKey={`${key}:${question.id}`}
        limitSeconds={
          currentPart?.orderNo === SPEAKING_LONG_TURN_PART_NO
            ? LONG_TURN_RECORDING_SECONDS
            : SPEAKING_RECORDING_SECONDS
        }
        disabled={closed}
        accepted={recordedUploadId(answers[question.id]) !== null}
        savedAudioUrl={result?.audioUrl ?? null}
        upload={(recording) => uploadRecording(question.id, recording)}
        onUploaded={(uploadId) => recorded(question.id, uploadId)}
        onBusy={onBusy}
      />
    );
  };

  const [confirmOpen, setConfirmOpen] = useState(false);
  const answeredCount = flatQuestions.filter((question) =>
    isExamAnswerPresent(valid[question.questionId]),
  ).length;

  return (
    <Box bg="ink.0" mih="100vh" pb={60}>
      <FocusMode />
      <ExamSittingHeader
        title={paper.title}
        sectionTitle={
          (practice ? tr("Luyện tập · ", "Practice · ") : "") +
          sectionLabel +
          (currentPart ? ` · ${currentPart.title}` : "")
        }
        formattedTime={
          handedIn
            ? tr("Đã nộp", "Handed in")
            : untimed
              ? tr("Không giới hạn", "No time limit")
              : timer.formattedTime
        }
        isWarning={!handedIn && !untimed && timer.isWarning}
        isCritical={!handedIn && !untimed && timer.isCritical}
        answeredCount={answeredCount}
        totalQuestions={flatQuestions.length}
        submitLabel={tr("Nộp phần này", "Submit section")}
        exitLabel={tr("Các phần thi", "All sections")}
        submitDisabled={handedIn || busy}
        onSubmitClick={() => setConfirmOpen(true)}
        onExitClick={onExit}
      />

      <Page width="sitting">
        {alert}
        {recovery && !closed ? (
          <Alert mb="md" color="blue">
            <Text size="sm">
              {tr(
                "Có bản nháp trên thiết bị này. Khôi phục có thể thay thế câu trả lời đã lưu trên máy chủ.",
                "A draft is kept on this device. Restoring it may replace the answers saved on the server.",
              )}
            </Text>
            <Group mt="sm">
              <Button
                size="xs"
                onClick={() => {
                  setAnswers(recovery);
                  setRecovery(null);
                }}
              >
                {tr("Khôi phục nháp", "Restore draft")}
              </Button>
              <Button
                size="xs"
                variant="subtle"
                onClick={() => {
                  setRecovery(null);
                  localStorage.removeItem(key);
                }}
              >
                {tr("Dùng bản máy chủ", "Use server draft")}
              </Button>
            </Group>
          </Alert>
        ) : null}
        {storageError ? (
          <Alert mb="md" color="orange">
            {tr(
              "Chưa lưu được nháp trên thiết bị. Hãy để bài lưu lên máy chủ trước khi rời đi.",
              "The device copy is unavailable. Let the answers reach the server before leaving.",
            )}
          </Alert>
        ) : null}
        {timeUp && !handedIn ? (
          <Alert mb="md" color="blue">
            {tr(
              "Đã hết giờ phần này. Hệ thống đang nộp các câu trả lời đang có.",
              "Time is up for this section. Your answers so far are being handed in.",
            )}
          </Alert>
        ) : null}

        {parts.length > 1 && (
          <Box mb="md">
            <PartTabs
              parts={parts}
              currentKey={currentPartEntry?.key ?? null}
              answers={valid}
              onSelectPart={(part) => openPart(part, "jump")}
            />
          </Box>
        )}
        <Grid gap="lg">
          <Grid.Col span={{ base: 12, md: 8, lg: 9 }}>
            {currentPart && currentPartEntry ? (
              <Box
                component="fieldset"
                disabled={closed}
                style={{ border: 0, padding: 0, margin: 0, minWidth: 0 }}
              >
                <PartSheet
                  key={currentPartEntry.key}
                  section={section}
                  certificateType={paper.certificateType}
                  part={currentPart}
                  answers={answers}
                  flaggedIds={flaggedIds}
                  currentQuestionId={currentItem?.questionId ?? null}
                  onSelectOption={handleSelectOption}
                  onChangeText={handleChangeText}
                  onToggleFlag={handleToggleFlag}
                  responseFor={responseFor}
                  audioOnceForAttempt={
                    !practice && !handedIn ? attemptId : undefined
                  }
                  autoPlayFirstClip={arrival === "advance" && !handedIn}
                  onPrevPart={() =>
                    openPart(parts[currentPartPosition - 1], "jump")
                  }
                  onNextPart={() =>
                    openPart(parts[currentPartPosition + 1], "advance")
                  }
                  hasPrevPart={currentPartPosition > 0}
                  hasNextPart={currentPartPosition < parts.length - 1}
                />
              </Box>
            ) : (
              <Card p="xl" radius="lg">
                <Text c="ink.5" ta="center">
                  {tr(
                    "Phần này chưa có câu hỏi.",
                    "This section has no questions.",
                  )}
                </Text>
              </Card>
            )}
          </Grid.Col>
          <Grid.Col span={{ base: 12, md: 4, lg: 3 }}>
            <QuestionPalette
              questions={flatQuestions}
              parts={parts}
              currentIndex={currentIndex}
              answers={valid}
              flaggedQuestionIds={flaggedIds}
              onSelectQuestion={(index) => {
                const item = flatQuestions[index];
                const questionSet =
                  section.parts[item.partIndex].questionSets[
                    item.questionSetIndex
                  ];
                navigate(
                  index,
                  "jump",
                  questionScrollAnchorId(questionSet, item.questionId),
                );
              }}
            />
          </Grid.Col>
        </Grid>
      </Page>

      <SubmitModal
        opened={confirmOpen && !handedIn}
        totalQuestions={flatQuestions.length}
        answeredCount={answeredCount}
        flaggedCount={flaggedIds.size}
        submitting={busy}
        title={tr(`Nộp phần ${sectionLabel}?`, `Submit ${sectionLabel}?`)}
        explanation={tr(
          "Sau khi nộp, bạn không sửa được đáp án của phần này. Các phần khác không bị ảnh hưởng.",
          "Once handed in, this section's answers are locked. The other sections are not affected.",
        )}
        onClose={() => setConfirmOpen(false)}
        onConfirmSubmit={() => onSubmit(submitted())}
      />
    </Box>
  );
}
