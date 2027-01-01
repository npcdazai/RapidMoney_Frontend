"use client";

import "./republic.css";
import { useEffect, useRef } from "react";
import { useThemeAssets } from "../SiteTheme";
import { usePauseWhenHidden } from "../newyear/usePauseWhenHidden";

/** On every page with wide margins: a jet climbs the right-hand edge as the page is read. */
export default function Effects() {
  const assets = useThemeAssets();
  const ref = useRef(null);
  usePauseWhenHidden();

  useEffect(() => {
    const el = ref.current;
    let raf = 0;
    const update = () => {
      raf = 0;
      const room = document.documentElement.scrollHeight - window.innerHeight;
      // nothing to climb on short pages
      el.style.opacity = room > window.innerHeight * 0.5 && window.scrollY > 120 ? "1" : "0";
      el.style.setProperty("--p", String(room > 0 ? Math.min(1, window.scrollY / room) : 0));
    };
    const queue = () => { raf ||= requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="rd-climb">
      <span className="rd-climb-run">
        {/* eslint-disable-next-line @next/next/no-img-element -- small and pre-sized */}
        <img className="rd-climb-jet" src={assets.jet} alt="" width={200} height={290} decoding="async" />
        {/* eslint-disable-next-line @next/next/no-img-element -- small and pre-sized */}
        <img className="rd-climb-trail" src={assets.trail} alt="" width={120} height={1400} decoding="async" />
      </span>
    </div>
  );
}
