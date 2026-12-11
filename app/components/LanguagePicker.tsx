"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { cleanGuestName } from "../lib/utils";
import { Particles } from "./Particles";
import { StarMark } from "./ornaments";

const OPTIONS = [
  { href: "/ur", label: "اردو", sub: "مکمل اردو میں", urdu: true },
  { href: "/en", label: "English", sub: "In English", urdu: false },
  { href: "/mix", label: "English + اردو", sub: "Both languages", urdu: false },
];

export function PickerView({ guest }: { guest: string | null }) {
  const query = guest ? `?guest=${encodeURIComponent(guest)}` : "";
  return (
    <main className="picker">
      <div className="inv-bg" aria-hidden="true" />
      <Particles tone="light" />
      <div className="picker-inner">
        <StarMark size={34} className="hero-star" />
        <p className="kicker">You are invited · آپ مدعو ہیں</p>
        {guest && <p className="hero-guest">{guest}</p>}
        <h1 className="picker-title">Choose your language</h1>
        <p className="picker-title-ur urdu" lang="ur" dir="rtl">
          اپنی زبان منتخب کریں
        </p>
        <div className="picker-list">
          {OPTIONS.map((o) => {
            const inner = (
              <>
                <span className={o.urdu ? "urdu picker-label" : "picker-label"}>{o.label}</span>
                <span className="picker-sub">{o.sub}</span>
              </>
            );
            const href = `${o.href}${query}`;
            // /en is a standalone page (not a React route), so use a plain link for a full page load.
            return o.href === "/en" ? (
              <a key={o.href} href={href} className="picker-btn glass">
                {inner}
              </a>
            ) : (
              <Link key={o.href} href={href} className="picker-btn glass">
                {inner}
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}

/** Keeps a personalised `?guest=` name when moving on to a language page. */
export function LanguagePicker() {
  const params = useSearchParams();
  return <PickerView guest={cleanGuestName(params.get("guest") ?? params.get("to"))} />;
}
