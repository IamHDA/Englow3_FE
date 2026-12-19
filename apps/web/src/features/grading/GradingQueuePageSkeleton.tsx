"use client";

import { Card, Flex, Skeleton, Stack } from "@mantine/core";
import { Page } from "@/shared/components/Page";
import { GradingQueueSkeleton } from "./components/blocks/GradingQueueSkeleton";

export function GradingQueuePageSkeleton() {
  return (
    <Page>
      <Stack gap="sm">
        <Skeleton height={36} w={{ base: "90%", sm: 360 }} />
        <Skeleton height={20} w="80%" />
      </Stack>
      <Card>
        <Flex
          direction={{ base: "column", sm: "row" }}
          justify="space-between"
          gap="md"
        >
          <Skeleton height={66} w={{ base: "100%", sm: 280 }} />
          <Skeleton height={44} w={{ base: "100%", sm: 120 }} />
        </Flex>
      </Card>
      <Card>
        <Stack gap="lg">
          <Skeleton height={24} w="40%" />
          <GradingQueueSkeleton />
        </Stack>
      </Card>
    </Page>
  );
}
