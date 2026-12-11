"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react";
import { cleanGuestName, useReducedMotion } from "../../lib/utils";
import { Burst } from "./Burst";
import { Star } from "./Icons";
import { useInvite } from "./InviteProvider";
import { Ornament } from "./ui";

/**
 * The cover of the invitation: tap (or press Enter / Space) and the seal breaks, the flap lifts,
 * the card slides out and a soft light fills the screen; then the envelope fades away and the
 * invitation is revealed. The same tap starts the music (browsers only allow sound after a tap).
 */

type Phase = "closed" | "opening" | "gone" | "removed";

export function Envelope({ guest }: { guest: string | null }) {
  const { markOpened, playMusic } = useInvite();
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("closed");
  const started = useRef(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const list = timers.current;
    return () => list.forEach((t) => window.clearTimeout(t));
  }, []);

  function finish() {
    markOpened();
    setPhase("gone");
    window.scrollTo(0, 0);
    timers.current.push(window.setTimeout(() => setPhase("removed"), 1100));
  }

  function open(e: PointerEvent | KeyboardEvent | MouseEvent) {
    if (e.type === "pointerup") {
      const p = e as PointerEvent;
      if (p.pointerType === "mouse" && p.button !== 0) return;
    }
    if (!started.current) {
      started.current = true;
      setPhase("opening");
      timers.current.push(window.setTimeout(finish, reduced ? 250 : 2600));
    }
    // Called on every tap event (finger-lift, then click): each one is a real gesture,
    // which is what the browser needs before it will play sound.
    playMusic();
  }

  if (phase === "removed") return null;

  const opening = phase !== "closed";
  const gone = phase === "gone";

  return (
    <div
      id="env-stage"
      role="button"
      tabIndex={0}
      aria-label="Open the invitation"
      data-opening={opening || undefined}
      data-gone={gone || undefined}
      onPointerUp={open}
      onClick={open}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open(e);
        }
      }}
      onContextMenu={(e) => e.preventDefault()}
      // The stage never scrolls, so it claims every touch: no browser pan/zoom steals it (which
      // would cancel the tap), and no long-press menu or text selection.
      className={[
        "group/env fixed inset-0 z-[3000] grid cursor-pointer touch-none place-items-center overflow-hidden text-wd-ice outline-none select-none",
        "[-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]",
        "bg-[radial-gradient(90%_60%_at_50%_18%,rgba(79,155,207,0.55),transparent_70%),radial-gradient(120%_90%_at_50%_100%,#123a5c_0%,#071a2e_70%)]",
        "transition-[opacity,visibility] duration-[950ms]",
        "data-[opening]:cursor-default data-[gone]:pointer-events-none data-[gone]:invisible data-[gone]:opacity-0",
        "print:hidden",
      ].join(" ")}
    >
      <Particles active={phase === "closed" || phase === "opening"} />

      <div className="relative z-[2] flex flex-col items-center gap-[clamp(16px,5vh,26px)] p-[15px] text-center">
        <div className="flex min-h-[46px] flex-col items-center justify-end gap-[3.5px]">
          <div className="font-didact text-[7.2px] tracking-[0.36em] text-wd-gold uppercase">
            A Wedding Invitation
          </div>
          {guest && (
            <div className="font-cormorant text-[clamp(17px,7.5vw,23px)] leading-[1.2] text-white">
              For {guest}
            </div>
          )}
        </div>

        <div className="animate-wd-bob group-data-[opening]/env:[animation-play-state:paused] motion-reduce:animate-none">
          <div
            className={[
              "relative h-[calc(var(--w)*0.68)] w-(--w) [--w:min(86vw,380px)] perspective-[1100px]",
              "[@media(min-width:900px)_and_(min-height:700px)]:[--w:500px]",
              "rounded-[14px] group-focus-visible/env:outline-2 group-focus-visible/env:outline-offset-[10px] group-focus-visible/env:outline-wd-gold",
            ].join(" ")}
          >
            {/* back of the envelope */}
            <div className="absolute inset-0 z-[1] rounded-xl bg-[linear-gradient(165deg,#cfe7f6,#8fc0de)] shadow-[0_34px_50px_-18px_rgba(0,0,0,0.6)]" />

            {/* the card inside */}
            <div
              className={[
                "absolute top-[8%] right-[6%] left-[6%] z-[2] flex h-[86%] flex-col items-center justify-center gap-px rounded-lg text-center",
                "bg-[linear-gradient(180deg,#fff,#eef7fd)]",
                "shadow-[inset_0_0_0_5px_#fff,inset_0_0_0_6px_rgba(191,154,78,0.75),0_2px_8px_rgba(0,0,0,0.12)]",
                "group-data-[opening]/env:animate-wd-card-rise motion-reduce:[animation-delay:0s!important] motion-reduce:[animation-duration:0.01s!important]",
              ].join(" ")}
            >
              <Star className="block text-wd-gold-deep" />
              <div
                lang="ar"
                dir="rtl"
                className="font-amiri text-[clamp(12px,5.6vw,15.5px)] leading-[1.8] font-normal text-[#12385a]"
              >
                بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
              </div>
              <Ornament line="#d4b573" className="mx-auto my-[2px] w-[55%] gap-[7px] text-wd-gold-deep">
                <Star size={20} />
              </Ornament>
              <div className="font-cormorant text-[11px] text-[#1d4b73] italic">You are invited</div>
            </div>

            {/* the front pockets */}
            <svg
              viewBox="0 0 400 272"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute inset-0 z-[3] size-full overflow-hidden rounded-xl"
            >
              <path d="M0 0 L200 150 L0 272 Z" fill="#b4d8ee" />
              <path d="M400 0 L200 150 L400 272 Z" fill="#b4d8ee" />
              <path d="M0 272 L200 138 L400 272 Z" fill="#c9e4f4" />
              <path
                d="M0 272 L200 138 L400 272 M0 0 L200 150 M400 0 L200 150"
                fill="none"
                stroke="rgba(255,255,255,.55)"
                strokeWidth="1.2"
              />
            </svg>

            {/* the flap */}
            <div
              className={[
                "absolute top-0 left-0 z-[4] h-[55%] w-full origin-[50%_0] transform-3d",
                "group-data-[opening]/env:animate-wd-flap-open motion-reduce:[animation-delay:0s!important] motion-reduce:[animation-duration:0.01s!important]",
              ].join(" ")}
            >
              <div className={`${FLAP_FACE} bg-[linear-gradient(180deg,#dcf0fb,#b5daf0)]`} />
              {/* Turned around left-to-right (the triangle is symmetric), NOT top-to-bottom,
                  so the opened flap keeps its tip pointing up. */}
              <div className={`${FLAP_FACE} bg-[linear-gradient(180deg,#86b8d8,#a5cde6)] [transform:rotateY(180deg)]`} />
            </div>

            {/* the seal */}
            <div
              className={[
                "absolute top-[55%] left-1/2 z-[6] -mt-[31px] -ml-[31px] grid size-[62px] place-items-center rounded-full",
                "bg-[radial-gradient(circle_at_34%_28%,#4a8bbd,#1d4f7a_55%,#0d2f4e)]",
                "shadow-[0_6px_14px_rgba(0,0,0,0.4),inset_0_2px_3px_rgba(255,255,255,0.35),inset_0_-3px_5px_rgba(0,0,0,0.3)]",
                "before:absolute before:inset-0 before:animate-wd-ripple before:rounded-full before:border-2 before:border-white/75 before:content-['']",
                "after:absolute after:inset-0 after:animate-wd-ripple after:rounded-full after:border-2 after:border-white/75 after:content-[''] after:[animation-delay:1.2s]",
                "motion-reduce:before:animate-none motion-reduce:after:animate-none",
                "group-data-[opening]/env:animate-wd-seal-pop group-data-[opening]/env:before:hidden group-data-[opening]/env:after:hidden",
                "motion-reduce:[animation-duration:0.01s!important]",
              ].join(" ")}
            >
              <Star size={30} className="text-[#ecd9a8]" />
            </div>

            {opening && <Burst count={22} spread={0.9} className="top-[55%]" />}
          </div>
        </div>

        <div
          className={[
            "animate-wd-hint font-cormorant text-[13.5px] tracking-[0.08em] text-[#d6ebf8] motion-reduce:animate-none",
            "group-data-[opening]/env:animate-none group-data-[opening]/env:opacity-0 group-data-[opening]/env:transition-opacity group-data-[opening]/env:duration-300",
          ].join(" ")}
        >
          Tap to open
        </div>
      </div>

      {/* a soft round disc of light that grows from the card until it fills the screen */}
      <div
        className={[
          "pointer-events-none absolute top-[44%] left-1/2 z-[5] -mt-[130vmax] -ml-[130vmax] size-[260vmax] rounded-full opacity-0 [transform:scale(0.02)]",
          "bg-[radial-gradient(circle,#fff_0%,#f2faff_46%,#e6f4fc_56%,rgba(230,244,252,0)_68%)]",
          "group-data-[opening]/env:animate-wd-glow motion-reduce:[animation-delay:0s!important] motion-reduce:[animation-duration:0.01s!important]",
        ].join(" ")}
      />
    </div>
  );
}

/** One side of the flap: a triangle with softly rounded top corners, hidden when facing away. */
const FLAP_FACE = [
  "absolute inset-0 backface-hidden",
  "[clip-path:polygon(0_11px,1.5px_4.5px,4.5px_1.5px,11px_0,calc(100%_-_11px)_0,calc(100%_-_4.5px)_1.5px,calc(100%_-_1.5px)_4.5px,100%_11px,50%_100%)]",
].join(" ");

/** Drifting snow and sparkles behind the envelope. */
function Particles({ active }: { active: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || reduced || !active) return;

    type P = { x: number; y: number; r: number; vy: number; sway: number; phase: number; twinkle: number; star: boolean; gold: boolean };
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let last = 0;
    let raf = 0;
    const list: P[] = [];

    const spawn = (initial: boolean): P => ({
      x: Math.random() * w,
      y: initial ? Math.random() * h : -10,
      r: 0.7 + Math.random() * 1.9,
      vy: 9 + Math.random() * 22,
      sway: 6 + Math.random() * 16,
      phase: Math.random() * Math.PI * 2,
      twinkle: 0.6 + Math.random() * 1.6,
      star: Math.random() < 0.18,
      gold: Math.random() < 0.22,
    });

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = w < 600 ? 34 : 60;
      while (list.length < target) list.push(spawn(true));
      list.length = target;
    };

    const sparkle = (x: number, y: number, r: number) => {
      const s = r * 3.2;
      ctx.beginPath();
      ctx.moveTo(x, y - s);
      ctx.quadraticCurveTo(x, y, x + s, y);
      ctx.quadraticCurveTo(x, y, x, y + s);
      ctx.quadraticCurveTo(x, y, x - s, y);
      ctx.quadraticCurveTo(x, y, x, y - s);
      ctx.fill();
    };

    const frame = (t: number) => {
      const dt = last ? Math.min((t - last) / 1000, 0.05) : 0;
      last = t;
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < list.length; i++) {
        const p = list[i];
        p.y += p.vy * dt;
        if (p.y > h + 12) {
          list[i] = spawn(false);
          continue;
        }
        const x = p.x + Math.sin(t / 2000 + p.phase) * p.sway;
        const a = 0.28 + 0.5 * (0.5 + 0.5 * Math.sin((t / 1000) * p.twinkle + p.phase));
        ctx.fillStyle = `rgba(${p.gold ? "212,181,115" : "255,255,255"},${a})`;
        if (p.star) sparkle(x, p.y, p.r);
        else {
          ctx.beginPath();
          ctx.arc(x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      raf = requestAnimationFrame(frame);
    };

    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduced, active]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 size-full" />;
}

/** The envelope with the visitor's name on it: /en?guest=Ahmed%20Family (also accepts ?to=). */
export function GuestEnvelope() {
  const params = useSearchParams();
  return <Envelope guest={cleanGuestName(params.get("guest") ?? params.get("to"))} />;
}
