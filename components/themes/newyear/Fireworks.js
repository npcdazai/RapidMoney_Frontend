"use client";

import { useEffect, useRef } from "react";
import { fitCanvas, glowSprite, prefersReducedMotion, runWhileVisible } from "./motion";

const COLOURS = ["255,205,110", "190,165,255", "255,240,205", "150,115,255"];
const GRAVITY = 26;

/**
  * Soft fireworks that fill their positioned parent. `burst` (a number that goes
  * up) launches an extra volley: used when the countdown reaches zero.
  */
export default function Fireworks({ every = 1.5, burst = 0, idle = true, colours = COLOURS }) {
  const ref = useRef(null);
  const queued = useRef(0);

  useEffect(() => {
    if (burst > 0)
      queued.current += 14;
  }, [burst]);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || prefersReducedMotion())
      return;
    let { ctx, width, height } = fitCanvas(canvas);
    if (!ctx)
      return;
    const glows = colours.map((c) => glowSprite([[0, "#fff"], [0.22, `rgba(${c},.95)`], [0.5, `rgba(${c},.3)`], [1, `rgba(${c},0)`]], 32));
    const shells = [];
    let sparks = [];
    let wait = 0.4;

    const launch = () => {
      const top = height * (0.12 + Math.random() * 0.3);
      shells.push({ x: width * (0.06 + Math.random() * 0.88), y: height, top, v: (height - top) / 0.9, c: Math.floor(Math.random() * colours.length), size: Math.min(1, height / 300) * (0.7 + Math.random() * 0.5) });
    };
    const explode = (s) => {
      const n = width < 640 ? 46 : 84;
      for (let i = 0; i < n; i++) {
        // even spread over a sphere seen from the front: full, slightly dense rim
        const a = i * 2.39996;
        const v = 125 * s.size * Math.sqrt(1 - (1 - (i + 0.5) / n) ** 2) * (0.94 + Math.random() * 0.12);
        const max = 1.3 + Math.random() * 0.7;
        sparks.push({ x: s.x, y: s.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: max, max, c: i % 3 ? s.c : (s.c + 1) % colours.length });
      }
    };
    const dot = (c, x, y, r, a) => {
      ctx.globalAlpha = a;
      ctx.drawImage(glows[c], x - r, y - r, r * 2, r * 2);
    };

    const stop = runWhileVisible(canvas, (dt) => {
      wait -= dt;
      if (wait <= 0 && (idle || queued.current > 0)) {
        launch();
        const volley = queued.current > 0;
        if (volley)
          queued.current--;
        wait = volley ? 0.22 : every * (0.6 + Math.random() * 0.8);
      }
      ctx.clearRect(0, 0, width, height);
      for (let i = shells.length - 1; i >= 0; i--) {
        const s = shells[i];
        s.y -= s.v * dt;
        if (s.y <= s.top) {
          explode(s);
          shells.splice(i, 1);
          continue;
        }
        for (let k = 0; k < 4; k++)
          dot(s.c, s.x, s.y + k * 5, 4 - k * 0.7, 0.8 - k * 0.18);
      }
      for (const p of sparks) {
        p.life -= dt;
        p.vx *= 1 - 1.5 * dt;
        p.vy = p.vy * (1 - 1.5 * dt) + GRAVITY * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const k = Math.max(0, p.life / p.max);
        for (let t = 0; t < 3; t++)
          dot(p.c, p.x - p.vx * t * 0.035, p.y - p.vy * t * 0.035, 4.4 - t, k * (1 - t * 0.3));
      }
      sparks = sparks.filter((p) => p.life > 0);
    });
    const ro = new ResizeObserver(() => ({ ctx, width, height } = fitCanvas(canvas)));
    ro.observe(canvas);
    return () => {
      ro.disconnect();
      stop();
    };
  }, [every, idle, colours]);

  return <canvas ref={ref} aria-hidden="true" className="ny-fill"/>;
}
