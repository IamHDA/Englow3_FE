"use client";
import { Alert, Button, Group, Modal, Stack, Text } from "@mantine/core";
import { useState } from "react";
import { useLanguage } from "@/shared/hooks/useLanguage";

/**
 * The autosave was written on a version of the content that someone has since
 * saved over. It is not thrown away on its own: the author decides, and the
 * choice that keeps it says what it costs.
 */
export function StaleAutosaveModal({
  savedAt,
  onUse,
  onDiscard,
  onDownload,
}: {
  /** When the autosave was written. */
  savedAt: Date;
  onUse: () => void;
  onDiscard: () => Promise<void>;
  onDownload: () => void;
}) {
  const { isVi } = useLanguage();
  const t = (vi: string, en: string) => (isVi ? vi : en);
  const [discarding, setDiscarding] = useState(false);
  const time = savedAt.toLocaleString(isVi ? "vi-VN" : "en-US");
  return (
    <Modal
      opened
      onClose={() => {}}
      title={t(
        "Có bản tự lưu từ phiên bản cũ",
        "An autosave from an older version",
      )}
      centered
      closeOnClickOutside={false}
      closeOnEscape={false}
      withCloseButton={false}
    >
      <Stack>
        <Text size="sm">
          {t(
            `Bản tự lưu lúc ${time} được soạn trên một phiên bản cũ hơn của nội dung này. Có thể người khác đã lưu nháp sau đó.`,
            `The autosave from ${time} was written on an older version of this content. Someone may have saved a draft since.`,
          )}
        </Text>
        <Alert color="orange">
          {t(
            "Nếu dùng bản tự lưu rồi bấm Lưu nháp, thay đổi mà người đó đã lưu sẽ bị ghi đè.",
            "If you use the autosave and then save the draft, the changes the other person saved are overwritten.",
          )}
        </Alert>
        <Group justify="flex-end">
          <Button variant="subtle" onClick={onDownload}>
            {t("Tải về", "Download")}
          </Button>
          <Button
            variant="default"
            loading={discarding}
            onClick={async () => {
              setDiscarding(true);
              try {
                await onDiscard();
              } finally {
                setDiscarding(false);
              }
            }}
          >
            {t("Bỏ", "Discard")}
          </Button>
          <Button color="orange" disabled={discarding} onClick={onUse}>
            {t("Dùng bản tự lưu", "Use the autosave")}
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
}
