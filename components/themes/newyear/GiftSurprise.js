"use client";

import "./newyear.css";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { fitCanvas, prefersReducedMotion } from "./motion";
import { CONFETTI } from "./Confetti";
import { useThemeAssets } from "../SiteTheme";
import { newYear } from "./newYear";
import { pageTheme } from "./pages";

const FRAMES = 18; // ribbon unties, then the lid lifts – stacked vertically
const FRAME_MS = 62;
const BURST_AT = 11; // frame on which confetti leaves the box

/**
  * Floating gift that opens a greeting. Only ever opens on a click or key press,
  * and carries a greeting only: no offers, rewards or links.
 *
  * Fixed in the bottom-left corner of every page, at every scroll position; it
  * only moves up while the sticky apply strip is showing. A replacement picture from
 * the admin is a single still image, so only the original plays the opening frames. The wish suits the page.
  */
export default function GiftSurprise({ confetti = CONFETTI }) {
  const box = useRef(null);
  const canvas = useRef(null);
  const dialog = useRef(null);
  const timer = useRef(0);
  const raf = useRef(0);
  const isOriginal = useThemeAssets().gift.startsWith("/campaigns/");
  const [busy, setBusy] = useState(false);
  const { wish } = pageTheme(usePathname());

  useEffect(() => () => {
    window.clearInterval(timer.current);
    cancelAnimationFrame(raf.current);
  }, []);

  const show = (frame) => {
    if (box.current && isOriginal)
      box.current.style.backgroundPosition = `0 ${(frame / (FRAMES - 1)) * 100}%`;
  };

  const burst = () => {
    const el = canvas.current;
    if (!el)
      return;
    const { ctx, width, height } = fitCanvas(el);
    if (!ctx)
      return;
    const bits = Array.from({ length: 54 }, (_, i) => {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
      const v = 90 + Math.random() * 210;
      return { x: width / 2, y: height * 0.72, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 2 + Math.random() * 2.5, c: confetti[i % confetti.length], spin: 4 + Math.random() * 9, life: 0.9 + Math.random() * 0.9 };
    });
    let last = performance.now();
    const step = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, width, height);
      let alive = false;
      for (const b of bits) {
        b.life -= dt;
        if (b.life <= 0)
          continue;
        alive = true;
        b.vx *= 1 - 1.5 * dt;
        b.vy = b.vy * (1 - 1.5 * dt) + 120 * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        ctx.globalAlpha = Math.min(1, b.life * 1.6);
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.life * b.spin * 0.5);
        ctx.scale(1, Math.cos(b.life * b.spin));
        ctx.fillStyle = b.c;
        ctx.fillRect(-b.r, -b.r * 1.7, b.r * 2, b.r * 3.4);
        ctx.restore();
      }
      if (alive)
        raf.current = requestAnimationFrame(step);
      else
        ctx.clearRect(0, 0, width, height);
    };
    raf.current = requestAnimationFrame(step);
  };

  const open = () => {
    if (busy)
      return;
    if (prefersReducedMotion()) {
      show(FRAMES - 1);
      dialog.current?.showModal();
      return;
    }
    setBusy(true);
    let frame = 0;
    timer.current = window.setInterval(() => {
      show(++frame);
      if (frame === BURST_AT)
        burst();
      if (frame === FRAMES - 1) {
        window.clearInterval(timer.current);
        setBusy(false);
        dialog.current?.showModal();
      }
    }, FRAME_MS);
  };

  const gift = (<button type="button" onClick={open} className="ny-gift" aria-haspopup="dialog" aria-label="Open a New Year greeting from RapidMoney">
   <span className="ny-gift-shadow"/>
   <span className={`ny-gift-float ${busy ? "ny-still" : ""}`}><span ref={box} className={`ny-gift-box ${isOriginal ? "" : "ny-gift-box--still"}`}/></span>
   <canvas ref={canvas} aria-hidden="true"/>
  </button>);

  return (<>
   {gift}

   <dialog ref={dialog} className="ny-dialog" aria-labelledby="ny-card-title" onClose={() => show(0)} 
  // the dialog has no padding, so a click on it is a click on the backdrop
  onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
    <div className="ny-card">
     <span aria-hidden="true" className="ny-card-balloons"/>
     <span aria-hidden="true" className="ny-card-balloons ny-card-balloons--r"/>
     <button type="button" className="ny-close" aria-label="Close greeting" onClick={() => dialog.current?.close()}>
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="m3 3 12 12M15 3 3 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
     </button>
     <h2 id="ny-card-title">Happy New Year {newYear().year}!</h2>
     <p>{wish}</p>
     <span aria-hidden="true" className="ny-rule"/>
     <p className="ny-sign">Warm wishes,<br /><strong>Team RapidMoney</strong></p>
    </div>
   </dialog>
  </>);
}
