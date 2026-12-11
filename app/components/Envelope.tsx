"use client";

import type { KeyboardEvent } from "react";
import { copy } from "../lib/copy";
import { cx } from "../lib/utils";
import { Bi, guestPair, useLang } from "./lang";
import { Burst, Ornament, StarMark } from "./ornaments";
import { Particles } from "./Particles";

export type Phase = "closed" | "opening" | "open";

/**
 * The opening scene: a sealed envelope. One tap breaks the seal, lifts the
 * flap, slides the card out and floods the screen with light before the
 * invitation itself appears.
 */
export function Envelope({
  phase,
  gone,
  guest,
  onOpen,
}: {
  phase: Phase;
  gone: boolean;
  guest: string | null;
  onOpen: () => void;
}) {
  const lang = useLang();
  const opening = phase !== "closed";

  // Opens on the moment the finger lifts, wherever it is on the screen. A plain
  // `click` is dropped by Android if the fingertip drifts a few pixels, which made
  // taps feel "ignored". The parent ignores repeats, so a following click is harmless.
  const open = () => onOpen();
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      open();
    }
  };

  return (
    <div
      className={cx("env-stage", opening && "is-opening", gone && "is-gone")}
      role="button"
      tabIndex={gone ? -1 : 0}
      aria-label={lang === "ur" ? copy.openLabel.ur : copy.openLabel.en}
      aria-hidden={gone || undefined}
      onPointerUp={open}
      onClick={open}
      onKeyDown={onKey}
      onContextMenu={(e) => e.preventDefault()}
    >
      <Particles tone="dark" />

      <div className="env-wrap">
        <div className="env-head">
          <Bi p={copy.envKicker} className="env-kicker" />
          {guest && <Bi p={guestPair(guest, "for")} className="env-guest" mix="en" />}
        </div>

        <div className="env-bob">
          <div className="env">
            <div className="env-back" />

            <div className="env-card">
              <StarMark size={26} className="env-card-star" />
              <div className="env-card-ar arabic">{copy.bismillahAr}</div>
              <Ornament />
              <Bi p={copy.cardYoureInvited} className="env-card-text" />
            </div>

            <svg className="env-front" viewBox="0 0 400 272" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="envSide" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#a8d0ea" />
                  <stop offset="1" stopColor="#c3e0f2" />
                </linearGradient>
                <linearGradient id="envSideR" x1="1" y1="0" x2="0" y2="0">
                  <stop offset="0" stopColor="#a8d0ea" />
                  <stop offset="1" stopColor="#c3e0f2" />
                </linearGradient>
                <linearGradient id="envBottom" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0" stopColor="#d4eaf7" />
                  <stop offset="1" stopColor="#bddcf0" />
                </linearGradient>
              </defs>
              <path d="M0 0 L200 150 L0 272 Z" fill="url(#envSide)" />
              <path d="M400 0 L200 150 L400 272 Z" fill="url(#envSideR)" />
              <path d="M0 272 L200 138 L400 272 Z" fill="url(#envBottom)" />
              <path
                d="M0 272 L200 138 L400 272 M0 0 L200 150 M400 0 L200 150"
                fill="none"
                stroke="rgba(255,255,255,.55)"
                strokeWidth="1.2"
              />
            </svg>

            <div className="env-flap">
              <div className="face face-front" />
              <div className="face face-back" />
            </div>

            <div className="env-seal">
              <StarMark size={30} stroke="#ecd9a8" />
            </div>
            {opening && <Burst count={22} spread={0.9} className="env-burst" />}
          </div>
        </div>

        <Bi p={copy.tapToOpen} className="env-hint" />
      </div>

      <div className="env-glow" />
    </div>
  );
}
