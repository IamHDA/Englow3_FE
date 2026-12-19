import { flashcardQueries } from "@englow3/api";
import { useQuery } from "@tanstack/react-query";
import { Stack, useLocalSearchParams } from "expo-router";
import { PersonalSetEditor } from "@/features/flashcard/PersonalSetEditor";
import { api } from "@/lib/api/client";
import { Screen } from "@/ui/components";
import { QueryView } from "@/ui/QueryView";
export default function EditPersonalSet() {
  const { setId } = useLocalSearchParams<{ setId: string }>();
  // Read afresh on each visit, as `network-only` was.
  const query = useQuery({
    ...flashcardQueries.mySet(api, setId),
    gcTime: 0,
  });
  return (
    <Screen>
      <Stack.Screen options={{ title: "Sửa bộ thẻ cá nhân" }} />
      <QueryView
        loading={query.isFetching}
        error={query.error}
        data={query.data}
        onRetry={() => void query.refetch()}
      >
        {(set) => (
          <PersonalSetEditor
            key={set.id}
            set={set}
            refresh={() => query.refetch({ throwOnError: true })}
          />
        )}
      </QueryView>
    </Screen>
  );
}
