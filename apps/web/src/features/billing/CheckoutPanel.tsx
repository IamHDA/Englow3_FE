"use client";
import { useVisiblePolling } from "@/shared/hooks/useVisiblePolling";
import { useContext, useEffect, useRef, useState } from "react";
import {
  Alert,
  Button,
  Group,
  Paper,
  Select,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import Link from "next/link";
import { checkoutDestination, type PaymentOrder } from "@englow3/contracts";
import { AuthContext } from "@/features/auth/context";
import { rest, RestError } from "@/shared/network/rest";
import { useLanguage } from "@/shared/hooks/useLanguage";
export function CheckoutPanel({
  onAvailable,
}: {
  onAvailable?: (v: boolean) => void;
}) {
  const owner = useContext(AuthContext)?.session?.userId;
  const { isVi } = useLanguage();
  const tr = (v: string, e: string) => (isVi ? v : e);
  const [enabled, setEnabled] = useState(false),
    [period, setPeriod] = useState("MONTHLY"),
    [order, setOrder] = useState<PaymentOrder | null>(null),
    [busy, setBusy] = useState(false),
    [error, setError] = useState<string | null>(null);
  const pending = useRef(false),
    checking = useRef(false),
    keys = useRef<Record<string, string>>({});
  useEffect(() => {
    if (!owner) return;
    let active = true;
    void rest<{ available: boolean }>("/account/billing")
      .then((v) => {
        if (active) {
          setEnabled(v.available);
          onAvailable?.(v.available);
        }
      })
      .catch(() => undefined);
    const id = new URLSearchParams(window.location.search).get("payment");
    const request =
      id && /^[0-9a-f-]{36}$/i.test(id)
        ? rest<PaymentOrder>(`/account/billing/orders/${id}`).then((v) => [v])
        : rest<PaymentOrder[]>("/account/billing/orders");
    void request
      .then((rows) => {
        if (active && rows[0]) setOrder(rows[0]);
      })
      .catch(() => {
        if (active)
          setError(
            tr(
              "Không tải được trạng thái đơn hàng.",
              "Could not load the order status.",
            ),
          );
      });
    return () => {
      active = false;
    };
    // Language changes do not restart payment verification.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [owner, onAvailable]);
  useVisiblePolling(
    async () => {
      if (!order || checking.current) return;
      checking.current = true;
      try {
        setOrder(
          await rest<PaymentOrder>(`/account/billing/orders/${order.id}`),
        );
      } finally {
        checking.current = false;
      }
    },
    !!order && ["CREATING", "PENDING"].includes(order.status),
    10000,
  );
  async function start(fresh = false) {
    if (pending.current || !owner) return;
    pending.current = true;
    setBusy(true);
    setError(null);
    try {
      const identity = `englow3:checkout:${owner}:${period}`;
      let key: string | undefined = keys.current[period];
      try {
        if (!fresh) key = key ?? sessionStorage.getItem(identity) ?? undefined;
      } catch {
        /* In-memory keys still prevent duplicate clicks. */
      }
      if (!key || fresh) key = crypto.randomUUID();
      keys.current[period] = key;
      try {
        sessionStorage.setItem(identity, key);
      } catch {
        /* Checkout remains usable without storage. */
      }
      const result = await rest<PaymentOrder>("/account/billing/orders", {
        method: "POST",
        body: { clientKey: key, billingPeriod: period },
      });
      setOrder(result);
      if (result.checkoutUrl && result.status === "PENDING")
        window.location.assign(checkoutDestination(result.checkoutUrl));
    } catch (f) {
      setError(
        f instanceof RestError && f.code === "BILLING_UNAVAILABLE"
          ? tr(
              "Thanh toán chưa được cấu hình. Vui lòng liên hệ hỗ trợ.",
              "Checkout is not configured. Contact support.",
            )
          : tr(
              "Chưa tạo được đơn. Giữ trang này và thử lại để dùng cùng mã yêu cầu.",
              "The order could not be created. Retry here to reuse the same request key.",
            ),
      );
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }
  async function refresh() {
    if (!order || checking.current) return;
    checking.current = true;
    setBusy(true);
    try {
      setOrder(await rest<PaymentOrder>(`/account/billing/orders/${order.id}`));
      setError(null);
    } catch {
      setError(
        tr(
          "Chưa xác minh được thanh toán. Không cần chuyển tiền lần nữa; hãy thử cập nhật lại.",
          "Payment verification is unavailable. Do not pay again; retry the status check.",
        ),
      );
    } finally {
      checking.current = false;
      setBusy(false);
    }
  }
  if (!owner)
    return (
      <Text>
        <Link href="/auth/login?next=%2Fpricing">
          {tr(
            "Đăng nhập để xem đơn hàng và nâng cấp Pro",
            "Sign in to view orders and upgrade to Pro",
          )}
        </Link>
      </Text>
    );
  return (
    <Paper id="checkout" withBorder p="lg">
      <Stack>
        <Title order={2}>{tr("Thanh toán Pro", "Pro checkout")}</Title>
        <Text>
          {tr(
            "Giá được xác nhận từ máy chủ khi tạo đơn. Gói chỉ được cập nhật sau khi máy chủ xác minh thanh toán.",
            "The server confirms the price when creating the order. Your plan changes only after payment verification.",
          )}
        </Text>
        {!enabled ? (
          <Alert color="orange">
            {tr(
              "Thanh toán trực tuyến chưa được cấu hình. Bạn vẫn có thể liên hệ đội ngũ để nâng cấp thủ công.",
              "Online checkout is not configured. You can contact the team for a manual upgrade.",
            )}
          </Alert>
        ) : null}
        <Select
          label={tr("Chu kỳ", "Billing period")}
          value={period}
          disabled={busy}
          onChange={(v) => setPeriod(v ?? "MONTHLY")}
          data={[
            { value: "MONTHLY", label: tr("Một tháng", "One month") },
            { value: "YEARLY", label: tr("Một năm", "One year") },
          ]}
        />
        {order ? (
          <Alert color={order.status === "PAID" ? "teal" : "blue"}>
            <Text fw={600}>
              {order.status === "PAID"
                ? tr(
                    "Đã xác minh thanh toán và cập nhật gói",
                    "Payment verified; plan updated",
                  )
                : order.status === "CREATING"
                  ? tr(
                      "Đang tạo / xác minh đơn hàng",
                      "Creating / verifying the order",
                    )
                  : order.status}
            </Text>
            <Text>
              {order.amount.toLocaleString(isVi ? "vi-VN" : "en-US")} VND ·{" "}
              {order.billingPeriod}
            </Text>
            <Text size="sm">
              {tr("Mã đơn", "Order")}: {order.id}
            </Text>
          </Alert>
        ) : null}
        {error ? <Alert color="red">{error}</Alert> : null}
        <Group>
          <Button
            loading={busy}
            disabled={!enabled}
            onClick={() =>
              void start(
                order?.status === "PAID" ||
                  order?.status === "EXPIRED" ||
                  order?.status === "CANCELLED",
              )
            }
          >
            {order?.status === "PAID"
              ? tr("Mua / gia hạn lần mới", "Purchase another term")
              : tr("Tạo đơn thanh toán", "Create checkout")}
          </Button>
          {order?.checkoutUrl && order.status === "PENDING" ? (
            <Button
              variant="light"
              disabled={busy}
              onClick={() => {
                try {
                  window.location.assign(
                    checkoutDestination(order.checkoutUrl!),
                  );
                } catch {
                  setError("Đường dẫn thanh toán không hợp lệ.");
                }
              }}
            >
              {tr("Tiếp tục thanh toán", "Continue checkout")}
            </Button>
          ) : null}
          {order ? (
            <Button
              variant="subtle"
              loading={busy}
              onClick={() => void refresh()}
            >
              {tr("Cập nhật trạng thái", "Refresh status")}
            </Button>
          ) : null}
          {order?.status === "PAID" ? (
            <Button component={Link} href="/profile" variant="light">
              {tr("Xem gói của tôi", "View my plan")}
            </Button>
          ) : null}
        </Group>
      </Stack>
    </Paper>
  );
}
