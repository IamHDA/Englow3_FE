"use client";
import { supportCopy } from "../../../constants/copy";

import { Alert, Button, Select, Stack, Textarea } from "@mantine/core";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import type { SupportTicketFieldsFragment } from "@/lib/graphql/generated";
import { useLanguage } from "@/shared/hooks/useLanguage";
import {
  MAX_RESPONSE_LENGTH,
  supportStatuses,
} from "../../../constants/support";
import {
  handleTicketSchema,
  type HandleTicketFormValues,
} from "../../../schemas/ticket";
import { supportError } from "../../../errors";
export function HandleTicketForm({
  ticket,
  onSubmit,
}: {
  ticket: SupportTicketFieldsFragment;
  onSubmit: (values: HandleTicketFormValues) => Promise<void>;
}) {
  const { isVi } = useLanguage();
  const copy = supportCopy[isVi ? "vi" : "en"];
  const {
    register,
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<HandleTicketFormValues>({
    resolver: zodResolver(handleTicketSchema(isVi)),
    defaultValues: { status: ticket.status, response: ticket.response ?? "" },
  });
  return (
    <form
      onSubmit={handleSubmit(async (values) => {
        try {
          await onSubmit(values);
        } catch (error) {
          setError("root", { message: supportError(error, isVi) });
        }
      })}
      noValidate
    >
      <Stack>
        <Controller
          control={control}
          name="status"
          render={({ field }) => (
            <Select
              label={copy.status}
              required
              allowDeselect={false}
              data={Object.entries(supportStatuses).map(([value, copy]) => ({
                value,
                label: isVi ? copy.vi : copy.en,
              }))}
              value={field.value}
              onChange={(value) => {
                if (value) field.onChange(value);
              }}
              onBlur={field.onBlur}
              error={errors.status?.message}
              disabled={isSubmitting}
            />
          )}
        />
        <Textarea
          label={copy.responseToTheReporter}
          description={copy.responseHelp}
          minRows={4}
          autosize
          maxRows={10}
          maxLength={MAX_RESPONSE_LENGTH}
          {...register("response")}
          error={errors.response?.message}
          disabled={isSubmitting}
        />
        {errors.root?.message && (
          <Alert color="red" role="alert">
            {errors.root.message}
          </Alert>
        )}
        <Button type="submit" loading={isSubmitting} disabled={isSubmitting}>
          {copy.saveChanges}
        </Button>
      </Stack>
    </form>
  );
}
