import {
  Courgette,
  Dancing_Script,
  Didact_Gothic,
  Estonia,
  Merriweather,
  Oswald,
  Sacramento,
  Satisfy,
  Yanone_Kaffeesatz,
} from "next/font/google";

// The fonts of the English page. Cormorant Garamond and Amiri come from app/layout.tsx.
// Only the regular weight is loaded (the template did the same), so "bold" is the browser's
// own bolding, exactly as the original looked. (next/font needs these options written out
// literally, so they are not shared.)
const yanone = Yanone_Kaffeesatz({ subsets: ["latin"], weight: "400", display: "swap", variable: "--f-yanone" });
const didact = Didact_Gothic({ subsets: ["latin"], weight: "400", display: "swap", variable: "--f-didact" });
const sacramento = Sacramento({ subsets: ["latin"], weight: "400", display: "swap", variable: "--f-sacramento" });
const estonia = Estonia({ subsets: ["latin"], weight: "400", display: "swap", variable: "--f-estonia" });
const oswald = Oswald({ subsets: ["latin"], weight: "400", display: "swap", variable: "--f-oswald" });
const dancing = Dancing_Script({ subsets: ["latin"], weight: "400", display: "swap", variable: "--f-dancing" });
const satisfy = Satisfy({ subsets: ["latin"], weight: "400", display: "swap", variable: "--f-satisfy" });
const merri = Merriweather({ subsets: ["latin"], weight: "400", display: "swap", variable: "--f-merri" });
const courgette = Courgette({ subsets: ["latin"], weight: "400", display: "swap", variable: "--f-courgette" });

/** Put this on the page's root element: it defines every --f-* font variable. */
export const fontVariables = [yanone, didact, sacramento, estonia, oswald, dancing, satisfy, merri, courgette]
  .map((f) => f.variable)
  .join(" ");
