"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { invite, type Lang } from "../lib/invite";
import { createMusic, type MusicController } from "../lib/music";

const KEY = "invitation-music";

function readPref(): string | null {
  try {
    return window.localStorage.getItem(KEY);
  } catch {
    return null;
  }
}
function writePref(value: "on" | "off") {
  try {
    window.localStorage.setItem(KEY, value);
  } catch {
    /* private mode — fine */
  }
}

/** Background music for a language page. Must be started from a tap. */
export function useMusic(lang: Lang) {
  const controller = useRef<MusicController | null>(null);
  const wanted = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const c = createMusic({
      src: invite.music[lang],
      mood: lang === "ur" ? "maqam" : "soft",
    });
    controller.current = c;

    // Be polite: go quiet when the tab is in the background.
    const onVisibility = () => {
      if (document.hidden) c.pause();
      else if (wanted.current) c.play();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      c.dispose();
      controller.current = null;
    };
  }, [lang]);

  /** Called by the first tap on the envelope. Respects a previous "mute". */
  const start = useCallback(() => {
    if (readPref() === "off") return;
    wanted.current = true;
    controller.current?.play();
    setPlaying(true);
  }, []);

  const toggle = useCallback(() => {
    if (wanted.current) {
      wanted.current = false;
      controller.current?.pause();
      setPlaying(false);
      writePref("off");
    } else {
      wanted.current = true;
      controller.current?.play();
      setPlaying(true);
      writePref("on");
    }
  }, []);

  return { playing, start, toggle };
}
