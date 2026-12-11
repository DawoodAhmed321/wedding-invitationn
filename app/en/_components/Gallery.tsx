"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { createPortal } from "react-dom";
import { cx, useReducedMotion } from "../../lib/utils";
import { ChevronLeft, ChevronRight, CloseIcon, ExpandIcon } from "./Icons";

/**
 * Photo gallery:
 *  - a swipeable carousel (CSS scroll-snap) with the neighbouring photos peeking in;
 *  - arrows, dots, a counter and optional captions; it drifts along by itself until the visitor
 *    touches it;
 *  - tapping the photo in the middle opens a full-screen viewer: swipe, arrow keys, Esc, and the
 *    phone's Back button all work. Tapping a photo at the side brings it to the middle first.
 */

export type Photo = { src: string; alt: string; caption: string };

const mod = (i: number, n: number) => ((i % n) + n) % n;

export function Gallery({ photos }: { photos: Photo[] }) {
  const n = photos.length;
  const reduced = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const slides = useRef<(HTMLLIElement | null)[]>([]);
  const [current, setCurrent] = useState(0);
  const currentRef = useRef(0);
  const interacted = useRef(false);
  const [viewer, setViewer] = useState<{ index: number; dir: "left" | "right" | null } | null>(null);
  const opener = useRef<HTMLElement | null>(null);

  /* ── Moving around ── */
  const centerOf = (i: number) => {
    const s = slides.current[i];
    return s ? s.offsetLeft + s.offsetWidth / 2 : 0;
  };

  const go = useCallback(
    (i: number, smooth = true) => {
      const t = track.current;
      if (!t || !n) return;
      const left = centerOf(mod(i, n)) - t.clientWidth / 2;
      if (!smooth || reduced) t.scrollLeft = left;
      else t.scrollTo({ left, behavior: "smooth" });
    },
    [n, reduced],
  );

  const userGo = (i: number) => {
    interacted.current = true;
    go(i);
  };

  /** Which photo is in the middle of the track right now. */
  const update = useCallback(() => {
    const t = track.current;
    if (!t || !t.clientWidth) return; // hidden: nothing to measure yet
    const mid = t.scrollLeft + t.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    for (let i = 0; i < n; i++) {
      const dist = Math.abs(centerOf(i) - mid);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    }
    currentRef.current = best;
    setCurrent(best);
  }, [n]);

  useEffect(() => {
    const t = track.current;
    if (!t) return;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        update();
      });
    };
    t.addEventListener("scroll", onScroll, { passive: true });

    // Re-centre whenever the size changes (rotation, window resize, or the gallery appearing).
    let lastWidth = 0;
    const relayout = () => {
      const w = t.clientWidth;
      if (!w) return;
      if (w !== lastWidth) {
        lastWidth = w;
        go(currentRef.current, false);
      }
      update();
    };
    const ro = new ResizeObserver(relayout);
    ro.observe(t);
    window.addEventListener("load", relayout);
    return () => {
      t.removeEventListener("scroll", onScroll);
      ro.disconnect();
      window.removeEventListener("load", relayout);
    };
  }, [go, update]);

  /* ── It drifts along by itself until someone touches it ── */
  useEffect(() => {
    const el = root.current;
    if (!el || reduced || n < 2) return;
    let timer: number | null = null;
    let inView = false;
    const stop = () => {
      if (timer) window.clearInterval(timer);
      timer = null;
    };
    const start = () => {
      if (interacted.current || timer || !inView || document.hidden) return;
      timer = window.setInterval(() => {
        if (interacted.current) return stop();
        const next = currentRef.current + 1;
        go(next, next < n);
      }, 4500);
    };
    const touched = () => {
      interacted.current = true;
      stop();
    };
    const onVisibility = () => (document.hidden ? stop() : start());
    el.addEventListener("pointerdown", touched);
    el.addEventListener("wheel", touched, { passive: true });
    el.addEventListener("keydown", touched);
    el.addEventListener("mouseenter", stop);
    el.addEventListener("mouseleave", start);
    document.addEventListener("visibilitychange", onVisibility);
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0].isIntersecting;
        if (inView) start();
        else stop();
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      stop();
      io.disconnect();
      el.removeEventListener("pointerdown", touched);
      el.removeEventListener("wheel", touched);
      el.removeEventListener("keydown", touched);
      el.removeEventListener("mouseenter", stop);
      el.removeEventListener("mouseleave", start);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [go, n, reduced]);

  function onTrackKey(e: KeyboardEvent) {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      userGo(currentRef.current - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      userGo(currentRef.current + 1);
    }
  }

  /* ── Opening a photo ── */
  function openPhoto(i: number, button: HTMLElement) {
    if (i !== currentRef.current) {
      userGo(i); // a side photo: bring it to the middle first
      return;
    }
    interacted.current = true;
    opener.current = button;
    setViewer({ index: i, dir: null });
    // the phone's Back button should close the viewer, not leave the page
    try {
      history.pushState({ wdLightbox: true }, "");
    } catch {
      /* fine without */
    }
  }

  if (!n) return null;

  return (
    <div
      ref={root}
      id="wd-gallery"
      role="region"
      aria-roledescription="carousel"
      aria-label="Photo gallery"
      className="relative mx-auto max-w-[1100px] pb-[120px] max-md:ml-[calc(50%-50vw)] max-md:w-screen md:pb-[90px] print:m-0! print:w-full! print:pb-0!"
    >
      <div className="relative">
        <ul
          ref={track}
          tabIndex={0}
          aria-label="Photos. Swipe sideways, or use the arrow keys."
          onKeyDown={onTrackKey}
          className={[
            "relative m-0 flex snap-x snap-mandatory list-none gap-(--gap) overflow-x-auto overscroll-x-contain px-0 pt-[18px] pb-[22px]",
            "[--gap:14px] [--w:78%] min-[768px]:[--gap:22px] min-[768px]:[--w:52%] min-[1100px]:[--w:46%]",
            "rounded-3xl outline-none [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
            "focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-wd-steel",
            // spacers let the first and last photo sit in the middle
            "before:flex-[0_0_max(0px,calc((100%_-_var(--w))/2_-_var(--gap)))] before:content-[''] after:flex-[0_0_max(0px,calc((100%_-_var(--w))/2_-_var(--gap)))] after:content-['']",
            // on paper: a plain grid of every photo, not a sideways carousel
            "print:grid print:grid-cols-3 print:gap-[6mm] print:overflow-visible print:p-0! print:before:hidden print:after:hidden",
          ].join(" ")}
        >
          {photos.map((p, i) => (
            <li
              key={p.src}
              ref={(el) => {
                slides.current[i] = el;
              }}
              aria-label={`${i + 1} of ${n}`}
              data-active={i === current || undefined}
              className={[
                "group/slide relative flex-[0_0_var(--w)] snap-center snap-always scale-90 opacity-55",
                "transition-[scale,opacity] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none",
                "data-[active]:scale-100 data-[active]:opacity-100",
                "print:flex-none print:scale-100 print:opacity-100",
              ].join(" ")}
            >
              <button
                type="button"
                aria-label={`View photo ${i + 1} of ${n} full screen`}
                onClick={(e) => openPhoto(i, e.currentTarget)}
                className="group/btn relative m-0 block w-full cursor-zoom-in rounded-3xl border-0 bg-transparent p-0 [-webkit-tap-highlight-color:transparent] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-wd-steel"
              >
                {/* a white "print" frame with a soft blue shadow */}
                <span
                  className={[
                    "relative block aspect-[4/5] overflow-hidden rounded-3xl border-8 border-white md:aspect-[4/3] md:border-[10px]",
                    "bg-[linear-gradient(160deg,#e8f2fb,#cfe2f3)] shadow-[0_22px_40px_-22px_rgba(17,52,104,0.6),0_0_0_1px_rgba(50,85,135,0.14)]",
                    "print:aspect-[4/3]! print:border-[3px]!",
                  ].join(" ")}
                >
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 1100px) 500px, (min-width: 768px) 52vw, 78vw"
                    priority={i === 0}
                    draggable={false}
                    className="object-cover transition-transform duration-[800ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] select-none [-webkit-user-drag:none] group-data-[active]/slide:group-hover/btn:scale-[1.04] motion-reduce:transition-none"
                  />
                </span>
                <ExpandIcon
                  size={18}
                  className="pointer-events-none absolute top-[18px] right-[18px] box-content rounded-full bg-white/90 p-[9px] text-wd-navy opacity-0 shadow-[0_4px_12px_rgba(17,52,104,0.25)] transition-opacity duration-300 group-data-[active]/slide:opacity-100 motion-reduce:transition-none print:hidden"
                />
              </button>
            </li>
          ))}
        </ul>

        {n > 1 && (
          <>
            <Arrow side="prev" onClick={() => userGo(currentRef.current - 1)} />
            <Arrow side="next" onClick={() => userGo(currentRef.current + 1)} />
          </>
        )}
      </div>

      <p
        aria-live="polite"
        className="mx-auto mt-[2px] min-h-[1.6em] px-6 text-center font-courgette text-lg leading-normal text-wd-steel empty:min-h-0"
      >
        {photos[current]?.caption}
      </p>

      <div className="mt-2 flex flex-col items-center gap-3 print:hidden">
        <span aria-hidden="true" className="font-oswald text-[15px] tracking-[3px] text-wd-tan">
          {current + 1} / {n}
        </span>
        {/* dots only when there are few enough to be useful */}
        {n > 1 && n <= 14 && (
          <div className="flex max-w-[90%] flex-wrap justify-center gap-2">
            {photos.map((p, i) => (
              <button
                key={p.src}
                type="button"
                aria-label={`Go to photo ${i + 1}`}
                aria-current={i === current ? "true" : undefined}
                onClick={() => userGo(i)}
                className={cx(
                  "relative m-0 h-[9px] cursor-pointer rounded-[9px] border-0 p-0 transition-[width,background-color] duration-[350ms] motion-reduce:transition-none",
                  "after:absolute after:-inset-x-1 after:-inset-y-3 after:content-['']",
                  i === current ? "w-[26px] bg-wd-steel" : "w-[9px] bg-[#bccfe6]",
                )}
              />
            ))}
          </div>
        )}
      </div>

      {viewer && (
        <Viewer
          photos={photos}
          start={viewer}
          reduced={reduced}
          onShow={(i) => go(i, false)} // keep the carousel behind in step
          onClose={() => {
            setViewer(null);
            const b = opener.current;
            if (b) requestAnimationFrame(() => b.focus({ preventScroll: true }));
          }}
        />
      )}
    </div>
  );
}

function Arrow({ side, onClick }: { side: "prev" | "next"; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={side === "prev" ? "Previous photo" : "Next photo"}
      onClick={onClick}
      className={cx(
        "absolute top-1/2 z-[2] -mt-[22px] grid size-11 cursor-pointer place-items-center rounded-full border-2 border-white/90 bg-wd-steel p-0 text-white md:-mt-[26px] md:size-[52px]",
        "shadow-[0_8px_20px_-6px_rgba(17,52,104,0.7)] transition-[scale,background-color] duration-200 [-webkit-tap-highlight-color:transparent]",
        "hover:bg-wd-navy active:scale-[0.92] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-wd-tan print:hidden",
        side === "prev" ? "left-[6px] md:left-[14px]" : "right-[6px] md:right-[14px]",
      )}
    >
      {side === "prev" ? <ChevronLeft size={22} /> : <ChevronRight size={22} />}
    </button>
  );
}

/* ── Full-screen viewer ── */

function Viewer({
  photos,
  start,
  reduced,
  onShow,
  onClose,
}: {
  photos: Photo[];
  start: { index: number; dir: "left" | "right" | null };
  reduced: boolean;
  onShow: (i: number) => void;
  onClose: () => void;
}) {
  const n = photos.length;
  const [shown, setShown] = useState(start);
  const [loaded, setLoaded] = useState<number | null>(null); // index of the photo that has loaded
  const [open, setOpen] = useState(false); // drives the fade-in
  const dialog = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const startX = useRef<number | null>(null);
  const swiped = useRef(false);
  const pushed = useRef(true);
  const photo = photos[shown.index];

  const show = useCallback(
    (i: number, dir: "left" | "right") => {
      const index = mod(i, n);
      setShown({ index, dir });
      onShow(index);
    },
    [n, onShow],
  );

  // The parent passes a new onClose on every render; the effects below must not restart for that.
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  // Close: through the history entry we pushed, so the Back button and the close button agree.
  const close = useCallback(() => {
    if (pushed.current && history.state?.wdLightbox) {
      pushed.current = false;
      history.back(); // popstate closes it
    } else onCloseRef.current();
  }, []);

  useEffect(() => {
    const onPop = () => {
      pushed.current = false;
      onCloseRef.current();
    };
    window.addEventListener("popstate", onPop);
    const root = document.documentElement;
    root.classList.add("scroll-lock");
    const id = requestAnimationFrame(() => {
      setOpen(true);
      closeBtn.current?.focus();
    });
    return () => {
      window.removeEventListener("popstate", onPop);
      root.classList.remove("scroll-lock");
      cancelAnimationFrame(id);
    };
  }, []);

  // warm up the neighbours
  useEffect(() => {
    if (n < 2) return;
    for (const d of [1, -1]) new window.Image().src = photos[mod(shown.index + d, n)].src;
  }, [shown.index, n, photos]);

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      show(shown.index - 1, "left");
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      show(shown.index + 1, "right");
    } else if (e.key === "Tab") {
      // keep focus inside the viewer
      const items = [...(dialog.current?.querySelectorAll("button") ?? [])];
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (!dialog.current?.contains(active) || active === dialog.current) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      } else if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  function onStageUp(e: PointerEvent) {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 10) swiped.current = true;
    if (Math.abs(dx) > 50) show(shown.index + (dx < 0 ? 1 : -1), dx < 0 ? "right" : "left");
  }

  const btn =
    "absolute z-[2] grid size-[46px] cursor-pointer place-items-center rounded-full border border-white/35 bg-white/12 p-0 text-white transition-colors duration-200 [-webkit-tap-highlight-color:transparent] hover:bg-white/25 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-wd-gold";
  const ready = loaded === shown.index;

  return createPortal(
    <div
      ref={dialog}
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      tabIndex={-1}
      onKeyDown={onKeyDown}
      onClick={(e) => {
        if (swiped.current) {
          swiped.current = false;
          return;
        }
        // a tap on the dark area closes it
        const el = e.target as HTMLElement;
        if (el === e.currentTarget || el.dataset.stage) close();
      }}
      className={cx(
        "fixed inset-0 z-[5000] flex flex-col items-center justify-center bg-[rgba(6,20,38,0.95)] backdrop-blur-[8px] outline-none",
        "transition-opacity duration-[250ms] motion-reduce:transition-none print:hidden",
        open ? "opacity-100" : "opacity-0",
      )}
    >
      <button
        ref={closeBtn}
        type="button"
        aria-label="Close"
        onClick={close}
        className={`${btn} top-[calc(10px+env(safe-area-inset-top,0px))] right-[calc(12px+env(safe-area-inset-right,0px))]`}
      >
        <CloseIcon size={22} />
      </button>
      {n > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => show(shown.index - 1, "left")}
            className={`${btn} top-1/2 left-[calc(10px+env(safe-area-inset-left,0px))] -mt-[23px]`}
          >
            <ChevronLeft size={22} />
          </button>
          <button
            type="button"
            aria-label="Next photo"
            onClick={() => show(shown.index + 1, "right")}
            className={`${btn} top-1/2 right-[calc(10px+env(safe-area-inset-right,0px))] -mt-[23px]`}
          >
            <ChevronRight size={22} />
          </button>
        </>
      )}

      <div
        data-stage="1"
        onPointerDown={(e) => {
          startX.current = e.clientX;
          swiped.current = false;
        }}
        onPointerUp={onStageUp}
        onPointerCancel={() => (startX.current = null)}
        className="flex min-h-0 w-full flex-auto items-center justify-center px-3 pt-14 pb-2 [touch-action:pan-y_pinch-zoom]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={shown.index}
          src={photo.src}
          alt={photo.alt}
          draggable={false}
          onLoad={() => setLoaded(shown.index)}
          onError={() => setLoaded(shown.index)}
          className={cx(
            "max-h-full max-w-full rounded-[10px] object-contain text-wd-ice shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)] select-none [-webkit-user-drag:none]",
            "transition-[opacity,translate] duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none",
            ready
              ? "translate-x-0 opacity-100"
              : cx(
                  "opacity-0",
                  !reduced && shown.dir === "right" && "translate-x-7",
                  !reduced && shown.dir === "left" && "-translate-x-7",
                ),
          )}
        />
      </div>

      <div className="flex flex-none flex-col items-center gap-1 px-5 pt-[6px] pb-[calc(18px+env(safe-area-inset-bottom,0px))] text-center text-white">
        <span aria-live="polite" className="font-oswald text-[15px] tracking-[3px] text-wd-gold">
          {shown.index + 1} / {n}
        </span>
        <span className="min-h-[1.4em] font-courgette text-[17px] text-wd-ice">{photo.caption}</span>
      </div>
    </div>,
    document.body,
  );
}
