import type { Metadata } from "next";
import { ExamHistoryView } from "@/features/exam";

export const metadata: Metadata = {
  title: "Lịch sử làm đề — Englow3",
};

export default function ExamHistoryPage() {
  return <ExamHistoryView />;
}
