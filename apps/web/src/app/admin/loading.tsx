import { AdminPageSkeleton } from "@/features/admin";

/**
 * Trang admin nào chưa có loading.tsx riêng (tổng quan, người dùng, AI tutor,
 * quy đổi điểm) dùng khung này thay vì vòng xoay chung của ứng dụng.
 */
export default function Loading() {
  return <AdminPageSkeleton />;
}
