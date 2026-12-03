"use client";

import { Button, Group, Stack, Text, Title } from "@mantine/core";
import Link from "next/link";

import { useLanguage } from "@/shared/hooks/useLanguage";

type RouteErrorStateProps = {
  reset: () => void;
  /** Where "go back" leads: the start of the area the error happened in. */
  back: { href: string; vi: string; en: string };
};

/**
 * What an `error.tsx` boundary shows. A boundary renders inside the layouts
 * above it, so one placed in an area with its own frame (the admin shell, the
 * chat list) keeps that frame and sends the person back to the start of the
 * area rather than to the learner home page.
 */
export function RouteErrorState({ reset, back }: RouteErrorStateProps) {
  const { isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  return (
    <Stack align="center" p="xl" py={80} role="alert">
      <Title order={2}>
        {tr("Chưa mở được trang này", "This page did not open")}
      </Title>
      <Text ta="center">
        {tr(
          "Có lỗi khi tải trang. Bạn có thể thử lại hoặc quay về.",
          "Something went wrong loading the page. Try again or go back.",
        )}
      </Text>
      <Group>
        <Button onClick={reset}>{tr("Thử lại", "Try again")}</Button>
        <Button component={Link} href={back.href} variant="default">
          {tr(back.vi, back.en)}
        </Button>
      </Group>
    </Stack>
  );
}
