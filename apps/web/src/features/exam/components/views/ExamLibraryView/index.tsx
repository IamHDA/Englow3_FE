"use client";

import { paginationControlProps } from "@/shared/a11y/paginationControls";

import { useMemo, useState } from "react";
import Link from "next/link";
import { History } from "lucide-react";
import {
  Button,
  Center,
  Group,
  Pagination,
  SimpleGrid,
  Stack,
  Text,
} from "@mantine/core";

import { examQueries } from "@englow3/api";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api/client";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { ExamCard } from "../../blocks/ExamCard";
import { ExamEmptyState } from "../../blocks/ExamEmptyState";
import { ProductiveSkillsNotice } from "../../blocks/ProductiveSkillsNotice";
import { ExamFilters } from "../../blocks/ExamFilters";
import { ExamLibrarySkeleton } from "../../blocks/ExamLibrarySkeleton";
import {
  EXAM_LIBRARY_PAGE_SIZE,
  EXAM_TYPE_TABS,
} from "../../../constants/examLibrary";
import type { ExamFiltersState } from "../../../types";
import {
  ExamType,
  type CertificateType,
  type CertificateVariant,
  type ExamSortBy,
  type TargetLevel,
} from "@englow3/api";
import { Page, PageHeader } from "@/shared/components/Page";
import { EXAM_HISTORY_PATH } from "@/shared/constants/examNavigation";

const PAGE_SIZE = EXAM_LIBRARY_PAGE_SIZE;

export function ExamLibraryView() {
  const { t, isVi } = useLanguage();
  const [filters, setFilters] = useState<ExamFiltersState>({
    searchQuery: "",
    tabId: "all",
    skill: "ALL",
    targetLevel: "ALL",
    attemptStatus: "ALL",
    sortBy: "NEWEST",
    page: 0,
  });

  const activeTab = useMemo(
    () => EXAM_TYPE_TABS.find((t) => t.id === filters.tabId),
    [filters.tabId],
  );
  // Writing and Speaking are practised in their own module; the notice points
  // there, and an empty mock-exam list under it would only repeat the point.
  const productiveFocus =
    filters.skill === "WRITING" || filters.skill === "SPEAKING";

  const queryVariables = useMemo(() => {
    return {
      examType: ExamType.MOCK,
      certificateType: activeTab?.certificateType as
        CertificateType | undefined,
      certificateVariant: activeTab?.certificateVariant as
        CertificateVariant | undefined,
      targetLevel:
        filters.targetLevel !== "ALL"
          ? (filters.targetLevel as TargetLevel)
          : undefined,
      title: filters.searchQuery ? filters.searchQuery.trim() : undefined,
      // Ordered by the server over the whole catalogue, so the order holds across pages.
      sortBy: filters.sortBy as ExamSortBy,
      page: filters.page,
      size: PAGE_SIZE,
    };
  }, [
    activeTab,
    filters.targetLevel,
    filters.searchQuery,
    filters.sortBy,
    filters.page,
  ]);

  // Read once per page and filter, then kept for the visit: going back to a
  // page already seen shows it without asking again.
  const { data, isPending, error, refetch } = useQuery({
    ...examQueries.library(api, queryVariables),
    staleTime: Infinity,
  });

  const handleFilterChange = (newFilters: Partial<ExamFiltersState>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const handleResetFilters = () => {
    setFilters({
      searchQuery: "",
      tabId: "all",
      skill: "ALL",
      targetLevel: "ALL",
      attemptStatus: "ALL",
      sortBy: "NEWEST",
      page: 0,
    });
  };

  const examPage = data;
  const totalItems = examPage?.totalItems ?? 0;
  const totalPages = Math.max(examPage?.totalPages ?? 1, 1);
  const currentPage = filters.page;

  const sortedItems = examPage?.items ?? [];

  // Pagination calculation
  const startItem = totalItems > 0 ? currentPage * PAGE_SIZE + 1 : 0;
  const endItem = Math.min((currentPage + 1) * PAGE_SIZE, totalItems);

  return (
    <Page>
      <Stack gap="xl">
        <PageHeader
          title={t.exam.title}
          actions={
            <Button
              component={Link}
              href={EXAM_HISTORY_PATH}
              variant="light"
              color="navy"
              radius="xl"
              size="sm"
              leftSection={<History aria-hidden="true" size={16} />}
            >
              {t.nav.examHistory}
            </Button>
          }
        />

        {/* Filter Toolbar */}
        <ExamFilters
          filters={filters}
          onFilterChange={handleFilterChange}
          totalItems={totalItems}
        />

        {productiveFocus && <ProductiveSkillsNotice />}

        {/* Content Area */}
        {isPending ? (
          <ExamLibrarySkeleton />
        ) : error ? (
          <Center py={64}>
            <Stack align="center" gap="sm">
              <Text c="red.6" fw={600}>
                {/* The server's own message is English and for developers;
                    the learner gets ours, and the retry below. */}
                {t.exam.loadListError}
              </Text>
              <Button
                variant="filled"
                color="navy.9"
                radius="xl"
                size="sm"
                onClick={() => refetch()}
              >
                {t.common.retry}
              </Button>
            </Stack>
          </Center>
        ) : sortedItems.length === 0 &&
          productiveFocus ? null : sortedItems.length === 0 ? (
          <ExamEmptyState
            searchQuery={filters.searchQuery}
            onResetFilters={handleResetFilters}
          />
        ) : (
          <Stack gap="xl">
            <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="md">
              {sortedItems.map((exam) => (
                <ExamCard key={exam.id} exam={exam} />
              ))}
            </SimpleGrid>

            {/* Pagination */}
            {totalPages > 1 ? (
              <Group
                justify="space-between"
                align="center"
                pt="md"
                wrap="wrap"
                gap="md"
              >
                <Text size="sm" c="dimmed">
                  {t.exam.showingRange
                    .replace("{start}", String(startItem))
                    .replace("{end}", String(endItem))
                    .replace("{total}", String(totalItems))}
                </Text>

                <Pagination
                  getControlProps={paginationControlProps(isVi)}
                  total={totalPages}
                  value={currentPage + 1}
                  onChange={(page) => handleFilterChange({ page: page - 1 })}
                  radius="xl"
                  size="sm"
                  color="navy.9"
                />
              </Group>
            ) : null}
          </Stack>
        )}
      </Stack>
    </Page>
  );
}
