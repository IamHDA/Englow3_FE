import { accountMutations } from "@englow3/api";
import { useMutation } from "@tanstack/react-query";
import { File, Paths } from "expo-file-system";
import { Stack } from "expo-router";
import * as Sharing from "expo-sharing";
import { useRef, useState } from "react";

import { api } from "@/lib/api/client";
import { errorMessage } from "@/lib/errors";
import { AppText, Button, Card, Notice, Screen } from "@/ui/components";

export default function AccountDataScreen() {
  const exportData = useMutation(accountMutations.exportData(api));
  const busy = useRef(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  async function download() {
    if (busy.current) return;
    busy.current = true;
    setLoading(true);
    setError(null);
    setDone(false);
    let file: File | undefined;
    try {
      if (!(await Sharing.isAvailableAsync())) {
        setError(
          "Thiết bị chưa hỗ trợ lưu/chia sẻ tệp. Bạn có thể tải dữ liệu tại Hồ sơ trên website Englow3.",
        );
        return;
      }
      const data = await exportData.mutateAsync();
      file = new File(Paths.cache, `englow3-data-${Date.now()}.json`);
      file.create({ overwrite: true });
      file.write(JSON.stringify(data, null, 2));
      await Sharing.shareAsync(file.uri, {
        mimeType: "application/json",
        UTI: "public.json",
        dialogTitle: "Lưu dữ liệu Englow3",
      });
      setDone(true);
    } catch (failure) {
      // Cả việc ghi tệp và chia sẻ cũng có thể lỗi: câu nhắc dung lượng chỉ dành cho lỗi không do máy chủ.
      setError(
        errorMessage(
          failure,
          {},
          "Chưa xuất được dữ liệu. Kiểm tra kết nối, dung lượng thiết bị rồi thử lại.",
        ),
      );
    } finally {
      try {
        if (file?.exists) file.delete();
      } catch {
        /* The OS also expires cache files. */
      }
      // The export is the learner's whole history: not kept in memory once written.
      exportData.reset();
      busy.current = false;
      setLoading(false);
    }
  }

  return (
    <Screen>
      <Stack.Screen options={{ title: "Dữ liệu của tôi" }} />
      <Card>
        <AppText variant="heading">Xuất dữ liệu tài khoản</AppText>
        <AppText>
          Nhận tệp JSON gồm hồ sơ, lịch sử học, bộ thẻ cá nhân, bài viết và bình
          luận bạn đã gửi. Mỗi nhóm tối đa 20.000 bản ghi; thông tin giới hạn
          nằm trong exportMetadata.
        </AppText>
        <AppText tone="muted">
          Tệp có thông tin riêng tư. Chọn Lưu vào tệp hoặc nơi lưu trữ bạn tin
          cậy trong bảng chia sẻ của thiết bị.
        </AppText>
        <Notice tone="danger" message={error} />
        <Notice
          tone="info"
          message={
            done
              ? "Đã mở bảng lưu/chia sẻ. Kiểm tra nơi bạn đã chọn để nhận tệp."
              : null
          }
        />
        <Button
          title="Xuất và lưu tệp JSON"
          icon="download-outline"
          loading={loading}
          onPress={() => void download()}
        />
      </Card>
    </Screen>
  );
}
