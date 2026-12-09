"use client";

import { friendshipQueries } from "@englow3/api";
import { Badge, VisuallyHidden } from "@mantine/core";
import { useQuery } from "@tanstack/react-query";

import { api } from "@/lib/api/client";
import { useLanguage } from "@/shared/hooks/useLanguage";

import {
  REQUEST_BADGE_MAX,
  REQUEST_COUNT_POLL_MS,
} from "../../../constants/friends";

/**
 * How many friend requests are waiting, beside the friends link in the header.
 * Nothing at all for none, and nothing when the count cannot be read: a header
 * that cannot count must still be a header.
 */
export function IncomingRequestsBadge() {
  const { t } = useLanguage();
  // A failure is ignored: there is just no badge. The server render does not
  // ask (a query never runs there), and has no session to ask with anyway.
  const { data } = useQuery({
    ...friendshipQueries.incomingRequestCount(api),
    // New requests arrive without this page doing anything; a hidden tab does not ask.
    refetchInterval: REQUEST_COUNT_POLL_MS,
    refetchIntervalInBackground: false,
  });
  const count = data ?? 0;
  if (count <= 0) return null;

  return (
    <>
      <Badge size="sm" variant="filled" color="navy" aria-hidden="true">
        {count > REQUEST_BADGE_MAX ? `${REQUEST_BADGE_MAX}+` : count}
      </Badge>
      <VisuallyHidden>
        {(count === 1
          ? t.friends.requestBadge.labelOne
          : t.friends.requestBadge.labelOther
        ).replace("{count}", String(count))}
      </VisuallyHidden>
    </>
  );
}
