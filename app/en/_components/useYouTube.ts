"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** The few bits of the YouTube iframe API that are used here. */
type YTPlayer = {
  playVideo(): void;
  pauseVideo(): void;
  getPlayerState(): number;
  setPlaybackQuality?(quality: string): void;
  destroy(): void;
};
type YTApi = {
  Player: new (
    el: HTMLElement,
    options: {
      height: string;
      width: string;
      videoId: string;
      playerVars: Record<string, string | number>;
      events: { onReady: () => void; onStateChange: (e: { data: number }) => void };
    },
  ) => YTPlayer;
};
declare global {
  interface Window {
    YT?: YTApi;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiPromise: Promise<YTApi> | null = null;
function loadYouTubeApi(): Promise<YTApi> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  apiPromise ??= new Promise((resolve) => {
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous?.();
      resolve(window.YT as YTApi);
    };
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(tag);
  });
  return apiPromise;
}

const isPlayingState = (state: number) => state === 1 || state === 3;

/**
 * Background music from a YouTube video. Render an (invisible) element with `hostRef` — the
 * player is created inside it. `play()` may be called straight away from a tap: if the player is
 * not ready yet it starts as soon as it is (browsers only allow sound after a tap).
 * Pass "" for no music.
 */
export function useYouTube(videoId: string) {
  const hostRef = useRef<HTMLSpanElement>(null);
  const player = useRef<YTPlayer | null>(null);
  const wantPlay = useRef(false);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!videoId) return;
    let dead = false;
    let created: YTPlayer | null = null;

    loadYouTubeApi().then((YT) => {
      const host = hostRef.current;
      if (dead || !host) return;
      const mount = document.createElement("span");
      host.appendChild(mount);
      created = new YT.Player(mount, {
        height: "0",
        width: "0",
        videoId,
        playerVars: { autoplay: 0, loop: 1, playlist: videoId },
        events: {
          onReady: () => {
            if (dead || !created) return;
            created.setPlaybackQuality?.("small");
            player.current = created;
            setReady(true);
            if (wantPlay.current) {
              wantPlay.current = false;
              created.playVideo();
              setPlaying(true);
            }
          },
          onStateChange: (e) => {
            if (e.data === 0) setPlaying(false);
            else if (e.data === 1) setPlaying(true);
          },
        },
      });
    });

    return () => {
      dead = true;
      player.current = null;
      try {
        created?.destroy();
      } catch {
        /* the player is already gone */
      }
    };
  }, [videoId]);

  const play = useCallback(() => {
    const p = player.current;
    if (!p) {
      wantPlay.current = true;
      return;
    }
    if (!isPlayingState(p.getPlayerState())) {
      p.playVideo();
      setPlaying(true);
    }
  }, []);

  const toggle = useCallback(() => {
    const p = player.current;
    if (!p) return;
    if (isPlayingState(p.getPlayerState())) {
      p.pauseVideo();
      setPlaying(false);
    } else {
      p.playVideo();
      setPlaying(true);
    }
  }, []);

  return { hostRef, ready, playing, play, toggle };
}
