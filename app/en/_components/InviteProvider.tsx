"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode, type RefObject } from "react";
import { useYouTube } from "./useYouTube";

type InviteState = {
  /** The envelope has been opened: the page can be used. */
  opened: boolean;
  markOpened: () => void;
  /** The scratch card has been scratched: the rest of the page is unlocked. */
  revealed: boolean;
  reveal: () => void;
  /** The background music (a YouTube video; nothing plays if none is set). */
  musicHost: RefObject<HTMLSpanElement | null>;
  musicReady: boolean;
  musicPlaying: boolean;
  playMusic: () => void;
  toggleMusic: () => void;
};

const Ctx = createContext<InviteState | null>(null);

export function useInvite(): InviteState {
  const value = useContext(Ctx);
  if (!value) throw new Error("useInvite must be used inside <InviteProvider>");
  return value;
}

/** Holds what the envelope, the scratch card, the music button and the page share. */
export function InviteProvider({ youtube, children }: { youtube: string; children: ReactNode }) {
  const { hostRef, ready, playing, play, toggle } = useYouTube(youtube);
  const [opened, setOpened] = useState(false);
  const [revealed, setRevealed] = useState(false);

  // Nothing scrolls behind the envelope.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("scroll-lock", !opened);
    return () => root.classList.remove("scroll-lock");
  }, [opened]);

  const value = useMemo<InviteState>(
    () => ({
      opened,
      markOpened: () => setOpened(true),
      revealed,
      reveal: () => setRevealed(true),
      musicHost: hostRef,
      musicReady: ready,
      musicPlaying: playing,
      playMusic: play,
      toggleMusic: toggle,
    }),
    [opened, revealed, hostRef, ready, playing, play, toggle],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
