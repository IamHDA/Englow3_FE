import {
  ApiError,
  userMutations,
  userQueries,
  type AdminUser,
  type Role,
} from "@englow3/api";
import { keepPreviousData, useMutation, useQuery } from "@tanstack/react-query";
import { Redirect, Stack } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, View } from "react-native";

import { useAuth } from "@/features/auth/AuthProvider";
import { api } from "@/lib/api/client";
import {
  AppText,
  Badge,
  Button,
  Card,
  Chip,
  ChipRow,
  EmptyState,
  ErrorState,
  LoadingState,
  Notice,
  Pager,
  Row,
  Screen,
  TextField,
} from "@/ui/components";
import { spacing } from "@/ui/theme";

const ROLE_LABELS: Record<Role, string> = {
  LEARNER: "Học viên",
  STAFF: "Nhân viên",
  ADMIN: "Quản trị viên",
};

const ROLE_ERRORS: Record<string, string> = {
  USER_ROLE_CHANGED:
    "Vai trò của người này vừa được người khác đổi. Hãy tải lại.",
  SELF_ROLE_CHANGE_NOT_ALLOWED: "Bạn không thể tự đổi vai trò của mình.",
  ROLE_CHANGE_INVALID: "Không thể đổi sang vai trò này.",
  USER_NOT_FOUND: "Không tìm thấy người dùng này.",
};

export default function AdminUsersScreen() {
  const { me } = useAuth();
  const [input, setInput] = useState("");
  const [term, setTerm] = useState("");
  const [role, setRole] = useState<Role | "">("");
  const [page, setPage] = useState(0);
  const [notice, setNotice] = useState<string | null>(null);

  // Nothing is kept for a search left behind, but the page on screen stays
  // until the next one arrives.
  const users = useQuery({
    ...userQueries.adminUsers(api, { term, role: role || null, page }),
    gcTime: 0,
    placeholderData: keepPreviousData,
  });
  const changeRoleOf = useMutation(userMutations.changeRole(api));
  const data = users.data ?? null;
  const failed = users.isError;

  const load = () => void users.refetch();
  useEffect(() => {
    const timer = setTimeout(() => {
      setTerm(input.trim());
      setPage(0);
    }, 400);
    return () => clearTimeout(timer);
  }, [input]);

  if (me?.role !== "ADMIN") return <Redirect href="/admin" />;

  function changeRole(user: AdminUser) {
    const options = (Object.keys(ROLE_LABELS) as Role[]).filter(
      (value) => value !== user.role,
    );
    Alert.alert(
      `Đổi vai trò của ${user.displayName}`,
      `Hiện tại: ${ROLE_LABELS[user.role]}`,
      [
        ...options.map((value) => ({
          text: ROLE_LABELS[value],
          onPress: () =>
            void changeRoleOf
              .mutateAsync({
                id: user.id,
                expectedRole: user.role,
                role: value,
              })
              .then(() => {
                setNotice(
                  `Đã đổi ${user.displayName} thành ${ROLE_LABELS[value]}.`,
                );
                load();
              })
              .catch((failure) =>
                setNotice(
                  failure instanceof ApiError
                    ? (ROLE_ERRORS[failure.code] ?? "Chưa đổi được vai trò.")
                    : "Chưa đổi được vai trò.",
                ),
              ),
        })),
        { text: "Huỷ", style: "cancel" },
      ],
    );
  }

  return (
    <Screen>
      <Stack.Screen options={{ title: "Người dùng" }} />
      <Notice
        message={notice}
        tone={notice?.startsWith("Đã") ? "success" : "danger"}
      />
      <TextField
        placeholder="Tìm theo email hoặc tên…"
        value={input}
        onChangeText={setInput}
        autoCapitalize="none"
        accessibilityLabel="Tìm người dùng"
      />
      <ChipRow>
        <Chip
          label="Tất cả"
          selected={role === ""}
          onPress={() => {
            setRole("");
            setPage(0);
          }}
        />
        {(Object.keys(ROLE_LABELS) as Role[]).map((value) => (
          <Chip
            key={value}
            label={ROLE_LABELS[value]}
            selected={role === value}
            onPress={() => {
              setRole(value);
              setPage(0);
            }}
          />
        ))}
      </ChipRow>
      {failed ? (
        <ErrorState
          message="Chưa tải được danh sách người dùng."
          onRetry={load}
        />
      ) : !data ? (
        <LoadingState />
      ) : data.items.length === 0 ? (
        <EmptyState icon="people-outline" title="Không tìm thấy ai" />
      ) : (
        <>
          {data.items.map((user) => (
            <Card key={user.id} style={{ marginBottom: spacing.sm }}>
              <Row style={{ justifyContent: "space-between" }}>
                <View style={{ flex: 1 }}>
                  <AppText variant="label">{user.displayName}</AppText>
                  <AppText variant="caption" tone="muted">
                    {user.email}
                  </AppText>
                </View>
                <Badge
                  label={ROLE_LABELS[user.role]}
                  tone={user.role === "LEARNER" ? "neutral" : "primary"}
                />
              </Row>
              <Row gap={spacing.xs} style={{ marginTop: spacing.sm }}>
                {user.id !== me.id ? (
                  <Button
                    title="Đổi vai trò"
                    size="sm"
                    variant="secondary"
                    onPress={() => changeRole(user)}
                  />
                ) : null}
              </Row>
            </Card>
          ))}
          <Pager
            page={data.page}
            totalPages={data.totalPages}
            onChange={setPage}
          />
        </>
      )}
    </Screen>
  );
}
