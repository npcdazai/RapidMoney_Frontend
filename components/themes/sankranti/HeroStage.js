"use client";

import "./sankranti.css";
import { useRef } from "react";
import { useThemeAssets } from "../SiteTheme";
import { useKiteFlight } from "./useKiteFlight";

/**
 * Wraps the existing hero. On larger screens the two are one scene: the hero
 * starts at the top of the page with its own background, the kites fly behind the
 * people, and the string runs down to a spool standing in front, which
 * rolls down the margin as the page is scrolled. On phones the
 * greeting follows as a card, so the hero's copy and button stay where they were.
 */
export default function HeroStage({ children }) {
  const assets = useThemeAssets();
  const sky = useRef(null);
  const kite = useRef(null);
  const spool = useRef(null);
  const roller = useRef(null);
  const trail = useRef(null);
  useKiteFlight({ sky, kite, spool, roller, trail });

  return (
    <>
    <div className="sk-stage">
      <section ref={sky} className="sk-sky" aria-label="Makar Sankranti greeting">
        <div aria-hidden="true" className="sk-far">
          {["kite-green", "kite-saffron", "kite-saffron", "kite-green"].map((key, i) => (
            // eslint-disable-next-line @next/next/no-img-element -- small and pre-sized
            <img key={i} src={assets[key]} alt="" width={460} height={600} decoding="async" />
          ))}
        </div>
        <div className="sk-panel container mx-auto">
          <div className="sk-greeting">
            <p className="sk-eyebrow">Happy Makar Sankranti</p>
            <p className="sk-title">New season, new heights. <span>Let it fly.</span></p>
          </div>
          <div ref={kite} aria-hidden="true" className="sk-kite">
            {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP */}
            <img src={assets.kite} alt="" width={760} height={1100} decoding="async" />
          </div>
        </div>
        <svg aria-hidden="true" className="sk-string">
          <path fill="none" />
          <path className="sk-glint" pathLength="1" fill="none" />
        </svg>
      </section>
      <div className="sk-hero">{children}</div>
      {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP */}
      <img ref={spool} aria-hidden="true" className="sk-spool" src={assets.spool} alt="" width={620} height={460} decoding="async" />
    </div>
    {/* takes over from the spool above and rolls down the page with the reader */}
    <svg ref={trail} aria-hidden="true" className="sk-trail"><path fill="none" /></svg>
    <div ref={roller} aria-hidden="true" className="sk-roller" />
    </>
  );
}
