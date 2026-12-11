"use client";

import { SoundOff, SoundOn } from "./Icons";
import { useInvite } from "./InviteProvider";

/**
 * One round button at the top right that mutes / plays the music. It only shows once the YouTube
 * player is ready (so never, if no video is set in app/lib/invite.ts).
 */
export function MusicButton() {
  const { opened, musicHost, musicReady, musicPlaying, toggleMusic } = useInvite();
  return (
    <button
      type="button"
      hidden={!musicReady}
      // nothing behind the envelope can be reached with the keyboard
      inert={!opened}
      aria-pressed={musicPlaying}
      aria-label={musicPlaying ? "Mute the music" : "Play the music"}
      onClick={toggleMusic}
      className={[
        "fixed top-[calc(12px+env(safe-area-inset-top,0px))] right-[calc(12px+env(safe-area-inset-right,0px))] z-[200]",
        "grid size-[46px] cursor-pointer place-items-center rounded-full border-2 border-white/90 bg-wd-steel p-0 text-white",
        "shadow-[0_10px_24px_-8px_rgba(17,52,104,0.75)] transition-[scale,background-color] duration-200",
        "[-webkit-tap-highlight-color:transparent] hover:bg-wd-navy active:scale-[0.92]",
        "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-wd-tan",
        "print:hidden",
      ].join(" ")}
    >
      <span ref={musicHost} aria-hidden="true" className="absolute size-0 overflow-hidden" />
      {musicPlaying ? <SoundOn /> : <SoundOff />}
    </button>
  );
}
