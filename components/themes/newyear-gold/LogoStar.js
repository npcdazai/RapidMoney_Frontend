"use client";

import "./newyear-gold.css";
import { useThemeAssets } from "../SiteTheme";

/** A small gold star on the corner of the logo. */
export default function LogoStar() {
  return (
    <span aria-hidden="true" className="yg-logo">
      {/* eslint-disable-next-line @next/next/no-img-element -- small and pre-sized */}
      <img src={useThemeAssets().logo} alt="" width={128} height={128} />
    </span>
  );
}
