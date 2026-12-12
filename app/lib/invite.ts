/**
 * ✏️  EDIT THIS FILE to change anything about the invitation.
 *
 * Everything marked TODO is a placeholder — replace it before you share the link.
 */

export type Pair<T = string> = { en: T; ur: T };

export type InviteEvent = {
  id: string;
  title: Pair;
  /** Local wedding time, written as YYYY-MM-DDTHH:mm:00 (no timezone). */
  start: string;
  durationHours: number;
  /** When the event ends, 24-hour "HH:mm" (e.g. "21:00"): the card then shows "6:00 PM – 9:00 PM"
      instead of "6:00 PM onwards", and calendars use it instead of `durationHours`. */
  until?: string;
  note?: Pair;
  /** The programme of the evening, shown on the event's card. `time` is 24-hour "HH:mm". */
  schedule?: { time: string; what: string }[];
  /** Where this event is held, if it is not the main `venue` below. */
  venue?: { name: Pair; address?: Pair; mapQuery?: string };
};

export const invite = {
  couple: {
    groom: { en: "Dawood", ur: "داؤد" },
    bride: { en: "Zainab", ur: "زینب" },
  } satisfies Record<string, Pair>,

  // The welcome above the couple's photos: "<hosts> <line> / Dawood Ahmed / with / Zainab Barlas".
  welcome: {
    hosts: "Mrs. Ijaz",
    line: "warmly welcomes you and requests the honour of your presence at the wedding of her son",
    groom: "Dawood Ahmed",
    bride: "Zainab Barlas",
  },

  venue: {
    name: { en: "Grand Royal Banquet", ur: "گرینڈ رائل بینکوئٹ" } satisfies Pair,
    // TODO: add the street address / city (leave "" to hide the line).
    address: { en: "", ur: "" } satisfies Pair,
    // What Google Maps should search for. Add the city for an accurate pin,
    // e.g. "Grand Royal Banquet, Karachi".
    mapQuery: "Grand Royal Banquet",
  },

  // TODO: replace these placeholder dates, times and events.
  events: [
    {
      id: "mehndi",
      title: { en: "Mehndi", ur: "مہندی" },
      // The Mehndi is held somewhere else; the other events use the main venue below.
      venue: {
        name: { en: "Mahek Shadi Hall", ur: "مہک شادی ہال" },
        address: { en: "Muridke", ur: "مریدکے" },
        mapQuery: "Mahek Shadi Hall, Muridke",
      },
      start: "2026-12-31T18:00:00",
      until: "21:00",
      durationHours: 3,
      note: {
        en: "Please arrive 15 minutes early.",
        ur: "براہِ کرم پندرہ منٹ پہلے تشریف لائیں۔",
      },
      // TODO: check these times (they fit the 6:00–9:00 PM window).
      schedule: [
        { time: "18:00", what: "Arrival of guests" },
        { time: "19:00", what: "Rasm-e-Hina" },
        { time: "19:30", what: "Dholki & songs" },
        { time: "20:30", what: "Dinner" },
      ],
    },
    {
      id: "barat",
      title: { en: "Barat", ur: "بارات" },
      start: "2027-01-01T17:00:00",
      durationHours: 4,
      note: {
        en: "Please arrive 15 minutes early.",
        ur: "براہِ کرم پندرہ منٹ پہلے تشریف لائیں۔",
      },
      schedule: [
        { time: "17:00", what: "Sehra Bandi" },
        { time: "17:30", what: "Departure of Barat" },
      ],
    },
    {
      id: "walima",
      title: { en: "Walima", ur: "ولیمہ" },
      start: "2027-01-02T18:00:00",
      until: "21:00",
      durationHours: 3,
      note: {
        en: "Dinner will be served after the guests arrive.",
        ur: "مہمانوں کی آمد کے بعد کھانا پیش کیا جائے گا۔",
      },
      // TODO: check these times (they fit the 6:00–9:00 PM window).
      schedule: [
        { time: "18:00", what: "Arrival of guests" },
        { time: "19:00", what: "Arrival of the couple" },
        { time: "20:00", what: "Dinner" },
      ],
    },
  ] satisfies InviteEvent[],

  // TODO: the families, shown under each name ("Son of … / Daughter of …").
  family: {
    groom: { father: "Mr. Ijaz", mother: "Mrs. Ijaz" },
    bride: { father: "Mr. Abdur Razak", mother: "Mrs. Abdur Razak" },
  },

  // YouTube video id for the background music (the part after "v=" in the
  // video's address). Leave "" for no music.
  // Note: this is the track the original template used — swap it for your own.
  youtube: "QZng89VxKWg",

  // The photo gallery. Put the pictures in public/wedding-en/images/gallery/ and list
  // their file names here, in the order you want them shown. A caption is optional.
  gallery: [
    { file: "1.jpeg", caption: "" },
    { file: "2.jpeg", caption: "" },
    { file: "3.jpeg", caption: "" },
    { file: "4.jpeg", caption: "" },
    { file: "5.jpeg", caption: "" },
    { file: "6.jpeg", caption: "" },
  ] as { file: string; caption?: string }[],

  // Dress code section. Edit the two lines (or set a line to "" to hide it).
  dressCode: {
    women: "Elegant formal attire in pastel or jewel tones",
    men: "Suit or traditional formal wear",
  },

  // Transportation section. Change, add or delete items. `icon` is one of:
  // "car", "parking", "ride", "bus". Set `items: []` to hide the section.
  transport: {
    intro: "Getting to the venue is easy. Here is how you can arrive.",
    // TODO: replace these placeholders with the real details.
    items: [
      { icon: "bus", title: "Guest Transport", text: "Will collect guests from home to the venue." },
      { icon: "car", title: "By car", text: "Parking is available at the venue." },
      { icon: "ride", title: "Taxi or ride-hailing", text: "Drop-off is at the main entrance of the banquet hall." },
    ] as { icon: string; title: string; text: string }[],
  },

  // "Looking forward to seeing you": the people eagerly awaiting the guests, as on a desi
  // wedding card (any number of people, shown in this order). `relation` is optional ("Uncle", "Aunt" ...): leave it
  // out for a name on its own. TODO: replace these placeholders with the real names.
  lookingForward: [
    // TODO: replace these placeholder names and numbers. `phone` is optional: with it, a phone icon
    // appears before the name and dials that number when tapped (include the country code);
    // without it the name just gets a small diamond.
    { name: "Mr & Mrs Iqbal", relation: "", phone: "+92 300 4538670" },
    { name: "Mr & Mrs Sikandar", relation: "" },
    { name: "Mr & Mrs Zeeshan", relation: "", phone: "+92 332 4366232" },
    { name: "Mr & Mrs Shehbaz", relation: "", },
    { name: "Mr & Mrs Ishaque", relation: "",  },
    { name: "Mr & Mrs Waseem", relation: "" },
    { name: "Mr & Mrs Ishfaque", relation: "",  },
    { name: "Mr & Mrs Zaheer", relation: "", },
    { name: "Muhammad Talha", relation: "", phone: "+92 326 4627930" },
    { name: "All Cousins and Siblings",  },
  ] as { name: string; relation?: string; phone?: string }[],

  // Optional "RSVP on WhatsApp" button under those names. Put a WhatsApp number here, digits only
  // with the country code (e.g. "923001234567"). Leave "" and no button is shown.
  rsvpWhatsApp: "",
};

/**
 * The events one guest is invited to, from the link's `?events=` (event ids, comma-separated),
 * e.g. /?guest=Muneeb&events=mehndi. No list, or no id that matches, means every event.
 */
export function guestEvents(param: string | string[] | null | undefined): InviteEvent[] {
  const ids = new Set(
    String(param ?? "")
      .toLowerCase()
      .split(",")
      .map((id) => id.trim()),
  );
  const picked = invite.events.filter((ev) => ids.has(ev.id));
  // in date order, whatever the order in the list above
  return (picked.length ? picked : invite.events).toSorted((a, b) => a.start.localeCompare(b.start));
}

/**
 * Which of these (date-ordered) events the countdown is for: the first one whose day has not
 * ended yet — the Mehndi until midnight after it, then the Barat… — or the last one once all are over.
 */
export function upcomingIndex(events: InviteEvent[], now: number): number {
  const i = events.findIndex((ev) => {
    const endOfDay = new Date(ev.start);
    endOfDay.setHours(24, 0, 0, 0);
    return now < endOfDay.getTime();
  });
  return i === -1 ? events.length - 1 : i;
}
