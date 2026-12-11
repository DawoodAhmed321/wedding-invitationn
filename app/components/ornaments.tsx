import type { CSSProperties } from "react";
import { cx } from "../lib/utils";

/** Eight-pointed Islamic star (two overlapping squares). */
export function StarMark({
  size = 24,
  className,
  stroke = "currentColor",
}: {
  size?: number;
  className?: string;
  stroke?: string;
}) {
  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      fill="none"
      stroke={stroke}
      strokeWidth="1.6"
      strokeLinejoin="round"
    >
      <rect x="9" y="9" width="22" height="22" />
      <rect x="9" y="9" width="22" height="22" transform="rotate(45 20 20)" />
      <circle cx="20" cy="20" r="3.2" fill={stroke} stroke="none" />
    </svg>
  );
}

/** ──── ✦ ──── divider */
export function Ornament({ className }: { className?: string }) {
  return (
    <div className={cx("ornament", className)} aria-hidden="true">
      <span />
      <StarMark size={22} />
      <span />
    </div>
  );
}

/** A one-off radial sparkle burst. Deterministic so it is safe to render anywhere. */
export function Burst({
  count = 28,
  spread = 1,
  className,
}: {
  count?: number;
  spread?: number;
  className?: string;
}) {
  const colors = ["#e4cd96", "#ffffff", "#82bfe3"];
  return (
    <div className={cx("burst", className)} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const style = {
          "--a": `${(i * 137.508) % 360}deg`,
          "--d": `${(70 + ((i * 53) % 90)) * spread}px`,
          "--s": `${4 + ((i * 7) % 6)}px`,
          "--t": `${(i % 5) * 50}ms`,
          "--c": colors[i % colors.length],
        } as CSSProperties;
        return <i key={i} style={style} className={i % 4 === 0 ? "diamond" : undefined} />;
      })}
    </div>
  );
}
