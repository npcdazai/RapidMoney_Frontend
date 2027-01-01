"use client";

import "./republic.css";
import { useThemeAssets } from "../SiteTheme";
import { inscription } from "./fonts";

/** Kartavya Path lit up for the evening, above the footer. */
export default function Skyline() {
  return (
    <div className="rd-city">
      {/* eslint-disable-next-line @next/next/no-img-element -- lazy because it is at the end of the page */}
      <img src={useThemeAssets().skyline} alt="" width={2000} height={464} loading="lazy" decoding="async" />
      <div className="rd-wish">
        <p className={`rd-wish-title ${inscription.className}`}>Jai Hind</p>
        <p>From all of us at RapidMoney, a proud and prosperous Republic Day.</p>
      </div>
    </div>
  );
}
