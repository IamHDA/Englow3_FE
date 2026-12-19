"use client";

import { Flex, Group, Skeleton, Stack } from "@mantine/core";

export function GradingQueueSkeleton() {
  return (
    <Stack gap="lg" aria-busy="true">
      {[0, 1, 2].map((row) => (
        <Flex
          key={row}
          direction={{ base: "column", sm: "row" }}
          justify="space-between"
          gap="md"
          py="sm"
        >
          <Stack gap="xs" flex={1}>
            <Group>
              <Skeleton height={22} w={96} />
              <Skeleton height={22} w={110} />
            </Group>
            <Skeleton height={18} w="70%" />
            <Skeleton height={16} w="50%" />
          </Stack>
          <Skeleton height={44} w={{ base: "100%", sm: 120 }} />
        </Flex>
      ))}
    </Stack>
  );
}
