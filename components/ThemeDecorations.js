"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Garland from "./Garland";
import FallingSparkles from "./FallingSparkles";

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

export default function ThemeDecorations({ decorations, colors }) {
  const pathname = usePathname();
  const [countdown, setCountdown] = useState(null);

  const isEnabled = Boolean(decorations?.enabled);
  const showStringLights = Boolean(decorations?.showStringLights);
  const sparklesEnabled = Boolean(decorations?.sparklesEnabled);
  const scope = decorations?.scope || "all";
  const garlandScope = decorations?.garlandScope || scope;
  const sparkleScope = decorations?.sparkleScope || scope;
  const inScope = scope === "all" || (scope === "home" && pathname === "/");
  const inGarlandScope =
    garlandScope === "all" || (garlandScope === "home" && pathname === "/");
  const inSparkleScope =
    sparkleScope === "all" || (sparkleScope === "home" && pathname === "/");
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

  const showBanner = Boolean(isEnabled && inScope);
  const showGarland = Boolean(showStringLights && inGarlandScope);
  const showSparkles = Boolean(sparklesEnabled && inSparkleScope);

  if (!showBanner && !showGarland && !showSparkles) return null;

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
      {showSparkles && (
        <FallingSparkles
          decorations={decorations}
          primaryColor={colors?.primaryColor}
        />
      )}
      {showGarland && (
        <Garland
          decorations={decorations}
          primaryColor={colors?.primaryColor}
          heroColor={colors?.darkBg || "var(--dark-bg)"}
        />
      )}
      {showBanner && wrappedBanner}
    </>
  );
}
