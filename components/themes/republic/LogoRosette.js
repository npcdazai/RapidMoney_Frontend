"use client";

import "./republic.css";
import { useThemeAssets } from "../SiteTheme";

/** A satin rosette pinned to the corner of the logo. */
export default function LogoRosette() {
  return (
    <span aria-hidden="true" className="rd-logo">
      {/* eslint-disable-next-line @next/next/no-img-element -- small and pre-sized */}
      <img src={useThemeAssets().logo} alt="" width={128} height={144} />
    </span>
  );
}
