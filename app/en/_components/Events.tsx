import { formatParts, formatTime } from "../../lib/format";
import { invite } from "../../lib/invite";
import { CalendarIcon, ClockIcon, DownloadIcon, MapIcon } from "./Icons";
import { Fade } from "./Fade";
import { Btn, Container, H2, WIDE, NARROW, paper } from "./ui";

// the cards sit in a row on a tablet / laptop: one, two or three across
const COLUMNS: Record<number, string> = {
  1: "sm:mx-auto sm:w-1/2",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
};

/** "Save The Date": one card per event, with its time, date and a link to the map. */
export function Events() {
  const events = invite.events;
  return (
    <section
      id="events"
      className={[
        "relative border-t border-[#f2f2f2] bg-white py-12 md:py-28",
        "before:pointer-events-none before:absolute before:inset-0 before:bg-[url('/wedding-en/images/background/blue-brush-1.jpg')] before:bg-cover before:bg-[position:50%_0] before:bg-no-repeat before:opacity-15 before:content-['']",
      ].join(" ")}
    >
      <Container className="relative">
        <Fade className={`${NARROW} mb-20 text-center`}>
          <h2 className={`${H2} mb-[10px]`}>
            Save The Date{" "}
            <Btn tone="info" href="/en/calendar.ics" download="wedding-invitation.ics" aria-label="Download calendar file">
              <DownloadIcon size={18} className="inline-block align-[-2px]" />
            </Btn>
          </h2>
        </Fade>

        <div className={WIDE}>
          <div className={`grid grid-cols-1 gap-x-[30px] gap-y-[10px] px-[15px] ${COLUMNS[Math.min(events.length, 3)] ?? COLUMNS[3]}`}>
            {events.map((ev, i) => {
              const date = formatParts(ev.start);
              // an event can have its own venue; otherwise it uses the main one
              const v = ev.venue ?? invite.venue;
              const where = [v.name.en, v.address?.en].filter(Boolean).join(", ");
              const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.mapQuery ?? v.name.en)}`;
              return (
                <Fade key={ev.id} delay={i * 120}>
                  <div
                    className={`self-start rounded-[4px] bg-cover p-[30px] text-center shadow-[0_7px_6px_#ccc] ${paper.white}`}
                  >
                    <h3 className="mb-5 block border-b border-wd-navy/50 pb-5 font-oswald text-xl leading-[1.1] font-bold tracking-[2px] text-wd-navy uppercase">
                      {ev.title.en}
                    </h3>
                    <div className="flex">
                      <Col icon={<ClockIcon size={22} />} first={formatTime(ev.start).en} second="Until finished" />
                      <Col
                        icon={<CalendarIcon size={22} />}
                        first={date.weekday.en}
                        second={`${date.day} ${date.monthYear.en}`}
                        date
                      />
                    </div>
                    <p className="mb-5 font-courgette">Address: {where}</p>
                    <Btn href={mapUrl} target="_blank" rel="noopener noreferrer">
                      View Location <MapIcon size={20} className="inline-block align-[-4px]" />
                    </Btn>
                  </div>
                </Fade>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

function Col({
  icon,
  first,
  second,
  date,
}: {
  icon: React.ReactNode;
  first: string;
  second: string;
  date?: boolean;
}) {
  return (
    <div className="mb-[30px] w-1/2 text-wd-tan">
      <div className="flex h-[34px] items-center justify-center">{icon}</div>
      <span className="block">{first}</span>
      <span
        className={
          date
            ? // the date has about 100px at 320px wide: it scales with the screen so it always fits
              "block font-merri font-bold max-[400px]:text-[clamp(10px,3.3vw,16px)] max-[400px]:tracking-[-0.2px] max-[400px]:whitespace-nowrap"
            : "block"
        }
      >
        {second}
      </span>
    </div>
  );
}

