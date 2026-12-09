"use client";

import { Badge } from "@mantine/core";
import { Globe, Lock, Users } from "lucide-react";
import type { FlashcardSetVisibility } from "@englow3/api";
import { useLanguage } from "@/shared/hooks/useLanguage";

/** Who can see a learner's own set, as a small badge. */
export function FlashcardVisibilityBadge({
  visibility,
}: {
  visibility: FlashcardSetVisibility;
}) {
  const { isVi } = useLanguage();
  switch (visibility) {
    case "PRIVATE":
      return (
        <Badge variant="light" color="gray" leftSection={<Lock size={12} />}>
          {isVi ? "Riêng tư" : "Private"}
        </Badge>
      );
    case "PUBLIC":
      return (
        <Badge variant="light" color="teal" leftSection={<Globe size={12} />}>
          {isVi ? "Công khai" : "Public"}
        </Badge>
      );
    case "SELECTED_FRIENDS":
      return (
        <Badge variant="light" color="grape" leftSection={<Users size={12} />}>
          {isVi ? "Bạn bè được chọn" : "Selected friends"}
        </Badge>
      );
  }
}
