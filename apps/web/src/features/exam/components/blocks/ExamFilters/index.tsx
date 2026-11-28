"use client";

import {
  Box,
  Button,
  Chip,
  Flex,
  Group,
  Indicator,
  Menu,
  Paper,
  Pill,
  Popover,
  Select,
  Stack,
  Text,
  TextInput,
  UnstyledButton,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import {
  ArrowDownUp,
  Check,
  ChevronDown,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";

import {
  getDifficultyOptions,
  getExamTypeTabs,
  getFullTestSortOptions,
  getSkillOptions,
  getSortOptions,
  getStatusOptions,
  type FilterOption,
  type FullTestSortKey,
  type SortKey,
} from "../../../constants/examLibrary";
import type { ExamFiltersState } from "../../../types";
import type { TargetLevel } from "@/lib/graphql/generated/schemaTypes";
import { useLanguage } from "@/shared/hooks/useLanguage";

/** Where a filter's value is "all": the filter is not narrowing anything. */
const ALL = "ALL";

type PaperFilterKey = "skill" | "targetLevel" | "attemptStatus";

type ExamFiltersProps = {
  filters: ExamFiltersState;
  onFilterChange: (newFilters: Partial<ExamFiltersState>) => void;
  totalItems: number;
  /**
   * Skill, level and status describe a single paper, and the count is of
   * papers. An IELTS tab lists full tests, which have none of them: it shows
   * search, the exam types and a sort of its own.
   */
  paperFilters?: boolean;
};

/**
 * The library's toolbar. A wide search box with one "Filters" button beside
 * it - skill, level and status open in a panel, so they take no room until
 * wanted - and the exam types as chips under it. Below the card: how many
 * exams are listed, each filter that is on as a pill that removes it, and the
 * order on the right.
 */
export function ExamFilters({
  filters,
  onFilterChange,
  totalItems,
  paperFilters = true,
}: ExamFiltersProps) {
  const { t, isVi } = useLanguage();
  const tr = (vi: string, en: string) => (isVi ? vi : en);
  const [panelOpened, panel] = useDisclosure(false);

  const examTypeTabs = getExamTypeTabs(t.exam.tabAll);
  const allLabel = t.common.all;
  const paperFilterFields: {
    key: PaperFilterKey;
    label: string;
    options: FilterOption<string>[];
  }[] = [
    {
      key: "skill",
      label: tr("Kỹ năng", "Skill"),
      options: getSkillOptions(allLabel),
    },
    {
      key: "targetLevel",
      label: tr("Độ khó", "Difficulty"),
      options: getDifficultyOptions(allLabel, isVi),
    },
    {
      key: "attemptStatus",
      label: tr("Trạng thái", "Status"),
      options: getStatusOptions(
        allLabel,
        t.exam.notStarted,
        t.exam.inProgress,
        t.exam.completed,
      ),
    },
  ];
  const activeFilters = paperFilters
    ? paperFilterFields.filter((field) => filters[field.key] !== ALL)
    : [];
  const setFilter = (key: PaperFilterKey, value: string) =>
    onFilterChange({
      [key]: value as TargetLevel | typeof ALL,
      page: 0,
    });
  const clearPaperFilters = () =>
    onFilterChange({
      skill: ALL,
      targetLevel: ALL,
      attemptStatus: ALL,
      page: 0,
    });

  const sortOptions: { value: string; label: string }[] = paperFilters
    ? getSortOptions(
        t.exam.sortNewest,
        t.exam.sortLevelAsc,
        t.exam.sortLevelDesc,
        t.exam.sortScoreDesc,
      )
    : getFullTestSortOptions(isVi, t.exam.sortNewest);
  const sortValue = paperFilters ? filters.sortBy : filters.fullTestSortBy;
  const sortLabel =
    sortOptions.find((option) => option.value === sortValue)?.label ??
    t.exam.sortNewest;
  const setSort = (value: string) =>
    onFilterChange(
      paperFilters
        ? { sortBy: value as SortKey, page: 0 }
        : { fullTestSortBy: value as FullTestSortKey },
    );

  const filtersLabel = tr("Bộ lọc", "Filters");

  return (
    <Stack gap="lg">
      <Paper radius="lg" p="md" withBorder bg="white">
        <Stack gap="md">
          <Flex gap="sm" align="center">
            <TextInput
              flex={1}
              placeholder={t.exam.searchPlaceholder}
              aria-label={t.exam.searchPlaceholder}
              value={filters.searchQuery}
              onChange={(event) =>
                onFilterChange({
                  searchQuery: event.currentTarget.value,
                  page: 0,
                })
              }
              leftSection={<Search size={18} aria-hidden="true" />}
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
            />

            {paperFilters && (
              <Popover
                opened={panelOpened}
                onChange={(opened) => (opened ? panel.open() : panel.close())}
                position="bottom-end"
                width={300}
                shadow="md"
                trapFocus
                returnFocus
              >
                <Popover.Target>
                  <Indicator
                    label={activeFilters.length}
                    size={18}
                    color="navy"
                    offset={4}
                    disabled={activeFilters.length === 0}
                  >
                    <Button
                      variant="default"
                      onClick={panel.toggle}
                      aria-label={
                        activeFilters.length > 0
                          ? `${filtersLabel} (${activeFilters.length})`
                          : filtersLabel
                      }
                      leftSection={
                        <SlidersHorizontal size={16} aria-hidden="true" />
                      }
                      // Icon only on a phone, where the search box needs the room.
                      styles={{ section: { marginInlineEnd: 0 } }}
                    >
                      <Box component="span" visibleFrom="sm" ml={8}>
                        {filtersLabel}
                      </Box>
                    </Button>
                  </Indicator>
                </Popover.Target>
                <Popover.Dropdown>
                  <Stack gap="sm">
                    {paperFilterFields.map((field) => (
                      <Select
                        key={field.key}
                        label={field.label}
                        data={field.options}
                        value={filters[field.key]}
                        allowDeselect={false}
                        // Inside the panel, or a choice would count as a
                        // click outside it and close the panel.
                        comboboxProps={{ withinPortal: false }}
                        onChange={(value) =>
                          value && setFilter(field.key, value)
                        }
                      />
                    ))}
                    <Group justify="space-between" mt={4}>
                      <Button
                        variant="subtle"
                        color="ink"
                        size="compact-sm"
                        onClick={clearPaperFilters}
                        disabled={activeFilters.length === 0}
                      >
                        {t.exam.clearFilters}
                      </Button>
                      <Button size="compact-md" onClick={panel.close}>
                        {tr("Xong", "Done")}
                      </Button>
                    </Group>
                  </Stack>
                </Popover.Dropdown>
              </Popover>
            )}
          </Flex>

          <Chip.Group
            multiple={false}
            value={filters.tabId}
            onChange={(tabId) => onFilterChange({ tabId, page: 0 })}
          >
            {/* Chips wrap rather than scroll, so every exam type stays in view. */}
            <Flex
              gap="xs"
              wrap="wrap"
              role="radiogroup"
              aria-label={tr("Loại đề", "Exam type")}
            >
              {examTypeTabs.map((tab) => (
                <Chip
                  key={tab.id}
                  value={tab.id}
                  color="navy"
                  variant="outline"
                  radius="xl"
                >
                  {tab.name}
                </Chip>
              ))}
            </Flex>
          </Chip.Group>
        </Stack>
      </Paper>

      <Flex justify="space-between" align="center" wrap="wrap" gap="sm">
        <Group gap="xs">
          {paperFilters && (
            <Text size="sm" fw={600} c="ink.8">
              {totalItems} {t.exam.examsCountUnit}
            </Text>
          )}
          {activeFilters.map((field) => {
            const value =
              field.options.find(
                (option) => option.value === filters[field.key],
              )?.label ?? "";
            return (
              <Pill
                key={field.key}
                withRemoveButton
                onRemove={() => setFilter(field.key, ALL)}
                removeButtonProps={{
                  // Pill hides its remove button from the keyboard and screen
                  // readers (it is made for tag inputs, where Backspace
                  // removes). Here it is the only way to drop the filter.
                  tabIndex: 0,
                  "aria-hidden": false,
                  "aria-label": tr(
                    `Bỏ lọc ${field.label}: ${value}`,
                    `Remove filter ${field.label}: ${value}`,
                  ),
                }}
                bg="navy.0"
                c="navy.9"
                fw={600}
              >
                {value}
              </Pill>
            );
          })}
        </Group>

        {/* Stays at the right end, also when the pills push it onto a line of its own. */}
        <Menu position="bottom-end" width={220}>
          <Menu.Target>
            <Button
              ml="auto"
              variant="subtle"
              color="ink"
              size="sm"
              aria-label={`${tr("Sắp xếp", "Sort by")}: ${sortLabel}`}
              leftSection={<ArrowDownUp size={14} aria-hidden="true" />}
              rightSection={<ChevronDown size={14} aria-hidden="true" />}
            >
              {sortLabel}
            </Button>
          </Menu.Target>
          <Menu.Dropdown>
            {sortOptions.map((option) => (
              <Menu.Item
                key={option.value}
                onClick={() => setSort(option.value)}
                leftSection={
                  option.value === sortValue ? (
                    <Check size={14} color="var(--mantine-color-navy-7)" />
                  ) : (
                    <Box w={14} />
                  )
                }
              >
                {option.label}
              </Menu.Item>
            ))}
          </Menu.Dropdown>
        </Menu>
      </Flex>
    </Stack>
  );
}
