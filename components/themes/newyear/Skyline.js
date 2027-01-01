"use client";

import "./newyear.css";
import { usePathname } from "next/navigation";
import { useThemeAssets } from "../SiteTheme";
import Fireworks from "./Fireworks";
import { pageTheme } from "./pages";

export default function Skyline() {
  const { sky } = pageTheme(usePathname());
  const { skyline } = useThemeAssets();
  return (
    <div className="ny-city">
      <Fireworks />
      {/* eslint-disable-next-line @next/next/no-img-element -- lazy because it is at the end of the page */}
      <img src={skyline} alt="" width={2000} height={464} loading="lazy" decoding="async" className="ny-city-scene" />
      <p className="ny-city-text">{sky}</p>
    </div>
  );
}
