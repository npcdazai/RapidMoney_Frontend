"use client";

import "./sankranti.css";
import { useThemeAssets } from "../SiteTheme";

/** A small paper kite on the corner of the logo. */
export default function LogoKite() {
  return (
    <span aria-hidden="true" className="sk-logo">
      {/* eslint-disable-next-line @next/next/no-img-element -- small and pre-sized */}
      <img src={useThemeAssets().logo} alt="" width={128} height={144} />
    </span>
  );
}
