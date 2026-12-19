import type { Metadata } from "next";
import { PersonalSetEditorView } from "@/features/flashcard";

interface EditFlashcardSetPageProps {
  params: Promise<{ setId: string }>;
}

export const metadata: Metadata = {
  title: "Sửa bộ thẻ ghi nhớ | Englow3",
  description: "Sửa bộ thẻ của bạn, thẻ trong đó và ai được xem.",
};

export default async function EditFlashcardSetPage({
  params,
}: EditFlashcardSetPageProps) {
  const { setId } = await params;
  return <PersonalSetEditorView setId={setId} />;
}
