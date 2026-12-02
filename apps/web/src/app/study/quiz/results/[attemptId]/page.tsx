import type { Metadata } from "next";

import { QuizResultView } from "@/features/quiz/components/views/QuizResultView";

interface QuizResultPageProps {
  params: Promise<{ attemptId: string }>;
}

export const metadata: Metadata = {
  title: "Kết quả kiểm tra kiến thức | Englow3",
  description: "Xem lại kết quả và giải thích cho một lượt kiểm tra kiến thức.",
};

export default async function QuizResultPage({ params }: QuizResultPageProps) {
  const { attemptId } = await params;
  return <QuizResultView attemptId={attemptId} />;
}
