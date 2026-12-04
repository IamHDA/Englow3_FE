"use client";

import { Modal, VisuallyHidden } from "@mantine/core";
import type { GradingReview } from "@englow3/contracts";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { GRADING_REVIEW_COPY } from "../../../constants/review";
import { useGradingReview } from "../../../hooks/useGradingReview";
import { GradingReviewEditor } from "../../blocks/GradingReviewEditor";
import classes from "./GradingReviewView.module.css";

export function GradingReviewView(props: {
  grading: GradingReview;
  actor: string;
  admin: boolean;
  onChanged: (value: GradingReview) => void;
  onClose: () => void;
}) {
  const model = useGradingReview(props);
  const { isVi } = useLanguage();
  return (
    <Modal
      opened
      fullScreen
      padding={0}
      title={
        <VisuallyHidden>
          {GRADING_REVIEW_COPY[isVi ? "vi" : "en"].rubric}
        </VisuallyHidden>
      }
      withCloseButton={false}
      onClose={model.close}
      closeOnClickOutside={!model.busy}
      closeOnEscape={!model.busy}
      classNames={{
        header: classes.header,
        body: classes.body,
        content: classes.content,
      }}
    >
      <GradingReviewEditor {...props} model={model} />
    </Modal>
  );
}
