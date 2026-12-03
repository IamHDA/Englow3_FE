"use client";

import { RouteErrorState } from "@/shared/components/RouteErrorState";

/**
 * Renders inside the chat layout, so the conversation list and the chat
 * socket it holds stay up while one conversation fails.
 */
export default function ChatPageError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <RouteErrorState
      reset={reset}
      back={{ href: "/chat", vi: "Về tin nhắn", en: "Back to messages" }}
    />
  );
}
