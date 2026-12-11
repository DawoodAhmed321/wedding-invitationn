"use client";

import { useEffect, useState, type ComponentType, type SVGProps } from "react";
import { copy } from "../lib/copy";
import { cx, useReducedMotion } from "../lib/utils";
import { IconBook, IconCalendar, IconClock, IconHome, IconPin, IconSound } from "./icons";
import { useLang } from "./lang";

type Item = {
  id: string;
  label: { en: string; ur: string };
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
};

const ITEMS: Item[] = [
  { id: "top", label: copy.navHome, Icon: IconHome },
  { id: "blessing", label: copy.navBlessing, Icon: IconBook },
  { id: "countdown", label: copy.navCountdown, Icon: IconClock },
  { id: "events", label: copy.navEvents, Icon: IconCalendar },
  { id: "venue", label: copy.navVenue, Icon: IconPin },
];

/**
 * A floating bar at the bottom of the screen: jump between sections, and mute or
 * play the music. Before the card is scratched only the music button shows.
 */
export function Dock({
  visible,
  sections,
  playing,
  onToggleMusic,
}: {
  visible: boolean;
  sections: boolean;
  playing: boolean;
  onToggleMusic: () => void;
}) {
  const lang = useLang();
  const reduced = useReducedMotion();
  const [active, setActive] = useState("top");
  const l = lang === "ur" ? "ur" : "en";

  // Highlight whichever section is crossing the middle of the screen.
  useEffect(() => {
    if (!sections) return;
    const els = ITEMS.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sections]);

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  };

  const musicLabel = (playing ? copy.musicOn : copy.musicOff)[l];

  return (
    <nav
      className={cx("dock", visible && "is-visible", !sections && "is-solo")}
      aria-label={l === "ur" ? "حصوں کے درمیان جائیں" : "Jump to a section"}
    >
      {sections &&
        ITEMS.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            className={cx("dock-btn", active === id && "is-active")}
            onClick={() => go(id)}
            aria-label={label[l]}
            title={label[l]}
            aria-current={active === id ? "true" : undefined}
            tabIndex={visible ? 0 : -1}
          >
            <Icon />
          </button>
        ))}
      {sections && <span className="dock-sep" aria-hidden="true" />}
      <button
        type="button"
        className={cx("dock-btn", "dock-music", playing && "is-playing")}
        onClick={onToggleMusic}
        aria-label={musicLabel}
        aria-pressed={playing}
        title={musicLabel}
        tabIndex={visible ? 0 : -1}
      >
        <IconSound muted={!playing} />
      </button>
    </nav>
  );
}
