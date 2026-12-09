"use client";
import { normalizeExam } from "../../examDocument";
export { normalizeExam } from "../../examDocument";
import {
  Accordion,
  Alert,
  Button,
  Card,
  Group,
  MultiSelect,
  NumberInput,
  Select,
  Stack,
  Text,
  Textarea,
  TextInput,
} from "@mantine/core";
import {
  ExamDifficultyLevel,
  ExamQuestionType,
  ExamSectionType,
  ExamTaskType,
  enumValue,
  type CertificateType,
  type ExamPartDraft,
  type ExamQuestionDraft,
  type ExamSectionDraft,
  type ExamSetDraft,
} from "@englow3/api";
import { useState } from "react";
import { useConfirm } from "@/shared/hooks/useConfirm";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { OptionsEditor } from "./AuthoringFields";
import { AuthoringMedia } from "./AuthoringMedia";
import { AcceptedAnswersEditor } from "./AcceptedAnswersEditor";
import { SetOptionsEditor } from "./SetOptionsEditor";
import {
  defaultTaskType,
  ExamQuestionKind,
  hasOwnOptions,
  isProductiveQuestionType,
  RESPONSE_TASK_LABELS,
  TASK_TYPES_BY_QUESTION_TYPE,
  taskTypeFits,
} from "../../constants/examQuestionTypes";
import { DEFAULT_SECTION_SECONDS } from "../../constants/examSubmissionWindow";
const blankSet = (): ExamSetDraft => ({
  title: "",
  content: "",
  instruction: "",
  orderNo: 1,
  questions: [],
});
const blankPart = (): ExamPartDraft => ({
  title: "",
  content: "",
  instruction: "",
  orderNo: 1,
  questionSets: [blankSet()],
});
const blankOptions = (): ExamQuestionDraft["options"] => [
  { content: "", correct: false, orderNo: 1 },
  { content: "", correct: false, orderNo: 2 },
];
const blankQuestion = (skill: ExamSectionType): ExamQuestionDraft => ({
  content: "",
  questionType:
    skill === "WRITING"
      ? "WRITTEN_RESPONSE"
      : skill === "SPEAKING"
        ? "SPOKEN_RESPONSE"
        : "SINGLE_CHOICE",
  // The backend refuses a written or spoken question saved without one.
  taskType: defaultTaskType(
    skill === "WRITING"
      ? "WRITTEN_RESPONSE"
      : skill === "SPEAKING"
        ? "SPOKEN_RESPONSE"
        : "",
  ),
  difficultyLevel: "MEDIUM",
  skillType: skill,
  orderNo: 1,
  maxRawScore: ["WRITING", "SPEAKING"].includes(skill) ? 9 : 1,
  explanation: "",
  options: ["WRITING", "SPEAKING"].includes(skill) ? [] : blankOptions(),
});

/**
 * Switch how a question is answered, dropping what the new type cannot hold -
 * the backend refuses options on a gap or a matching question, and accepted
 * spellings or list labels on anything else.
 */
export function changeQuestionType(
  question: ExamQuestionDraft,
  questionType: ExamQuestionType,
): ExamQuestionDraft {
  const own = hasOwnOptions(questionType);
  return {
    ...question,
    questionType,
    rubricNotes: ["WRITTEN_RESPONSE", "SPOKEN_RESPONSE"].includes(questionType)
      ? question.rubricNotes
      : null,
    sampleAnswer: ["WRITTEN_RESPONSE", "SPOKEN_RESPONSE"].includes(questionType)
      ? question.sampleAnswer
      : null,
    minimumWords:
      questionType === "WRITTEN_RESPONSE" ? question.minimumWords : null,
    // Kept while it still fits the new type (Task 2 stays Task 2); otherwise
    // the new type's first one, since a productive question must carry one.
    taskType: taskTypeFits(questionType, question.taskType)
      ? question.taskType
      : defaultTaskType(questionType),
    options: own
      ? question.options.length
        ? question.options
        : blankOptions()
      : [],
    acceptedAnswers:
      questionType === ExamQuestionKind.TEXT_ENTRY
        ? question.acceptedAnswers?.length
          ? question.acceptedAnswers
          : [{ text: "", caseSensitive: false, orderNo: 1 }]
        : [],
    matchingLabels:
      questionType === ExamQuestionKind.MATCHING
        ? (question.matchingLabels ?? [])
        : [],
  };
}
/** The skills a paper's next section is taken from, first one it does not have yet. */
const NEW_SECTION_ORDER: ExamSectionType[] = [
  "READING",
  "LISTENING",
  "WRITING",
  "SPEAKING",
];
/** Sections answered by writing or recording, without an objective answer key. */
function isProductive(sectionType: string): boolean {
  return sectionType === "WRITING" || sectionType === "SPEAKING";
}

/** Validation errors that belong to a section itself rather than to a part in it. */
export function sectionErrorCount(
  errors: Record<string, string>,
  sectionIndex: number,
): number {
  const prefix = `content.sections[${sectionIndex}]`;
  return Object.keys(errors).filter(
    (field) =>
      field.startsWith(`${prefix}.`) && !field.startsWith(`${prefix}.parts[`),
  ).length;
}

/** The accordion value of a part: its section and position. */
export function partKey(sectionIndex: number, partIndex: number): string {
  return `${sectionIndex}:${partIndex}`;
}

/**
 * The parts holding a validation error, by key. They are kept open whatever
 * the author chose, so an error is never folded away out of sight.
 */
export function partsWithErrors(errors: Record<string, string>): string[] {
  const keys = new Set<string>();
  for (const field of Object.keys(errors)) {
    const match = /^content\.sections\[(\d+)\]\.parts\[(\d+)\]/.exec(field);
    if (match) keys.add(partKey(Number(match[1]), Number(match[2])));
  }
  return [...keys];
}

/** How many questions a part holds, for its folded header. */
export function questionCount(part: ExamPartDraft): number {
  return part.questionSets.reduce((sum, set) => sum + set.questions.length, 0);
}

export function ExamTreeEditor({
  sections,
  change,
  id,
  errors,
  disabled,
  media,
  onMediaBusy,
  certificateType,
}: {
  sections: ExamSectionDraft[];
  change: (s: ExamSectionDraft[]) => void;
  id?: string;
  errors: Record<string, string>;
  disabled?: boolean;
  media?: Record<string, string>;
  onMediaBusy?: (active: boolean) => void;
  certificateType?: CertificateType | null;
}) {
  const { isVi } = useLanguage();
  const t = (vi: string, en: string) => (isVi ? vi : en);
  // Parts start folded: a long paper is a list of part headers, and the author
  // opens the one they work on. A new part opens itself; a part with an error
  // stays open.
  const [openParts, setOpenParts] = useState<string[]>([]);
  const errorParts = partsWithErrors(errors);
  const openPart = (key: string) =>
    setOpenParts((open) => (open.includes(key) ? open : [...open, key]));
  /** After part `pi` of section `si` is removed, the later ones move up one. */
  const forgetPart = (si: number, pi: number) =>
    setOpenParts((open) =>
      open.flatMap((key) => {
        const [s, p] = key.split(":").map(Number);
        if (s !== si || p < pi) return [key];
        return p === pi ? [] : [partKey(s, p - 1)];
      }),
    );
  function mutate(run: (s: ExamSectionDraft[]) => void) {
    const next = structuredClone(sections);
    run(next);
    change(normalizeExam(next, certificateType));
  }
  const { confirm, confirmModal } = useConfirm();
  async function changeSkill(index: number, skill: ExamSectionType) {
    const old = sections[index];
    if (old.sectionType === skill) return;
    const converts = isProductive(old.sectionType) || isProductive(skill);
    if (
      converts &&
      old.parts.some((p) => p.questionSets.some((g) => g.questions.length)) &&
      !(await confirm({
        title: t("Đổi kỹ năng?", "Change section skill?"),
        body: t(
          "Các dạng trả lời và đáp án trong phần này sẽ được đổi theo kỹ năng mới. Nội dung câu hỏi được giữ lại.",
          "Answer types and keys in this section will change to fit the new skill. Question text is retained.",
        ),
        confirmLabel: t("Đổi kỹ năng", "Change skill"),
        danger: true,
      }))
    )
      return;
    mutate((a) => {
      const section = a[index];
      section.sectionType = skill;
      section.scoredByCriteria = isProductive(skill);
      // A Writing/Speaking section must have a clock of its own; Listening and
      // Reading keep whatever the author chose, and drop a leftover productive one.
      if (isProductive(skill))
        section.timeLimitSeconds = DEFAULT_SECTION_SECONDS[skill];
      else if (isProductive(old.sectionType)) section.timeLimitSeconds = null;
      for (const part of section.parts)
        for (const group of part.questionSets)
          for (const q of group.questions) {
            q.skillType = skill;
            if (converts)
              Object.assign(
                q,
                changeQuestionType(
                  q,
                  skill === "WRITING"
                    ? "WRITTEN_RESPONSE"
                    : skill === "SPEAKING"
                      ? "SPOKEN_RESPONSE"
                      : "SINGLE_CHOICE",
                ),
                { minimumWords: null },
              );
          }
    });
  }
  /** Asks before taking out a section, part, set or question with what it holds. */
  const confirmRemoval = (what: string) =>
    confirm({
      title: t(`Xóa ${what}?`, `Remove this ${what}?`),
      body: t(
        `${what.charAt(0).toUpperCase()}${what.slice(1)} và toàn bộ nội dung bên trong sẽ bị xóa khỏi bản nháp. Chưa lưu thì vẫn có thể tải lại bản đã lưu.`,
        `It and everything in it are removed from the draft. Until you save, the saved version can still be reloaded.`,
      ),
      confirmLabel: t("Xóa", "Remove"),
      danger: true,
    });
  const remove = async (
    run: (s: ExamSectionDraft[]) => void,
    what: string = t("mục này", "item"),
  ) => {
    if (await confirmRemoval(what)) mutate(run);
  };
  return (
    <Stack>
      {confirmModal}
      <Text c="dimmed">
        {t(
          "Điểm tối đa được tính từ điểm của từng câu. Lưu nháp rồi xem trước trước khi gửi duyệt.",
          "Maximum scores are calculated from question points. Save and preview before sending for review.",
        )}
      </Text>
      <Accordion multiple>
        {sections.map((s, si) => (
          <Accordion.Item key={si} value={String(si)}>
            <Accordion.Control>
              {si + 1}. {s.sectionType} · {s.parts.length} {t("phần", "parts")}{" "}
              · {s.maxRawScore} {t("điểm", "points")}
              {sectionErrorCount(errors, si) > 0 && (
                <Text c="red" size="sm" span>
                  {" "}
                  · {t("cần sửa", "needs attention")}
                </Text>
              )}
            </Accordion.Control>
            <Accordion.Panel>
              <Stack>
                <Group grow>
                  <Select
                    label={t("Kỹ năng", "Skill")}
                    data={["LISTENING", "READING", "WRITING", "SPEAKING"].map(
                      (value) => ({
                        value,
                        label: value,
                        disabled: sections.some(
                          (other, i) => i !== si && other.sectionType === value,
                        ),
                      }),
                    )}
                    value={s.sectionType}
                    disabled={disabled}
                    allowDeselect={false}
                    error={errors[`content.sections[${si}].sectionType`]}
                    onChange={(v) => {
                      const skill = enumValue(ExamSectionType, v);
                      if (skill) void changeSkill(si, skill);
                    }}
                  />
                  <NumberInput
                    label={
                      isProductive(s.sectionType)
                        ? t("Thời gian riêng (giây)", "Section time (seconds)")
                        : t(
                            "Thời gian riêng (giây, tùy chọn)",
                            "Section time (seconds, optional)",
                          )
                    }
                    description={
                      isProductive(s.sectionType)
                        ? t(
                            "Bắt buộc với Writing/Speaking. IELTS thi thử: Writing 3600, Speaking 660-840.",
                            "Required for Writing/Speaking. IELTS mock: Writing 3600, Speaking 660-840.",
                          )
                        : undefined
                    }
                    required={isProductive(s.sectionType)}
                    value={s.timeLimitSeconds ?? ""}
                    min={1}
                    allowDecimal={false}
                    disabled={disabled}
                    error={errors[`content.sections[${si}].timeLimitSeconds`]}
                    onChange={(v) =>
                      mutate((a) => {
                        a[si].timeLimitSeconds = v === "" ? null : Number(v);
                      })
                    }
                  />
                </Group>
                {errors[`content.sections[${si}].taskTypes`] && (
                  <Alert color="red" variant="light">
                    {errors[`content.sections[${si}].taskTypes`]}
                  </Alert>
                )}
                <Accordion
                  multiple
                  variant="separated"
                  value={[
                    ...new Set([
                      ...openParts.filter((key) => key.startsWith(`${si}:`)),
                      ...errorParts.filter((key) => key.startsWith(`${si}:`)),
                    ]),
                  ]}
                  onChange={(value) =>
                    setOpenParts((open) => [
                      ...open.filter((key) => !key.startsWith(`${si}:`)),
                      ...value,
                    ])
                  }
                >
                  {s.parts.map((p, pi) => (
                    <Accordion.Item key={pi} value={partKey(si, pi)}>
                      <Accordion.Control>
                        <Text fw={600} span>
                          {t("Phần", "Part")} {p.orderNo}
                          {p.title ? ` · ${p.title}` : ""}
                        </Text>
                        <Text c="dimmed" size="sm" span>
                          {" "}
                          · {questionCount(p)} {t("câu", "questions")}
                        </Text>
                      </Accordion.Control>
                      <Accordion.Panel>
                        <Stack>
                          <Group justify="flex-end">
                            <Button
                              color="red"
                              variant="subtle"
                              disabled={disabled}
                              onClick={async () => {
                                if (
                                  !(await confirmRemoval(t("phần này", "part")))
                                )
                                  return;
                                mutate((a) => {
                                  a[si].parts.splice(pi, 1);
                                });
                                forgetPart(si, pi);
                              }}
                            >
                              {t("Xóa phần", "Remove part")}
                            </Button>
                          </Group>
                          <TextInput
                            label={t("Tên phần", "Part title")}
                            required
                            value={p.title}
                            disabled={disabled}
                            error={
                              errors[
                                `content.sections[${si}].parts[${pi}].title`
                              ]
                            }
                            onChange={(e) => {
                              const v = e.currentTarget.value;
                              mutate((a) => {
                                a[si].parts[pi].title = v;
                              });
                            }}
                          />
                          <Textarea
                            label={t("Hướng dẫn", "Instructions")}
                            value={p.instruction ?? ""}
                            disabled={disabled}
                            onChange={(e) => {
                              const v = e.currentTarget.value;
                              mutate((a) => {
                                a[si].parts[pi].instruction = v;
                              });
                            }}
                          />
                          <Textarea
                            label={t(
                              "Bài đọc / nội dung chung",
                              "Passage / shared content",
                            )}
                            autosize
                            minRows={3}
                            value={p.content ?? ""}
                            disabled={disabled}
                            onChange={(e) => {
                              const v = e.currentTarget.value;
                              mutate((a) => {
                                a[si].parts[pi].content = v;
                              });
                            }}
                          />
                          <Group grow>
                            <AuthoringMedia
                              onBusyChange={onMediaBusy}
                              kind="EXAM"
                              id={id}
                              url={
                                p.audioUrl ?? media?.[p.audioObjectKey ?? ""]
                              }
                              disabled={disabled}
                              onUploaded={(key, url) =>
                                mutate((a) => {
                                  a[si].parts[pi].audioObjectKey = key;
                                  a[si].parts[pi].audioUrl = url;
                                })
                              }
                            />
                            <AuthoringMedia
                              onBusyChange={onMediaBusy}
                              kind="EXAM"
                              id={id}
                              image
                              url={
                                p.imageUrl ?? media?.[p.imageObjectKey ?? ""]
                              }
                              disabled={disabled}
                              onUploaded={(key, url) =>
                                mutate((a) => {
                                  a[si].parts[pi].imageObjectKey = key;
                                  a[si].parts[pi].imageUrl = url;
                                })
                              }
                            />
                          </Group>
                          {p.questionSets.map((set, qi) => (
                            <Card
                              key={qi}
                              withBorder
                              bg="var(--mantine-color-gray-0)"
                            >
                              <Stack>
                                <Group justify="space-between">
                                  <Text fw={600}>
                                    {t("Nhóm câu", "Question group")} {qi + 1}
                                  </Text>
                                  <Button
                                    variant="subtle"
                                    color="red"
                                    disabled={disabled}
                                    onClick={() =>
                                      void remove(
                                        (a) =>
                                          a[si].parts[pi].questionSets.splice(
                                            qi,
                                            1,
                                          ),
                                        t("nhóm câu hỏi này", "question group"),
                                      )
                                    }
                                  >
                                    {t("Xóa nhóm", "Remove group")}
                                  </Button>
                                </Group>
                                <TextInput
                                  label={t("Tên nhóm", "Group title")}
                                  value={set.title ?? ""}
                                  disabled={disabled}
                                  onChange={(e) => {
                                    const v = e.currentTarget.value;
                                    mutate((a) => {
                                      a[si].parts[pi].questionSets[qi].title =
                                        v;
                                    });
                                  }}
                                />
                                <Textarea
                                  label={t(
                                    "Hướng dẫn nhóm",
                                    "Group instructions",
                                  )}
                                  value={set.instruction ?? ""}
                                  disabled={disabled}
                                  onChange={(e) => {
                                    const v = e.currentTarget.value;
                                    mutate((a) => {
                                      a[si].parts[pi].questionSets[
                                        qi
                                      ].instruction = v;
                                    });
                                  }}
                                />
                                <Textarea
                                  label={t("Nội dung nhóm", "Group passage")}
                                  description={t(
                                    "Câu điền từ: đặt ô trống bằng {{n}}, n là số thứ tự của câu trong nhóm (vd. {{1}}, {{2}}).",
                                    "Gap-fill: mark each gap as {{n}}, n being the question's position in this group (e.g. {{1}}, {{2}}).",
                                  )}
                                  value={set.content ?? ""}
                                  disabled={disabled}
                                  onChange={(e) => {
                                    const v = e.currentTarget.value;
                                    mutate((a) => {
                                      a[si].parts[pi].questionSets[qi].content =
                                        v;
                                    });
                                  }}
                                />
                                <Group grow>
                                  <AuthoringMedia
                                    onBusyChange={onMediaBusy}
                                    kind="EXAM"
                                    id={id}
                                    disabled={disabled}
                                    url={
                                      set.audioUrl ??
                                      media?.[set.audioObjectKey ?? ""]
                                    }
                                    onUploaded={(key, url) =>
                                      mutate((a) => {
                                        a[si].parts[pi].questionSets[
                                          qi
                                        ].audioObjectKey = key;
                                        a[si].parts[pi].questionSets[
                                          qi
                                        ].audioUrl = url;
                                      })
                                    }
                                  />
                                  <AuthoringMedia
                                    onBusyChange={onMediaBusy}
                                    kind="EXAM"
                                    id={id}
                                    image
                                    disabled={disabled}
                                    url={
                                      set.imageUrl ??
                                      media?.[set.imageObjectKey ?? ""]
                                    }
                                    onUploaded={(key, url) =>
                                      mutate((a) => {
                                        a[si].parts[pi].questionSets[
                                          qi
                                        ].imageObjectKey = key;
                                        a[si].parts[pi].questionSets[
                                          qi
                                        ].imageUrl = url;
                                      })
                                    }
                                  />
                                </Group>
                                <SetOptionsEditor
                                  entries={set.setOptions ?? []}
                                  disabled={disabled}
                                  error={
                                    errors[
                                      `content.sections[${si}].parts[${pi}].questionSets[${qi}].setOptions`
                                    ]
                                  }
                                  change={(entries) =>
                                    mutate((a) => {
                                      a[si].parts[pi].questionSets[
                                        qi
                                      ].setOptions = entries;
                                    })
                                  }
                                />
                                {set.questions.map((q, ji) => {
                                  const prefix = `content.sections[${si}].parts[${pi}].questionSets[${qi}].questions[${ji}]`;
                                  const update = (v: ExamQuestionDraft) =>
                                    mutate((a) => {
                                      a[si].parts[pi].questionSets[
                                        qi
                                      ].questions[ji] = v;
                                    });
                                  return (
                                    <Card key={ji} withBorder>
                                      <Stack>
                                        <Group justify="space-between">
                                          <Text fw={600}>
                                            {t("Câu", "Question")} {q.orderNo}
                                          </Text>
                                          <Button
                                            color="red"
                                            variant="subtle"
                                            disabled={disabled}
                                            onClick={() =>
                                              void remove(
                                                (a) =>
                                                  a[si].parts[pi].questionSets[
                                                    qi
                                                  ].questions.splice(ji, 1),
                                                t("câu hỏi này", "question"),
                                              )
                                            }
                                          >
                                            {t("Xóa câu", "Remove question")}
                                          </Button>
                                        </Group>
                                        <Textarea
                                          label={t(
                                            "Nội dung câu hỏi",
                                            "Question",
                                          )}
                                          required
                                          value={q.content}
                                          disabled={disabled}
                                          error={errors[`${prefix}.content`]}
                                          onChange={(e) =>
                                            update({
                                              ...q,
                                              content: e.currentTarget.value,
                                            })
                                          }
                                        />
                                        <Group grow>
                                          <Select
                                            label={t(
                                              "Dạng đáp án",
                                              "Answer type",
                                            )}
                                            data={[
                                              {
                                                value:
                                                  ExamQuestionKind.WRITTEN_RESPONSE,
                                                label: t(
                                                  "Bài viết tự luận",
                                                  "Written response",
                                                ),
                                              },
                                              {
                                                value:
                                                  ExamQuestionKind.SPOKEN_RESPONSE,
                                                label: t(
                                                  "Trả lời bằng ghi âm",
                                                  "Spoken response",
                                                ),
                                              },
                                              {
                                                value:
                                                  ExamQuestionKind.SINGLE_CHOICE,
                                                label: t(
                                                  "Một đáp án đúng",
                                                  "One correct answer",
                                                ),
                                              },
                                              {
                                                value:
                                                  ExamQuestionKind.MULTIPLE_CHOICE,
                                                label: t(
                                                  "Nhiều đáp án đúng",
                                                  "Multiple correct answers",
                                                ),
                                              },
                                              {
                                                value:
                                                  ExamQuestionKind.TEXT_ENTRY,
                                                label: t(
                                                  "Điền từ",
                                                  "Gap fill (typed)",
                                                ),
                                              },
                                              {
                                                value:
                                                  ExamQuestionKind.MATCHING,
                                                label: t(
                                                  "Ghép với danh sách của nhóm",
                                                  "Match from the group's list",
                                                ),
                                              },
                                            ].filter((option) =>
                                              s.sectionType === "WRITING"
                                                ? option.value ===
                                                  ExamQuestionKind.WRITTEN_RESPONSE
                                                : s.sectionType === "SPEAKING"
                                                  ? option.value ===
                                                    ExamQuestionKind.SPOKEN_RESPONSE
                                                  : ![
                                                      "WRITTEN_RESPONSE",
                                                      "SPOKEN_RESPONSE",
                                                    ].includes(option.value),
                                            )}
                                            allowDeselect={false}
                                            value={q.questionType}
                                            disabled={disabled}
                                            onChange={(v) =>
                                              update(
                                                changeQuestionType(
                                                  q,
                                                  enumValue(
                                                    ExamQuestionType,
                                                    v,
                                                  ) ??
                                                    ExamQuestionKind.SINGLE_CHOICE,
                                                ),
                                              )
                                            }
                                          />
                                          <Select
                                            label={t("Độ khó", "Difficulty")}
                                            data={["EASY", "MEDIUM", "HARD"]}
                                            allowDeselect={false}
                                            value={q.difficultyLevel}
                                            disabled={disabled}
                                            onChange={(v) =>
                                              update({
                                                ...q,
                                                difficultyLevel:
                                                  enumValue(
                                                    ExamDifficultyLevel,
                                                    v,
                                                  ) ?? "MEDIUM",
                                              })
                                            }
                                          />
                                          <NumberInput
                                            label={t(
                                              "Điểm câu",
                                              "Question points",
                                            )}
                                            min={0.01}
                                            max={999999.99}
                                            decimalScale={2}
                                            step={0.5}
                                            error={
                                              errors[`${prefix}.maxRawScore`]
                                            }
                                            value={q.maxRawScore}
                                            disabled={disabled}
                                            onChange={(v) =>
                                              update({
                                                ...q,
                                                maxRawScore: Number(v),
                                              })
                                            }
                                          />
                                        </Group>
                                        <Group grow>
                                          <Select
                                            label={t(
                                              "Kỹ năng câu hỏi",
                                              "Question skill",
                                            )}
                                            data={[
                                              "LISTENING",
                                              "READING",
                                              "WRITING",
                                              "SPEAKING",
                                            ]}
                                            allowDeselect={false}
                                            value={q.skillType}
                                            disabled={disabled}
                                            onChange={(v) =>
                                              update({
                                                ...q,
                                                skillType:
                                                  enumValue(
                                                    ExamSectionType,
                                                    v,
                                                  ) ?? s.sectionType,
                                              })
                                            }
                                          />
                                          <TextInput
                                            label={t(
                                              "Nhóm kiến thức (tùy chọn)",
                                              "Category (optional)",
                                            )}
                                            value={q.questionCategory ?? ""}
                                            disabled={disabled}
                                            onChange={(e) =>
                                              update({
                                                ...q,
                                                questionCategory:
                                                  e.currentTarget.value,
                                              })
                                            }
                                          />
                                        </Group>
                                        {isProductiveQuestionType(
                                          q.questionType,
                                        ) && (
                                          <Stack gap="sm">
                                            <Select
                                              label={t("Loại bài", "Task type")}
                                              description={t(
                                                "Bắt buộc: người chấm dựa vào đây để biết bài đang được chấm theo tiêu chí nào.",
                                                "Required: tells the grader which task this answer is marked as.",
                                              )}
                                              required
                                              allowDeselect={false}
                                              data={(
                                                TASK_TYPES_BY_QUESTION_TYPE[
                                                  q.questionType
                                                ] ?? []
                                              ).map((value) => ({
                                                value,
                                                label:
                                                  RESPONSE_TASK_LABELS[value][
                                                    isVi ? 0 : 1
                                                  ],
                                              }))}
                                              value={q.taskType ?? null}
                                              disabled={disabled}
                                              error={
                                                errors[`${prefix}.taskType`]
                                              }
                                              onChange={(v) =>
                                                update({
                                                  ...q,
                                                  taskType:
                                                    enumValue(
                                                      ExamTaskType,
                                                      v,
                                                    ) ?? null,
                                                })
                                              }
                                            />
                                            <Textarea
                                              label={t(
                                                "Hướng dẫn chấm (chỉ người chấm thấy)",
                                                "Rubric notes (graders only)",
                                              )}
                                              value={q.rubricNotes ?? ""}
                                              disabled={disabled}
                                              onChange={(e) =>
                                                update({
                                                  ...q,
                                                  rubricNotes:
                                                    e.currentTarget.value,
                                                })
                                              }
                                              autosize
                                              minRows={2}
                                            />
                                            <Textarea
                                              label={t(
                                                "Bài mẫu (chỉ người chấm thấy)",
                                                "Sample answer (graders only)",
                                              )}
                                              value={q.sampleAnswer ?? ""}
                                              disabled={disabled}
                                              onChange={(e) =>
                                                update({
                                                  ...q,
                                                  sampleAnswer:
                                                    e.currentTarget.value,
                                                })
                                              }
                                              autosize
                                              minRows={2}
                                            />
                                            {q.questionType ===
                                              "WRITTEN_RESPONSE" && (
                                              <NumberInput
                                                label={t(
                                                  "Số từ tối thiểu (tùy chọn)",
                                                  "Minimum words (optional)",
                                                )}
                                                min={1}
                                                max={1000}
                                                allowDecimal={false}
                                                value={q.minimumWords ?? ""}
                                                disabled={disabled}
                                                error={
                                                  errors[
                                                    `${prefix}.minimumWords`
                                                  ]
                                                }
                                                onChange={(v) =>
                                                  update({
                                                    ...q,
                                                    minimumWords:
                                                      v === ""
                                                        ? null
                                                        : Number(v),
                                                  })
                                                }
                                              />
                                            )}
                                          </Stack>
                                        )}
                                        {q.questionType ===
                                          ExamQuestionKind.TEXT_ENTRY && (
                                          <AcceptedAnswersEditor
                                            answers={q.acceptedAnswers ?? []}
                                            disabled={disabled}
                                            error={
                                              errors[
                                                `${prefix}.acceptedAnswers`
                                              ]
                                            }
                                            change={(acceptedAnswers) =>
                                              update({ ...q, acceptedAnswers })
                                            }
                                          />
                                        )}
                                        {q.questionType ===
                                          ExamQuestionKind.MATCHING && (
                                          <MultiSelect
                                            label={t(
                                              "Đáp án (nhãn trong danh sách của nhóm)",
                                              "Answer (label from the group's list)",
                                            )}
                                            required
                                            data={[
                                              ...new Set(
                                                (set.setOptions ?? [])
                                                  .map((entry) =>
                                                    entry.label.trim(),
                                                  )
                                                  .filter(Boolean),
                                              ),
                                            ]}
                                            value={q.matchingLabels ?? []}
                                            disabled={disabled}
                                            error={
                                              errors[`${prefix}.matchingLabels`]
                                            }
                                            onChange={(matchingLabels) =>
                                              update({ ...q, matchingLabels })
                                            }
                                          />
                                        )}
                                        {hasOwnOptions(q.questionType) && (
                                          <>
                                            <OptionsEditor
                                              options={q.options}
                                              disabled={disabled}
                                              change={(options) =>
                                                update({ ...q, options })
                                              }
                                              error={
                                                errors[`${prefix}.options`]
                                              }
                                              single={
                                                q.questionType ===
                                                ExamQuestionKind.SINGLE_CHOICE
                                              }
                                            />
                                            <Group>
                                              <Button
                                                variant="light"
                                                disabled={
                                                  disabled ||
                                                  q.options.length >= 10
                                                }
                                                onClick={() =>
                                                  update({
                                                    ...q,
                                                    options: [
                                                      ...q.options,
                                                      {
                                                        content: "",
                                                        correct: false,
                                                        orderNo:
                                                          q.options.length + 1,
                                                      },
                                                    ],
                                                  })
                                                }
                                              >
                                                {t("Thêm đáp án", "Add option")}
                                              </Button>
                                              {q.options.length > 2 && (
                                                <Button
                                                  variant="subtle"
                                                  color="red"
                                                  disabled={disabled}
                                                  onClick={() =>
                                                    update({
                                                      ...q,
                                                      options: q.options.slice(
                                                        0,
                                                        -1,
                                                      ),
                                                    })
                                                  }
                                                >
                                                  {t(
                                                    "Bớt đáp án cuối",
                                                    "Remove last option",
                                                  )}
                                                </Button>
                                              )}
                                            </Group>
                                          </>
                                        )}
                                        <Textarea
                                          label={t(
                                            "Giải thích đáp án",
                                            "Answer explanation",
                                          )}
                                          value={q.explanation ?? ""}
                                          disabled={disabled}
                                          onChange={(e) =>
                                            update({
                                              ...q,
                                              explanation:
                                                e.currentTarget.value,
                                            })
                                          }
                                        />
                                      </Stack>
                                    </Card>
                                  );
                                })}
                                <Button
                                  variant="light"
                                  disabled={disabled}
                                  onClick={() =>
                                    mutate((a) =>
                                      a[si].parts[pi].questionSets[
                                        qi
                                      ].questions.push(
                                        blankQuestion(s.sectionType),
                                      ),
                                    )
                                  }
                                >
                                  {t("Thêm câu hỏi", "Add question")}
                                </Button>
                              </Stack>
                            </Card>
                          ))}
                          <Button
                            variant="light"
                            disabled={disabled}
                            onClick={() =>
                              mutate((a) =>
                                a[si].parts[pi].questionSets.push(blankSet()),
                              )
                            }
                          >
                            {t("Thêm nhóm câu hỏi", "Add question group")}
                          </Button>
                        </Stack>
                      </Accordion.Panel>
                    </Accordion.Item>
                  ))}
                </Accordion>
                <Group>
                  <Button
                    variant="light"
                    disabled={disabled}
                    onClick={() => {
                      mutate((a) => a[si].parts.push(blankPart()));
                      openPart(partKey(si, s.parts.length));
                    }}
                  >
                    {t("Thêm phần", "Add part")}
                  </Button>
                  <Button
                    color="red"
                    variant="subtle"
                    disabled={disabled}
                    onClick={() =>
                      void remove(
                        (a) => a.splice(si, 1),
                        t("kỹ năng này", "section"),
                      )
                    }
                  >
                    {t("Xóa kỹ năng", "Remove section")}
                  </Button>
                </Group>
              </Stack>
            </Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion>
      <Button
        variant="light"
        disabled={disabled || sections.length >= 4}
        onClick={() =>
          mutate((a) => {
            const sectionType =
              NEW_SECTION_ORDER.find(
                (skill) => !a.some((s) => s.sectionType === skill),
              ) ?? "READING";
            a.push({
              sectionType,
              orderNo: a.length + 1,
              maxRawScore: 0,
              scoredByCriteria: isProductive(sectionType),
              // A Writing/Speaking section needs its own clock to be published.
              timeLimitSeconds: isProductive(sectionType)
                ? DEFAULT_SECTION_SECONDS[sectionType]
                : null,
              parts: [blankPart()],
            });
          })
        }
      >
        {t("Thêm kỹ năng", "Add section")}
      </Button>
    </Stack>
  );
}
