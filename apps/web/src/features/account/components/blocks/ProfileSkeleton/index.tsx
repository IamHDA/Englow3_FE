"use client";

import {
  Flex,
  Grid,
  Group,
  Paper,
  SimpleGrid,
  Skeleton,
  Stack,
} from "@mantine/core";
import classes from "./ProfileSkeleton.module.css";

export function ProfileSkeleton() {
  return (
    <Stack gap="lg" className={classes.container}>
      <Stack gap="xs">
        <Skeleton height={32} width="min(260px, 100%)" radius="sm" />
        <Skeleton height={18} width="min(420px, 100%)" radius="sm" />
      </Stack>
      <Paper radius="lg" withBorder className={classes.headerPaper}>
        <Skeleton className={classes.banner} radius={0} />
        <Flex
          direction={{ base: "column", sm: "row" }}
          gap={{ base: "sm", sm: "lg" }}
          p={{ base: "lg", sm: "xl" }}
          pt={0}
        >
          <Skeleton circle className={classes.avatarOverlap} />
          <Stack gap="sm" pt={{ base: 0, sm: "lg" }} flex={1} miw={0} w="100%">
            <Skeleton height={24} width="min(200px, 100%)" radius="sm" />
            <Skeleton height={16} width="min(120px, 100%)" radius="sm" />
            <Skeleton height={1} />
            <Skeleton height={24} width="min(380px, 100%)" radius="sm" />
          </Stack>
        </Flex>
      </Paper>
      <Grid gap="lg" align="flex-start">
        <Grid.Col span={{ base: 12, lg: 8 }}>
          <Stack gap="md">
            <Paper radius="lg" withBorder p={6}>
              <SimpleGrid cols={3} spacing="xs">
                <Skeleton height={44} radius="md" />
                <Skeleton height={44} radius="md" />
                <Skeleton height={44} radius="md" />
              </SimpleGrid>
            </Paper>
            <Paper radius="lg" withBorder p={{ base: "lg", sm: "xl" }}>
              <Stack gap="lg">
                <Stack gap="xs">
                  <Skeleton height={24} width="min(180px, 100%)" radius="sm" />
                  <Skeleton height={16} width="min(340px, 100%)" radius="sm" />
                </Stack>
                <Skeleton height={1} />
                <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg">
                  {Array.from({ length: 4 }, (_, index) => (
                    <Stack gap="xs" key={index}>
                      <Skeleton height={16} width={90} radius="sm" />
                      <Skeleton height={44} radius="md" />
                    </Stack>
                  ))}
                </SimpleGrid>
                <Skeleton height={132} radius="md" />
                <Skeleton height={1} />
                <Group justify="flex-end">
                  <Skeleton height={44} width="min(140px, 45%)" radius="md" />
                  <Skeleton height={44} width="min(140px, 45%)" radius="md" />
                </Group>
              </Stack>
            </Paper>
          </Stack>
        </Grid.Col>
        <Grid.Col span={{ base: 12, lg: 4 }}>
          <Stack gap="lg">
            <Paper radius="lg" withBorder p="lg">
              <Stack gap="md">
                <Skeleton height={22} width="min(150px, 100%)" radius="sm" />
                <SimpleGrid cols={2} spacing="xs">
                  <Skeleton height={72} radius="md" />
                  <Skeleton height={72} radius="md" />
                </SimpleGrid>
                <Skeleton height={24} radius="sm" />
                <Skeleton height={44} radius="md" />
              </Stack>
            </Paper>
            <Paper radius="lg" withBorder p="lg">
              <Stack gap="md">
                <Skeleton height={22} width="min(130px, 100%)" radius="sm" />
                <Skeleton height={44} radius="md" />
                <Skeleton height={44} radius="md" />
              </Stack>
            </Paper>
          </Stack>
        </Grid.Col>
      </Grid>
    </Stack>
  );
}
