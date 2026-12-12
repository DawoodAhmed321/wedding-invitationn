import { googleCalendarUrl, icsHref } from "../lib/calendar";
import { formatClock, formatParts, formatTime } from "../lib/format";
import { invite, type InviteEvent } from "../lib/invite";
import { CalendarIcon, MapIcon, Star } from "./Icons";
import { Fade } from "./Fade";
import { Btn, Container, H2, HeartRule, Ornament } from "./ui";

// one card is centred; two or three sit side by side once there is room for them
const COLUMNS: Record<number, string> = {
  1: "mx-auto max-w-[400px]",
  2: "mx-auto max-w-[400px] min-[720px]:max-w-[820px] min-[720px]:grid-cols-2",
  3: "mx-auto max-w-[400px] min-[992px]:max-w-none min-[992px]:grid-cols-3",
};

/** "Save The Date": one arched card per event the guest is invited to. */
export async function Events({ events: guestEvents }: { events: Promise<InviteEvent[]> }) {
  const events = await guestEvents;
  return (
    <section
      id="events"
      className={[
        "relative border-t border-[#f2f2f2] bg-white py-12 md:py-28",
        "before:pointer-events-none before:absolute before:inset-0 before:bg-[url('/wedding-en/images/background/blue-brush-1.jpg')] before:bg-cover before:bg-[position:50%_0] before:bg-no-repeat before:opacity-15 before:content-['']",
      ].join(" ")}
    >
      <Container className="relative">
        <Fade className="mb-16 text-center">
          <h2 className={`${H2} mb-0`}>Save The Date</h2>
          <HeartRule />
          <a
            href={icsHref(events)}
            download="wedding-invitation.ics"
            className="inline-flex items-center gap-2 font-courgette text-[17px] text-wd-tan underline-offset-4 hover:text-wd-gold-deep hover:underline print:hidden"
          >
            <CalendarIcon size={18} />
            {events.length > 1 ? "Save all the dates to your calendar" : "Save the date to your calendar"}
          </a>
        </Fade>

        <div className={`grid grid-cols-1 gap-x-[30px] gap-y-14 ${COLUMNS[Math.min(events.length, 3)] ?? COLUMNS[3]}`}>
          {events.map((ev, i) => (
            <Fade key={ev.id} delay={i * 120} className="h-full">
              <EventCard ev={ev} />
            </Fade>
          ))}
        </div>
      </Container>
    </section>
  );
}

/** An arched card with a double gold border, like the countdown and RSVP cards. */
function EventCard({ ev }: { ev: InviteEvent }) {
  const date = formatParts(ev.start);
  const [month, year] = date.monthYear.en.split(" ");
  // an event can have its own venue; otherwise it uses the main one
  const v = ev.venue ?? invite.venue;
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.mapQuery ?? v.name.en)}`;

  return (
    <article
      className={[
        "relative flex h-full flex-col border border-wd-tan/60 bg-[linear-gradient(180deg,#ffffff_30%,#f3f8fc)] px-6 pt-16 pb-8 text-center",
        "[border-radius:50%_50%_24px_24px/120px_120px_24px_24px] shadow-[0_30px_60px_-34px_rgba(17,52,104,0.55)]",
        // a second, finer gold border inside the first
        "before:pointer-events-none before:absolute before:inset-[8px] before:border before:border-wd-tan/35 before:content-[''] before:[border-radius:50%_50%_17px_17px/112px_112px_17px_17px]",
        "transition-transform duration-500 ease-wd motion-safe:hover:-translate-y-1 print:break-inside-avoid print:shadow-none",
      ].join(" ")}
    >
      {/* the medallion at the top of the arch */}
      <span className="absolute -top-[23px] left-1/2 -ml-[23px] grid size-[46px] place-items-center rounded-full border border-wd-tan/60 bg-white text-wd-tan shadow-[0_8px_18px_-8px_rgba(17,52,104,0.4)]">
        <Star size={22} className="animate-wd-spin motion-reduce:animate-none" />
      </span>

      <h3 className="m-0 font-dancing text-[clamp(38px,10vw,46px)] leading-[1.1] font-bold text-wd-navy">{ev.title.en}</h3>
      <p lang="ur" dir="rtl" className="mt-1 font-amiri text-lg leading-[1.6] text-wd-tan">
        {ev.title.ur}
      </p>

      <Ornament line="#cdb08a" className="mx-auto mt-3 mb-5 w-[min(200px,70%)] gap-2 text-wd-tan">
        <span className="size-[6px] rotate-45 bg-current" />
      </Ornament>

      {/* THURSDAY | 31 | DEC 2026 */}
      <div className="flex items-center justify-center gap-3 text-wd-navy">
        <span className="w-[92px] border-y border-wd-tan/50 py-[6px] font-oswald text-[12px] tracking-[0.16em] text-wd-tan uppercase">
          {date.weekday.en}
        </span>
        <span className="font-merri text-[48px] leading-none font-bold">{date.day}</span>
        <span className="w-[92px] border-y border-wd-tan/50 py-[6px] font-oswald text-[12px] tracking-[0.16em] text-wd-tan uppercase">
          {month.slice(0, 3)} {year}
        </span>
      </div>
      <p className="mt-3 font-cormorant text-xl font-semibold text-wd-steel italic">
        {ev.until ? `${formatTime(ev.start).en} – ${formatClock(ev.until)}` : `${formatTime(ev.start).en} onwards`}
      </p>

      {ev.schedule?.length ? (
        <div className="mt-5">
          <p className="font-oswald text-[11px] tracking-[0.3em] text-wd-tan uppercase">Programme</p>
          {/* Rasm-e-Hina ··········· 8:00 PM */}
          <ul className="mx-auto mt-2 mb-0 max-w-[290px] list-none space-y-[6px] p-0 text-left">
            {ev.schedule.map((item) => (
              <li key={`${item.time}-${item.what}`} className="flex items-baseline gap-2">
                <span className="font-cormorant text-[18px] leading-tight font-semibold text-wd-navy">{item.what}</span>
                <span aria-hidden="true" className="min-w-4 flex-1 border-b border-dotted border-wd-tan/60" />
                <span className="font-didact text-[14px] whitespace-nowrap text-wd-steel">{formatClock(item.time)}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mt-5">
        <p className="font-oswald text-[11px] tracking-[0.3em] text-wd-tan uppercase">Venue</p>
        <p className="mt-1 font-cormorant text-[22px] leading-tight font-semibold text-wd-navy">{v.name.en}</p>
        {v.address?.en && <p className="mt-[2px] font-didact text-[15px] text-[#6c7c92]">{v.address.en}</p>}
      </div>

      {ev.note?.en && (
        <p className="mx-auto mt-5 max-w-[300px] rounded-xl bg-wd-ice/80 px-4 py-2 font-cormorant text-[17px] leading-snug text-wd-slate italic">
          {ev.note.en}
        </p>
      )}

      {/* the buttons line up at the bottom of every card */}
      <div className="mt-auto flex flex-wrap justify-center gap-2 pt-6">
        <Btn href={mapUrl} target="_blank" rel="noopener noreferrer" className="mr-0! mb-0! px-4! text-[15px]!">
          <MapIcon size={18} className="mr-1 inline-block align-[-3px]" /> Directions
        </Btn>
        <Btn
          tone="outline"
          href={googleCalendarUrl(ev)}
          target="_blank"
          rel="noopener noreferrer"
          className="mr-0! mb-0! px-4! text-[15px]!"
        >
          <CalendarIcon size={18} className="mr-1 inline-block align-[-3px]" /> Add to Calendar
        </Btn>
      </div>
    </article>
  );
}
