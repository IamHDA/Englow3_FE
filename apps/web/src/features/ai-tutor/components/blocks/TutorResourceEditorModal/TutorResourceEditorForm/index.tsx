"use client";

import { Alert, Button, Stack, Text, Textarea, TextInput } from "@mantine/core";
import { useState } from "react";

import { useLanguage } from "@/shared/hooks/useLanguage";

import {
  NEW_RESOURCE,
  type NewResource,
} from "../../../../constants/tutorReview";
import { editorRights } from "../../../../hooks/tutorReviewRules";
import type { TutorResource, TutorViewer } from "../../../../types";

const MAX_TITLE_LENGTH = 200;
const MAX_BODY_LENGTH = 12_000;

type TutorResourceEditorFormProps = {
  resource: TutorResource | NewResource | null;
  viewer: TutorViewer;
  busy: boolean;
  error: string | null;
  onSubmit: (title: string, body: string) => void;
};

/** The title and body being written. Saving needs both to be more than blanks, and only shows where the viewer may change the resource. */
export function TutorResourceEditorForm({
  resource,
  viewer,
  busy,
  error,
  onSubmit,
}: TutorResourceEditorFormProps) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const existing =
    resource !== null && resource !== NEW_RESOURCE ? resource : null;
  const [title, setTitle] = useState(existing?.title ?? "");
  const [body, setBody] = useState(existing?.body ?? "");
  const { readOnly, canSave } = editorRights(resource, viewer);
  return (
    <Stack>
      {error && <Alert color="orange">{error}</Alert>}
      <TextInput
        label={tr("Tiêu đề", "Title")}
        maxLength={MAX_TITLE_LENGTH}
        value={title}
        onChange={(event) => setTitle(event.currentTarget.value)}
        readOnly={readOnly}
      />
      <Textarea
        label={tr("Nội dung và ví dụ", "Explanation and examples")}
        minRows={12}
        autosize
        maxRows={22}
        maxLength={MAX_BODY_LENGTH}
        value={body}
        onChange={(event) => setBody(event.currentTarget.value)}
        readOnly={readOnly}
      />
      <Text size="xs" c="dimmed">
        {tr(
          "Dùng nội dung bạn được phép sử dụng. Không đưa thông tin cá nhân hoặc đáp án đề thi chưa công bố vào đây.",
          "Use authorized material. Do not include personal information or unpublished exam answers.",
        )}
      </Text>
      {canSave && (
        <Button
          loading={busy}
          disabled={!title.trim() || !body.trim()}
          onClick={() => onSubmit(title, body)}
        >
          {tr("Lưu bản nháp", "Save draft")}
        </Button>
      )}
    </Stack>
  );
}
