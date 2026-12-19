import type { Metadata } from "next";

import { LevelCheckView } from "@/features/roadmap";

export const metadata: Metadata = {
  title: "Bài đo trình độ | Englow3",
};

/** `?start=1` opens the start choice even over an older result (retaking it). */
export default async function LevelCheckPage({
  searchParams,
}: {
  searchParams: Promise<{ start?: string }>;
}) {
  const { start } = await searchParams;
  return <LevelCheckView startNew={start === "1"} />;
}
