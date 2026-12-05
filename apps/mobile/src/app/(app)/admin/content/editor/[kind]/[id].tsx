import { Redirect, useLocalSearchParams } from "expo-router";

import { ContentEditor } from "@/features/content/ContentEditor";
import { isAuthoringKind } from "@/features/content/document";

/** One authoring screen for every content kind; `id` is "new" for a fresh draft. */
export default function ContentEditorScreen() {
  const { kind, id } = useLocalSearchParams<{ kind: string; id: string }>();
  if (!kind || !isAuthoringKind(kind) || !id) return <Redirect href="/admin" />;
  return <ContentEditor key={`${kind}:${id}`} kind={kind} id={id} />;
}
