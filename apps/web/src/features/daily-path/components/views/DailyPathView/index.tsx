"use client";

import { progressQueries } from "@englow3/api";
import { Alert, Anchor, Button, Grid, Skeleton, Stack } from "@mantine/core";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import React from "react";

import { DailyPathRoadmap } from "../../blocks/DailyPathRoadmap";
import { DailyQuestsCard } from "../../blocks/DailyQuestsCard";
import { DailyStreakBanner } from "../../blocks/DailyStreakBanner";
import { api } from "@/lib/api/client";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { Page, PageHeader } from "@/shared/components/Page";

export function DailyPathView() {
  const { t, isVi } = useLanguage();

  // Lộ trình là một view trên các bảng hoạt động, không phải bản kế hoạch được
  // lưu, nên lần nào mở cũng phải lấy lại: vừa ôn xong một buổi mà vẫn thấy
  // "còn 12 thẻ đến hạn" thì còn tệ hơn là chờ thêm một nhịp.
  const {
    data: path,
    isFetching: pathLoading,
    error: pathError,
    refetch: refetchPath,
  } = useQuery(progressQueries.dailyPath(api));

  return (
    <Page>
      <Stack gap="xl">
        <PageHeader title={t.dailyPath.pageTitle} />

        {pathError && !path && (
          <Alert color="warn" title={t.dailyPath.couldNotLoadPath}>
            <Stack gap="sm" align="flex-start">
              <span>{t.dictation.checkConnectionReload}</span>
              <Button
                variant="light"
                onClick={() => void refetchPath()}
                loading={pathLoading}
              >
                {t.common.retry}
              </Button>
            </Stack>
          </Alert>
        )}

        {path ? (
          <DailyStreakBanner
            streakDays={path.streakDays}
            totalXp={path.totalXp}
            level={path.level}
            xpIntoLevel={path.xpIntoLevel}
            levelCostXp={path.levelCostXp}
          />
        ) : !pathError ? (
          <Skeleton height={180} radius="lg" />
        ) : null}

        {path && (
          <Alert color="blue" variant="light" radius="md">
            {path.roadmapStageTitle ? (
              <>
                {isVi ? "Theo lộ trình của bạn: " : "From your roadmap: "}
                <b>{path.roadmapStageTitle}</b>.{" "}
                <Anchor component={Link} href="/study/roadmap" size="sm">
                  {isVi ? "Xem lộ trình" : "See the roadmap"}
                </Anchor>
              </>
            ) : (
              <>
                {isVi
                  ? "Bạn chưa có lộ trình đang chạy, nên đây là gợi ý chung. "
                  : "You have no active roadmap, so these are general suggestions. "}
                <Anchor component={Link} href="/study/roadmap" size="sm">
                  {isVi
                    ? "Tạo lộ trình theo mục tiêu"
                    : "Make a roadmap to your goal"}
                </Anchor>
              </>
            )}
          </Alert>
        )}

        <Grid gap="md">
          <Grid.Col span={{ base: 12, md: 8 }}>
            {path ? (
              <DailyPathRoadmap tasks={path.tasks} />
            ) : (
              !pathError && (
                <Skeleton height={420} radius="md" visible={pathLoading} />
              )
            )}
          </Grid.Col>
          <Grid.Col span={{ base: 12, md: 4 }}>
            {path ? (
              <DailyQuestsCard quests={path.quests} />
            ) : !pathError ? (
              <Skeleton height={280} radius="md" visible={pathLoading} />
            ) : null}
          </Grid.Col>
        </Grid>
      </Stack>
    </Page>
  );
}
