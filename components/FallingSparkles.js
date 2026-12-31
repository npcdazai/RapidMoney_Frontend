"use client";

import React, { useEffect, useMemo, useState } from "react";

const INTENSITY_COUNTS = {
  low: 15,
  medium: 30,
  high: 50,
};

const SPEED_RANGES = {
  slow: [9, 15],
  normal: [5.5, 10],
  fast: [3.2, 6],
};

const CONFETTI_PALETTE = ["#79CA00", "#6C63FF", "#F59E0B", "#EC4899", "#06B6D4"];

const pseudoRandom = (seed) =>
  ((seed * 1664525 + 1013904223) >>> 0) / 4294967296;

const renderShape = (type, size, color) => {
  switch (type) {
    case "circle":
      return (
        <span
          style={{
            display: "block",
            width: size,
            height: size,
            borderRadius: "50%",
            backgroundColor: color,
            boxShadow: `0 0 ${Math.round(size * 0.8)}px ${color}`,
          }}
        />
      );
    case "confetti":
      return (
        <span
          style={{
            display: "block",
            width: Math.max(4, Math.round(size * 0.55)),
            height: size,
            borderRadius: 2,
            backgroundColor: color,
          }}
        />
      );
    case "snowflake":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2V22M2 12H22M4.93 4.93L19.07 19.07M19.07 4.93L4.93 19.07"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "petal":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2C16.5 6.5 18 12.5 12 22C6 12.5 7.5 6.5 12 2Z"
            fill={color}
          />
        </svg>
      );
    case "star":
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z"
            fill={color}
          />
        </svg>
      );
  }
};

export default function FallingSparkles({ decorations, primaryColor }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const enabled = Boolean(decorations?.sparklesEnabled);
  const type = decorations?.sparkleType || "star";
  const customImageUrl =
    type === "image" ? decorations?.sparkleImage?.[0]?.url || "" : "";
  const baseColor = decorations?.sparkleColor || primaryColor || "#F59E0B";
  const intensity = decorations?.sparkleIntensity || "medium";
  const speed = decorations?.sparkleSpeed || "normal";
  const baseSize = decorations?.sparkleSize || 16;
  const count = INTENSITY_COUNTS[intensity] || INTENSITY_COUNTS.medium;
  const [minDur, maxDur] = SPEED_RANGES[speed] || SPEED_RANGES.normal;

  const particles = useMemo(() => {
    if (!mounted || !enabled) return [];
    return Array.from({ length: count }, (_, i) => {
      const left = Number((pseudoRandom(i + 11) * 98).toFixed(2));
      const delay = Number((pseudoRandom(i + 113) * maxDur).toFixed(2));
      const duration = Number(
        (minDur + pseudoRandom(i + 223) * (maxDur - minDur)).toFixed(2)
      );
      const scale = 0.65 + pseudoRandom(i + 331) * 0.7;
      const size = Math.round(baseSize * scale);
      const opacity = Number((0.55 + pseudoRandom(i + 439) * 0.45).toFixed(2));
      const drift = Number(((pseudoRandom(i + 547) - 0.5) * 70).toFixed(2));
      const color =
        type === "confetti"
          ? CONFETTI_PALETTE[i % CONFETTI_PALETTE.length]
          : baseColor;

      return { id: i, left, delay, duration, size, opacity, drift, color };
    });
  }, [mounted, enabled, count, minDur, maxDur, baseSize, type, baseColor]);

  if (!mounted || !enabled || particles.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 40,
      }}
    >
      <style>{`
        @keyframes rm-sparkle-fall {
          0% {
            transform: translate3d(0, -10vh, 0) rotate(0deg);
          }
          100% {
            transform: translate3d(var(--rm-sway, 24px), 112vh, 0) rotate(360deg);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .rm-falling-sparkle {
            animation: none !important;
            display: none !important;
          }
        }
      `}</style>
      {particles.map((p) => (
        <span
          key={p.id}
          className="rm-falling-sparkle"
          style={{
            position: "absolute",
            left: `${p.left}%`,
            top: "-8vh",
            opacity: p.opacity,
            "--rm-sway": `${p.drift}px`,
            animation: `rm-sparkle-fall ${p.duration}s linear ${p.delay}s infinite`,
          }}
        >
          {customImageUrl ? (
            <img
              src={customImageUrl}
              alt=""
              style={{
                width: p.size,
                height: p.size,
                objectFit: "contain",
                display: "block",
              }}
            />
          ) : (
            renderShape(type, p.size, p.color)
          )}
        </span>
      ))}
    </div>
  );
}
