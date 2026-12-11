import { useSyncExternalStore } from "react";

export { cx } from "./cx";

const noopSubscribe = () => () => {};

/** `true` when the visitor asked their device to reduce motion. */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

/** The site's origin on the client, "" during server rendering. */
export function useOrigin(): string {
  return useSyncExternalStore(
    noopSubscribe,
    () => window.location.origin,
    () => "",
  );
}

/** Reads a guest name from the URL (`?guest=` or `?to=`), made safe to display. */
export function cleanGuestName(raw: string | null): string | null {
  if (!raw) return null;
  const name = raw
    .replace(/_/g, " ")
    .replace(/[\u0000-\u001f<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 40);
  return name || null;
}
