import { Box, Group, Stack, Text, Title } from "@mantine/core";
import type { ReactNode } from "react";

import classes from "./Page.module.css";

/**
 * Two widths for the whole app, and nothing in between - plus the exam sitting.
 *
 * `wide` for libraries, lists, statistics and dashboards, and for every
 * screen under /study - the flashcard session, dictation practice and review
 * and the level test included - so moving between study screens never
 * changes the page's edges; the card or sentence inside keeps its own
 * readable width. `focus` for long-form reading, such as a blog post or a
 * legal page, where a wide line would only put distance between the eye and
 * the text.
 * Before this, pages were built at five widths (960 to 1360) and each looked a
 * different size from the one before it.
 *
 * `sitting` is only for an exam being taken, in focus mode: the site header is
 * gone and the exam's own bar spans the window, so the paper, its questions
 * and the palette take the whole width too, with only the page gutter.
 */
export type PageWidth = "wide" | "focus" | "sitting";

type PageProps = {
  width?: PageWidth;
  children: ReactNode;
};

export function Page({ width = "wide", children }: PageProps) {
  return (
    <Box className={classes.page} data-width={width}>
      <Stack gap="lg">{children}</Stack>
    </Box>
  );
}

type PageHeaderProps = {
  title: ReactNode;
  /** Buttons or tabs that act on the whole page, on the right. */
  actions?: ReactNode;
  /** Above the title, e.g. breadcrumbs. */
  above?: ReactNode;
  /** One line under the title saying what the page is for. */
  description?: ReactNode;
};

/**
 * Every page's heading, the same size in the same place. Actions sit on the
 * right and drop under the title on a phone rather than squeezing it.
 */
export function PageHeader({
  title,
  actions,
  above,
  description,
}: PageHeaderProps) {
  return (
    <Stack gap="xs">
      {above}
      <Group
        justify="space-between"
        align="center"
        gap="md"
        className={classes.headerRow}
      >
        <Title order={1} className={classes.title}>
          {title}
        </Title>
        {actions && <Box className={classes.actions}>{actions}</Box>}
      </Group>
      {description && <Text c="dimmed">{description}</Text>}
    </Stack>
  );
}
