import { Stack, useLocalSearchParams } from "expo-router";
import { PersonalSetEditor } from "@/features/flashcard/PersonalSetEditor";
import { useMyFlashcardSetQuery } from "@/lib/graphql/generated";
import { Screen } from "@/ui/components";
import { QueryView } from "@/ui/QueryView";
export default function EditPersonalSet() {
  const { setId } = useLocalSearchParams<{ setId: string }>();
  const query = useMyFlashcardSetQuery({
    variables: { id: setId },
    fetchPolicy: "network-only",
  });
  return (
    <Screen>
      <Stack.Screen options={{ title: "Sửa bộ thẻ cá nhân" }} />
      <QueryView
        loading={query.loading}
        error={query.error}
        data={query.data?.myFlashcardSet}
        onRetry={() => void query.refetch()}
      >
        {(set) => (
          <PersonalSetEditor
            key={set.id}
            set={set}
            refresh={() => query.refetch()}
          />
        )}
      </QueryView>
    </Screen>
  );
}
