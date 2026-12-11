"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "../lib/utils";

type Particle = {
  x: number;
  y: number;
  r: number;
  vy: number;
  sway: number;
  phase: number;
  twinkle: number;
  star: boolean;
  gold: boolean;
};

/**
 * Slow, drifting snow-and-sparkle. Light on the CPU: capped pixel ratio,
 * paused when the tab is hidden, and disabled for reduced-motion visitors.
 */
export function Particles({ tone }: { tone: "dark" | "light" }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let raf = 0;
    let last = 0;
    const particles: Particle[] = [];

    const rgb = tone === "dark" ? "255,255,255" : "110,170,214";
    const gold = "212,181,115";

    const spawn = (initial: boolean): Particle => ({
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
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = w < 600 ? 34 : 60;
      while (particles.length < target) particles.push(spawn(true));
      particles.length = target;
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
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y += p.vy * dt;
        if (p.y > h + 12) particles[i] = spawn(false);
        const x = p.x + Math.sin(t / 1000 / 2 + p.phase) * p.sway;
        const a = 0.28 + 0.5 * (0.5 + 0.5 * Math.sin((t / 1000) * p.twinkle + p.phase));
        ctx.fillStyle = `rgba(${p.gold ? gold : rgb},${a})`;
        if (p.star) {
          sparkle(x, p.y, p.r);
        } else {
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
    raf = requestAnimationFrame(frame);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduced, tone]);

  if (reduced) return null;
  return <canvas ref={ref} className="particles" aria-hidden="true" />;
}
