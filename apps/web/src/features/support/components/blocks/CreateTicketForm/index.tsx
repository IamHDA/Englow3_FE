"use client";
import { supportCopy } from "../../../constants/copy";

import {
  Alert,
  Button,
  Paper,
  Stack,
  Text,
  Textarea,
  TextInput,
  Title,
} from "@mantine/core";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { FileDropzone } from "@/shared/components/FileDropzone";
import { useLanguage } from "@/shared/hooks/useLanguage";
import {
  IMAGE_TYPES,
  MAX_TITLE_LENGTH,
  MAX_DESCRIPTION_LENGTH,
} from "../../../constants/support";
import { ticketSchema, type TicketFormValues } from "../../../schemas/ticket";
import { supportError } from "../../../errors";
// The picker and the drop check offer only these types; size stays the schema's rule.
const IMAGE_ACCEPT = Object.fromEntries(IMAGE_TYPES.map((type) => [type, []]));

export function CreateTicketForm({
  onSubmit,
}: {
  onSubmit: (values: TicketFormValues) => Promise<void>;
}) {
  const { isVi } = useLanguage();
  const copy = supportCopy[isVi ? "vi" : "en"];
  const {
    register,
    control,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<TicketFormValues>({
    resolver: zodResolver(ticketSchema(isVi)),
    defaultValues: { title: "", description: "", image: null },
  });
  return (
    <Paper withBorder p="lg" radius="md">
      <form
        onSubmit={handleSubmit(async (values) => {
          try {
            await onSubmit(values);
            reset();
          } catch (error) {
            setError("root", { message: supportError(error, isVi) });
          }
        })}
        noValidate
      >
        <Stack>
          <Title order={2} size="h3">
            {copy.reportAnIssue}
          </Title>
          <Text size="sm" c="dimmed">
            {copy.reportInstructions}
          </Text>
          <TextInput
            label={copy.title}
            required
            maxLength={MAX_TITLE_LENGTH}
            {...register("title")}
            error={errors.title?.message}
            disabled={isSubmitting}
          />
          <Textarea
            label={copy.issueDescription}
            required
            minRows={5}
            autosize
            maxRows={12}
            maxLength={MAX_DESCRIPTION_LENGTH}
            {...register("description")}
            error={errors.description?.message}
            disabled={isSubmitting}
          />
          <Controller
            control={control}
            name="image"
            render={({ field }) => (
              <FileDropzone
                label={copy.screenshotOptional}
                description={copy.screenshotHelp}
                accept={IMAGE_ACCEPT}
                value={field.value}
                onFiles={(files) => field.onChange(files[0] ?? null)}
                onClear={() => field.onChange(null)}
                error={errors.image?.message}
                disabled={isSubmitting}
              />
            )}
          />
          {errors.root?.message && (
            <Alert color="red" role="alert">
              {errors.root.message}
            </Alert>
          )}
          <Button type="submit" loading={isSubmitting} disabled={isSubmitting}>
            {isSubmitting ? copy.sendingTicket : copy.sendTicket}
          </Button>
        </Stack>
      </form>
    </Paper>
  );
}
