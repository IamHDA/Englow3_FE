import { SectionSittingSkeleton } from "@/features/exam";
import { Page } from "@/shared/components/Page";

/** Without its own, the route falls back to the exam library's skeleton before the sitting's. */
export default function SectionSittingLoading() {
  return (
    <Page>
      <SectionSittingSkeleton />
    </Page>
  );
}
