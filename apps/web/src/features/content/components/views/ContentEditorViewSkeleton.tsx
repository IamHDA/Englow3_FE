import { Box, Card, Group, Skeleton, Stack } from "@mantine/core";

/** Ô thông tin trong thẻ đầu của trình soạn: tiêu đề, mô tả, cấp độ, ... */
const PLACEHOLDER_FIELDS = 4;
/** Nhãn của một ô nhập, cao bằng dòng chữ `sm`. */
const LABEL_HEIGHT = 14;
/** Ô nhập Mantine cỡ mặc định. */
const INPUT_HEIGHT = 36;

/**
 * Khung chờ của trình soạn/xem trước nội dung và đề thi: cùng khung với
 * `EditorFrame` (đầu trang, nút quay lại), dải tab Soạn/Xem trước và thẻ thông
 * tin, để khi tài liệu về thì không có gì xô lệch.
 */
export function ContentEditorViewSkeleton() {
  return (
    <Box
      maw={1320}
      mx="auto"
      p={{ base: "md", md: "xl" }}
      role="status"
      aria-label="Đang tải nội dung / Loading content"
    >
      <Stack gap="xl">
        <Group justify="space-between" align="flex-start">
          <Stack gap={8}>
            <Skeleton height={12} width={180} radius="sm" />
            <Skeleton height={36} width={320} maw="70vw" radius="sm" />
          </Stack>
          <Skeleton height={INPUT_HEIGHT} width={96} radius="sm" />
        </Group>
        <Stack gap="lg">
          <Group gap="lg">
            <Skeleton height={INPUT_HEIGHT} width={140} radius="sm" />
            <Skeleton height={INPUT_HEIGHT} width={200} radius="sm" />
          </Group>
          <Card withBorder>
            <Stack>
              {Array.from({ length: PLACEHOLDER_FIELDS }).map((_, index) => (
                <Stack key={index} gap={6}>
                  <Skeleton height={LABEL_HEIGHT} width={120} radius="sm" />
                  <Skeleton height={INPUT_HEIGHT} radius="sm" />
                </Stack>
              ))}
            </Stack>
          </Card>
          <Skeleton height={240} radius="md" />
        </Stack>
      </Stack>
    </Box>
  );
}
