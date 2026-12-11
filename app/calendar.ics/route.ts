import { buildIcs } from "../lib/calendar";
import { guestEvents } from "../lib/invite";

// /calendar.ics — the "download" button next to "Save The Date". Takes the same ?events= as the page.
export async function GET(request: Request) {
  // reading the request makes this route dynamic (the file is stamped with the current time)
  const events = guestEvents(new URL(request.url).searchParams.get("events"));
  return new Response(buildIcs(events), {
    headers: {
      "content-type": "text/calendar; charset=utf-8",
      "content-disposition": 'attachment; filename="wedding-invitation.ics"',
    },
  });
}
