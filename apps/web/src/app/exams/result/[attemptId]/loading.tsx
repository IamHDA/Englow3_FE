import { ExamAttemptResultSkeleton } from "@/features/exam";
import { Page } from "@/shared/components/Page";

export default function ExamAttemptResultLoading() {
  return (
    <Page>
      <ExamAttemptResultSkeleton />
    </Page>
  );
}
