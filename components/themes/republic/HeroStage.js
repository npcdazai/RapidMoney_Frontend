"use client";

import "./republic.css";
import { useRef } from "react";
import { useThemeAssets } from "../SiteTheme";
import { inscription } from "./fonts";
import { useFlypast } from "./useFlypast";

/**
 * Wraps the existing hero. On larger screens the two are one scene: the hero
 * starts at the top of the page with its own background, and behind the people
 * three gold jets tow silk ribbons through India Gate. On phones the greeting
 * follows as a card, so the hero's copy and button stay where they were.
 */
export default function HeroStage({ children }) {
  const assets = useThemeAssets();
  const canvas = useRef(null);
  const jets = useRef(null);
  useFlypast({ canvas, jets, silk: assets.silk });

  return (
    <div className="rd-stage">
      <section className="rd-sky" aria-label="Republic Day greeting">
        <div aria-hidden="true" className="rd-scene">
          <canvas ref={canvas} className="rd-silk" width={1300} height={1000} />
          <div ref={jets} className="rd-jets">
            {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP */}
            <img src={assets.jets} alt="" width={520} height={480} decoding="async" />
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP */}
          <img className="rd-gate" src={assets.gate} alt="" width={900} height={1040} decoding="async" />
        </div>
        <div className="rd-panel container mx-auto">
          <div className="rd-greeting">
            <p className="rd-date">26 January</p>
            <p className={`rd-eyebrow ${inscription.className}`}>Happy Republic Day</p>
            <p className="rd-title">To the dreams that built India, and the ones you are building now.</p>
          </div>
        </div>
      </section>
      <div className="rd-hero">{children}</div>
    </div>
  );
}
