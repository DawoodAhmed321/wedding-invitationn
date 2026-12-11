"use client";

import { useEffect, useState } from "react";
import type { Lang } from "../lib/invite";
import { cx, useReducedMotion } from "../lib/utils";
import { Closing } from "./Closing";
import { Blessing, Countdown, Events, Venue } from "./Details";
import { Dock } from "./Dock";
import { Envelope, type Phase } from "./Envelope";
import { Hero } from "./Hero";
import { LangProvider } from "./lang";
import { Particles } from "./Particles";
import { useMusic } from "./useMusic";

// How long the envelope animation runs before the invitation takes over (ms).
const OPEN_MS = 2600;
const OPEN_MS_REDUCED = 250;

export function Invitation({ lang, guest }: { lang: Lang; guest: string | null }) {
  const [phase, setPhase] = useState<Phase>("closed");
  const [envelopeGone, setEnvelopeGone] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const music = useMusic(lang);
  const reduced = useReducedMotion();

  // Envelope tapped → run the animation, then hand over to the invitation.
  useEffect(() => {
    if (phase !== "opening") return;
    const id = window.setTimeout(() => {
      window.scrollTo(0, 0);
      setPhase("open");
    }, reduced ? OPEN_MS_REDUCED : OPEN_MS);
    return () => window.clearTimeout(id);
  }, [phase, reduced]);

  // Remove the envelope from the DOM once its fade-out has finished.
  useEffect(() => {
    if (phase !== "open") return;
    const id = window.setTimeout(() => setEnvelopeGone(true), 1100);
    return () => window.clearTimeout(id);
  }, [phase]);

  // No scrolling behind the envelope.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("scroll-lock", phase !== "open");
    return () => root.classList.remove("scroll-lock");
  }, [phase]);

  // May be called more than once per tap (finger-lift, then click): only the first
  // changes the phase; every call is a user gesture, which is what browsers need
  // before they allow audio, so the music is (re)started each time.
  const handleOpen = () => {
    setPhase((p) => (p === "closed" ? "opening" : p));
    music.start();
  };

  return (
    <LangProvider value={lang}>
      <div className="inv" lang={lang === "ur" ? "ur" : "en"} dir={lang === "ur" ? "rtl" : "ltr"} data-lang={lang}>
        <div className="inv-bg" aria-hidden="true" />
        {phase !== "closed" && <Particles tone="light" />}

        {phase !== "closed" && (
          <main className={cx("inv-main", phase === "open" && "is-in")}>
            <Hero guest={guest} revealed={revealed} onReveal={() => setRevealed(true)} />

            {revealed && (
              <div className="after">
                <Blessing />
                <Countdown />
                <Events />
                <Venue />
                <Closing />
              </div>
            )}
          </main>
        )}

        <Dock
          visible={phase === "open"}
          sections={revealed}
          playing={music.playing}
          onToggleMusic={music.toggle}
        />

        {!envelopeGone && (
          <Envelope phase={phase} gone={phase === "open"} guest={guest} onOpen={handleOpen} />
        )}
      </div>
    </LangProvider>
  );
}
