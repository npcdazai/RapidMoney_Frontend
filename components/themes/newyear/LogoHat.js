"use client";

import "./newyear.css";
import { useThemeAssets } from "../SiteTheme";

/** Sits on the logo's emblem; the logo file itself is untouched. */
export default function LogoHat() {
  const { hat } = useThemeAssets();
  return (
    <span aria-hidden="true" className="ny-hat">
      {/* eslint-disable-next-line @next/next/no-img-element -- small and pre-sized */}
      <img src={hat} alt="" width={128} height={128} />
    </span>
  );
}
