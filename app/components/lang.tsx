"use client";

import { createContext, useContext, type ElementType, type ReactNode } from "react";
import type { Lang, Pair } from "../lib/invite";
import { cx } from "../lib/utils";

const LangContext = createContext<Lang>("en");

export const LangProvider = LangContext.Provider;
export const useLang = () => useContext(LangContext);

/**
 * Renders a text pair in the page's language:
 *  en  → English only
 *  ur  → Urdu only (right-to-left, Nastaliq)
 *  mix → English with the Urdu beneath it
 *
 * `mix="en"` makes the mixed page show only the English side — for things
 * that would just repeat themselves, like a guest's name or a clock time.
 */
export function Bi({
  p,
  className,
  tag,
  mix,
}: {
  p: Pair<ReactNode>;
  className?: string;
  tag?: ElementType;
  mix?: "en" | "ur";
}) {
  const pageLang = useLang();
  const lang = pageLang === "mix" && mix ? mix : pageLang;
  const Tag: ElementType = tag ?? "span";

  if (lang === "en") {
    return (
      <Tag className={className} lang="en">
        {p.en}
      </Tag>
    );
  }
  if (lang === "ur") {
    return (
      <Tag className={cx("urdu", className)} lang="ur" dir="rtl">
        {p.ur}
      </Tag>
    );
  }
  return (
    <Tag className={cx("bi", className)}>
      <span lang="en">{p.en}</span>
      <span lang="ur" dir="rtl" className="urdu">
        {p.ur}
      </span>
    </Tag>
  );
}

/** "For Ahmed" / "Dear Ahmed" lines that keep mixed-direction names tidy. */
export function guestPair(guest: string, kind: "for" | "dear"): Pair<ReactNode> {
  const name = <bdi className="guest-name">{guest}</bdi>;
  return kind === "for"
    ? { en: <>For {name}</>, ur: <>{name} کے نام</> }
    : { en: <>Dear {name}</>, ur: <>محترم {name}</> };
}
