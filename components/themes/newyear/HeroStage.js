"use client";

import "./newyear.css";
import { useCallback, useEffect, useRef, useState } from "react";
import { useThemeAssets } from "../SiteTheme";
import Confetti from "./Confetti";
import Countdown from "./Countdown";
import Fireworks from "./Fireworks";

/** picture, side, offset from that side (px), string length (px), size (px), tier (hides on narrow screens) */
const ORNAMENTS = [
  ["orb-violet", "left", 176, 66, 62, ""],
  ["orb-star", "left", 246, 30, 42, "lg"],
  ["orb-mirror", "right", 164, 48, 54, "md"],
];

/** x %, y %, size px, colour, duration s */
const BOKEH = [
  [30, 12, 54, "#ffd98f", 9], [37, 30, 26, "#ffcf73", 7], [66, 8, 44, "#ffd98f", 11],
  [5, 46, 70, "#b79fff", 10], [95, 52, 90, "#ffd98f", 12], [60, 26, 22, "#b79fff", 8],
];

/**
  * Wraps the existing hero. On larger screens the greeting and countdown sit in
  * a night sky that fades into the dark hero; on phones they follow the hero, so
  * its copy and button stay where they were.
  */
export default function HeroStage({ children }) {
  const assets = useThemeAssets();
  const stage = useRef(null);
  const [burst, setBurst] = useState(0);
  const onMidnight = useCallback(() => setBurst((n) => n + 1), []);

  // Ornaments lean a couple of degrees with the cursor.
  useEffect(() => {
    const el = stage.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let raf = 0;
    const onMove = (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        el.style.setProperty("--ny-lean", ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3));
      });
    };
    el.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      el.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={stage} className="ny-stage">
      <div aria-hidden="true" className="ny-backdrop">
        {BOKEH.map(([x, y, s, c, d], i) => (
          <span key={i} className="ny-bokeh" style={{ left: `${x}%`, top: `${y}%`, "--s": `${s}px`, "--c": c, "--d": `${d}s`, "--w": `${-i * 1.7}s` }} />
        ))}
        <Confetti />
      </div>

      <section className="ny-sky" aria-label="New Year greeting">
        <Fireworks idle={false} burst={burst} />
        <div aria-hidden="true" className="ny-hang">
          {ORNAMENTS.map(([picture, side, x, len, size, tier], i) => (
            <span key={picture} className={`ny-orn ${tier && `ny-from-${tier}`}`} style={{ [side]: `calc(${x}px * var(--ny-k))`, "--len": `${len}px`, "--size": `${size}px`, "--w": `${-i * 1.3}s`, "--lean": 1.6 + i * 0.7 }}>
              <span>
                {/* eslint-disable-next-line @next/next/no-img-element -- small and pre-sized */}
                <img src={assets[picture]} alt="" width={210} height={230} decoding="async" />
              </span>
            </span>
          ))}
          <span className="ny-cluster ny-cluster--l" />
          <span className="ny-cluster ny-cluster--r" />
        </div>
        <div className="ny-panel">
          <div>
            <p className="ny-title">New year, new plans. <span>Get going.</span></p>
            <p className="ny-copy">Here&rsquo;s to fresh starts and goals within reach. Happy New Year from RapidMoney.</p>
          </div>
          <Countdown onMidnight={onMidnight} />
        </div>
        <div aria-hidden="true" className="ny-scene">
          <span className="ny-balloon ny-balloon--phone" />
        </div>
      </section>

      <div className="ny-hero">
        {children}
        <div aria-hidden="true" className="ny-frame">
          <span className="ny-gifts" />
          <span className="ny-balloon" />
        </div>
      </div>
    </div>
  );
}
