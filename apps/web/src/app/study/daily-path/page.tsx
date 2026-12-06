import type { Metadata } from "next";
import { DailyPathView } from "@/features/daily-path";

export const metadata: Metadata = {
  title: "Việc cần làm hôm nay | Englow3",
  description:
    "Những bài nên làm hôm nay, lấy từ giai đoạn hiện tại trong lộ trình của bạn, cùng chuỗi ngày học và nhiệm vụ trong ngày.",
};

export default function DailyPathPage() {
  return <DailyPathView />;
}
