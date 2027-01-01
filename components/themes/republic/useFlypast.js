import { useEffect } from "react";

// The jets' course in the scene's own 1300 x 1000 units: in through the arch of
// the gate, round a loop and out at the top right. The silk picture was drawn
// along this same line, so change both together.
const COURSE =
  "M1330,590 C1311,596 1254,616 1216,629 C1177,641 1139,652 1100,663 C1061,674 1022,684 983,694" +
  " C944,704 905,713 866,722 C826,730 787,738 747,745 C708,752 668,761 628,765 C588,769 548,771" +
  " 508,770 C468,769 427,767 388,759 C349,751 309,740 273,722 C238,704 202,682 175,653 C148,625" +
  " 122,588 112,551 C103,514 106,469 118,433 C130,396 155,360 182,332 C209,303 244,280 280,262" +
  " C315,245 356,237 395,227 C434,218 474,212 514,206 C554,200 594,197 634,191 C674,185 713,178" +
  " 753,169 C792,161 831,152 870,141 C909,130 966,110 985,104";
const WIDTH = 1300;
const HEIGHT = 1000;
const SECONDS = 4.6;
// one strip of silk per jet: how far it lies from the course, how wide a stroke
// uncovers it, and how far behind the leading jet it ends
const STRIPS = [
  { offset: 0, width: 66, lag: 14 },
  { offset: -92, width: 120, lag: 100 },
  { offset: 92, width: 120, lag: 100 },
];
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);

/**
 * Flies the jets along COURSE once and unrolls the silk behind them. Each frame
 * only adds the stretch of silk that has just appeared, which keeps it light.
 */
export function useFlypast({ canvas, jets, silk }) {
  useEffect(() => {
    const course = document.createElementNS("http://www.w3.org/2000/svg", "path");
    course.setAttribute("d", COURSE);
    const length = course.getTotalLength();
    const ctx = canvas.current.getContext("2d");
    const picture = new Image();
    let raf = 0;
    let start = 0;
    let drawn = 0;

    const place = (at) => {
      const p = course.getPointAtLength(at);
      const q = course.getPointAtLength(at - 8);
      const angle = Math.atan2(p.y - q.y, p.x - q.x);
      jets.current.style.cssText = `opacity:1;left:${(p.x / WIDTH) * 100}%;top:${(p.y / HEIGHT) * 100}%;rotate:${angle}rad`;
    };
    const finish = () => {
      ctx.clearRect(0, 0, WIDTH, HEIGHT);
      ctx.drawImage(picture, 0, 0, WIDTH, HEIGHT);
      place(length);
    };
    const fly = (now) => {
      start ||= now;
      const t = Math.min(1, (now - start) / (SECONDS * 1000));
      const at = Math.max(8, ease(t) * length);
      if (t === 1) return finish();
      place(at);
      for (const { offset, width, lag } of STRIPS) {
        // starts a little early so that no seam shows between two frames
        const from = Math.max(0, drawn - lag - 16);
        const to = at - lag;
        if (to <= from) continue;
        ctx.lineWidth = width;
        ctx.beginPath();
        for (let s = from; s < to + 6; s += 6) {
          const p = course.getPointAtLength(Math.min(s, to));
          const q = course.getPointAtLength(Math.min(s, to) + 1);
          ctx.lineTo(p.x - (q.y - p.y) * offset, p.y + (q.x - p.x) * offset);
        }
        ctx.stroke();
      }
      drawn = at;
      raf = requestAnimationFrame(fly);
    };

    picture.onload = () => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return finish();
      // painted at the scene's size first, as a replacement may be any size
      const sheet = document.createElement("canvas");
      sheet.width = WIDTH;
      sheet.height = HEIGHT;
      sheet.getContext("2d").drawImage(picture, 0, 0, WIDTH, HEIGHT);
      ctx.strokeStyle = ctx.createPattern(sheet, "no-repeat");
      raf = requestAnimationFrame(fly);
    };
    picture.src = silk;
    return () => {
      picture.onload = null;
      cancelAnimationFrame(raf);
    };
  }, [canvas, jets, silk]);
}
