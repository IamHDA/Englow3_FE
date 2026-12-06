import type { DailyPathQuery } from "@/lib/graphql/generated/documents";

/**
 * Lộ trình hôm nay. Ba kiểu này từng là interface tự viết kèm một file dữ liệu
 * giả: sáu trạm, ba nhiệm vụ, chuỗi 6 ngày, cấp 4 với 1420 XP - không con số
 * nào nhúc nhích khi người học thực sự học. Giờ lấy hết từ `dailyPath`.
 */
export type DailyPath = DailyPathQuery["dailyPath"];
export type DailyTask = DailyPath["tasks"][number];
export type DailyQuest = DailyPath["quests"][number];
