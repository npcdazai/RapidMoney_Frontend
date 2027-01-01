"use client";

import "../newyear/newyear.css";
import "./newyear-gold.css";
import { usePathname } from "next/navigation";
import { useThemeAssets } from "../SiteTheme";
import Fireworks from "../newyear/Fireworks";
import { pageTheme } from "../newyear/pages";
import { SPARKS } from "./colours";

export default function Skyline() {
  const { sky } = pageTheme(usePathname());
  return (
    <div className="yg-city">
      <Fireworks colours={SPARKS} every={1.8} />
      {/* eslint-disable-next-line @next/next/no-img-element -- lazy because it is at the end of the page */}
      <img src={useThemeAssets().skyline} alt="" width={2000} height={464} loading="lazy" decoding="async" />
      <p>{sky}</p>
    </div>
  );
}
