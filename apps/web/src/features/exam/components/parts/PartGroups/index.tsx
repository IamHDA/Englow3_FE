"use client";

import { useState, type ReactNode } from "react";
import { Accordion, Badge, Button, Group, Stack, Text } from "@mantine/core";

import { useLanguage } from "@/shared/hooks/useLanguage";

/** The questions of one part of the paper, in paper order. */
export type PartGroup<T> = {
  /**
   * Section type and part: it does not change with the filters, so a group
   * keeps its open or closed state while they do.
   */
  key: string;
  title: string;
  items: T[];
};

/**
 * Splits items into one group per part, in the order the items come (a review
 * lists them in paper order, so the groups follow the paper too). The key is the
 * section type and the part's id, with the part's title when an item carries no
 * id, so two parts that share a title (two "Part 1" of different skills, or
 * two untitled ones) stay apart.
 */
export function groupByPart<T>(
  items: readonly T[],
  partOf: (item: T) => {
    sectionType?: string;
    partId?: string;
    partTitle: string;
  },
  /** The title of a group, from the first item that fell into it. */
  titleOf: (first: T) => string,
): PartGroup<T>[] {
  const groups = new Map<string, PartGroup<T>>();
  for (const item of items) {
    const { sectionType, partId, partTitle } = partOf(item);
    const key = `${sectionType ?? ""}:${partId ?? partTitle}`;
    const group = groups.get(key);
    if (group) group.items.push(item);
    else groups.set(key, { key, title: titleOf(item), items: [item] });
  }
  return [...groups.values()];
}

type PartGroupsProps<T> = {
  groups: PartGroup<T>[];
  /**
   * How many of a group's questions have a key, and how many of those were
   * right. A group with none (Writing and Speaking have no key) shows how many
   * questions it holds instead. Left out where no question has a key.
   */
  tally?: (items: T[]) => { keyed: number; correct: number };
  /** The group's questions, as an `Accordion` of their own. */
  children: (group: PartGroup<T>) => ReactNode;
};

/**
 * A review split by part, each part an accordion item that folds away. A long
 * review is one long scroll as a flat list; this lets the learner close the parts
 * they are done with. The first part starts open and the others closed, and what
 * the learner opens or closes is kept while the filters above change the list.
 */
export function PartGroups<T>({ groups, tally, children }: PartGroupsProps<T>) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  // Null until the learner opens or closes something: the first part is open until then.
  const [stored, setStored] = useState<string[] | null>(null);

  if (groups.length === 0) return null;
  const opened = stored ?? [groups[0].key];

  return (
    <Stack gap="sm">
      {groups.length > 1 && (
        <Group gap="xs" justify="flex-end">
          <Button
            variant="subtle"
            color="ink"
            size="compact-sm"
            mih={44}
            onClick={() => setStored(groups.map((group) => group.key))}
          >
            {tr("Mở tất cả", "Expand all")}
          </Button>
          <Button
            variant="subtle"
            color="ink"
            size="compact-sm"
            mih={44}
            onClick={() => setStored([])}
          >
            {tr("Thu gọn tất cả", "Collapse all")}
          </Button>
        </Group>
      )}
      <Accordion
        multiple
        variant="separated"
        radius="md"
        value={opened}
        onChange={setStored}
      >
        {groups.map((group) => {
          const { keyed, correct } = tally?.(group.items) ?? {
            keyed: 0,
            correct: 0,
          };
          const count = group.items.length;
          return (
            <Accordion.Item key={group.key} value={group.key}>
              <Accordion.Control>
                <Group justify="space-between" wrap="nowrap">
                  <Text size="sm" fw={700} c="navy.9">
                    {group.title}
                  </Text>
                  <Badge
                    color={keyed > 0 ? "navy" : "gray"}
                    variant="light"
                    size="sm"
                    radius="xl"
                  >
                    {keyed > 0
                      ? `${correct}/${keyed} ${tr("đúng", "correct")}`
                      : `${count} ${tr("câu", count === 1 ? "question" : "questions")}`}
                  </Badge>
                </Group>
              </Accordion.Control>
              <Accordion.Panel>{children(group)}</Accordion.Panel>
            </Accordion.Item>
          );
        })}
      </Accordion>
    </Stack>
  );
}
