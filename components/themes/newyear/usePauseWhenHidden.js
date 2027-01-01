"use client";

import { useEffect } from "react";

/** Lets the stylesheets pause animations while the tab is in the background. */
export const usePauseWhenHidden = () =>
  useEffect(() => {
    const root = document.documentElement;
    const sync = () => {
      root.dataset.newyear = document.hidden ? "paused" : "on";
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => {
      document.removeEventListener("visibilitychange", sync);
      delete root.dataset.newyear;
    };
  }, []);
