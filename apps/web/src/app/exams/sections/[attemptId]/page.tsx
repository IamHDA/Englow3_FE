import { SectionSittingView } from "@/features/exam/components/views/SectionSittingView";
export default async function SectionSittingPage({
  params,
}: {
  params: Promise<{ attemptId: string }>;
}) {
  const { attemptId } = await params;
  return <SectionSittingView attemptId={attemptId} />;
}
