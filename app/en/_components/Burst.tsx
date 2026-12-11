import type { CSSProperties } from "react";
import { cx } from "../../lib/utils";

const COLORS = ["#e4cd96", "#ffffff", "#82bfe3"];

/**
 * A burst of sparkles flying out from a point. Mount it at the moment it should play
 * (the animation runs once). Position it with `className` (left/top of the centre point).
 */
export function Burst({
  count,
  spread,
  className,
}: {
  count: number;
  /** How far they fly: 1 is about 100px. */
  spread: number;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cx(
        "pointer-events-none absolute top-1/2 left-1/2 z-[7] size-0 motion-reduce:hidden print:hidden",
        className,
      )}
    >
      {Array.from({ length: count }, (_, i) => (
        <i
          key={i}
          className={cx(
            "absolute top-0 left-0 size-(--s) animate-wd-burst bg-(--c) opacity-0 shadow-[0_0_8px_var(--c)]",
            i % 4 === 0 ? "rounded-[1px]" : "rounded-full",
          )}
          style={
            {
              margin: "calc(var(--s) / -2)",
              "--a": `${(i * 137.508) % 360}deg`,
              "--d": `${(70 + ((i * 53) % 90)) * spread}px`,
              "--s": `${4 + ((i * 7) % 6)}px`,
              "--t": `${(i % 5) * 50}ms`,
              "--c": COLORS[i % COLORS.length],
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
