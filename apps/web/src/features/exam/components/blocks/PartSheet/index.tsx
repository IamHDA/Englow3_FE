"use client";

import React, { useMemo } from "react";
import {
  Box,
  Button,
  Card,
  Divider,
  Group,
  Image,
  Paper,
  Stack,
  Text,
} from "@mantine/core";
import { ArrowLeft, ArrowRight, Headphones, Volume2 } from "lucide-react";

import { useLanguage } from "@/shared/hooks/useLanguage";
import type { ExamPaper } from "../../../types";
import {
  questionNumberLabel,
  typedAnswerText,
  type ExamAnswers,
} from "../../../examAnswers";
import {
  PART_SHEET_ANCHOR_ID,
  questionSetAnchorId,
} from "../../../constants/examSitting";
import { hasSetMaterial } from "../../../examParts";
import { QuestionCard } from "../QuestionCard";
import { GapText } from "../../parts/GapText";
import { StimulusAudio } from "./StimulusAudio";
import { AnswerPause } from "./AnswerPause";
import { listeningClips } from "../../../listeningSequence";
import { useListeningSequence } from "../../../hooks/useListeningSequence";
import classes from "./PartSheet.module.css";

type Section = ExamPaper["sections"][number];
type Part = Section["parts"][number];
type Question = Part["questionSets"][number]["questions"][number];

export interface PartSheetProps {
  section: Section;
  certificateType?: string | null;
  part: Part;
  answers: ExamAnswers;
  flaggedIds: ReadonlySet<string>;
  /** The question the learner is on, or null before they touch one. */
  currentQuestionId: string | null;
  /** Stable across renders (the sitting's useCallback): each question is
   *  memoised, and a new function would render all of them on every keystroke. */
  onSelectOption: (questionId: string, optionId: string) => void;
  onChangeText: (questionId: string, text: string) => void;
  onToggleFlag: (questionId: string) => void;
  /**
   * What replaces a question's own answer control, if anything: the recorder
   * of a spoken question, or the marked answer of a handed-in one.
   */
  responseFor?: (question: Question) => React.ReactNode;
  /**
   * A real test: each clip is heard once. The attempt id is where what was
   * heard is remembered; left out, it is practice and the players are ordinary.
   */
  audioOnceForAttempt?: string;
  /**
   * The learner went on to this part (Next part, or the start of the test)
   * rather than jumping to it: its first clip starts by itself. Read when the
   * sheet is mounted - the parent mounts one sheet per part.
   */
  autoPlayFirstClip: boolean;
  onPrevPart: () => void;
  onNextPart: () => void;
  hasPrevPart: boolean;
  hasNextPart: boolean;
}

/**
 * A whole part on one page, as the computer-based test shows it: the part's
 * instructions and what it is about (a passage, a recording, a picture), then
 * each question set - a set with material of its own is one block, the
 * material on top and its questions under it.
 *
 * Clips play in order, with TOEIC answer time after each complete question set.
 * The first starts by itself only when the learner went on to this part, so
 * looking at a part ahead of time does not use up a clip heard once.
 */
export function PartSheet({
  section,
  certificateType,
  part,
  answers,
  flaggedIds,
  currentQuestionId,
  onSelectOption,
  onChangeText,
  onToggleFlag,
  responseFor,
  audioOnceForAttempt,
  autoPlayFirstClip,
  onPrevPart,
  onNextPart,
  hasPrevPart,
  hasNextPart,
}: PartSheetProps) {
  const { t, isVi } = useLanguage();
  const isListening = section.sectionType.toUpperCase().includes("LISTEN");

  const clips = useMemo(
    () => listeningClips(part, certificateType, section.sectionType),
    [part, certificateType, section.sectionType],
  );
  const sequence = useListeningSequence(clips, autoPlayFirstClip);
  const audioFor = (clipId: string, src: string) => (
    <StimulusAudio
      src={src}
      audioId={clipId}
      label={t.exam.audioStimulus}
      onceForAttempt={audioOnceForAttempt}
      autoPlay={sequence.autoClip === clipId}
      onPlay={() => sequence.onClipStarted(clipId)}
      onEnded={() => sequence.onClipEnded(clipId)}
      preload={sequence.answerPause?.nextId === clipId ? "auto" : "none"}
    />
  );

  return (
    <Card
      id={PART_SHEET_ANCHOR_ID}
      radius="lg"
      p={{ base: "md", md: "xl" }}
      withBorder
      className={classes.sheetRoot}
    >
      <Stack gap="lg">
        <Box p="sm" className={classes.partHeader}>
          <Group justify="space-between" align="center" mb={4}>
            <Text fw={700} size="sm" c="navy.9">
              {part.title}
            </Text>
            {isListening && (
              <Group gap={4}>
                <Headphones size={14} color="var(--mantine-color-navy-9)" />
                <Text size="xs" fw={600} c="navy.9">
                  {t.exam.listeningSection}
                </Text>
              </Group>
            )}
          </Group>
          {part.instruction && (
            <Text size="xs" c="ink.6" style={{ fontStyle: "italic" }}>
              {part.instruction}
            </Text>
          )}
        </Box>

        {(part.content || part.audioUrl || part.imageUrl) && (
          <Card withBorder>
            <Stack>
              {part.content && (
                <Text style={{ whiteSpace: "pre-wrap" }}>{part.content}</Text>
              )}
              {part.audioUrl && audioFor(`part-${part.id}`, part.audioUrl)}
              {part.imageUrl && (
                <Image
                  src={part.imageUrl}
                  alt={isVi ? "Ảnh trong phần thi" : "Part stimulus"}
                  fit="contain"
                  mah={360}
                />
              )}
            </Stack>
          </Card>
        )}

        {part.questionSets.map((questionSet) => {
          const questions = questionSet.questions.map((question) => (
            <QuestionCard
              key={question.id}
              questionSet={questionSet}
              question={question}
              answer={answers[question.id]}
              isFlagged={flaggedIds.has(question.id)}
              isCurrent={question.id === currentQuestionId}
              onSelectOption={onSelectOption}
              onChangeText={onChangeText}
              onToggleFlag={onToggleFlag}
              response={responseFor?.(question)}
            />
          ));
          if (!hasSetMaterial(questionSet)) {
            return (
              <Stack key={questionSet.id} gap="md">
                {questions}
              </Stack>
            );
          }
          // The material and the questions it is for, in one block: a picture
          // is never read as belonging to the question printed above it.
          return (
            <Paper
              key={questionSet.id}
              id={questionSetAnchorId(questionSet.id)}
              p={{ base: "sm", md: "md" }}
              radius="md"
              className={classes.setBlock}
            >
              <Stack gap="md">
                <Box>
                  {/* Which questions this material is for - "Câu 32–34" - so a
                      recording shared by a set is never read as one question's. A set
                      of one question already says so on the question itself. */}
                  {questionSet.questions.length > 1 && (
                    <Text size="xs" fw={700} c="ink.6" mb={4}>
                      {t.exam.questionsRange.replace(
                        "{range}",
                        questionNumberLabel({
                          numberFrom: questionSet.questions[0].numberFrom,
                          numberTo: questionSet.questions.at(-1)!.numberTo,
                        }),
                      )}
                    </Text>
                  )}
                  {questionSet.title && (
                    <Text fw={700} size="sm" c="navy.9" mb={4}>
                      {questionSet.title}
                    </Text>
                  )}
                  {questionSet.instruction && (
                    <Text
                      size="xs"
                      c="ink.5"
                      mb="xs"
                      style={{ fontStyle: "italic" }}
                    >
                      {questionSet.instruction}
                    </Text>
                  )}
                  {questionSet.content && (
                    <GapText
                      content={questionSet.content}
                      questions={questionSet.questions ?? []}
                      typedAnswers={Object.fromEntries(
                        questionSet.questions.map((question) => [
                          question.id,
                          typedAnswerText(answers[question.id]),
                        ]),
                      )}
                      currentQuestionId={currentQuestionId ?? ""}
                    />
                  )}
                  {questionSet.imageUrl && (
                    <Image
                      src={questionSet.imageUrl}
                      alt={isVi ? "Ảnh trong nhóm câu" : "Question stimulus"}
                      fit="contain"
                      mah={360}
                      radius="sm"
                    />
                  )}
                  {/* URL đã được backend ký sẵn và tự hết hạn, phát thẳng được. */}
                  {questionSet.audioUrl && (
                    <Box mt="xs" p="xs" className={classes.audioWidget}>
                      <Group gap="xs" mb={6}>
                        <Volume2
                          size={18}
                          color="var(--mantine-color-navy-9)"
                        />
                        <Text size="xs" fw={600} c="navy.9">
                          {t.exam.audioStimulus}
                        </Text>
                      </Group>
                      {audioFor(`set-${questionSet.id}`, questionSet.audioUrl)}
                      {sequence.answerPause?.clipId ===
                        `set-${questionSet.id}` && (
                        <AnswerPause
                          expiresAt={sequence.answerPause.expiresAt}
                          last={sequence.answerPause.nextId === null}
                        />
                      )}
                    </Box>
                  )}
                </Box>
                {questions}
              </Stack>
            </Paper>
          );
        })}

        <Divider color="gray.2" />

        <Group justify="space-between">
          <Button
            variant="default"
            radius="xl"
            size="sm"
            leftSection={<ArrowLeft size={16} />}
            onClick={onPrevPart}
            disabled={!hasPrevPart}
          >
            {t.exam.prevPart}
          </Button>
          <Button
            radius="xl"
            size="sm"
            rightSection={<ArrowRight size={16} />}
            onClick={onNextPart}
            disabled={!hasNextPart}
            className={classes.nextBtn}
          >
            {t.exam.nextPart}
          </Button>
        </Group>
      </Stack>
    </Card>
  );
}
