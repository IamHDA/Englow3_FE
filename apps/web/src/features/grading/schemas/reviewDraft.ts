import { z } from "zod";

// An empty score is kept in the recoverable draft instead of becoming a zero.
export const reviewDraftSchema = z.object({
  criteria: z.array(
    z.object({
      key: z.string(),
      score: z.union([z.number(), z.literal("")]),
      feedback: z.string(),
    }),
  ),
  summary: z.string(),
  note: z.string(),
  transcript: z.string(),
});
export type GradingReviewDraft = z.infer<typeof reviewDraftSchema>;
