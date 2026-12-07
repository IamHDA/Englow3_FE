"use client";
import {
  ApiError,
  userKeys,
  userMutations,
  userQueries,
  type AdminUser,
  type Role,
} from "@englow3/api";
import {
  Alert,
  Badge,
  Button,
  Group,
  Modal,
  Pagination,
  Select,
  Skeleton,
  Stack,
  Table,
  Text,
  TextInput,
} from "@mantine/core";
import { useDebouncedValue } from "@mantine/hooks";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Search } from "lucide-react";
import { useState } from "react";
import { api } from "@/lib/api/client";
import { Page, PageHeader } from "@/shared/components/Page";
import { useLanguage } from "@/shared/hooks/useLanguage";

export function AdminUsersView() {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const [term, setTerm] = useState("");
  const [debounced] = useDebouncedValue(term, 300);
  const [role, setRole] = useState<Role | "">("");
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<AdminUser | null>(null);
  const [nextRole, setNextRole] = useState<Role>("LEARNER");
  const [error, setError] = useState<string | null>(null);
  const queryClient = useQueryClient();
  // Every search, and every reload after a role change or a failure, shows the
  // skeleton until it answers; nothing is kept for a search left behind.
  const loaded = useQuery({
    ...userQueries.adminUsers(api, {
      term: debounced,
      role: role || null,
      page,
    }),
    gcTime: 0,
  });
  const loading = loaded.isFetching;
  const { mutateAsync: changeRole, isPending: busy } = useMutation(
    userMutations.changeRole(api),
  );
  async function save() {
    if (!selected || busy) return;
    setError(null);
    try {
      await changeRole({
        id: selected.id,
        expectedRole: selected.role,
        role: nextRole,
      });
      setSelected(null);
      await queryClient.invalidateQueries({ queryKey: userKeys.anyAdminUsers });
    } catch (failure) {
      const code = failure instanceof ApiError ? failure.code : "UNKNOWN";
      setError(
        code === "SELF_ROLE_CHANGE_NOT_ALLOWED"
          ? tr(
              "Nhờ một Admin khác đổi quyền của bạn.",
              "Ask another administrator to change your role.",
            )
          : code === "USER_ROLE_CHANGED"
            ? tr(
                "Quyền đã được thay đổi. Đóng hộp thoại và tải lại danh sách.",
                "This role changed. Close the dialog and reload the list.",
              )
            : tr(
                "Không lưu được. Kiểm tra kết nối hoặc đăng nhập lại nếu quyền đã thay đổi.",
                "Could not save. Check your connection or sign in again if your access changed.",
              ),
      );
    }
  }
  return (
    <Page>
      <PageHeader title={tr("Người dùng & phân quyền", "Users & roles")} />
      <Stack gap="lg">
        <Group align="end">
          <TextInput
            label={tr("Tìm theo tên hoặc email", "Search name or email")}
            placeholder={tr("Ví dụ: Minh hoặc minh@…", "e.g. Minh or minh@…")}
            leftSection={<Search size={16} aria-hidden />}
            value={term}
            maxLength={200}
            onChange={(e) => {
              setTerm(e.currentTarget.value);
              setPage(0);
            }}
          />
          <Select
            label={tr("Vai trò", "Role")}
            data={[
              { value: "", label: tr("Tất cả", "All") },
              "LEARNER",
              "STAFF",
              "ADMIN",
            ]}
            value={role}
            onChange={(v) => {
              setRole((v ?? "") as Role | "");
              setPage(0);
            }}
          />
          {/* No standing "Refresh": the list follows the search and the role
              as they change. Reloading by hand is for a failed load, below. */}
        </Group>
        {loading ? (
          <Skeleton height={240} />
        ) : loaded.isError ? (
          <Alert color="orange" role="alert">
            <Group justify="space-between">
              {tr(
                "Không tải được danh sách. Kiểm tra kết nối rồi thử lại.",
                "Could not load users. Check your connection and retry.",
              )}
              <Button
                size="xs"
                variant="light"
                onClick={() => void loaded.refetch()}
              >
                {tr("Thử lại", "Retry")}
              </Button>
            </Group>
          </Alert>
        ) : (
          <>
            <Table.ScrollContainer minWidth={560}>
              <Table>
                <Table.Thead>
                  <Table.Tr>
                    <Table.Th>{tr("Người dùng", "User")}</Table.Th>
                    <Table.Th>Email</Table.Th>
                    <Table.Th>{tr("Vai trò", "Role")}</Table.Th>
                    <Table.Th>{tr("Thao tác", "Action")}</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {loaded.data?.items.map((user) => (
                    <Table.Tr key={user.id}>
                      <Table.Td>{user.displayName}</Table.Td>
                      <Table.Td>{user.email}</Table.Td>
                      <Table.Td>
                        <Badge>{user.role}</Badge>
                      </Table.Td>
                      <Table.Td>
                        <Button
                          variant="light"
                          size="xs"
                          onClick={() => {
                            setSelected(user);
                            setNextRole(user.role);
                            setError(null);
                          }}
                        >
                          {tr("Đổi quyền", "Change role")}
                        </Button>
                      </Table.Td>
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </Table>
            </Table.ScrollContainer>
            {loaded.data?.items.length === 0 && (
              <Text>{tr("Không tìm thấy người dùng.", "No users found.")}</Text>
            )}
            {(loaded.data?.totalPages ?? 0) > 1 && (
              <Pagination
                value={page + 1}
                total={loaded.data?.totalPages ?? 1}
                onChange={(v) => setPage(v - 1)}
              />
            )}
          </>
        )}
        <Modal
          opened={selected !== null}
          onClose={() => {
            if (!busy) setSelected(null);
          }}
          title={selected?.email}
          closeOnClickOutside={!busy}
          closeOnEscape={!busy}
          withCloseButton={!busy}
        >
          {selected && (
            <Stack>
              <Alert>
                {tr(
                  "Quyền quản trị cũ bị chặn ngay tại backend; người dùng cần đăng nhập lại để nhận quyền mới.",
                  "Old privileged access is blocked by the backend immediately; the user must sign in again to receive the new role.",
                )}
              </Alert>
              <Select
                label={tr("Vai trò mới", "New role")}
                data={["LEARNER", "STAFF", "ADMIN"]}
                value={nextRole}
                onChange={(v) => setNextRole(v as Role)}
                allowDeselect={false}
                disabled={busy}
              />
              {error && (
                <Alert color="orange" role="alert">
                  {error}
                </Alert>
              )}
              <Button
                loading={busy}
                disabled={nextRole === selected.role}
                onClick={() => void save()}
              >
                {tr("Lưu thay đổi quyền", "Save role change")}
              </Button>
            </Stack>
          )}
        </Modal>
      </Stack>
    </Page>
  );
}
