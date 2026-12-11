"use client";

import { useSyncExternalStore } from "react";
import { formatParts, formatTime } from "../lib/format";
import { upcomingIndex, type InviteEvent } from "../lib/invite";

// check once a minute, so an open page moves on to the next event at midnight
const subscribe = (cb: () => void) => {
  const id = setInterval(cb, 60_000);
  return () => clearInterval(id);
};

/**
 * The guest's next event by the visitor's own clock (see `upcomingIndex`). The server and the
 * first render use the first event; the real one follows straight after hydration, long before
 * the guest has scratched their way down to it.
 */
export function useNextEvent(events: InviteEvent[]): InviteEvent {
  const i = useSyncExternalStore(subscribe, () => upcomingIndex(events, Date.now()), () => 0);
  return events[i];
}

/** "Thursday, 31 December 2026 at 7:00 PM" for the guest's next event. */
export function NextEventWhen({ events }: { events: InviteEvent[] }) {
  const ev = useNextEvent(events);
  const { weekday, day, monthYear } = formatParts(ev.start);
  return <>{`${weekday.en}, ${day} ${monthYear.en} at ${formatTime(ev.start).en}`}</>;
}
