import { QuizSittingSkeleton } from "@/features/quiz/components/blocks/QuizSittingSkeleton";
import { Page } from "@/shared/components/Page";

export default function QuizResultLoading() {
  return (
    <Page width="focus">
      <QuizSittingSkeleton />
    </Page>
  );
}
