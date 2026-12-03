import { useLocalSearchParams } from "expo-router";

import { AssessmentTaskScreen } from "@/features/assessment/AssessmentTaskScreen";

export default function SpeakingTaskScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <AssessmentTaskScreen id={id} />;
}
