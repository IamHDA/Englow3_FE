import { ExamHistorySkeleton } from "@/features/exam";
import { Page } from "@/shared/components/Page";

export default function ExamHistoryLoading() {
  return (
    <Page>
      <ExamHistorySkeleton />
    </Page>
  );
}
