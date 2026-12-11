"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { cx } from "../../lib/utils";
import { Burst } from "./Burst";
import { Star } from "./Icons";
import { useInvite } from "./InviteProvider";

/**
 * The scratch card: the couple's names sit under a layer of icy-silver foil painted on a
 * <canvas>, and the card is a heart. Scratching (finger or mouse) erases the foil; once about
 * half of the heart is clear the rest goes with a sparkle burst, and the page unlocks.
 * "Reveal instantly" does the same for anyone who prefers a button.
 */

const BRUSH = 24; // brush radius in CSS px
const REVEAL_AT = 0.58; // share of the heart that has to be cleared (its widest part is near the top)
const HEART = "M50 87 C12 60 2 40 2 25 C2 11 13 2 26 2 C36 2 45 8 50 17 C55 8 64 2 74 2 C87 2 98 11 98 25 C98 40 88 60 50 87 Z";

// The heart is a mask, so the foil, the names and the hint are all cut to its outline.
const HEART_MASK = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 90' preserveAspectRatio='none'><path d='${HEART}'/></svg>`,
)}") center / 100% 100% no-repeat`;
const maskStyle: CSSProperties = { mask: HEART_MASK, WebkitMask: HEART_MASK };

function paintFoil(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.globalCompositeOperation = "source-over";

  // brushed icy-silver base
  const base = ctx.createLinearGradient(0, 0, w, h);
  base.addColorStop(0, "#8fbddc");
  base.addColorStop(0.28, "#e6f4fc");
  base.addColorStop(0.5, "#a9d0e8");
  base.addColorStop(0.74, "#f3fafe");
  base.addColorStop(1, "#86b6d6");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);

  // fine grain
  for (let i = 0; i < (w * h) / 40; i++) {
    ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.22})`;
    ctx.fillRect(Math.random() * w, Math.random() * h, 1.4, 1.4);
  }
  for (let i = 0; i < (w * h) / 90; i++) {
    ctx.fillStyle = `rgba(40,90,130,${Math.random() * 0.08})`;
    ctx.fillRect(Math.random() * w, Math.random() * h, 1.2, 1.2);
  }

  // lattice of eight-pointed stars
  ctx.strokeStyle = "rgba(255,255,255,.5)";
  ctx.lineWidth = 1;
  const cell = 46;
  for (let cy = cell / 2; cy < h + cell; cy += cell) {
    for (let cx = cell / 2; cx < w + cell; cx += cell) {
      const r = cell * 0.3;
      ctx.strokeRect(cx - r, cy - r, r * 2, r * 2);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(Math.PI / 4);
      ctx.strokeRect(-r, -r, r * 2, r * 2);
      ctx.restore();
    }
  }
}

/** The card is a heart, so only points inside the heart count towards "half scratched". */
function sampleHeart(ctx: CanvasRenderingContext2D, w: number, h: number): Int32Array<ArrayBufferLike> {
  const list: number[] = [];
  try {
    const path = new Path2D();
    path.addPath(new Path2D(HEART), new DOMMatrix([w / 100, 0, 0, h / 90, 0, 0]));
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    for (let y = 5; y < h; y += 10) {
      for (let x = 5; x < w; x += 10) {
        if (ctx.isPointInPath(path, x, y)) list.push((y * w + x) * 4 + 3);
      }
    }
    ctx.restore();
  } catch {
    list.length = 0;
  }
  return Int32Array.from(list);
}

export function ScratchHeart({ groom, bride }: { groom: string; bride: string }) {
  const { revealed, reveal } = useInvite();
  const cardRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false); // the foil has been painted
  const [touched, setTouched] = useState(false);

  // everything the pointer handlers need to remember between events
  const st = useRef({
    done: false,
    painted: false,
    last: null as { x: number; y: number } | null,
    lastCheck: 0,
    size: "",
    samples: new Int32Array(0) as Int32Array<ArrayBufferLike>,
  });
  const timers = useRef<number[]>([]);

  const ctxOf = () => canvasRef.current?.getContext("2d", { willReadFrequently: true }) ?? null;

  /* ── Paint the foil, and repaint it (keeping what was scratched) when the card changes size ── */
  useEffect(() => {
    const card = cardRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { willReadFrequently: true });
    if (!card || !canvas || !ctx) {
      // no canvas: the names simply stay visible
      const id = requestAnimationFrame(() => setReady(true));
      return () => cancelAnimationFrame(id);
    }
    const state = st.current;

    function setup() {
      if (!card || !canvas || !ctx) return;
      const rect = card.getBoundingClientRect();
      const next = `${Math.round(rect.width)}x${Math.round(rect.height)}`;
      if (next === state.size || rect.width === 0) return;
      state.size = next;
      const dpr = Math.min(window.devicePixelRatio || 1, 3);

      // remember which parts were already scratched (opaque wherever the foil is gone)
      let mask: HTMLCanvasElement | null = null;
      if (!state.done && state.painted && canvas.width > 1 && canvas.height > 1) {
        mask = document.createElement("canvas");
        mask.width = canvas.width;
        mask.height = canvas.height;
        const mctx = mask.getContext("2d");
        if (mctx) {
          mctx.fillStyle = "#000";
          mctx.fillRect(0, 0, mask.width, mask.height);
          mctx.globalCompositeOperation = "destination-out";
          mctx.drawImage(canvas, 0, 0);
        }
      }

      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      state.samples = sampleHeart(ctx, canvas.width, canvas.height);
      if (!state.done) {
        paintFoil(ctx, rect.width, rect.height);
        if (mask) {
          ctx.save();
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.globalCompositeOperation = "destination-out";
          ctx.drawImage(mask, 0, 0, canvas.width, canvas.height);
          ctx.restore();
        }
      }
      state.painted = true;
      setReady(true);
    }

    // observe() reports the first size straight away, which paints the foil
    const ro = new ResizeObserver(setup);
    ro.observe(card);
    window.addEventListener("load", setup);
    const pending = timers.current;
    return () => {
      ro.disconnect();
      window.removeEventListener("load", setup);
      pending.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  /* ── Scratching ── */
  function scratchTo(x: number, y: number) {
    const ctx = ctxOf();
    if (!ctx) return;
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = BRUSH * 2;
    ctx.beginPath();
    const from = st.current.last ?? { x, y };
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(x + 0.01, y);
    ctx.stroke();
    st.current.last = { x, y };
  }

  function cleared(): number {
    const canvas = canvasRef.current;
    const ctx = ctxOf();
    if (!canvas || !ctx) return 0;
    const { width, height } = canvas;
    let data: Uint8ClampedArray;
    try {
      data = ctx.getImageData(0, 0, width, height).data;
    } catch {
      return 0;
    }
    const { samples } = st.current;
    let clear = 0;
    let total = 0;
    if (samples.length) {
      total = samples.length;
      for (let i = 0; i < total; i++) if (data[samples[i]] < 128) clear++;
    } else {
      // no heart samples (very old browser): fall back to the whole rectangle
      for (let y = 0; y < height; y += 10) {
        for (let x = 0; x < width; x += 10) {
          total++;
          if (data[(y * width + x) * 4 + 3] < 128) clear++;
        }
      }
    }
    return total ? clear / total : 0;
  }

  function point(e: PointerEvent) {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  function onDown(e: PointerEvent<HTMLCanvasElement>) {
    if (st.current.done || !e.isPrimary) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* fine without */
    }
    st.current.last = null;
    setTouched(true);
    const p = point(e);
    scratchTo(p.x, p.y);
    navigator.vibrate?.(6);
  }

  function onMove(e: PointerEvent<HTMLCanvasElement>) {
    const state = st.current;
    if (state.done || !e.isPrimary || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const p = point(e);
    scratchTo(p.x, p.y);
    const now = performance.now();
    if (now - state.lastCheck > 110) {
      state.lastCheck = now;
      if (cleared() >= REVEAL_AT) finishReveal();
    }
  }

  function onEnd(e: PointerEvent<HTMLCanvasElement>) {
    st.current.last = null;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      /* fine without */
    }
    if (!st.current.done && cleared() >= REVEAL_AT) finishReveal();
  }

  /* ── Reveal ── */
  function finishReveal() {
    if (st.current.done) return;
    st.current.done = true;
    reveal(); // unlocks the rest of the page and plays the burst
    navigator.vibrate?.([18, 40, 28]);
    nudgeDown();
  }

  // After the reveal, glide down a little so the names, the countdown and the way on are in
  // view (the new content appears just below the card). Skipped if the visitor has already
  // started scrolling, or prefers reduced motion.
  function nudgeDown() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let moved = false;
    const stop = () => {
      moved = true;
    };
    window.addEventListener("wheel", stop, { passive: true, once: true });
    window.addEventListener("touchstart", stop, { passive: true, once: true });
    window.addEventListener("keydown", stop, { once: true });
    timers.current.push(
      window.setTimeout(() => {
        if (moved || !cardRef.current) return;
        const top = cardRef.current.getBoundingClientRect().top + window.scrollY - 70;
        if (top > window.scrollY + 40) window.scrollTo({ top, behavior: "smooth" });
      }, 1500),
    );
  }

  return (
    <div className="mx-auto mt-1 mb-[6px]">
      <div
        className={[
          "relative mx-auto w-[min(88vw,380px)] h760:w-[min(70vw,290px)] lap:w-[min(88vw,318px)]",
          "[filter:drop-shadow(0_22px_20px_rgba(17,52,104,0.32))]",
        ].join(" ")}
      >
        <div ref={cardRef} id="wd-scratch" style={maskStyle} className="relative aspect-[100/90] w-full text-center">
          {/* what is underneath */}
          <div
            className={cx(
              "absolute inset-0 grid place-items-center pb-[9%] print:visible!",
              "bg-[radial-gradient(70%_55%_at_50%_22%,#fff,rgba(255,255,255,0)_75%),linear-gradient(165deg,#f4fbff,#d9ecf9)]",
              !ready && "invisible",
            )}
          >
            <div className="flex flex-col items-center gap-px px-[14%]">
              <div
                lang="ar"
                dir="rtl"
                className="font-amiri text-[clamp(22px,6.4vw,28px)] leading-[1.6] text-[#96742f]"
              >
                مَا شَاءَ ٱللَّٰه
              </div>
              <h1 className="m-0 font-satisfy text-[clamp(20px,6.4vw,44px)] leading-[1.2] font-normal text-balance text-wd-navy">
                {groom} &amp; {bride}
              </h1>
              <Star size={18} className="mt-[2px] text-wd-tan" />
            </div>
          </div>

          {/* the foil */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onEnd}
            onPointerCancel={onEnd}
            // a finger on the card scratches instead of scrolling the page
            className={cx(
              "absolute inset-0 size-full cursor-crosshair touch-none transition-opacity duration-1000 print:hidden",
              revealed && "pointer-events-none opacity-0",
            )}
          />

          {/* "Scratch here" */}
          <div
            aria-hidden="true"
            className={cx(
              "pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-[7px] overflow-hidden pb-[8%]",
              "font-cormorant text-[15px] font-semibold tracking-[0.05em] text-[#24557d] [text-shadow:0_1px_0_rgba(255,255,255,0.8)]",
              "transition-opacity duration-[450ms] print:hidden",
              "before:absolute before:inset-0 before:animate-wd-sheen before:bg-[linear-gradient(110deg,transparent_38%,rgba(255,255,255,0.7)_50%,transparent_62%)] before:bg-[length:260%_100%] before:content-[''] motion-reduce:before:animate-none",
              (touched || revealed) && "opacity-0",
            )}
          >
            <span className="relative block size-9 animate-wd-finger rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.98)_0%,rgba(255,255,255,0.35)_70%)] shadow-[0_0_0_7px_rgba(255,255,255,0.28),0_4px_10px_rgba(18,56,90,0.25)] motion-reduce:animate-none" />
            <span className="relative block leading-[1.2]">Scratch here</span>
          </div>

          {/* the gold outline of the heart */}
          <svg
            viewBox="0 0 100 90"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 size-full overflow-visible"
          >
            <path
              d={HEART}
              transform="translate(1.6 1.4) scale(.968)"
              fill="none"
              stroke="rgba(191,155,115,.95)"
              strokeWidth="2.2"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={HEART}
              transform="translate(4.6 4.1) scale(.908)"
              fill="none"
              stroke="rgba(255,255,255,.75)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>

        {/* outside the heart's mask, so the sparkles are not clipped */}
        {revealed && <Burst count={44} spread={2.2} className="top-[46%]" />}
      </div>

      <button
        type="button"
        id="wd-skip"
        onClick={finishReveal}
        className={cx(
          "mt-[10px] inline-block cursor-pointer border-0 bg-transparent px-3 py-[6px] text-[15px] text-[#6b87a0] underline underline-offset-4 transition-opacity duration-[400ms] print:hidden",
          revealed && "pointer-events-none invisible opacity-0",
        )}
      >
        Reveal instantly
      </button>
    </div>
  );
}
