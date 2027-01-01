"use client";

import "./newyear.css";
import { useEffect, useRef } from "react";

/** A small balloon that rises along the edge as the page is read, up to a star. */
export default function Climber() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el)
      return;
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

  return (<div ref={ref} aria-hidden="true" className="ny-climb">
   <span className="ny-climb-star"/>
   <span className="ny-climb-run"><span className="ny-climb-balloon"/></span>
  </div>);
}
