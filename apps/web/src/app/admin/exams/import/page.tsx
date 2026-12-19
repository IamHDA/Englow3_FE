import type { Metadata } from "next";
import { ExamImportView } from "@/features/exam/components/views/ExamImportView";
export const metadata: Metadata = { title: "Tạo / Nhập đề thi | Englow3" };
export default function Page() {
  return <ExamImportView />;
}
