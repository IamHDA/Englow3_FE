"use client";

import { useLanguage } from "@/shared/hooks/useLanguage";

import { ActionIcon, Group, Stack, Text, Textarea } from "@mantine/core";
import { IconArrowUp, IconMicrophone } from "@tabler/icons-react";
import React, { useEffect, useRef, useState, type ReactNode } from "react";

import { MAX_MESSAGE_LENGTH } from "../../../constants/tutorChat";
import classes from "./TutorComposer.module.css";

interface TutorComposerProps {
  onSend: (message: string) => Promise<boolean>;
  disabled: boolean;
  draftKey?: string;
  /** Controls that shape the next question (mode, personalisation), on the box's bottom row. */
  toolbar?: ReactNode;
  /** Set when the learner may ask by voice: a mic button beside the send button opens and closes the voice panel. */
  voice?: { open: boolean; onToggle: () => void };
}

/** Ô soạn câu hỏi. Enter gửi, Shift+Enter xuống dòng - như mọi ô chat khác. */
export function TutorComposer({
  onSend,
  disabled,
  draftKey,
  toolbar,
  voice,
}: TutorComposerProps) {
  const { isVi } = useLanguage();
  const [value, setValue] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const pending = useRef(false);

  useEffect(() => {
    if (!draftKey) return;
    let active = true;
    void Promise.resolve().then(() => {
      if (!active) return;
      try {
        const draft = JSON.parse(sessionStorage.getItem(draftKey) ?? "null");
        if (
          draft &&
          typeof draft.text === "string" &&
          typeof draft.at === "number" &&
          Date.now() - draft.at < 86400000
        )
          setValue(draft.text);
        else sessionStorage.removeItem(draftKey);
      } catch {
        /* Drafts remain usable without storage. */
      }
    });
    return () => {
      active = false;
    };
  }, [draftKey]);
  function change(text: string) {
    setValue(text);
    if (draftKey)
      try {
        sessionStorage.setItem(
          draftKey,
          JSON.stringify({ text, at: Date.now() }),
        );
      } catch {
        /* memory draft */
      }
  }
  const tooLong = value.length > MAX_MESSAGE_LENGTH;
  const canSend =
    value.trim().length > 0 && !tooLong && !disabled && !submitting;

  async function submit() {
    if (!canSend || pending.current) return;
    pending.current = true;
    setSubmitting(true);
    try {
      if (await onSend(value)) {
        setValue("");
        if (draftKey)
          try {
            sessionStorage.removeItem(draftKey);
          } catch {
            /* storage unavailable */
          }
      }
    } catch {
      // Keep the draft when delivery fails.
    } finally {
      pending.current = false;
      setSubmitting(false);
    }
  }

  const actions = (
    <Group gap={6} wrap="nowrap" className={classes.send}>
      {voice && (
        <ActionIcon
          size={40}
          radius="xl"
          variant={voice.open ? "light" : "subtle"}
          color={voice.open ? "brand" : "gray"}
          onClick={voice.onToggle}
          aria-label={isVi ? "Hỏi bằng giọng nói" : "Ask by voice"}
          aria-expanded={voice.open}
        >
          <IconMicrophone size={20} stroke={1.8} />
        </ActionIcon>
      )}
      <ActionIcon
        size={40}
        radius="xl"
        disabled={!canSend}
        loading={submitting}
        onClick={submit}
        aria-label={isVi ? "Gửi câu hỏi" : "Send question"}
      >
        <IconArrowUp size={20} stroke={2.2} />
      </ActionIcon>
    </Group>
  );

  return (
    <Stack gap={6}>
      <div
        className={classes.box}
        data-error={tooLong || undefined}
        data-inline={toolbar ? undefined : true}
      >
        <Textarea
          variant="unstyled"
          autosize
          minRows={1}
          maxRows={8}
          classNames={{ root: classes.field, input: classes.input }}
          placeholder={
            isVi
              ? "Hỏi gia sư về từ vựng, ngữ pháp, phát âm…"
              : "Ask about vocabulary, grammar, pronunciation…"
          }
          value={value}
          disabled={submitting}
          aria-label={isVi ? "Câu hỏi cho gia sư" : "Question for the tutor"}
          aria-invalid={tooLong || undefined}
          aria-describedby="tutor-composer-hint"
          onChange={(event) => change(event.currentTarget.value)}
          onKeyDown={(event) => {
            if (
              event.key === "Enter" &&
              !event.shiftKey &&
              !event.nativeEvent.isComposing
            ) {
              event.preventDefault();
              submit();
            }
          }}
        />
        {toolbar ? (
          <Group
            justify="space-between"
            align="center"
            gap="xs"
            wrap="nowrap"
            className={classes.toolbar}
          >
            <Group gap="xs" className={classes.tools}>
              {toolbar}
            </Group>
            {actions}
          </Group>
        ) : (
          actions
        )}
      </div>
      <Group
        justify="space-between"
        gap="xs"
        px="sm"
        wrap="nowrap"
        id="tutor-composer-hint"
      >
        <Text size="xs" c="dimmed">
          {isVi
            ? "Enter để gửi · Shift+Enter xuống dòng"
            : "Enter to send · Shift+Enter for a new line"}
        </Text>
        <Text
          size="xs"
          c={tooLong ? "red" : "dimmed"}
          className={classes.counter}
        >
          {value.length}/{MAX_MESSAGE_LENGTH}
        </Text>
      </Group>
      {tooLong && (
        <Text size="xs" c="red" px="sm" role="alert">
          {isVi
            ? `Câu hỏi dài quá ${MAX_MESSAGE_LENGTH} ký tự. Rút ngắn giúp mình nhé.`
            : `Questions can be at most ${MAX_MESSAGE_LENGTH} characters. Please shorten it.`}
        </Text>
      )}
    </Stack>
  );
}
