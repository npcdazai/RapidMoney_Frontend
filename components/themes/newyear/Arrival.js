"use client";

import "./newyear.css";
import { useEffect, useRef, useState } from "react";
import { fitCanvas, prefersReducedMotion, runWhileVisible } from "./motion";
import { useThemeAssets } from "../SiteTheme";
import { newYear } from "./newYear";
import { CONFETTI } from "./Confetti";
import Fireworks from "./Fireworks";

const SECONDS = 4.5;
const SYMBOLS = ["₹", "%", "+", "=", "×", String(newYear().year)];

/** Keeps pieces near the left and right edges, clear of what people read. */
const edgeX = () => (Math.random() < 0.5 ? Math.random() * 0.24 : 1 - Math.random() * 0.24);

/**
  * A few seconds of celebration when a page opens, different for each kind of
  * page. Never takes clicks, and removes itself when it is done.
  */
export default function Arrival({ kind }) {
  const assets = useThemeAssets();
  const src = { balloon: assets.balloon, stars: assets["orb-star"] }[kind];
  const ref = useRef(null);
  const [done, setDone] = useState(false);
  const [shots, setShots] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setDone(true);
      return;
    }
    if (kind === "fireworks") {
      setShots(1);
      const timer = window.setTimeout(() => setDone(true), 6500);
      return () => window.clearTimeout(timer);
    }
    const canvas = ref.current;
    if (!canvas)
      return;
    const { ctx, width, height } = fitCanvas(canvas);
    if (!ctx)
      return;

    let picture = null;
    if (src) {
      picture = new Image();
      picture.src = src;
    }
    const small = width < 640;
    const count = { sums: small ? 14 : 26, planes: small ? 3 : 5, stars: small ? 10 : 18, balloon: small ? 14 : 26, confetti: small ? 18 : 34 }[kind] ?? 0;
    const bits = Array.from({ length: count }, (_, i) => ({
      x: edgeX(), y: Math.random(), v: 0.75 + Math.random() * 0.5, s: 0.7 + Math.random() * 0.6, c: CONFETTI[i % CONFETTI.length],
      phase: Math.random() * 6.28, spin: 1 + Math.random() * 2.5, born: Math.random() * 1.3, text: SYMBOLS[i % SYMBOLS.length],
    }));

    const paper = (b, t) => {
      const p = (t - b.born) / (3 / b.v);
      if (p < 0)
        return;
      ctx.translate(b.x * width + Math.sin(t * 1.4 + b.phase) * 16, -20 + p * (height + 40));
      ctx.rotate(Math.sin(t + b.phase));
      ctx.scale(1, Math.cos(t * b.spin * 2 + b.phase));
      ctx.fillStyle = b.c;
      ctx.fillRect(-3 * b.s, -6 * b.s, 6 * b.s, 12 * b.s);
    };
    const plane = (b, i, t) => {
      const at = (p) => ({ x: -60 + p * (width + 120), y: height * (0.24 + i * 0.13) - Math.sin(p * Math.PI) * 70 + Math.sin(p * 9 + b.phase) * 16 });
      const p = (t - i * 0.32) / (2.9 / b.v);
      if (p < 0 || p > 1.1)
        return;
      for (let k = 1; k < 9; k++) {
        const q = at(p - k * 0.014);
        ctx.globalAlpha = 0.5 * (1 - k / 9);
        ctx.fillStyle = "#e9ae45";
        ctx.beginPath();
        ctx.arc(q.x, q.y, 2, 0, 7);
        ctx.fill();
      }
      const a = at(p), z = at(p + 0.01);
      ctx.globalAlpha = 1;
      ctx.translate(a.x, a.y);
      ctx.rotate(Math.atan2(z.y - a.y, z.x - a.x));
      ctx.scale(b.s * 1.2, b.s * 1.2);
      const face = (fill, ...pts) => {
        ctx.fillStyle = fill;
        ctx.beginPath();
        for (let k = 0; k < pts.length; k += 2)
          ctx.lineTo(pts[k], pts[k + 1]);
        ctx.fill();
      };
      face("#cdbcff", 22, 0, -18, -14, -9, -1);
      face("#4a1fc4", 22, 0, -9, -1, -11, 9);
      face("#7c4dff", 22, 0, -9, 1, -20, 8);
    };

    let t = 0;
    return runWhileVisible(canvas, (dt) => {
      t += dt;
      ctx.clearRect(0, 0, width, height);
      if (t > SECONDS) {
        setDone(true);
        return;
      }
      const fade = Math.min(1, t * 3, (SECONDS - t) * 1.4);
      bits.forEach((b, i) => {
        ctx.save();
        ctx.globalAlpha = fade * 0.9;
        if (kind === "planes")
          plane(b, i, t);
        else if (kind === "sums") {
          const age = t - b.born;
          if (age > 0) {
            ctx.globalAlpha = fade * Math.min(1, age * 2) * 0.9;
            ctx.translate(b.x * width + Math.sin(age * 1.5 + b.phase) * 12, height * (0.35 + b.y * 0.7) - age * 95 * b.v);
            ctx.rotate(Math.sin(age + b.phase) * 0.3);
            ctx.font = `800 ${Math.round(28 * b.s)}px system-ui, sans-serif`;
            ctx.textAlign = "center";
            ctx.fillStyle = b.c;
            ctx.fillText(b.text, 0, 0);
          }
        }
        else if (kind === "stars") {
          const p = (t - b.born) / (3 / b.v);
          if (p > 0 && picture?.complete && picture.naturalWidth) {
            const size = 32 * b.s;
            ctx.translate(b.x * width + Math.sin(t + b.phase) * 18, -40 + p * (height + 80));
            ctx.rotate(Math.sin(t * 1.3 + b.phase) * 0.6);
            ctx.drawImage(picture, -size / 2, -size / 2, size, size * 1.095);
          }
        }
        else
          paper(b, t);
        ctx.restore();
      });
      if (kind === "balloon" && picture?.complete && picture.naturalWidth) {
        const p = t / SECONDS;
        const w = small ? 74 : 118, h = w * 1.72;
        ctx.save();
        ctx.translate(width * (0.02 + p * 0.96), height * 1.05 - p * (height + h * 1.3));
        ctx.rotate(Math.sin(t * 1.6) * 0.06);
        ctx.drawImage(picture, -w / 2, 0, w, h);
        ctx.restore();
      }
    });
  }, [kind, src]);

  if (done)
    return null;
  return (<div aria-hidden="true" className="ny-arrival">
   {kind === "fireworks" ? <Fireworks idle={false} burst={shots}/> : <canvas ref={ref} className="ny-fill"/>}
  </div>);
}
