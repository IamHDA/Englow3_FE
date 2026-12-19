import { Skeleton, Stack } from "@mantine/core";
export default function Loading() {
  return (
    <Stack p="lg">
      <Skeleton h={36} w={260} />
      <Skeleton h={180} />
      <Skeleton h={280} />
    </Stack>
  );
}
