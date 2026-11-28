"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Flex, Group } from "@mantine/core";
import { useMemo } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { useLanguage } from "@/shared/hooks/useLanguage";
import {
  personalCardSchema,
  type PersonalCardValues,
} from "../../../personalSetSchema";
import { PersonalCardFields } from "../../parts/PersonalCardFields";

/** One card of a learner's own set, added or edited on its own. */
export function PersonalCardForm({
  defaultValues,
  submitting,
  onSubmit,
  onCancel,
}: {
  defaultValues: PersonalCardValues;
  submitting: boolean;
  onSubmit: (values: PersonalCardValues) => Promise<void>;
  onCancel: () => void;
}) {
  const { isVi } = useLanguage();
  const schema = useMemo(() => personalCardSchema(isVi), [isVi]);
  const form = useForm<PersonalCardValues>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  return (
    <FormProvider {...form}>
      <Flex
        component="form"
        direction="column"
        gap="md"
        noValidate
        onSubmit={(event) => {
          // Stops the submit reaching a form this one sits inside of.
          event.stopPropagation();
          void form.handleSubmit(onSubmit)(event);
        }}
      >
        <PersonalCardFields prefix="" disabled={submitting} />
        <Group justify="flex-end">
          <Button variant="default" onClick={onCancel} disabled={submitting}>
            {isVi ? "Hủy" : "Cancel"}
          </Button>
          <Button type="submit" loading={submitting}>
            {isVi ? "Lưu thẻ" : "Save card"}
          </Button>
        </Group>
      </Flex>
    </FormProvider>
  );
}
