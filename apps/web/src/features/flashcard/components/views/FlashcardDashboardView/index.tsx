"use client";

import { flashcardQueries, type FlashcardSetScope } from "@englow3/api";
import {
  Alert,
  Button,
  Pagination,
  Skeleton,
  Group,
  Paper,
  SegmentedControl,
  Stack,
  Text,
} from "@mantine/core";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import {
  flashcardFiltersFromUrl,
  type FlashcardCatalogueFilters,
} from "../../../catalogueFilters";
import { api } from "@/lib/api/client";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { STATS_PERIOD_DAYS, toStatsData } from "./statsMapping";
import { FlashcardCharts } from "../../blocks/FlashcardCharts";
import { FlashcardDifficultCards } from "../../blocks/FlashcardDifficultCards";
import { FlashcardFilters } from "../../blocks/FlashcardFilters";
import { FlashcardHeader } from "../../blocks/FlashcardHeader";
import { FlashcardHeroCard } from "../../blocks/FlashcardHeroCard";
import { FlashcardHistoryTable } from "../../blocks/FlashcardHistoryTable";
import { FlashcardSetGrid } from "../../blocks/FlashcardSetGrid";
import { FlashcardSetList } from "../../blocks/FlashcardSetList";
import { FlashcardStatsSkeleton } from "../../blocks/FlashcardStatsSkeleton";
import { FlashcardStatsOverview } from "../../blocks/FlashcardStatsOverview";
import { Page } from "@/shared/components/Page";
import type { AppTranslations } from "@/shared/constants/translations";
import Link from "next/link";
import { Plus } from "lucide-react";

const PAGE_SIZE = 20;

/** Why a shelf with no filter applied is empty. */
function emptyShelfMessage(
  scope: FlashcardSetScope,
  isVi: boolean,
  t: AppTranslations,
): string {
  switch (scope) {
    case "CATALOGUE":
      return t.flashcard.noSetsPublished;
    case "MINE":
      return isVi
        ? "Bạn chưa tạo bộ thẻ nào. Bấm “Tạo bộ thẻ” để bắt đầu."
        : "You have not made a set yet. Use “Create a set” to start.";
    case "COMMUNITY":
      return isVi
        ? "Chưa có bộ thẻ công khai hay bộ thẻ nào bạn bè chia sẻ với bạn."
        : "No public sets yet, and none shared with you by friends.";
  }
}

interface FlashcardDashboardViewProps {
  initialTab?: "decks" | "stats";
  initialFilters?: FlashcardCatalogueFilters;
}

export function FlashcardDashboardView({
  initialTab = "decks",
  initialFilters = flashcardFiltersFromUrl({}),
}: FlashcardDashboardViewProps) {
  const [activeTab, setActiveTab] = useState<"decks" | "stats">(initialTab);
  const [filters, setFilters] = useState(initialFilters);
  const { q: searchQuery, topic: selectedTopic, sort: selectedSort } = filters;
  useEffect(() => {
    const restore = () => {
      const params = new URL(window.location.href).searchParams;
      const values = Object.fromEntries(
        [...params.keys()].map((key) => [key, params.get(key) ?? undefined]),
      );
      setFilters(flashcardFiltersFromUrl(values));
      setActiveTab(values.tab === "stats" ? "stats" : "decks");
    };
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);
  const changeFilters = (patch: Partial<FlashcardCatalogueFilters>) => {
    const next = { ...filters, ...patch, page: patch.page ?? 1 };
    setFilters(next);
    const url = new URL(window.location.href);
    for (const [key, value] of Object.entries(next)) {
      if (
        (key === "topic" && value === "ALL") ||
        (key === "scope" && value === "CATALOGUE") ||
        value === ""
      )
        url.searchParams.delete(key);
      else url.searchParams.set(key, String(value));
    }
    window.history.pushState(null, "", url);
  };
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const changeTab = (tab: "decks" | "stats") => {
    setActiveTab(tab);
    const url = new URL(window.location.href);
    url.searchParams.set("tab", tab);
    window.history.replaceState(null, "", url);
  };

  const { isVi, t } = useLanguage();
  const [period, setPeriod] =
    useState<keyof typeof STATS_PERIOD_DAYS>("7 Days");

  // Chỉ gọi khi người dùng mở tab thống kê - mở trang để xem bộ thẻ thì không
  // phải trả giá cho một lượt tổng hợp mình chưa nhìn tới.
  const statsQuery = useQuery({
    ...flashcardQueries.stats(api, { periodDays: STATS_PERIOD_DAYS[period] }),
    enabled: activeTab === "stats",
  });
  const statsLoading = statsQuery.isFetching;
  const statsError = statsQuery.isError;

  // Only the stats tab shows what it read: a query that is switched off still
  // holds its last answer, which the deck tab's hero must not pick up.
  const stats =
    activeTab === "stats" && statsQuery.data
      ? toStatsData(statsQuery.data, period, isVi)
      : null;

  // Read afresh on every visit, as `network-only` was: nothing is kept once the
  // shelf is left. While the next page or filter loads, the shelf's own sets
  // are not shown (the skeleton is), but what the library offers stays.
  const shelf = useQuery({
    ...flashcardQueries.shelf(api, {
      scope: filters.scope,
      size: PAGE_SIZE,
      page: filters.page - 1,
      topic: selectedTopic === "ALL" ? null : selectedTopic,
      title: searchQuery || null,
      sortBy: selectedSort,
    }),
    enabled: activeTab === "decks",
    gcTime: 0,
    placeholderData: keepPreviousData,
  });
  const loading = shelf.isFetching;
  const error = shelf.isError;
  const current = shelf.isPlaceholderData ? undefined : shelf.data;

  const sets = current?.sets.items ?? [];
  const catalogueInfo = shelf.data?.catalogueInfo;
  const totalPages = current?.sets.totalPages ?? 0;
  const totalDueCount = catalogueInfo?.totalDueCount ?? 0;
  const filteredSets = sets;

  return (
    <Page>
      <Stack gap="xl">
        <FlashcardHeader activeTab={activeTab} onTabChange={changeTab} />

        {activeTab === "decks" ? (
          <>
            {error && (
              <Alert color="warn" title={t.flashcard.couldNotLoadSets}>
                {t.dictation.checkConnectionReload}
                <Button variant="subtle" onClick={() => void shelf.refetch()}>
                  {isVi ? "Thử lại" : "Retry"}
                </Button>
              </Alert>
            )}

            <Group justify="space-between" align="center" wrap="wrap">
              <SegmentedControl
                value={filters.scope}
                onChange={(scope) =>
                  // A topic chosen on one shelf rarely exists on another.
                  changeFilters({
                    scope: scope as FlashcardSetScope,
                    topic: "ALL",
                  })
                }
                aria-label={isVi ? "Kệ bộ thẻ" : "Set shelf"}
                data={[
                  {
                    value: "CATALOGUE",
                    label: isVi ? "Thư viện" : "Library",
                  },
                  {
                    value: "MINE",
                    label: isVi ? "Của tôi" : "Mine",
                  },
                  {
                    value: "COMMUNITY",
                    label: isVi ? "Được chia sẻ" : "Shared",
                  },
                ]}
                radius="md"
              />
              <Button
                component={Link}
                href="/study/flashcards/new"
                leftSection={<Plus size={16} />}
                radius="md"
              >
                {isVi ? "Tạo bộ thẻ" : "Create a set"}
              </Button>
            </Group>

            <FlashcardHeroCard
              dueCount={totalDueCount}
              streakDays={stats?.dailyStreakDays ?? null}
              retentionPercent={stats?.selfAssessedRecallPercent ?? null}
              primarySetId={filteredSets[0]?.id ?? sets[0]?.id ?? ""}
            />

            <FlashcardFilters
              // Topics are the library's vocabulary; a learner's own set names
              // its topic freely, so the chips only make sense on the library.
              topics={
                filters.scope === "CATALOGUE"
                  ? (catalogueInfo?.topics ?? [])
                  : []
              }
              searchQuery={searchQuery}
              onSearchChange={(q) => changeFilters({ q })}
              selectedTopic={selectedTopic}
              onTopicChange={(topic) => changeFilters({ topic })}
              selectedSort={selectedSort}
              onSortChange={(sort) => changeFilters({ sort })}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
            />

            {loading ? (
              <Stack aria-busy="true">
                <Skeleton h={160} />
                <Skeleton h={160} />
              </Stack>
            ) : filteredSets.length === 0 && !error ? (
              // Trống thì nói vì sao: chưa có bộ nào, hay bộ lọc loại hết.
              // Trước đây chỗ này để trắng, trông như trang tải hỏng.
              <Paper withBorder radius="md" p="xl">
                <Text ta="center" c="dimmed" fz="sm">
                  {selectedTopic !== "ALL" || searchQuery
                    ? t.flashcard.noSetsMatchFilters
                    : emptyShelfMessage(filters.scope, isVi, t)}
                </Text>
              </Paper>
            ) : viewMode === "grid" ? (
              <FlashcardSetGrid sets={filteredSets} />
            ) : (
              <FlashcardSetList sets={filteredSets} />
            )}
            {totalPages > 1 && (
              <Pagination
                total={totalPages}
                value={filters.page}
                onChange={(page) => changeFilters({ page })}
                disabled={loading}
              />
            )}
          </>
        ) : statsError ? (
          <Alert color="warn" title={t.flashcard.couldNotLoadSets}>
            <Button onClick={() => void statsQuery.refetch()}>
              {isVi ? "Thử lại" : "Retry"}
            </Button>
          </Alert>
        ) : statsLoading && !stats ? (
          <FlashcardStatsSkeleton />
        ) : (
          stats && (
            <>
              <Group justify="flex-end">
                <SegmentedControl
                  value={period}
                  onChange={(next) =>
                    setPeriod(next as keyof typeof STATS_PERIOD_DAYS)
                  }
                  // The keys are internal ids; the labels are what a learner
                  // reads, in their language.
                  data={[
                    { value: "7 Days", label: t.flashcard.period7DaysShort },
                    { value: "30 Days", label: t.flashcard.period30DaysShort },
                    {
                      value: "3 Months",
                      label: t.flashcard.period3MonthsShort,
                    },
                    {
                      value: "All Time",
                      label: t.flashcard.periodAllTimeShort,
                    },
                  ]}
                  radius="md"
                  size="sm"
                />
              </Group>
              <FlashcardStatsOverview stats={stats} />
              <FlashcardCharts stats={stats} />
              <FlashcardDifficultCards cards={stats.difficultCards} />
              <FlashcardHistoryTable history={stats.history} />
            </>
          )
        )}
      </Stack>
    </Page>
  );
}
