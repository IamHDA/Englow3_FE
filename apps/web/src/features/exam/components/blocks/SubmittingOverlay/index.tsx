"use client";

import { Loader, LoadingOverlay, Portal, Stack, Text } from "@mantine/core";
import { useLanguage } from "@/shared/hooks/useLanguage";

export interface SubmittingOverlayProps {
  /** The answers are being saved and handed in. */
  submitting: boolean;
  /** The server has ended the sitting; only the result is left to fetch. */
  ended: boolean;
}

/**
 * Đang nộp, hoặc phiên thi đã bị kết thúc: che toàn màn hình và chặn mọi thao
 * tác cho tới khi có kết quả, để không ai bỏ sang trang khác giữa chừng.
 */
export function SubmittingOverlay({
  submitting,
  ended,
}: SubmittingOverlayProps) {
  const { isVi } = useLanguage();
  if (!submitting && !ended) return null;

  return (
    <Portal>
      <LoadingOverlay
        visible
        zIndex={4000}
        overlayProps={{ blur: 2, backgroundOpacity: 0.8 }}
        style={{ position: "fixed", inset: 0 }}
        loaderProps={{
          children: (
            <Stack align="center" gap="sm" role="status">
              <Loader />
              <Text fw={600}>
                {ended && !submitting
                  ? isVi
                    ? "Phiên thi đã kết thúc. Đang lấy kết quả…"
                    : "The sitting has ended. Fetching your result…"
                  : isVi
                    ? "Đang nộp bài, vui lòng không rời trang…"
                    : "Submitting - please do not leave this page…"}
              </Text>
            </Stack>
          ),
        }}
      />
    </Portal>
  );
}
