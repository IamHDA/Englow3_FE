import type { ExamAttemptQuestionReview } from "@englow3/api";
import { Ionicons } from "@expo/vector-icons";
import { useState, type ReactNode } from "react";
import { Pressable, View } from "react-native";

import { AppText, Button, Row } from "@/ui/components";
import { colors, radius, spacing } from "@/ui/theme";

import {
  QuestionReviewCard,
  isProductive,
  type PaperEntry,
  type ProductiveAnswers,
} from "./QuestionReview";
import { SECTION_LABELS } from "./sectionLabels";

type Group = {
  /** Section type and part id: the same part keeps its key when the skill filter changes. */
  key: string;
  title: string;
  summary: string;
  entries: PaperEntry[];
};

/**
 * The entries split by the part they sit in, in paper order (`entries` already
 * come that way, and a Map keeps the order its keys first appeared in).
 */
function groupByPart(
  entries: PaperEntry[],
  reviews: ReadonlyMap<string, ExamAttemptQuestionReview> | undefined,
  withSkill: boolean,
): Group[] {
  const parts = new Map<string, PaperEntry[]>();
  for (const entry of entries) {
    const key = `${entry.section.sectionType}:${entry.part.id}`;
    const inPart = parts.get(key);
    if (inPart) inPart.push(entry);
    else parts.set(key, [entry]);
  }
  return [...parts].map(([key, inPart]) => {
    const { section, part } = inPart[0]!;
    const name = part.title.trim() || `Phần ${part.orderNo}`;
    // Writing and Speaking are never right or wrong, so they stay out of the count.
    const keyed = inPart.filter(
      (entry) =>
        !isProductive(entry.question) && reviews?.has(entry.question.id),
    );
    const right = keyed.filter(
      (entry) => reviews?.get(entry.question.id)?.correct,
    ).length;
    return {
      key,
      title: withSkill
        ? `${SECTION_LABELS[section.sectionType]} · ${name}`
        : name,
      summary:
        keyed.length > 0
          ? `${right}/${keyed.length} đúng`
          : `${inPart.length} câu`,
      entries: inPart,
    };
  });
}

/**
 * The questions of a review folded by part, so a long paper can be scrolled
 * a part at a time. The first part is open to begin with; what the learner
 * opens or folds after that is kept while the skill filter above changes the
 * parts shown.
 */
export function ReviewGroups({
  entries,
  reviews,
  answers,
  withSkill,
}: {
  entries: PaperEntry[];
  /** The review of each question by id; none while the result is not there (a sitting still being marked). */
  reviews?: ReadonlyMap<string, ExamAttemptQuestionReview>;
  answers: ProductiveAnswers;
  /** The paper has more than one skill, so a part is named with its skill. */
  withSkill: boolean;
}) {
  const groups = groupByPart(entries, reviews, withSkill);
  // Null until the learner opens or folds something: only then is the first
  // part open, whichever part that is under the filter.
  const [opened, setOpened] = useState<string[] | null>(null);
  if (groups.length === 0) return null;

  const open = new Set(opened ?? [groups[0]!.key]);
  const shown = new Set(groups.map((group) => group.key));
  const toggle = (key: string) => {
    const next = new Set(open);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    setOpened([...next]);
  };
  // Only the parts on screen change; what was chosen for the others waits for the filter to bring them back.
  const openAll = () => setOpened([...new Set([...open, ...shown])]);
  const foldAll = () => setOpened([...open].filter((key) => !shown.has(key)));

  return (
    <>
      {groups.length > 1 ? (
        <Row style={{ marginBottom: spacing.md }}>
          <Button
            title="Mở tất cả"
            size="sm"
            variant="secondary"
            onPress={openAll}
          />
          <Button
            title="Thu gọn tất cả"
            size="sm"
            variant="secondary"
            onPress={foldAll}
          />
        </Row>
      ) : null}
      {groups.map((group) => (
        <ReviewGroup
          key={group.key}
          title={group.title}
          summary={group.summary}
          expanded={open.has(group.key)}
          onToggle={() => toggle(group.key)}
        >
          {group.entries.map((entry) => (
            <QuestionReviewCard
              key={entry.question.id}
              entry={entry}
              review={reviews?.get(entry.question.id)}
              answers={answers}
            />
          ))}
        </ReviewGroup>
      ))}
    </>
  );
}

/** A part's header, which opens and folds the questions under it. */
function ReviewGroup({
  title,
  summary,
  expanded,
  onToggle,
  children,
}: {
  title: string;
  summary: string;
  expanded: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <View style={{ marginBottom: spacing.sm }}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded }}
        onPress={onToggle}
        style={({ pressed }) => ({
          flexDirection: "row",
          alignItems: "center",
          gap: spacing.md,
          minHeight: 48,
          padding: spacing.md,
          borderRadius: radius.md,
          borderWidth: 1,
          borderColor: colors.border,
          backgroundColor: colors.surface,
          opacity: pressed ? 0.85 : 1,
        })}
      >
        <View style={{ flex: 1 }}>
          <AppText variant="label" numberOfLines={2}>
            {title}
          </AppText>
          <AppText variant="caption" tone="muted">
            {summary}
          </AppText>
        </View>
        <Ionicons
          name={expanded ? "chevron-up" : "chevron-down"}
          size={20}
          color={colors.textMuted}
        />
      </Pressable>
      {expanded ? (
        <View style={{ marginTop: spacing.sm }}>{children}</View>
      ) : null}
    </View>
  );
}
