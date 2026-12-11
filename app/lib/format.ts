import type { Pair } from "./invite";

/** Parse "YYYY-MM-DDTHH:mm:ss" as the viewer's local wall-clock time. */
export function parseLocal(iso: string): Date {
  return new Date(iso);
}

/** A date split up so it can be shown calendar-style: SAT / 20 / February 2027. */
export function formatParts(iso: string): { weekday: Pair; day: string; monthYear: Pair } {
  const d = parseLocal(iso);
  const f = (locale: string, opts: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(locale, opts).format(d);
  return {
    weekday: { en: f("en-GB", { weekday: "long" }), ur: f("ur-PK", { weekday: "long" }) },
    day: String(d.getDate()),
    monthYear: {
      en: f("en-GB", { month: "long", year: "numeric" }),
      ur: f("ur-PK", { month: "long", year: "numeric" }),
    },
  };
}

/** Part of the day, the way it is said in Urdu. */
function urduPeriod(hour: number): string {
  if (hour < 4) return "رات";
  if (hour < 12) return "صبح";
  if (hour < 15) return "دوپہر";
  if (hour < 17) return "سہ پہر";
  if (hour < 20) return "شام";
  return "رات";
}

export function formatTime(iso: string): Pair {
  const d = parseLocal(iso);
  const hour = d.getHours();
  const minutes = String(d.getMinutes()).padStart(2, "0");
  return {
    en: new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" }).format(d),
    // e.g. "شام 7:00 بجے" — Intl's "PM 7:00" reads backwards in right-to-left text.
    ur: `${urduPeriod(hour)} ${hour % 12 || 12}:${minutes} بجے`,
  };
}

/** "20:30" → "8:30 PM" (a time of day from the event schedules in invite.ts). */
export function formatClock(hhmm: string): string {
  const [h, m = "00"] = hhmm.split(":");
  const hour = Number(h);
  return `${hour % 12 || 12}:${m.padStart(2, "0")} ${hour < 12 ? "AM" : "PM"}`;
}
