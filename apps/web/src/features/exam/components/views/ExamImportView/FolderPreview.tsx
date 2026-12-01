"use client";
import {
  Accordion,
  Badge,
  Group,
  Select,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { useEffect, useState } from "react";
import type { PreparedExamFolder } from "../../../import/examFolder";
import { useLanguage } from "@/shared/hooks/useLanguage";

function LocalMedia({ file, type }: { file: File; type: string }) {
  const [url, setUrl] = useState("");
  useEffect(() => {
    const next = URL.createObjectURL(file);
    let active = true;
    queueMicrotask(() => {
      if (active) setUrl(next);
    });
    return () => {
      active = false;
      URL.revokeObjectURL(next);
    };
  }, [file]);
  if (!url) return null;
  return type.startsWith("audio/") ? (
    <audio
      aria-label={file.name}
      controls
      preload="none"
      src={url}
      style={{ width: "100%" }}
    />
  ) : (
    // A local object URL, never a remote untrusted image or an optimization request.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt={file.name}
      src={url}
      style={{ maxWidth: "100%", maxHeight: 300, objectFit: "contain" }}
    />
  );
}
export function FolderPreview({ folder }: { folder: PreparedExamFolder }) {
  const { isVi } = useLanguage();
  const t = (vi: string, en: string) => (isVi ? vi : en);
  const [selected, select] = useState("0:0");
  const sections = folder.document.content!.sections!;
  const [si, pi] = selected.split(":").map(Number);
  const part = sections[si]?.parts[pi] ?? sections[0].parts[0];
  const media = folder.assets.filter((a) =>
    a.slots.some((s) => s.section === si && s.part === pi),
  );
  return (
    <Stack>
      <Title order={3}>{folder.document.metadata.title}</Title>
      <Text>{folder.document.metadata.description}</Text>
      <Group>
        <Badge>
          {sections.length} {t("kỹ năng", "sections")}
        </Badge>
        <Badge>
          {folder.questionCount} {t("câu hỏi", "questions")}
        </Badge>
        <Badge>
          {folder.assets.length} {t("file media", "media files")}
        </Badge>
      </Group>
      <Select
        label={t("Xem trước từng phần", "Preview a part")}
        allowDeselect={false}
        value={selected}
        onChange={(v) => select(v ?? "0:0")}
        data={sections.flatMap((s, section) =>
          s.parts.map((p, index) => ({
            value: `${section}:${index}`,
            label: `${s.sectionType} · ${p.orderNo}. ${p.title}`,
          })),
        )}
      />
      {part.instruction && (
        <Text fw={600} style={{ whiteSpace: "pre-wrap" }}>
          {part.instruction}
        </Text>
      )}
      {part.content && (
        <Text style={{ whiteSpace: "pre-wrap" }}>{part.content}</Text>
      )}
      {media.map((asset) => (
        <Stack key={asset.path} gap="xs">
          <Text size="sm">{asset.path}</Text>
          <LocalMedia file={asset.file} type={asset.type} />
        </Stack>
      ))}
      <Accordion multiple defaultValue={["0"]}>
        {part.questionSets.map((set, gi) => (
          <Accordion.Item value={String(gi)} key={gi}>
            <Accordion.Control>
              {set.title || `${t("Nhóm câu", "Group")} ${gi + 1}`} ·{" "}
              {set.questions.length} {t("câu", "questions")}
            </Accordion.Control>
            <Accordion.Panel>
              <Stack>
                {set.instruction && <Text fw={600}>{set.instruction}</Text>}
                {set.content && (
                  <Text style={{ whiteSpace: "pre-wrap" }}>{set.content}</Text>
                )}
                {set.setOptions?.map((o) => (
                  <Text key={o.label}>
                    {o.label}. {o.content}
                  </Text>
                ))}
                {set.questions.map((q, qi) => (
                  <Stack key={qi} gap={4}>
                    <Text fw={600}>
                      {q.orderNo}. {q.content}
                    </Text>
                    {q.options.map((o, oi) => (
                      <Text key={oi} c={o.correct ? "green.7" : undefined}>
                        {o.label ?? String.fromCharCode(65 + oi)}. {o.content}{" "}
                        {o.correct && `(${t("đáp án đúng", "correct")})`}
                      </Text>
                    ))}
                    {!!q.acceptedAnswers?.length && (
                      <Text size="sm">
                        {t("Đáp án", "Answers")}:{" "}
                        {q.acceptedAnswers.map((a) => a.text).join(" / ")}
                      </Text>
                    )}
                    {!!q.matchingLabels?.length && (
                      <Text size="sm">
                        {t("Đáp án ghép", "Matching answers")}:{" "}
                        {q.matchingLabels.join(", ")}
                      </Text>
                    )}
                    {["WRITTEN_RESPONSE", "SPOKEN_RESPONSE"].includes(
                      q.questionType,
                    ) && (
                      <Text size="sm" c="dimmed">
                        {t(
                          "Bài viết/ghi âm được chấm theo tiêu chí.",
                          "Written/spoken response graded by rubric.",
                        )}
                      </Text>
                    )}
                  </Stack>
                ))}
              </Stack>
            </Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion>
    </Stack>
  );
}
