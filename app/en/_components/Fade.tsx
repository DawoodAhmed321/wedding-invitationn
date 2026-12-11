"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cx } from "../../lib/utils";
import { useInvite } from "./InviteProvider";

/**
 * Content that slides up and fades in. By default that happens as it scrolls into view;
 * `when="opened"` waits for the envelope to open instead (used on the first screen).
 * `delay` (ms) staggers siblings. On paper (the PDF) everything is simply visible.
 */
export function Fade({
  children,
  className,
  delay = 0,
  when = "visible",
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  when?: "visible" | "opened";
  as?: "div" | "li" | "p";
}) {
  const { opened } = useInvite();
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (when !== "visible") return;
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      // Nothing to wait for. Deferred so it is not a synchronous setState in the effect.
      const id = requestAnimationFrame(() => setSeen(true));
      return () => cancelAnimationFrame(id);
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        setSeen(true);
        io.disconnect();
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [when]);

  const shown = when === "opened" ? opened : seen;
  const Tag = as;

  return (
    <Tag
      ref={ref as never}
      style={{ transitionDelay: `${delay}ms` }}
      className={cx(
        "transition-[opacity,translate] duration-[800ms] ease-[cubic-bezier(0.2,0.7,0.2,1)]",
        shown ? "translate-y-0 opacity-100" : "translate-y-[18px] opacity-0",
        "motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none",
        "print:translate-y-0 print:opacity-100 print:transition-none",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
