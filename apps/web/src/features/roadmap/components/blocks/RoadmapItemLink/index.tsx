"use client";

import { Anchor, Button } from "@mantine/core";
import Link from "next/link";
import type { ReactNode } from "react";

import { RoadmapContentKind } from "@/lib/graphql/generated/schemaTypes";

import { contentHref } from "../../../constants/roadmap";
import { useStartExamPartPractice } from "../../../hooks/useStartExamPartPractice";

type RoadmapItemLinkProps = {
  item: {
    kind: RoadmapContentKind;
    contentId: string;
    examId?: string | null;
    skill?: string | null;
  };
  /** A text link in the stage's list, or the stage's orange "continue" button. */
  as: "anchor" | "button";
  done?: boolean;
  children: ReactNode;
};

/**
 * Opens a scheduled item. Most kinds are a plain link; a part of an IELTS paper
 * starts its one-part practice and goes straight to the section screen.
 */
export function RoadmapItemLink({
  item,
  as,
  done = false,
  children,
}: RoadmapItemLinkProps) {
  const practice = useStartExamPartPractice();
  const href = contentHref(item.kind, item.contentId, item.skill, item.examId);
  const startsPractice =
    item.kind === RoadmapContentKind.EXAM_PART && item.examId != null;
  const examId = item.examId;
  const open = () => {
    if (examId) void practice.start(examId, item.contentId);
  };

  if (as === "button") {
    return startsPractice ? (
      <Button color="orange" loading={practice.pending} onClick={open}>
        {children}
      </Button>
    ) : (
      <Button component={Link} href={href} color="orange">
        {children}
      </Button>
    );
  }
  return startsPractice ? (
    <Anchor
      component="button"
      type="button"
      size="sm"
      c={done ? "dimmed" : undefined}
      disabled={practice.pending}
      onClick={open}
    >
      {children}
    </Anchor>
  ) : (
    <Anchor
      component={Link}
      href={href}
      size="sm"
      c={done ? "dimmed" : undefined}
    >
      {children}
    </Anchor>
  );
}
