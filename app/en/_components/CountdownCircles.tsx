"use client";

import { useSyncExternalStore } from "react";

const subscribe = (cb: () => void) => {
  const id = setInterval(cb, 1000);
  return () => clearInterval(id);
};
const nowSeconds = () => Math.floor(Date.now() / 1000);

/** Days, hours, minutes and seconds to `target` (and, once the day has passed, since it). */
export function CountdownCircles({ target }: { target: string }) {
  // 0 on the server and during hydration, then the real clock.
  const now = useSyncExternalStore(subscribe, nowSeconds, () => 0);
  const goal = Math.floor(new Date(target).getTime() / 1000);
  const diff = now === 0 ? 0 : Math.abs(goal - now);

  const days = Math.floor(diff / 86400);
  const hours = Math.floor((diff % 86400) / 3600);
  const minutes = Math.floor((diff % 3600) / 60);
  const seconds = diff % 60;
  const parts = [
    [days, "day"],
    [hours, "hour"],
    [minutes, "minute"],
    [seconds, "second"],
  ] as const;

  return (
    <div role="timer" aria-live="off" className="mt-[26px] mb-[22px] flex justify-center gap-[clamp(6px,2vw,14px)]">
      {parts.map(([value, word]) => (
        <div
          key={word}
          className={[
            "flex aspect-square flex-[0_1_108px] flex-col items-center justify-center rounded-full",
            "bg-[radial-gradient(circle_at_30%_22%,rgba(255,255,255,0.22),rgba(255,255,255,0)_45%),linear-gradient(160deg,#2c5a97,#113468_78%)]",
            "shadow-[0_0_0_3px_#fff,0_0_0_4.5px_rgba(191,155,115,0.95),0_16px_26px_-14px_rgba(17,52,104,0.7)]",
            "last:animate-wd-breathe motion-reduce:last:animate-none",
          ].join(" ")}
        >
          <span className="font-cormorant text-[clamp(22px,7.2vw,40px)] leading-none font-semibold text-white [font-variant-numeric:lining-nums_tabular-nums]">
            {value}
          </span>
          <span className="mt-[3px] text-[clamp(8px,2.5vw,12px)] tracking-[0.1em] text-wd-gold uppercase">
            {value > 1 ? `${word}s` : word}
          </span>
        </div>
      ))}
    </div>
  );
}
