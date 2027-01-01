"use client";

import "./sankranti.css";
import { useThemeAssets } from "../SiteTheme";

/** Rooftops full of kite flyers, above the footer. */
export default function Skyline() {
  return (
    <div className="sk-city">
      {/* eslint-disable-next-line @next/next/no-img-element -- lazy because it is at the end of the page */}
      <img src={useThemeAssets().skyline} alt="" width={2000} height={464} loading="lazy" decoding="async" />
      <p>May every plan you launch fly high.</p>
    </div>
  );
}
