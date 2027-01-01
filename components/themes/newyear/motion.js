export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
  * requestAnimationFrame loop that only runs while `el` is on screen and the tab
  * is visible. `step` receives seconds since the last frame (clamped, so nothing
  * jumps after a pause). Returns a cleanup function.
  */
export function runWhileVisible(el, step) {
  let raf = 0;
  let last = 0;
  let onScreen = false;

  const frame = (now) => {
    step(Math.min(0.05, (now - last) / 1000), now / 1000);
    last = now;
    raf = requestAnimationFrame(frame);
  };
  const update = () => {
    const run = onScreen && !document.hidden;
    if (run && !raf) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
    else if (!run && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  };
  const io = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    update();
  });
  io.observe(el);
  document.addEventListener("visibilitychange", update);

  return () => {
    io.disconnect();
    document.removeEventListener("visibilitychange", update);
    cancelAnimationFrame(raf);
  };
}

/** Sizes a canvas to its CSS box; returns its context scaled to CSS pixels. */
export function fitCanvas(canvas) {
  const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const ctx = canvas.getContext("2d");
  ctx?.setTransform(ratio, 0, 0, ratio, 0, 0);
  return { ctx, width, height };
}

/** Round glow drawn once and stamped many times – far cheaper than shadows. */
export function glowSprite(stops, size = 64) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  stops.forEach(([at, color]) => g.addColorStop(at, color));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return c;
}

export const goldGlow = () => glowSprite([
  [0, "rgba(255,252,235,1)"],
  [0.18, "rgba(255,226,150,.95)"],
  [0.45, "rgba(246,180,70,.35)"],
  [1, "rgba(246,170,60,0)"],
]);
