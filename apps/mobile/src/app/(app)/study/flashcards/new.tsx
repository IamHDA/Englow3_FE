import { Stack } from "expo-router";
import { PersonalSetEditor } from "@/features/flashcard/PersonalSetEditor";
import { Screen } from "@/ui/components";
export default function CreatePersonalSet() {
  return (
    <Screen>
      <Stack.Screen options={{ title: "Tạo bộ thẻ cá nhân" }} />
      <PersonalSetEditor />
    </Screen>
  );
}
