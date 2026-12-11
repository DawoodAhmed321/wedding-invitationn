"use client";

import { copy } from "../lib/copy";
import { Names } from "./Hero";
import { Section } from "./Details";
import { Bi } from "./lang";
import { Ornament, StarMark } from "./ornaments";
import { Reveal } from "./Reveal";

export function Closing() {
  return (
    <Section className="closing">
      <Reveal className="stack">
        <StarMark size={40} className="closing-star" />
        <p className="closing-ar arabic" lang="ar" dir="rtl">
          {copy.closingAr}
        </p>
        <Bi p={copy.closingText} className="closing-text" tag="p" />
        <Ornament />
        <Bi p={copy.withLove} className="kicker" tag="p" />
        <Names size="md" />
      </Reveal>
    </Section>
  );
}
