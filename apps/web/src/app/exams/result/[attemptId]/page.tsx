import type { Metadata } from "next";
import { ExamAttemptResultView } from "@/features/exam";

export const metadata: Metadata = {
  title: "Kết quả lượt thi — Englow3",
};

export default async function ExamAttemptResultPage({
  params,
}: {
  params: Promise<{ attemptId: string }>;
}) {
  const { attemptId } = await params;
  return <ExamAttemptResultView attemptId={attemptId} />;
}
