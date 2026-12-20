"use client";

import { Avatar, Menu, Text, UnstyledButton } from "@mantine/core";
import {
  ChevronDown,
  CircleHelp,
  History,
  LifeBuoy,
  LogOut,
  Settings,
  ShieldCheck,
  User,
} from "lucide-react";
import Link from "next/link";

import { isBackOfficeRole, useAuth } from "@/features/auth";
import { useUserTour } from "@/features/tour";
import { EXAM_HISTORY_PATH } from "@/shared/constants/examNavigation";
import { useLanguage } from "@/shared/hooks/useLanguage";

import classes from "./SiteHeaderUserMenu.module.css";

type SiteHeaderUserMenuProps = {
  displayName: string;
  avatarUrl: string | null;
};

export function SiteHeaderUserMenu({
  displayName,
  avatarUrl,
}: SiteHeaderUserMenuProps) {
  // Đăng xuất đi qua AuthProvider chứ không gọi thẳng supabase ở đây: nếu gọi
  // thẳng thì có hai đường đăng xuất song song và context không biết đường nào
  // là chuẩn.
  const { session, signOut, isSigningOut } = useAuth();
  const { t, isVi } = useLanguage();
  const { canReplay, replay } = useUserTour();

  return (
    <Menu position="bottom-end" width={220} withinPortal>
      <Menu.Target>
        <UnstyledButton className={classes.trigger} aria-label={displayName}>
          <Avatar src={avatarUrl} name={displayName} radius="xl" size={32} />
          {/* The name needs room the bar only has from xl; below that the
              avatar stands for it, and the button keeps it as its label. */}
          <Text
            span
            fw={700}
            size="sm"
            c="ink.9"
            visibleFrom="xl"
            className={classes.name}
            title={displayName}
          >
            {displayName}
          </Text>
          <ChevronDown
            aria-hidden="true"
            size={16}
            strokeWidth={2.75}
            className={classes.chevron}
          />
        </UnstyledButton>
      </Menu.Target>

      <Menu.Dropdown>
        <Menu.Item
          component={Link}
          href="/profile"
          leftSection={<User aria-hidden="true" size={16} />}
        >
          {t.nav.profile}
        </Menu.Item>
        <Menu.Item
          component={Link}
          href="/profile"
          leftSection={<Settings aria-hidden="true" size={16} />}
        >
          {t.nav.settings}
        </Menu.Item>
        <Menu.Item
          component={Link}
          href={EXAM_HISTORY_PATH}
          leftSection={<History aria-hidden="true" size={16} />}
        >
          {t.nav.examHistory}
        </Menu.Item>
        <Menu.Item
          leftSection={<CircleHelp aria-hidden="true" size={16} />}
          disabled={!canReplay}
          onClick={replay}
        >
          {isVi ? "Hướng dẫn sử dụng" : "Website guide"}
        </Menu.Item>
        <Menu.Item
          component={Link}
          href="/support"
          leftSection={<LifeBuoy aria-hidden="true" size={16} />}
        >
          {isVi ? "Hỗ trợ / Báo lỗi" : "Support / Report an issue"}
        </Menu.Item>
        {/* Chỉ là lối tắt cho người có quyền - layout /admin tự chặn người
            không đủ quyền, nên ẩn nút không phải là chốt chặn. */}
        {isBackOfficeRole(session?.role) && (
          <>
            <Menu.Divider />
            <Menu.Item
              component={Link}
              href="/admin"
              leftSection={<ShieldCheck aria-hidden="true" size={16} />}
            >
              Trang quản trị
            </Menu.Item>
          </>
        )}
        <Menu.Divider />
        <Menu.Item
          leftSection={<LogOut aria-hidden="true" size={16} />}
          disabled={isSigningOut}
          onClick={() => void signOut()}
        >
          {t.nav.logout}
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}
