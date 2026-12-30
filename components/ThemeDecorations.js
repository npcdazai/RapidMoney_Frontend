"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const computeRemaining = (targetIso) => {
  if (!targetIso) return null;
  const targetMs = new Date(targetIso).getTime();
  if (Number.isNaN(targetMs)) return null;
  const diff = Math.max(0, targetMs - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hrs = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const min = Math.floor((diff / (1000 * 60)) % 60);
  const sec = Math.floor((diff / 1000) % 60);
  const pad = (n) => String(n).padStart(2, "0");
  return { days: pad(days), hrs: pad(hrs), min: pad(min), sec: pad(sec) };
};

const StringLightsGarland = () => {
  const bulbs = Array.from({ length: 24 }, (_, i) => i);
  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 28,
        pointerEvents: "none",
        zIndex: 60,
        overflow: "hidden",
      }}
    >
      <svg
        width="100%"
        height="28"
        viewBox="0 0 1200 28"
        preserveAspectRatio="none"
        style={{ display: "block" }}
      >
        <path
          d="M0,4 Q75,22 150,4 T300,4 T450,4 T600,4 T750,4 T900,4 T1050,4 T1200,4"
          fill="none"
          stroke="#4C1D95"
          strokeWidth="1.5"
          strokeOpacity="0.65"
        />
        {bulbs.map((i) => {
          const x = 25 + i * 50;
          const isGold = i % 2 === 0;
          const y = i % 3 === 1 ? 14 : 11;
          return (
            <g key={i}>
              <circle
                cx={x}
                cy={y}
                r="6"
                fill={isGold ? "#FDE68A" : "#DDD6FE"}
                opacity="0.45"
              />
              <ellipse
                cx={x}
                cy={y}
                rx="3.2"
                ry="4.5"
                fill={isGold ? "#F59E0B" : "#7C3AED"}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export default function ThemeDecorations({ decorations }) {
  const pathname = usePathname();
  const [countdown, setCountdown] = useState(null);

  const isEnabled = Boolean(decorations?.enabled);
  const showStringLights = Boolean(decorations?.showStringLights);
  const scope = decorations?.scope || "all";
  const inScope = scope === "all" || (scope === "home" && pathname === "/");
  const countdownTarget = decorations?.countdownTarget?.trim() || "";

  useEffect(() => {
    if (!isEnabled || !inScope || !countdownTarget) {
      setCountdown(null);
      return;
    }
    setCountdown(computeRemaining(countdownTarget));
    const timer = setInterval(() => {
      setCountdown(computeRemaining(countdownTarget));
    }, 1000);
    return () => clearInterval(timer);
  }, [isEnabled, inScope, countdownTarget]);

  if (!inScope || (!isEnabled && !showStringLights)) return null;

  const bannerImageUrl =
    decorations?.bannerImage?.[0]?.url || decorations?.bannerImageUrl || "";
  const hasBannerImage = Boolean(bannerImageUrl.trim());
  const bannerText = decorations?.bannerText?.trim() || "";
  const bannerSubtext = decorations?.bannerSubtext?.trim() || "";
  const ctaText = decorations?.ctaText?.trim() || "";
  const countdownLabel = decorations?.countdownLabel?.trim() || "";
  const bannerLink = decorations?.bannerLink?.trim() || "";
  const bannerHeight = decorations?.bannerHeight || 160;
  const hasBannerContent = Boolean(
    isEnabled && (hasBannerImage || bannerText || bannerSubtext || ctaText || countdown)
  );

  const renderOverlayContent = () => (
    <div
      className="container mx-auto"
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: countdown ? "space-between" : "center",
        gap: "16px",
        padding: "12px 24px",
        textAlign: countdown ? "left" : "center",
        width: "100%",
      }}
    >
      {(bannerText || bannerSubtext || ctaText) && (
        <div style={{ maxWidth: 520 }}>
          {bannerText && (
            <div
              style={{
                color: decorations?.bannerTextColor || "#1E1B4B",
                fontSize: "clamp(18px, 2.2vw, 28px)",
                fontWeight: 700,
                lineHeight: 1.2,
              }}
            >
              {bannerText}
            </div>
          )}
          {bannerSubtext && (
            <div
              style={{
                color: decorations?.bannerTextColor || "#1E1B4B",
                opacity: 0.85,
                fontSize: "14px",
                marginTop: 6,
              }}
            >
              {bannerSubtext}
            </div>
          )}
          {ctaText && (
            <span
              style={{
                marginTop: 10,
                backgroundColor: decorations?.ctaBg || "#6D28D9",
                color: decorations?.ctaTextColor || "#FFFFFF",
                padding: "7px 18px",
                borderRadius: "9999px",
                fontSize: "13px",
                fontWeight: 600,
                display: "inline-block",
                boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
              }}
            >
              {ctaText}
            </span>
          )}
        </div>
      )}

      {countdown && (
        <div style={{ textAlign: "center" }}>
          {countdownLabel && (
            <div
              style={{
                color: decorations?.bannerTextColor || "#1E1B4B",
                fontSize: "13px",
                fontWeight: 500,
                marginBottom: 6,
                opacity: 0.85,
              }}
            >
              {countdownLabel}
            </div>
          )}
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            {[
              { val: countdown.days, label: "Days" },
              { val: countdown.hrs, label: "Hrs" },
              { val: countdown.min, label: "Min" },
              { val: countdown.sec, label: "Sec" },
            ].map((unit, idx) => (
              <div
                key={unit.label}
                style={{
                  paddingLeft: idx > 0 ? 14 : 0,
                  borderLeft:
                    idx > 0 ? "1px solid rgba(100, 116, 139, 0.35)" : "none",
                }}
              >
                <div
                  style={{
                    color: decorations?.bannerTextColor || "#1E1B4B",
                    fontSize: "clamp(20px, 2.2vw, 28px)",
                    fontWeight: 700,
                    lineHeight: 1.1,
                  }}
                >
                  {unit.val}
                </div>
                <div
                  style={{
                    color: decorations?.bannerTextColor || "#1E1B4B",
                    fontSize: "11px",
                    opacity: 0.75,
                  }}
                >
                  {unit.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const bannerElement = !hasBannerContent ? null : hasBannerImage ? (
    <div
      style={{
        width: "100%",
        minHeight: `${bannerHeight}px`,
        backgroundColor: decorations?.bannerBg || "#F5F3FF",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        zIndex: 45,
      }}
    >
      <img
        src={bannerImageUrl}
        alt={bannerText || "Theme Banner"}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
        }}
      />
      {(bannerText || bannerSubtext || ctaText || countdown) && (
        <div style={{ position: "relative", zIndex: 2, width: "100%" }}>
          {renderOverlayContent()}
        </div>
      )}
    </div>
  ) : (
    <div
      style={{
        backgroundColor: decorations?.bannerBg || "#F5F3FF",
        minHeight: `${bannerHeight}px`,
        display: "flex",
        alignItems: "center",
        position: "relative",
        zIndex: 45,
      }}
    >
      {renderOverlayContent()}
    </div>
  );

  const wrappedBanner =
    bannerElement && bannerLink ? (
      /^https?:\/\//i.test(bannerLink) ? (
        <a
          href={bannerLink}
          target="_blank"
          rel="noopener noreferrer"
          style={{ display: "block", textDecoration: "none" }}
        >
          {bannerElement}
        </a>
      ) : (
        <Link href={bannerLink} style={{ display: "block", textDecoration: "none" }}>
          {bannerElement}
        </Link>
      )
    ) : (
      bannerElement
    );

  return (
    <>
      {showStringLights && <StringLightsGarland />}
      {wrappedBanner}
    </>
  );
}
