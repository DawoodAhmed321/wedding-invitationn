"use client";

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { copy } from "../lib/copy";
import { cx } from "../lib/utils";
import { Bi } from "./lang";
import { Burst } from "./ornaments";

const BRUSH = 24; // radius, in CSS px
const REVEAL_AT = 0.5; // fraction of foil cleared that completes the reveal

function paintFoil(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.globalCompositeOperation = "source-over";

  // Brushed icy-silver base
  const base = ctx.createLinearGradient(0, 0, w, h);
  base.addColorStop(0, "#8fbddc");
  base.addColorStop(0.28, "#e6f4fc");
  base.addColorStop(0.5, "#a9d0e8");
  base.addColorStop(0.74, "#f3fafe");
  base.addColorStop(1, "#86b6d6");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);

  // Fine grain
  for (let i = 0; i < (w * h) / 40; i++) {
    ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.22})`;
    ctx.fillRect(Math.random() * w, Math.random() * h, 1.4, 1.4);
  }
  for (let i = 0; i < (w * h) / 90; i++) {
    ctx.fillStyle = `rgba(40,90,130,${Math.random() * 0.08})`;
    ctx.fillRect(Math.random() * w, Math.random() * h, 1.2, 1.2);
  }

  // Lattice of eight-pointed stars
  ctx.strokeStyle = "rgba(255,255,255,.5)";
  ctx.lineWidth = 1;
  const cell = 46;
  for (let cy = cell / 2; cy < h + cell; cy += cell) {
    for (let cx0 = cell / 2; cx0 < w + cell; cx0 += cell) {
      const r = cell * 0.3;
      ctx.strokeRect(cx0 - r, cy - r, r * 2, r * 2);
      ctx.save();
      ctx.translate(cx0, cy);
      ctx.rotate(Math.PI / 4);
      ctx.strokeRect(-r, -r, r * 2, r * 2);
      ctx.restore();
    }
  }

  // Champagne frame
  ctx.strokeStyle = "rgba(201,164,92,.9)";
  ctx.lineWidth = 2;
  ctx.strokeRect(7, 7, w - 14, h - 14);
  ctx.strokeStyle = "rgba(255,255,255,.7)";
  ctx.lineWidth = 1;
  ctx.strokeRect(11, 11, w - 22, h - 22);
}

/**
 * A scratch-off card. `children` is the secret underneath. Reaching
 * `REVEAL_AT` (or `revealed` flipping to true from outside) clears the foil.
 */
export function ScratchCard({
  children,
  revealed,
  onReveal,
}: {
  children: ReactNode;
  revealed: boolean;
  onReveal: () => void;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const lastCheck = useRef(0);
  const [touched, setTouched] = useState(false);

  // Size the canvas to the card and paint the foil.
  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    ctxRef.current = ctx;

    let size = "";
    const setup = () => {
      const rect = root.getBoundingClientRect();
      const next = `${Math.round(rect.width)}x${Math.round(rect.height)}`;
      if (next === size) return;
      size = next;
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paintFoil(ctx, rect.width, rect.height);
      root.dataset.ready = "1";
    };
    setup();
    const ro = new ResizeObserver(setup);
    ro.observe(root);
    return () => ro.disconnect();
  }, []);

  const finish = () => {
    if (navigator.vibrate) navigator.vibrate([18, 40, 28]);
    onReveal();
  };

  const scratchTo = (x: number, y: number) => {
    const ctx = ctxRef.current;
    if (!ctx) return;
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = BRUSH * 2;
    ctx.beginPath();
    const from = last.current ?? { x, y };
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(x + 0.01, y);
    ctx.stroke();
    last.current = { x, y };
  };

  const cleared = (): number => {
    const canvas = canvasRef.current;
    const ctx = ctxRef.current;
    if (!canvas || !ctx) return 0;
    const { width, height } = canvas;
    const data = ctx.getImageData(0, 0, width, height).data;
    const stride = 10;
    let clear = 0;
    let total = 0;
    for (let y = 0; y < height; y += stride) {
      for (let x = 0; x < width; x += stride) {
        total++;
        if (data[(y * width + x) * 4 + 3] < 128) clear++;
      }
    }
    return total ? clear / total : 0;
  };

  const point = (e: PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const onDown = (e: PointerEvent<HTMLCanvasElement>) => {
    if (revealed) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    last.current = null;
    setTouched(true);
    const { x, y } = point(e);
    scratchTo(x, y);
    if (navigator.vibrate) navigator.vibrate(6);
  };

  const onMove = (e: PointerEvent<HTMLCanvasElement>) => {
    if (revealed || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const { x, y } = point(e);
    scratchTo(x, y);
    const now = performance.now();
    if (now - lastCheck.current > 110) {
      lastCheck.current = now;
      if (cleared() >= REVEAL_AT) finish();
    }
  };

  const onUp = (e: PointerEvent<HTMLCanvasElement>) => {
    last.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (!revealed && cleared() >= REVEAL_AT) finish();
  };

  return (
    <div ref={rootRef} className={cx("scratch", revealed && "is-revealed")}>
      <div className="scratch-under">{children}</div>

      <canvas
        ref={canvasRef}
        className="scratch-canvas"
        aria-hidden="true"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      />

      <div className={cx("scratch-hint", touched && "is-touched")} aria-hidden="true">
        <span className="scratch-finger" />
        <Bi p={copy.scratchHint} className="scratch-hint-text" />
      </div>

      {revealed && <Burst count={44} spread={2.2} className="scratch-burst" />}
    </div>
  );
}
