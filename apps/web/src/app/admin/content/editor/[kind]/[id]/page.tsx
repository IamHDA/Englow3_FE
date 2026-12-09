import { AuthoringKind, enumValue } from "@englow3/api";
import { notFound } from "next/navigation";
import { ContentEditorView } from "@/features/content/components/views/ContentEditorView";
export default async function Page({
  params,
}: {
  params: Promise<{ kind: string; id: string }>;
}) {
  const { kind, id } = await params;
  const authoringKind = enumValue(AuthoringKind, kind);
  if (!authoringKind || (id !== "new" && !/^[0-9a-f-]{36}$/i.test(id)))
    notFound();
  return (
    <ContentEditorView
      kind={authoringKind}
      id={id === "new" ? undefined : id}
    />
  );
}
