"use client";

import type { CSSProperties } from "react";
import { copy } from "../lib/copy";
import { invite } from "../lib/invite";
import { cx } from "../lib/utils";
import { Bi, guestPair, useLang } from "./lang";
import { Ornament, StarMark } from "./ornaments";
import { ScratchCard } from "./ScratchCard";

/** The names, in the page's language(s). */
export function Names({ size = "lg" }: { size?: "lg" | "md" }) {
  const lang = useLang();
  const { groom, bride } = invite.couple;
  return (
    <div className={cx("names", `names-${size}`)}>
      {lang !== "ur" && (
        <div className="names-en" lang="en">
          <span>{groom.en}</span>
          <em>&amp;</em>
          <span>{bride.en}</span>
        </div>
      )}
      {lang !== "en" && (
        <div className="names-ur urdu" lang="ur" dir="rtl">
          <span>{groom.ur}</span> <em>{copy.and.ur}</em> <span>{bride.ur}</span>
        </div>
      )}
    </div>
  );
}

const rise = (i: number) => ({ "--i": i }) as CSSProperties;

export function Hero({
  guest,
  revealed,
  onReveal,
}: {
  guest: string | null;
  revealed: boolean;
  onReveal: () => void;
}) {
  return (
    <section id="top" className="hero">
      <div className="rise hero-star-wrap" style={rise(0)}>
        <StarMark size={30} className="hero-star" />
      </div>

      <div className="rise" style={rise(1)}>
        <h1 className="bismillah arabic" lang="ar" dir="rtl">
          {copy.bismillahAr}
        </h1>
        <Bi p={copy.bismillahMeaning} className="hero-meaning" tag="p" />
      </div>

      <div className="rise" style={rise(2)}>
        <Ornament />
        {guest && <Bi p={guestPair(guest, "dear")} className="hero-guest" tag="p" mix="en" />}
        <Bi p={copy.heroIntro} className="hero-intro" tag="p" />
      </div>

      <div className="rise" style={rise(3)}>
        <ScratchCard revealed={revealed} onReveal={onReveal}>
          <div className="reveal-card">
            <div className="reveal-ar arabic" lang="ar" dir="rtl">
              {copy.mashaAllah}
            </div>
            <Names />
            <StarMark size={18} className="reveal-star" />
          </div>
        </ScratchCard>

        <button type="button" className={cx("skip", revealed && "is-hidden")} onClick={onReveal}>
          <Bi p={copy.scratchSkip} />
        </button>
      </div>

      <div className={cx("hero-after", revealed && "in")} aria-live="polite">
        <Bi p={copy.afterReveal} className="hero-invite" tag="p" />
        <div className="scroll-cue">
          <Bi p={copy.scrollCue} />
          <span className="chev" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
