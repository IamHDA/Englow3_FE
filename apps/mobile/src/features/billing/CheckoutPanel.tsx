import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import { useCallback, useEffect, useRef, useState } from "react";
import { AppState } from "react-native";
import { checkoutDestination, type PaymentOrder } from "@englow3/contracts";
import { useAuth } from "@/features/auth/AuthProvider";
import { rest, RestError } from "@/lib/rest";
import { randomUUID } from "@/lib/uuid";
import { AppText, Button, Card, Chip, ChipRow, Notice } from "@/ui/components";
export function CheckoutPanel({ onPaid }: { onPaid: () => void }) {
  const { me } = useAuth();
  const [enabled, setEnabled] = useState(false),
    [period, setPeriod] = useState("MONTHLY"),
    [order, setOrder] = useState<PaymentOrder | null>(null),
    [busy, setBusy] = useState(false),
    [error, setError] = useState<string | null>(null);
  const orderId = order?.id,
    orderStatus = order?.status;
  const pending = useRef(false),
    checking = useRef(false),
    keys = useRef<Record<string, string>>({}),
    paid = useRef<string | null>(null),
    onPaidRef = useRef(onPaid);
  useEffect(() => {
    onPaidRef.current = onPaid;
  }, [onPaid]);
  useEffect(() => {
    if (orderStatus === "PAID" && orderId && paid.current !== orderId) {
      paid.current = orderId;
      onPaidRef.current();
    }
  }, [orderId, orderStatus]);
  useFocusEffect(
    useCallback(() => {
      if (!me?.id) return;
      let active = true;
      void Promise.all([
        rest<{ available: boolean }>("/account/billing"),
        rest<PaymentOrder[]>("/account/billing/orders"),
      ])
        .then(([config, orders]) => {
          if (active) {
            setEnabled(config.available);
            if (orders[0]) setOrder(orders[0]);
          }
        })
        .catch(() => {
          if (active)
            setError("Không tải được trạng thái thanh toán. Thử lại sau.");
        });
      return () => {
        active = false;
      };
    }, [me?.id]),
  );
  useEffect(() => {
    if (!orderId || !["CREATING", "PENDING"].includes(orderStatus ?? ""))
      return;
    let active = true;
    const timer = setInterval(() => {
      if (checking.current || AppState.currentState !== "active") return;
      checking.current = true;
      void rest<PaymentOrder>(`/account/billing/orders/${orderId}`)
        .then((v) => {
          if (active) setOrder(v);
        })
        .catch(() => undefined)
        .finally(() => {
          checking.current = false;
        });
    }, 10000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [orderId, orderStatus]);
  async function refresh(id: string) {
    if (checking.current) return;
    checking.current = true;
    try {
      setOrder(await rest<PaymentOrder>(`/account/billing/orders/${id}`));
      setError(null);
    } catch {
      setError(
        "Chưa xác minh được thanh toán. Không cần chuyển tiền lần nữa; hãy cập nhật trạng thái sau.",
      );
    } finally {
      checking.current = false;
    }
  }
  async function openCheckout(value: PaymentOrder) {
    if (!value.checkoutUrl) return;
    await WebBrowser.openBrowserAsync(checkoutDestination(value.checkoutUrl));
    await refresh(value.id);
  }
  async function start() {
    if (pending.current || !me) return;
    pending.current = true;
    setBusy(true);
    setError(null);
    try {
      const identity = `englow3:checkout:${me.id}:${period}`;
      const fresh =
        order?.status === "PAID" ||
        order?.status === "EXPIRED" ||
        order?.status === "CANCELLED";
      let key: string | undefined = keys.current[period];
      if (!fresh)
        try {
          key = key ?? (await AsyncStorage.getItem(identity)) ?? undefined;
        } catch {
          /* In-memory idempotency remains available. */
        }
      if (!key || fresh) key = randomUUID();
      keys.current[period] = key;
      try {
        await AsyncStorage.setItem(identity, key);
      } catch {
        /* A checkout can still proceed. */
      }
      const result = await rest<PaymentOrder>("/account/billing/orders", {
        method: "POST",
        body: { clientKey: key, billingPeriod: period },
      });
      setOrder(result);
      if (result.status === "PENDING" && result.checkoutUrl)
        await openCheckout(result);
    } catch (f) {
      setError(
        f instanceof RestError && f.code === "BILLING_UNAVAILABLE"
          ? "Thanh toán chưa được cấu hình. Liên hệ hỗ trợ để nâng cấp."
          : "Chưa tạo được đơn hàng. Giữ màn hình này và thử lại để dùng cùng mã yêu cầu.",
      );
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }
  const states: Record<string, string> = {
    CREATING: "Đang tạo / xác minh đơn",
    PENDING: "Đang chờ thanh toán",
    PAID: "Đã xác minh và cập nhật gói",
    CANCELLED: "Đã hủy",
    EXPIRED: "Đơn đã hết hạn",
  };
  return (
    <Card>
      <AppText variant="heading">Thanh toán Pro</AppText>
      <AppText tone="muted">
        Giá được xác nhận từ máy chủ khi tạo đơn. Gói chỉ cập nhật sau khi máy
        chủ xác minh thanh toán.
      </AppText>
      <Notice
        tone="info"
        message={
          !enabled
            ? "Thanh toán trực tuyến chưa được cấu hình. Bạn có thể liên hệ đội ngũ để nâng cấp thủ công."
            : null
        }
      />
      <ChipRow>
        <Chip
          label="Một tháng"
          selected={period === "MONTHLY"}
          onPress={() => {
            if (!busy) setPeriod("MONTHLY");
          }}
        />
        <Chip
          label="Một năm"
          selected={period === "YEARLY"}
          onPress={() => {
            if (!busy) setPeriod("YEARLY");
          }}
        />
      </ChipRow>
      {order ? (
        <>
          <AppText variant="label">{states[order.status]}</AppText>
          <AppText>
            {order.amount.toLocaleString("vi-VN")}đ ·{" "}
            {order.billingPeriod === "MONTHLY" ? "Một tháng" : "Một năm"}
          </AppText>
          <AppText variant="caption" tone="muted">
            Mã đơn: {order.id}
          </AppText>
        </>
      ) : null}
      <Notice message={error} />
      <Button
        title={
          order?.status === "PAID"
            ? "Mua / gia hạn lần mới"
            : "Tạo đơn thanh toán"
        }
        loading={busy}
        disabled={!enabled || me?.role !== "LEARNER"}
        onPress={() => void start()}
      />
      {order?.status === "PENDING" && order.checkoutUrl ? (
        <Button
          title="Tiếp tục thanh toán"
          disabled={busy}
          variant="secondary"
          onPress={() => {
            setBusy(true);
            void openCheckout(order)
              .catch(() => setError("Không mở được trang thanh toán."))
              .finally(() => setBusy(false));
          }}
        />
      ) : null}
      {order ? (
        <Button
          title="Cập nhật trạng thái"
          disabled={busy}
          variant="ghost"
          onPress={() => void refresh(order.id)}
        />
      ) : null}
    </Card>
  );
}
