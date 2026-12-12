import { invite, type InviteEvent } from "./invite";

const pad = (n: number) => String(n).padStart(2, "0");

/** Floating local time, e.g. 20270220T160000 */
function stamp(d: Date): string {
  return (
    `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}` +
    `T${pad(d.getHours())}${pad(d.getMinutes())}00`
  );
}

function range(ev: InviteEvent): { start: string; end: string } {
  const s = new Date(ev.start);
  const e = new Date(s.getTime() + ev.durationHours * 3_600_000);
  if (ev.until) {
    // ends at that time on the same day (or the next day, for a time past midnight)
    const [h, m] = ev.until.split(":").map(Number);
    e.setTime(s.getTime());
    e.setHours(h, m || 0, 0, 0);
    if (e <= s) e.setDate(e.getDate() + 1);
  }
  return { start: stamp(s), end: stamp(e) };
}

const couple = `${invite.couple.groom.en} & ${invite.couple.bride.en}`;

function escapeIcs(text: string): string {
  return text.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
}

export function buildIcs(events: InviteEvent[]): string {
  const now = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const vevents = events.map((ev) => {
    const { start, end } = range(ev);
    return [
      "BEGIN:VEVENT",
      `UID:${ev.id}-${start}@wedding-invitation`,
      `DTSTAMP:${now}`,
      `DTSTART:${start}`,
      `DTEND:${end}`,
      `SUMMARY:${escapeIcs(`${ev.title.en} · ${couple}`)}`,
      `LOCATION:${escapeIcs(ev.venue?.mapQuery ?? invite.venue.mapQuery)}`,
      "END:VEVENT",
    ].join("\r\n");
  });
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Wedding Invitation//EN", ...vevents, "END:VCALENDAR"].join(
    "\r\n",
  );
}

/** The calendar download for these events: /calendar.ics, plus ?events=… when it is not all of them. */
export function icsHref(events: InviteEvent[]): string {
  if (events.length === invite.events.length) return "/calendar.ics";
  return `/calendar.ics?events=${events.map((ev) => ev.id).join(",")}`;
}

export function googleCalendarUrl(ev: InviteEvent): string {
  const { start, end } = range(ev);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${ev.title.en} · ${couple}`,
    dates: `${start}/${end}`,
    location: ev.venue?.mapQuery ?? invite.venue.mapQuery,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
