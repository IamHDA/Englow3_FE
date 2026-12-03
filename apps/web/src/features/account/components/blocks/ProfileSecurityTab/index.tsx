"use client";

import {
  Button,
  Divider,
  Group,
  Paper,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { KeyRound, Mail, ShieldAlert } from "lucide-react";
import { useState } from "react";

import { useLanguage } from "@/shared/hooks/useLanguage";
import { sendPasswordResetLink } from "@/features/auth/api/authClient";
import { authErrorMessage } from "@/features/auth/authErrorMessage";
import type { AccountProfile } from "../../../types";
import { ProfileDataCard } from "../ProfileDataCard";

import classes from "./ProfileSecurityTab.module.css";

type ProfileSecurityTabProps = {
  profile: NonNullable<AccountProfile>;
};

export function ProfileSecurityTab({ profile }: ProfileSecurityTabProps) {
  const { t, isVi } = useLanguage();
  const [isSendingReset, setIsSendingReset] = useState(false);

  async function handleResetPassword() {
    setIsSendingReset(true);
    const notificationId = notifications.show({
      loading: true,
      autoClose: false,
      withCloseButton: false,
      title: t.account.sendingEmail,
      message: t.account.sendingEmailDesc,
    });

    try {
      const { error } = await sendPasswordResetLink(profile.email);

      if (error) {
        notifications.update({
          id: notificationId,
          loading: false,
          autoClose: true,
          withCloseButton: true,
          color: "warn",
          title: t.account.resetEmailErrorTitle,
          message: authErrorMessage(error, isVi),
        });
        return;
      }

      notifications.update({
        id: notificationId,
        loading: false,
        autoClose: true,
        withCloseButton: true,
        color: "teal",
        title: t.account.resetEmailSentTitle,
        message: `${t.account.resetEmailSentDesc} (${profile.email})`,
      });
    } catch {
      notifications.update({
        id: notificationId,
        loading: false,
        autoClose: true,
        withCloseButton: true,
        color: "warn",
        title: t.account.connectionErrorTitle,
        message: t.account.connectionErrorDesc,
      });
    } finally {
      setIsSendingReset(false);
    }
  }

  return (
    <Stack gap="lg" className={classes.tabContainer}>
      {/* Password Reset Card */}
      <Paper
        radius="lg"
        withBorder
        p={{ base: "lg", sm: "xl" }}
        className={classes.paper}
      >
        <Stack gap="md">
          <Group justify="space-between" align="center" wrap="wrap">
            <Group gap="xs">
              <ThemeIcon color="orange.5" variant="light" size="lg" radius="md">
                <KeyRound size={20} />
              </ThemeIcon>
              <Stack gap={2}>
                <Title order={3} fz={18} fw={700} c="ink.9">
                  {t.account.accountPasswordTitle}
                </Title>
              </Stack>
            </Group>

            <Button
              variant="light"
              color="orange"
              radius="md"
              leftSection={<Mail size={16} />}
              loading={isSendingReset}
              onClick={handleResetPassword}
            >
              {t.account.sendResetEmail}
            </Button>
          </Group>

          <Divider />

          <Paper
            p="md"
            radius="md"
            withBorder
            className={classes.securityAdvice}
          >
            <Group gap="xs" align="flex-start">
              <ShieldAlert size={18} className={classes.warningIcon} />
              <Text size="xs" c="ink.7" style={{ flex: 1 }}>
                {t.account.resetLinkValidNotice}
              </Text>
            </Group>
          </Paper>
        </Stack>
      </Paper>

      <ProfileDataCard email={profile.email} />
    </Stack>
  );
}
