import type { Metadata } from "next";
import { PersonalSetEditorView } from "@/features/flashcard";

export const metadata: Metadata = {
  title: "Tạo bộ thẻ ghi nhớ | Englow3",
  description:
    "Tự tạo bộ thẻ từ vựng của riêng bạn và chọn ai được xem: chỉ mình bạn, mọi người, hoặc bạn bè được chọn.",
};

export default function NewFlashcardSetPage() {
  return <PersonalSetEditorView />;
}
