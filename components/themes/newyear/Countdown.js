"use client";

import { useEffect, useState } from "react";
import { newYear } from "./newYear";

const UNITS = [
  ["Days", 86400, Infinity],
  ["Hrs", 3600, 24],
  ["Min", 60, 60],
  ["Sec", 1, 60],
];

/**
  * Counts down to midnight IST, then becomes "Happy New Year". The digits fade
  * in after mount, in a box that already has its final size.
  */
export default function Countdown({ onMidnight }) {
  const [state, setState] = useState(null);

  useEffect(() => {
    let timer = 0;
    const { year, startsAt } = newYear();
    const tick = (first) => {
      const ms = startsAt - Date.now();
      setState({ year, left: Math.max(0, Math.ceil(ms / 1000)) });
      if (ms <= 0) {
        if (!first) onMidnight();
        return;
      }
      // re-aligned to the wall clock each time, so it never drifts
      timer = window.setTimeout(() => tick(false), (ms % 1000) + 5);
    };
    tick(true);
    return () => window.clearTimeout(timer);
  }, [onMidnight]);

  if (state?.left === 0) {
    return (
      <div className="ny-count ny-count--done">
        <p className="ny-count-label">Happy New Year</p>
        <p className="ny-year">{state.year}</p>
      </div>
    );
  }
  return (
    <div className={`ny-count ${state ? "" : "ny-wait"}`}>
      <p className="ny-count-label">New Year {state?.year} in</p>
      <div role="timer" aria-live="off" className="ny-digits">
        {UNITS.map(([label, size, wrap]) => (
          <span key={label} className="ny-unit">
            <b>{String(Math.floor((state?.left ?? 0) / size) % wrap).padStart(2, "0")}</b>
            <span>{label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
