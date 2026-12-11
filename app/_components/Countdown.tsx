"use client";

import { use } from "react";
import { googleCalendarUrl } from "../lib/calendar";
import { formatParts, formatTime } from "../lib/format";
import type { InviteEvent } from "../lib/invite";
import { CountdownCircles } from "./CountdownCircles";
import { Fade } from "./Fade";
import { Star } from "./Icons";
import { useNextEvent } from "./NextEvent";
import { Btn, Container, Flower, HeartRule, NARROW } from "./ui";

/** "Counting down to our big day": a wedding card with four gold-ringed circles. */
export function Countdown({ events }: { events: Promise<InviteEvent[]> }) {
  // counts down to the guest's next event: the Mehndi, then (the day after it) the Nikah…
  const mainEvent = useNextEvent(use(events));
  const { weekday, day, monthYear } = formatParts(mainEvent.start);
  return (
    <section
      id="countdown"
      className={[
        "relative animate-wd-after-in overflow-hidden pt-[72px] pb-[72px] md:pt-[104px] md:pb-24",
        "bg-[radial-gradient(90%_60%_at_50%_0%,rgba(255,255,255,0.9),rgba(255,255,255,0)_70%),linear-gradient(180deg,#eef6fc,#e1eef9)]",
        "before:pointer-events-none before:absolute before:inset-0 before:bg-[url('/wedding-en/images/background/repeat-background/nice_snow.png')] before:opacity-55 before:content-['']",
      ].join(" ")}
    >
      {/* watercolour flowers in two corners, behind the card */}
      <Flower name="top-right-3" className="top-0 -right-[10px] z-0 h-[230px] md:h-[340px]" />
      <Flower name="bottom-left-3" className="bottom-0 -left-[10px] z-0 h-[230px] md:h-[340px]" />

      <Container className="relative z-[1]">
        <div className={NARROW}>
          <div
            className={[
              "relative rounded-[30px] border border-wd-tan/70 bg-white/75 px-[clamp(16px,5vw,44px)] pt-[46px] pb-9 text-center backdrop-blur-[10px]",
              "shadow-[0_30px_60px_-34px_rgba(17,52,104,0.6)]",
              // a second, finer border inside the first
              "before:pointer-events-none before:absolute before:inset-[7px] before:rounded-3xl before:border before:border-wd-tan/40 before:content-['']",
            ].join(" ")}
          >
            <Fade className="absolute -top-[27px] left-1/2 -ml-[27px] grid size-[54px] place-items-center rounded-full border border-wd-tan/70 bg-white text-wd-tan shadow-[0_8px_18px_-8px_rgba(17,52,104,0.4)]">
              <Star className="animate-wd-spin motion-reduce:animate-none" />
            </Fade>

            <Fade delay={70}>
              <p className="font-oswald text-[13px] tracking-[0.34em] text-wd-tan uppercase">Save the date</p>
            </Fade>
            <Fade delay={140}>
              <h2 className="mt-2 mb-0 font-dancing text-[clamp(32px,9vw,46px)] leading-[1.15] font-normal text-wd-navy">
                Counting down to our big day
              </h2>
            </Fade>
            <Fade delay={210}>
              <HeartRule />
              <p className="mt-1 font-merri text-[clamp(16px,4.4vw,21px)] font-bold text-wd-navy">
                {`${weekday.en}, ${day} ${monthYear.en}`}
              </p>
              <p className="mt-1 font-courgette text-[clamp(16px,4.2vw,19px)] text-wd-tan">
                {mainEvent.title.en} &middot; {formatTime(mainEvent.start).en}
              </p>
            </Fade>
            <Fade delay={280}>
              <CountdownCircles target={mainEvent.start} />
            </Fade>
            <Fade delay={350}>
              <p className="font-courgette text-[clamp(16px,4.3vw,19px)] leading-normal text-[#6c7c92]">
                We hope you will be part of our special day!
              </p>
            </Fade>
            <Fade delay={420} className="mt-[18px]">
              <Btn href={googleCalendarUrl(mainEvent)} target="_blank" rel="noopener noreferrer">
                Add to Google Calendar
              </Btn>
              <br />
              <i className="mt-2 inline-block text-sm text-[#8a97a8]">
                *Tap this button to save the date to your calendar
              </i>
            </Fade>
          </div>
        </div>
      </Container>
    </section>
  );
}
