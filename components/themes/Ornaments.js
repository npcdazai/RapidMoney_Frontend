"use client";

import "./ornaments.css";
import { useThemeAssets } from "./SiteTheme";

/**
 * A section with a design's pictures placed in its margins. Each item:
 *   picture  key in assets.js
 *   kind     "hang" (on a thread from the top edge), "stand" (on the bottom
 *            edge), "float" (free) or "garland" (repeats along the top edge)
 *   style    position; offsets may use --m, the margin beside the content
 *   size     width in px (height for a garland); thread: its length in px
 *   from     hidden on screens narrower than this: "md", "xl" or "xxl"
 */
export default function Ornaments({ items = [], children }) {
  const assets = useThemeAssets();
  const garland = items.some(({ kind }) => kind === "garland");
  return (
    <div className={`th-section ${garland ? "th-section--garland" : ""}`}>
      {children}
      <div aria-hidden="true" className="th-layer">
        {items.map(({ picture, kind, style, size, thread = 0, from = "" }, i) => {
          const props = {
            className: `th-item th-${kind} ${from && `th-from-${from}`}`,
            style: { ...style, "--size": `${size}px`, "--thread": `${thread}px`, "--w": `${-i * 1.7}s` },
          };
          return kind === "garland" ? (
            <span key={i} {...props} style={{ ...props.style, backgroundImage: `var(--asset-${picture})` }} />
          ) : (
            <span key={i} {...props}>
              {/* eslint-disable-next-line @next/next/no-img-element -- small and pre-sized */}
              <img src={assets[picture]} alt="" loading="lazy" decoding="async" />
            </span>
          );
        })}
      </div>
    </div>
  );
}
