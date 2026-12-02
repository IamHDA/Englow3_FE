import { supportCopy } from "../constants/copy";
import { z } from "zod";
import { SupportTicketStatus } from "@/lib/graphql/generated";
import {
  IMAGE_TYPES,
  MAX_IMAGE_BYTES,
  MAX_TITLE_LENGTH,
  MAX_DESCRIPTION_LENGTH,
  MAX_RESPONSE_LENGTH,
} from "../constants/support";
export function ticketSchema(isVi: boolean) {
  const copy = supportCopy[isVi ? "vi" : "en"];
  return z.object({
    title: z.string().trim().min(1, copy.titleRequired).max(MAX_TITLE_LENGTH),
    description: z
      .string()
      .trim()
      .min(1, copy.descriptionRequired)
      .max(MAX_DESCRIPTION_LENGTH),
    image: z
      .custom<File | null>(
        (value) =>
          value === null ||
          (typeof File !== "undefined" && value instanceof File),
        copy.imageTypeRequired,
      )
      .refine(
        (file) =>
          !file ||
          (IMAGE_TYPES.includes(file.type) &&
            file.size > 0 &&
            file.size <= MAX_IMAGE_BYTES),
        copy.invalidImage,
      ),
  });
}
export type TicketFormValues = z.infer<ReturnType<typeof ticketSchema>>;
export function handleTicketSchema(isVi: boolean) {
  const copy = supportCopy[isVi ? "vi" : "en"];
  return z
    .object({
      status: z.enum(SupportTicketStatus),
      response: z.string().trim().max(MAX_RESPONSE_LENGTH),
    })
    .refine(
      (value) =>
        value.status !== SupportTicketStatus.RESOLVED ||
        value.response.length > 0,
      {
        path: ["response"],
        message: copy.resolutionResponseRequired,
      },
    );
}
export type HandleTicketFormValues = z.infer<
  ReturnType<typeof handleTicketSchema>
>;
