"use client";

import { useState } from "react";
import type { Lang } from "../lib/invite";
import { cx, useOrigin } from "../lib/utils";

const LANGS: { id: Lang; label: string }[] = [
  { id: "ur", label: "اردو" },
  { id: "en", label: "English" },
  { id: "mix", label: "English + اردو" },
];

function message(lang: Lang, name: string, url: string): string {
  const en = `Assalamu Alaikum${name ? ` ${name}` : ""}! You are warmly invited to our wedding. Please tap the link to open your invitation:\n${url}`;
  const ur = `السلام علیکم${name ? ` ${name}` : ""}! آپ کو ہماری شادی میں شرکت کی دلی دعوت ہے۔ اپنا دعوت نامہ کھولنے کے لیے لنک پر ٹیپ کریں:\n${url}`;
  return lang === "ur" ? ur : lang === "en" ? en : `${en}\n\n${ur}`;
}

/** A small host-only tool: turn a list of names into personal invitation links. */
export function LinkMaker() {
  const origin = useOrigin();
  const [lang, setLang] = useState<Lang>("mix");
  const [raw, setRaw] = useState("");
  const [copied, setCopied] = useState<string | null>(null);

  const names = raw
    .split("\n")
    .map((n) => n.trim())
    .filter(Boolean);

  const link = (name: string) =>
    `${origin}/${lang}${name ? `?guest=${encodeURIComponent(name)}` : ""}`;

  const copy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied((c) => (c === key ? null : c)), 1600);
    } catch {
      window.prompt("Copy this link:", text);
    }
  };

  return (
    <main className="maker">
      <div className="inv-bg" aria-hidden="true" />
      <div className="maker-inner glass">
        <h1 className="sec-title">Invitation links</h1>
        <p className="maker-help">
          Type one guest (or family) name per line. Each gets a personal link that greets them by name on the
          envelope. Send it on WhatsApp.
        </p>

        <div className="choice" role="radiogroup" aria-label="Language">
          {LANGS.map((l) => (
            <button
              key={l.id}
              type="button"
              role="radio"
              aria-checked={lang === l.id}
              className={cx("pill", lang === l.id && "is-on")}
              onClick={() => setLang(l.id)}
            >
              {l.label}
            </button>
          ))}
        </div>

        <label className="field">
          <span className="field-label">Guest names</span>
          <textarea
            rows={5}
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            placeholder={"Ahmed Family\nUncle Bilal\nSara"}
          />
        </label>

        <ul className="maker-list">
          {(names.length ? names : [""]).map((name) => {
            const url = link(name);
            return (
              <li key={name || "general"} className="maker-row">
                <div className="maker-name">{name || "Anyone (no name)"}</div>
                <div className="maker-url" dir="ltr">
                  {url}
                </div>
                <div className="maker-actions">
                  <button type="button" className="btn btn-ghost" onClick={() => copy(url, name)}>
                    {copied === name ? "Copied ✓" : "Copy link"}
                  </button>
                  <a
                    className="btn btn-primary"
                    target="_blank"
                    rel="noopener noreferrer"
                    href={`https://wa.me/?text=${encodeURIComponent(message(lang, name || "", url))}`}
                  >
                    Send on WhatsApp
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </main>
  );
}
