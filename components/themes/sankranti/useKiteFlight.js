import { useEffect } from "react";

/** Where the string is tied, as a share of each picture's width and height. */
const KNOT = [0.402, 0.179];
const REEL = [0.464, 0.323];
/** The turning spool: pictures in the strip, and each one's height to width. */
const FRAMES = 10;
const SHAPE = 312 / 420;

const mix = (a, b, k) => a + (b - a) * k;
const clamp = (v, low = 0, high = 1) => Math.min(high, Math.max(low, v));

/**
 * Flies the kite: it drifts on the wind, leans towards the pointer, and its
 * string is redrawn to the spool on every frame. As the page scrolls the spool
 * rolls out of the hero and straight down the right-hand margin, paying out string.
 *
 * Without wide margins the spool stays in the hero; where the hero shows none,
 * the string leaves to the right. Everything holds still for people who prefer
 * reduced motion.
 */
export const useKiteFlight = ({ sky, kite, spool, roller, trail }) => {
  useEffect(() => {
    const strings = sky.current.querySelectorAll(".sk-string path");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const roomy = window.matchMedia("(min-width: 1320px)");
    const pointer = { x: 0, y: 0 };
    const lean = { x: 0, y: 0 };
    let drawn = 0;
    let scrolled = window.scrollY;
    let visible = true;
    let raf = 0;
    let size;

    const measure = () => {
      kite.current.style.transform = "none";
      const top = window.scrollY;
      const s = sky.current.getBoundingClientRect();
      const k = kite.current.getBoundingClientRect();
      const r = spool.current.getBoundingClientRect();
      const margin = sky.current.querySelector(".sk-panel").getBoundingClientRect().left;
      const small = clamp(margin + 14, 84, 150);
      size = {
        sky: { left: s.left, top: s.top + top, width: s.width, bottom: s.bottom + top },
        tie: [k.left - s.left + k.width * KNOT[0], k.top - s.top + k.height * KNOT[1]],
        drop: k.height * 0.9,
        home: r.width ? { x: r.left + r.width / 2, y: r.top + top + r.height / 2, width: r.width } : null,
        small,
        lane: document.documentElement.clientWidth - small / 2 - 4,
      };
      const rolls = Boolean(size.home) && roomy.matches && !calm.matches;
      size.rolls = rolls;
      roller.current.style.display = rolls ? "block" : "none";
      trail.current.style.display = rolls ? "block" : "none";
      spool.current.style.visibility = rolls ? "hidden" : "";
      if (!rolls) trail.current.firstChild.setAttribute("d", "");
      draw(performance.now());
    };

    /** Moves the spool; returns where the kite's string ends, in the sky's own pixels. */
    const roll = (seconds) => {
      const { home, lane, small, sky: box, tie, drop } = size;
      if (!home) return [box.width + 30, tie[1] + drop];
      if (!size.rolls) return [home.x - box.left + (REEL[0] - 0.5) * home.width, home.y - box.top + (REEL[1] - 0.5) * home.width * SHAPE];

      const top = window.scrollY;
      const screen = window.innerHeight;
      scrolled = Math.abs(top - scrolled) < 0.4 ? top : mix(scrolled, top, 1 - Math.exp(-8 * seconds));
      const out = clamp(scrolled / 420);
      const k = out * out * (3 - 2 * out);

      const read = clamp(scrolled / Math.max(1, document.documentElement.scrollHeight - screen));
      const y = mix(home.y - top, screen * mix(0.4, 0.72, read), k);
      const x = mix(home.x, lane, k);
      const width = mix(home.width, small, k);
      const height = width * SHAPE;
      const el = roller.current;
      el.style.width = `${width.toFixed(1)}px`;
      el.style.transform = `translate(${(x - width / 2).toFixed(1)}px, ${(y - height / 2).toFixed(1)}px)`;
      // it turns with the distance covered on the page, one picture every 5px
      const turn = ((Math.floor((y + scrolled) / 5) % FRAMES) + FRAMES) % FRAMES;
      el.style.backgroundPosition = `${(turn / (FRAMES - 1)) * 100}% 0`;

      // above the hero's edge the string is the kite's own; below it, it drops straight to the spool
      const line = trail.current.firstChild;
      const end = x + (REEL[0] - 0.5) * width;
      const reel = y + (REEL[1] - 0.5) * height;
      const edge = box.bottom - top - 46;
      const below = reel > edge;
      line.setAttribute("d", below ? `M${end.toFixed(1)} ${Math.max(edge, -20).toFixed(1)}V${reel.toFixed(1)}` : "");
      return [end - box.left, (below ? edge : reel) + top - box.top];
    };

    const draw = (ms) => {
      const end = roll(clamp((ms - drawn) / 1000, 0, 0.05));
      drawn = ms;
      if (!visible) return;
      const t = calm.matches ? 0 : ms / 1000;
      lean.x += (pointer.x - lean.x) * 0.03;
      lean.y += (pointer.y - lean.y) * 0.03;
      const gust = Math.sin(t * 0.7) + 0.45 * Math.sin(t * 1.63 + 1);
      const x = gust * 9 + lean.x * 26;
      const y = Math.sin(t * 0.93) * 10 + lean.y * 16;
      kite.current.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) perspective(1100px) rotateY(${(gust * 7 + lean.x * 12).toFixed(2)}deg) rotate(${(gust * 2.4 + lean.x * 5).toFixed(2)}deg)`;

      const ax = size.tie[0] + x;
      const ay = size.tie[1] + y;
      const dx = end[0] - ax;
      const dy = end[1] - ay;
      const slack = 26 + Math.sin(t * 1.1) * 12;
      const d = `M${ax.toFixed(1)} ${ay.toFixed(1)}C${(ax + dx * 0.22 + gust * 8).toFixed(1)} ${(ay + dy * 0.42 + slack).toFixed(1)} ${(ax + dx * 0.62).toFixed(1)} ${(ay + dy * 0.86 + slack).toFixed(1)} ${end[0].toFixed(1)} ${end[1].toFixed(1)}`;
      strings.forEach((path) => path.setAttribute("d", d));
    };

    // runs while the kite is on screen, or the spool is still catching up
    const loop = (ms) => {
      draw(ms);
      const busy = visible || (size.rolls && scrolled !== window.scrollY);
      raf = busy && !calm.matches ? requestAnimationFrame(loop) : 0;
    };
    const wake = () => {
      if (!calm.matches) raf ||= requestAnimationFrame(loop);
    };
    const point = (event) => {
      if (event.pointerType !== "mouse") return;
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
    };

    measure();
    wake();
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });
    seen.observe(sky.current);
    const sized = new ResizeObserver(measure);
    [sky.current, kite.current, spool.current].forEach((el) => sized.observe(el));
    const settle = () => { measure(); wake(); };
    calm.addEventListener("change", settle);
    window.addEventListener("resize", settle);
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("pointermove", point, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      seen.disconnect();
      sized.disconnect();
      calm.removeEventListener("change", settle);
      window.removeEventListener("resize", settle);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("pointermove", point);
    };
  }, [sky, kite, spool, roller, trail]);
};
