import { ContentEditorViewSkeleton } from "@/features/content/components/views/ContentEditorViewSkeleton";

/**
 * Riêng cho trình soạn: không có file này thì khung danh sách của
 * /admin/content hiện ra trước, rồi mới đến khung của trình soạn.
 */
export default function Loading() {
  return <ContentEditorViewSkeleton />;
}
