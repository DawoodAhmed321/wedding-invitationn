import { buildIcs } from "../../lib/calendar";

// /en/calendar.ics — the "download" button next to "Save The Date" on the English page.
export async function GET(request: Request) {
  void request.url; // reading the request makes this route dynamic (the file is stamped with the current time)
  return new Response(buildIcs(), {
    headers: {
      "content-type": "text/calendar; charset=utf-8",
      "content-disposition": 'attachment; filename="wedding-invitation.ics"',
    },
  });
}
