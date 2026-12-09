"use client";
import { Alert, Button, Group, Modal, Stack, Text } from "@mantine/core";
import { useState } from "react";
import { useLanguage } from "@/shared/hooks/useLanguage";

/** Another tab or device autosaved this content first: this tab stopped autosaving until the author chooses. */
export function AutosaveConflictModal({
  onChoose,
}: {
  onChoose: (choice: "reload" | "overwrite") => Promise<void>;
}) {
  const { isVi } = useLanguage();
  const t = (vi: string, en: string) => (isVi ? vi : en);
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  async function choose(choice: "reload" | "overwrite") {
    setPending(true);
    setFailed(false);
    try {
      await onChoose(choice);
    } catch {
      setFailed(true);
    } finally {
      setPending(false);
    }
  }
  return (
    <Modal
      opened
      onClose={() => {}}
      title={t(
        "Bản tự lưu đã đổi ở nơi khác",
        "The autosave changed elsewhere",
      )}
      centered
      closeOnClickOutside={false}
      closeOnEscape={false}
      withCloseButton={false}
    >
      <Stack>
        <Text size="sm">
          {t(
            "Một tab hoặc thiết bị khác đã tự lưu nội dung này trước. Tab này đã dừng tự lưu.",
            "Another tab or device autosaved this content first. This tab has stopped autosaving.",
          )}
        </Text>
        <Text size="sm">
          {t(
            "Tải bản mới nhất sẽ bỏ các thay đổi trong tab này. Ghi đè sẽ thay bản ở nơi kia bằng bản trong tab này.",
            "Loading the latest drops the changes in this tab. Overwriting replaces the other copy with this tab's.",
          )}
        </Text>
        {failed && (
          <Alert color="orange" role="alert">
            {t(
              "Chưa thực hiện được. Kiểm tra kết nối rồi thử lại.",
              "Could not do that. Check the connection, then retry.",
            )}
          </Alert>
        )}
        <Group justify="flex-end">
          <Button
            variant="default"
            disabled={pending}
            onClick={() => void choose("reload")}
          >
            {t("Tải bản mới nhất", "Load the latest")}
          </Button>
          <Button
            color="orange"
            loading={pending}
            onClick={() => void choose("overwrite")}
          >
            {t("Ghi đè bằng bản này", "Overwrite with this one")}
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
}
