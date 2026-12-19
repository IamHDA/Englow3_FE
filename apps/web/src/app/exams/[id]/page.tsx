import type { Metadata } from "next";
import { ExamSittingView } from "@/features/exam";
import {
  PRACTICE_PART_PARAM,
  readPracticePart,
} from "@/shared/constants/examNavigation";

export const metadata: Metadata = {
  title: "Làm bài thi thử | Englow3",
  description:
    "Trải nghiệm thi thử chứng chỉ tiếng Anh quốc tế TOEIC, IELTS với áp lực phòng thi thực tế tại Englow3.",
};

type PageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function MockTestDetailPage({
  params,
  searchParams,
}: PageProps) {
  const { id } = await params;
  const query = await searchParams;
  return (
    <ExamSittingView
      examId={id}
      practicePartId={readPracticePart(query[PRACTICE_PART_PARAM])}
    />
  );
}
