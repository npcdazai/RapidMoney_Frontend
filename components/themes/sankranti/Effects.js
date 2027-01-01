"use client";

import "./sankranti.css";
import { useEffect, useRef } from "react";
import { useThemeAssets } from "../SiteTheme";
import { usePauseWhenHidden } from "../newyear/usePauseWhenHidden";

/** On every page with wide margins: a kite let out from its spool as the page is read. */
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
    <div ref={ref} aria-hidden="true" className="sk-climb">
      <span className="sk-climb-run">
        {/* eslint-disable-next-line @next/next/no-img-element -- small and pre-sized */}
        <img src={assets.logo} alt="" width={128} height={144} decoding="async" />
      </span>
      {/* eslint-disable-next-line @next/next/no-img-element -- small and pre-sized */}
      <img className="sk-climb-spool" src={assets.spool} alt="" width={620} height={460} decoding="async" />
    </div>
  );
}
