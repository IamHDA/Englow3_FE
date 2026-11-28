"use client";

import {
  Box,
  Button,
  Flex,
  Paper,
  Select,
  Stack,
  Text,
  TextInput,
  UnstyledButton,
} from "@mantine/core";
import { ArrowDownUp, Search, X } from "lucide-react";

import {
  getDifficultyOptions,
  getExamTypeTabs,
  getFullTestSortOptions,
  getSkillOptions,
  getSortOptions,
  getStatusOptions,
  type FullTestSortKey,
  type SortKey,
} from "../../../constants/examLibrary";
import type { ExamFiltersState } from "../../../types";
import type { TargetLevel } from "@/lib/graphql/generated/schemaTypes";
import { PageTabs } from "@/shared/components/Page";
import { useLanguage } from "@/shared/hooks/useLanguage";
import classes from "./ExamFilters.module.css";

/** Where a filter's value is "all": the filter is not narrowing anything. */
const ALL = "ALL";

type ExamFiltersProps = {
  filters: ExamFiltersState;
  onFilterChange: (newFilters: Partial<ExamFiltersState>) => void;
  onResetFilters: () => void;
  totalItems: number;
  /**
   * Skill, level and status describe a single paper, and the count is of
   * papers. An IELTS tab lists full tests, which have none of them: it shows
   * search, tabs and a sort of its own.
   */
  paperFilters?: boolean;
};

/**
 * The library's toolbar, top to bottom: what kind of exam (one segmented
 * control, with the count and the way to clear the filters beside it), then
 * one row for finding them - search, the three filters, and the order on the
 * right. The boxes are all the same height and radius, as the admin lists'
 * are, and nothing that appears on filtering moves them.
 */
export function ExamFilters({
  filters,
  onFilterChange,
  onResetFilters,
  totalItems,
  paperFilters = true,
}: ExamFiltersProps) {
  const { t, isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);

  const examTypeTabs = getExamTypeTabs(t.exam.tabAll);
  const skillOptions = getSkillOptions(t.exam.skillAll);
  const difficultyOptions = getDifficultyOptions(t.exam.diffAll, isVi);
  const statusOptions = getStatusOptions(
    t.exam.statusAll,
    t.exam.notStarted,
    t.exam.inProgress,
    t.exam.completed,
  );
  const paperSortOptions = getSortOptions(
    t.exam.sortNewest,
    t.exam.sortLevelAsc,
    t.exam.sortLevelDesc,
    t.exam.sortScoreDesc,
  );
  const fullTestSortOptions = getFullTestSortOptions(isVi, t.exam.sortNewest);

  const isFiltered =
    Boolean(filters.searchQuery) ||
    filters.tabId !== "all" ||
    filters.skill !== ALL ||
    filters.targetLevel !== ALL ||
    filters.attemptStatus !== ALL;

  return (
    <Paper radius="lg" p="md" withBorder bg="white">
      <Stack gap="md">
        <Flex justify="space-between" align="center" gap="sm" wrap="wrap">
          {/* Scrolls sideways on a phone instead of the labels wrapping onto
              several lines and pushing the exams off the screen. */}
          <Box maw="100%" style={{ overflowX: "auto" }}>
            <PageTabs
              fullWidth={false}
              value={filters.tabId}
              onChange={(tabId) => onFilterChange({ tabId, page: 0 })}
              tabs={examTypeTabs.map((tab) => ({
                value: tab.id,
                label: tab.name,
              }))}
            />
          </Box>
          <Flex align="center" gap="sm">
            {paperFilters && (
              <Text size="sm" c="dimmed" fw={600}>
                {totalItems} {t.exam.examsCountUnit}
              </Text>
            )}
            {isFiltered && (
              <Button
                variant="subtle"
                color="gray"
                size="compact-sm"
                leftSection={<X size={14} aria-hidden="true" />}
                onClick={onResetFilters}
              >
                {t.exam.clearFilters}
              </Button>
            )}
          </Flex>
        </Flex>

        <Flex gap="sm" align="center" wrap="wrap">
          <TextInput
            flex="1 1 240px"
            maw={{ base: "100%", md: 360 }}
            placeholder={t.exam.searchPlaceholder}
            aria-label={t.exam.searchPlaceholder}
            value={filters.searchQuery}
            onChange={(event) =>
              onFilterChange({
                searchQuery: event.currentTarget.value,
                page: 0,
              })
            }
            leftSection={<Search size={16} aria-hidden="true" />}
            rightSection={
              filters.searchQuery ? (
                <UnstyledButton
                  onClick={() => onFilterChange({ searchQuery: "", page: 0 })}
                  aria-label={t.exam.clearSearchAria}
                  style={{ display: "flex", alignItems: "center" }}
                >
                  <X size={14} />
                </UnstyledButton>
              ) : null
            }
            radius="md"
          />

          {paperFilters && (
            <>
              <Select
                flex={{ base: "1 1 100%", sm: "1 1 150px" }}
                maw={{ base: "100%", sm: 200 }}
                aria-label={tr("Kỹ năng", "Skill")}
                data={skillOptions}
                value={filters.skill}
                allowDeselect={false}
                radius="md"
                classNames={{
                  input:
                    filters.skill !== ALL ? classes.activeSelect : undefined,
                }}
                onChange={(skill) =>
                  skill && onFilterChange({ skill, page: 0 })
                }
              />
              <Select
                flex={{ base: "1 1 100%", sm: "1 1 150px" }}
                maw={{ base: "100%", sm: 200 }}
                aria-label={tr("Độ khó", "Difficulty")}
                data={difficultyOptions}
                value={filters.targetLevel}
                allowDeselect={false}
                radius="md"
                classNames={{
                  input:
                    filters.targetLevel !== ALL
                      ? classes.activeSelect
                      : undefined,
                }}
                onChange={(targetLevel) =>
                  targetLevel &&
                  onFilterChange({
                    targetLevel: targetLevel as TargetLevel | typeof ALL,
                    page: 0,
                  })
                }
              />
              <Select
                flex={{ base: "1 1 100%", sm: "1 1 150px" }}
                maw={{ base: "100%", sm: 200 }}
                aria-label={tr("Trạng thái", "Status")}
                data={statusOptions}
                value={filters.attemptStatus}
                allowDeselect={false}
                radius="md"
                classNames={{
                  input:
                    filters.attemptStatus !== ALL
                      ? classes.activeSelect
                      : undefined,
                }}
                onChange={(attemptStatus) =>
                  attemptStatus && onFilterChange({ attemptStatus, page: 0 })
                }
              />
            </>
          )}

          {/* The order sits at the right end of the row, and an IELTS tab,
              which has no filters, keeps it there. */}
          <Select
            ml="auto"
            w={{ base: "100%", sm: 220 }}
            aria-label={tr("Sắp xếp", "Sort by")}
            leftSection={<ArrowDownUp size={16} aria-hidden="true" />}
            data={paperFilters ? paperSortOptions : fullTestSortOptions}
            value={paperFilters ? filters.sortBy : filters.fullTestSortBy}
            allowDeselect={false}
            radius="md"
            onChange={(sortBy) => {
              if (!sortBy) return;
              onFilterChange(
                paperFilters
                  ? { sortBy: sortBy as SortKey, page: 0 }
                  : { fullTestSortBy: sortBy as FullTestSortKey },
              );
            }}
          />
        </Flex>
      </Stack>
    </Paper>
  );
}
