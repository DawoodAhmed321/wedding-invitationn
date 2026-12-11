"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { downloadIcs, googleCalendarUrl } from "../lib/calendar";
import { copy } from "../lib/copy";
import { formatParts, formatTime } from "../lib/format";
import { invite, mainEvent } from "../lib/invite";
import { cx } from "../lib/utils";
import { Bi, useLang } from "./lang";
import { IconClock, IconPin } from "./icons";
import { Ornament, StarMark } from "./ornaments";
import { Reveal } from "./Reveal";

type Text = Parameters<typeof Bi>[0]["p"];

/** A full-screen section. `dark` makes it a deep-navy band that breaks up the page. */
export function Section({
  id,
  dark,
  className,
  children,
}: {
  id?: string;
  dark?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cx("sec", dark && "sec-dark", className)}>
      <div className="sec-inner">{children}</div>
    </section>
  );
}

function SectionHead({ kicker, title }: { kicker: Text; title?: Text }) {
  return (
    <header className="sec-head">
      <Bi p={kicker} className="kicker" tag="p" />
      {title && <Bi p={title} className="sec-title" tag="h2" />}
    </header>
  );
}

/* ───────────────────────────── Blessing ───────────────────────────── */

export function Blessing() {
  const lang = useLang();
  return (
    <Section id="blessing" dark>
      <Reveal className="stack">
        <StarMark size={46} className="band-star" />
        <Bi p={copy.blessingKicker} className="kicker kicker-light" tag="p" />
        <p className="blessing-ar arabic" lang="ar" dir="rtl">
          {copy.blessingAr}
        </p>
        {lang !== "ur" && <p className="blessing-translit">{copy.blessingTranslit}</p>}
        <Ornament />
        <Bi p={copy.blessingMeaning} className="blessing-meaning" tag="p" />
      </Reveal>
    </Section>
  );
}

/* ───────────────────────────── Countdown ───────────────────────────── */

const subscribe = (cb: () => void) => {
  const id = setInterval(cb, 1000);
  return () => clearInterval(id);
};
const nowSeconds = () => Math.floor(Date.now() / 1000);

export function Countdown() {
  // 0 on the server and during hydration, then the real clock.
  const now = useSyncExternalStore(subscribe, nowSeconds, () => 0);
  const target = Math.floor(new Date(mainEvent.start).getTime() / 1000);
  const diff = now === 0 ? null : Math.max(0, target - now);
  const done = diff === 0;

  const parts = [
    { label: copy.days, value: diff === null ? null : Math.floor(diff / 86400) },
    { label: copy.hours, value: diff === null ? null : Math.floor((diff % 86400) / 3600) },
    { label: copy.minutes, value: diff === null ? null : Math.floor((diff % 3600) / 60) },
    { label: copy.seconds, value: diff === null ? null : diff % 60 },
  ];

  return (
    <Section id="countdown">
      <Reveal className="stack">
        <SectionHead kicker={copy.countKicker} title={copy.countTitle} />
      </Reveal>
      <Reveal className="stack" delay={120}>
        {done ? (
          <Bi p={copy.countDone} className="count-done glass" tag="p" />
        ) : (
          <div className="count" role="timer" aria-live="off">
            {parts.map((p, i) => (
              <div key={i} className="count-tile">
                <span className="count-num" key={p.value}>
                  {p.value === null ? "––" : String(p.value).padStart(2, "0")}
                </span>
                <Bi p={p.label} className="count-label" />
              </div>
            ))}
          </div>
        )}
        <div className="actions">
          <button type="button" className="btn btn-primary" onClick={downloadIcs}>
            <Bi p={copy.addCalendar} />
          </button>
          <a
            className="btn btn-ghost"
            href={googleCalendarUrl(mainEvent)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Bi p={copy.googleCalendar} />
          </a>
        </div>
      </Reveal>
    </Section>
  );
}

/* ───────────────────────────── Events ───────────────────────────── */

export function Events() {
  return (
    <Section id="events">
      <Reveal className="stack">
        <SectionHead kicker={copy.eventsKicker} title={copy.eventsTitle} />
      </Reveal>
      <div className="ev-list">
        {invite.events.map((ev, i) => {
          const date = formatParts(ev.start);
          return (
            <Reveal key={ev.id} delay={i * 120}>
              <article className="ev glass">
                <Bi p={ev.title} className="ev-title" tag="h3" />

                <div className="ev-when">
                  <div className="ev-date">
                    <Bi p={date.weekday} className="ev-weekday" mix="en" />
                    <span className="ev-day">{date.day}</span>
                    <Bi p={date.monthYear} className="ev-month" mix="en" />
                  </div>
                  <span className="ev-sep" aria-hidden="true" />
                  <div className="ev-clock">
                    <IconClock className="ev-icon" />
                    <Bi p={formatTime(ev.start)} className="ev-time" mix="en" />
                  </div>
                </div>

                {ev.note && <Bi p={ev.note} className="ev-note" tag="p" />}

                <div className="ev-venue">
                  <IconPin width={20} height={20} />
                  <Bi p={(ev.venue ?? invite.venue).name} />
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

/* ───────────────────────────── Venue ───────────────────────────── */

export function Venue() {
  const q = encodeURIComponent(invite.venue.mapQuery);
  const { address } = invite.venue;
  return (
    <Section id="venue">
      <Reveal className="stack">
        <SectionHead kicker={copy.venueKicker} />
      </Reveal>
      <Reveal className="stack" delay={120}>
        <div className="venue glass">
          <StarMark size={34} className="venue-star" />
          <Bi p={invite.venue.name} className="venue-name" tag="h2" />
          {(address.en || address.ur) && <Bi p={address} className="venue-address" tag="p" />}
          <Ornament />
          <div className="actions">
            <a
              className="btn btn-primary"
              href={`https://www.google.com/maps/search/?api=1&query=${q}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconPin width={20} height={20} />
              <Bi p={copy.openMap} />
            </a>
            <a
              className="btn btn-ghost"
              href={`https://www.google.com/maps/dir/?api=1&destination=${q}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Bi p={copy.directions} />
            </a>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
