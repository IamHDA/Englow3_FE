import { Skeleton, Stack } from "@mantine/core";

import { Page } from "@/shared/components/Page";

/**
 * Khung chờ chung của khu quản trị, cho trang chưa có khung riêng: đầu trang
 * rồi một khối nội dung. Thay cho vòng xoay của `app/loading.tsx`, để trong
 * admin chỉ có một kiểu chờ là skeleton.
 */
export function AdminPageSkeleton() {
  return (
    <Page>
      <Stack gap="lg" role="status" aria-label="Đang tải trang / Loading page">
        <Stack gap={8}>
          <Skeleton height={32} width={280} maw="70vw" radius="sm" />
          <Skeleton height={16} width={420} maw="80vw" radius="sm" />
        </Stack>
        <Skeleton height={44} radius="md" />
        <Skeleton height={360} radius="lg" />
      </Stack>
    </Page>
  );
}
