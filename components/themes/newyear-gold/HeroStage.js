"use client";

import "../newyear/newyear.css";
import "./newyear-gold.css";
import { useCallback, useState } from "react";
import { useThemeAssets } from "../SiteTheme";
import Countdown from "../newyear/Countdown";
import Fireworks from "../newyear/Fireworks";
import { newYear } from "../newyear/newYear";
import { SPARKS } from "./colours";

/** picture, side, offset (px), thread length (px), size (px), only on wide screens */
const ORNAMENTS = [
  ["bauble-green", "left", 22, 74, 50],
  ["star", "left", 104, 30, 42, true],
  ["star", "right", 112, 92, 40, true],
  ["bauble-gold", "right", 28, 46, 62],
];

/** Fine champagne lines that sweep behind the greeting. */
const LINES = Array.from(
  { length: 7 },
  (_, i) => `M-20 ${150 + i * 15} C 320 ${330 + i * 6}, 620 ${20 + i * 26}, 940 ${150 + i * 10} S 1330 ${300 - i * 20}, 1460 ${60 + i * 16}`
);

/**
 * Wraps the existing hero. On larger screens the two are one scene: the hero
 * starts at the top of the page and the greeting and gold year sit behind it, so
 * the people and coins pass in front of the numerals. On phones the greeting
 * follows as a card, so the hero's copy and button stay where they were.
 */
export default function HeroStage({ children }) {
  const assets = useThemeAssets();
  // Once the year has begun the gold numerals say it all.
  const [counting, setCounting] = useState(() => newYear().startsAt > Date.now());
  const [burst, setBurst] = useState(0);
  const onMidnight = useCallback(() => {
    setBurst((n) => n + 1);
    setCounting(false);
  }, []);

  return (
    <div className={`yg-stage ${counting ? "yg-stage--counting" : ""}`}>
      <section className="yg-sky" aria-label="New Year greeting">
        <svg aria-hidden="true" className="yg-lines" viewBox="0 0 1440 360" preserveAspectRatio="none">
          <defs>
            <linearGradient id="yg-line">
              <stop stopColor="#f0bd57" stopOpacity="0" />
              <stop offset=".3" stopColor="#f0bd57" />
              <stop offset=".7" stopColor="#ffe7ad" />
              <stop offset="1" stopColor="#79ca00" stopOpacity="0" />
            </linearGradient>
          </defs>
          {LINES.map((d, i) => (
            <path key={d} d={d} fill="none" stroke="url(#yg-line)" vectorEffect="non-scaling-stroke" opacity={0.5 - i * 0.055} />
          ))}
          <path className="yg-glint" d={LINES[0]} pathLength="1" fill="none" stroke="#fff6dc" strokeWidth="1.5" opacity="0.7" vectorEffect="non-scaling-stroke" />
        </svg>
        <Fireworks colours={SPARKS} every={2.6} burst={burst} />
        <div aria-hidden="true" className="yg-hang">
          {ORNAMENTS.map(([picture, side, x, len, size, wide], i) => (
            <span key={i} className={wide ? "yg-wide" : ""} style={{ [side]: x, "--len": `${len}px`, "--size": `${size}px`, "--w": `${-i * 1.4}s` }}>
              {/* eslint-disable-next-line @next/next/no-img-element -- small and pre-sized */}
              <img src={assets[picture]} alt="" width={210} height={230} decoding="async" />
            </span>
          ))}
        </div>
        <div className="yg-panel container mx-auto">
          <div className="yg-greeting">
            <p className="yg-eyebrow">Happy New Year</p>
            <p className="yg-title">New year, new plans. <span>Get going.</span></p>
            <p className="yg-copy">Here&rsquo;s to fresh starts and goals within reach, from all of us at RapidMoney.</p>
            {counting && <Countdown onMidnight={onMidnight} />}
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP */}
          <img className="yg-year" src={assets.numerals} alt="" width={900} height={420} decoding="async" />
        </div>
      </section>
      <div className="yg-hero">{children}</div>
    </div>
  );
}
