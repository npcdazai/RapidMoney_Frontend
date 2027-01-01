"use client";

import { useEffect, useRef } from "react";
import { fitCanvas, prefersReducedMotion, runWhileVisible } from "./motion";

export const CONFETTI = ["#6232ff", "#9d7bff", "#cdbcff", "#f5b942", "#ffd98a"];

/** Pushes pieces towards the left and right edges, away from the content. */
const edgeX = () => 0.5 + (Math.random() < 0.5 ? -0.5 : 0.5) * Math.pow(Math.random(), 0.5);

/** Sparse, slow paper confetti that fills its positioned parent. */
export default function Confetti() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas)
      return;
    let { ctx, width, height } = fitCanvas(canvas);
    if (!ctx)
      return;

    // roughly 45 pieces on a desktop hero, 14 on a phone
    const count = Math.round(Math.min(50, width * 0.034));
    const bits = Array.from({ length: count }, (_, i) => ({
      x: edgeX(), y: Math.random(), w: 3 + Math.random() * 3, h: 6 + Math.random() * 6,
      v: 16 + Math.random() * 22, a: 0.45 + Math.random() * 0.45, c: CONFETTI[i % CONFETTI.length],
      spin: 0.8 + Math.random() * 1.8, tilt: (Math.random() - 0.5) * 1.4, phase: Math.random() * 6.28, sway: 6 + Math.random() * 14,
    }));

    const draw = (dt, now) => {
      ctx.clearRect(0, 0, width, height);
      for (const b of bits) {
        b.y += (b.v * dt) / height;
        if (b.y > 1.03) {
          b.y = -0.03;
          b.x = edgeX();
        }
        ctx.save();
        ctx.translate(b.x * width + Math.sin(now * 0.6 + b.phase) * b.sway, b.y * height);
        ctx.rotate(b.tilt + Math.sin(now * 0.5 + b.phase) * 0.6);
        ctx.scale(1, Math.cos(now * b.spin + b.phase)); // paper turning over
        ctx.globalAlpha = b.a;
        ctx.fillStyle = b.c;
        ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h);
        ctx.restore();
      }
    };

    const ro = new ResizeObserver(() => {
      ({ ctx, width, height } = fitCanvas(canvas));
      draw(0, 0);
    });
    ro.observe(canvas);
    const stop = prefersReducedMotion() ? undefined : runWhileVisible(canvas, draw);
    return () => {
      ro.disconnect();
      stop?.();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="ny-fill"/>;
}
