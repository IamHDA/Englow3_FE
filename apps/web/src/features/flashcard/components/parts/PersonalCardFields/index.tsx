"use client";

import {
  Collapse,
  SimpleGrid,
  Stack,
  Textarea,
  TextInput,
  UnstyledButton,
  Text,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { ChevronDown, ChevronUp } from "lucide-react";
import {
  get,
  useFormContext,
  type FieldError,
  type FieldValues,
  type Path,
} from "react-hook-form";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { PERSONAL_CARD_LIMITS } from "../../../constants/personalSets";

/**
 * The inputs of one learner card, for whichever form holds it: the create
 * form's list (`prefix` "cards.3.") or the single-card editor (`prefix` "").
 * Term and meaning are always shown; the optional extras fold away so a
 * learner typing twenty words is not walking through eight fields each.
 */
export function PersonalCardFields({
  prefix,
  disabled,
}: {
  prefix: string;
  disabled?: boolean;
}) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const {
    register,
    formState: { errors },
  } = useFormContext<FieldValues>();
  const [extrasOpen, extras] = useDisclosure(false);
  const field = (name: keyof typeof PERSONAL_CARD_LIMITS) => ({
    ...register(`${prefix}${name}` as Path<FieldValues>),
    maxLength: PERSONAL_CARD_LIMITS[name],
    disabled,
    error: (get(errors, `${prefix}${name}`) as FieldError | undefined)?.message,
  });

  return (
    <Stack gap="xs">
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="sm">
        <TextInput
          label={tr("Từ / cụm từ", "Word / phrase")}
          placeholder="boarding pass"
          withAsterisk
          {...field("lemma")}
        />
        <TextInput
          label={tr("Nghĩa tiếng Việt", "Vietnamese meaning")}
          placeholder="thẻ lên máy bay"
          withAsterisk
          {...field("definitionVi")}
        />
      </SimpleGrid>
      <UnstyledButton
        onClick={extras.toggle}
        aria-expanded={extrasOpen}
        disabled={disabled}
      >
        <Text fz="xs" c="indigo" fw={600} span>
          {extrasOpen ? <ChevronUp size={12} /> : <ChevronDown size={12} />}{" "}
          {extrasOpen
            ? tr("Ẩn chi tiết thêm", "Hide extra details")
            : tr(
                "Thêm từ loại, phiên âm, ví dụ, mẹo nhớ (không bắt buộc)",
                "Add part of speech, IPA, example, memory tip (optional)",
              )}
        </Text>
      </UnstyledButton>
      <Collapse expanded={extrasOpen}>
        <Stack gap="sm">
          <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="sm">
            <TextInput
              label={tr("Từ loại", "Part of speech")}
              placeholder="noun"
              {...field("partOfSpeech")}
            />
            <TextInput
              label={tr("Phiên âm", "IPA")}
              placeholder="/ˈbɔːrdɪŋ pæs/"
              {...field("ipaUs")}
            />
          </SimpleGrid>
          <Textarea
            label={tr("Định nghĩa tiếng Anh", "English definition")}
            autosize
            minRows={1}
            {...field("definitionEn")}
          />
          <Textarea
            label={tr("Câu ví dụ", "Example sentence")}
            autosize
            minRows={1}
            {...field("exampleSentence")}
          />
          <Textarea
            label={tr("Dịch câu ví dụ", "Example translation")}
            autosize
            minRows={1}
            {...field("exampleTranslationVi")}
          />
          <Textarea
            label={tr("Mẹo nhớ", "Memory tip")}
            autosize
            minRows={1}
            {...field("mnemonicTipVi")}
          />
        </Stack>
      </Collapse>
    </Stack>
  );
}
