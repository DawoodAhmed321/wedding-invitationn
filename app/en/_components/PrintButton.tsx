"use client";

import { DownloadIcon } from "./Icons";

/**
 * Opens the browser's print dialog, where "Save as PDF" (Android / desktop Chrome) or
 * "Share → Save to Files" (iPhone) saves the whole page. The `print:` classes lay it out for paper.
 */
export function PrintButton() {
  function print() {
    const title = document.title;
    document.title = "Wedding Invitation"; // becomes the PDF's file name
    const restore = () => {
      document.title = title;
      window.removeEventListener("afterprint", restore);
    };
    window.addEventListener("afterprint", restore);
    // photos that have not loaded yet would print blank
    document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((img) => {
      img.loading = "eager";
    });
    setTimeout(() => {
      window.print();
      setTimeout(restore, 4000);
    }, 150);
  }

  return (
    <button
      type="button"
      id="wd-pdf"
      onClick={print}
      className={[
        "inline-flex min-h-[50px] cursor-pointer items-center gap-[10px] rounded-full border-2 border-white/90 bg-wd-navy px-[26px] py-[10px]",
        "font-oswald text-base tracking-[0.1em] text-white uppercase shadow-[0_14px_28px_-14px_rgba(17,52,104,0.8)]",
        "transition-[scale,background-color] duration-200 [-webkit-tap-highlight-color:transparent]",
        "hover:bg-wd-steel active:scale-[0.96] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-wd-tan print:hidden",
      ].join(" ")}
    >
      <DownloadIcon />
      Download invitation (PDF)
    </button>
  );
}
