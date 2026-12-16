"use client";

import React from "react";
import { LoopingShowcaseVideo, type CopyMode } from "./LoopingShowcaseVideo";

export type { CopyMode };
export type ShowcaseTheme = "dark" | "light";

export type ShowcaseSlug =
  | "today-morning-tasks"
  | "today-protocols"
  | "protocol-huberman"
  | "protocol-attia"
  | "protocol-patrick"
  | "protocol-combined"
  | "today-feed"
  | "schedule-grid"
  | "master-schedule"
  | "adaptive-8020-shield"
  | "adaptive-sleep-triage"
  | "applet-breathwork"
  | "applet-fasting"
  | "applet-thermal"
  | "applet-sauna"
  | "applet-redlight"
  | "applet-sunlight"
  | "applet-hiit"
  | "applet-centenarian"
  | "applet-zone2"
  | "applet-peptide"
  | "discover-blueprint"
  | "discover-attia"
  | "discover-huberman"
  | "discover-patrick"
  | "discover-zone2"
  | "longevity-score"
  | "intel-longevity-score"
  | "intel-outcome-roi"
  | "intel-hallmarks-radar"
  | "intel-physiological-age"
  | "intel-emotion-checkin"
  | "intel-ai-coach";

export type ShowcaseScreenKey = ShowcaseSlug;

export type CircadianPhaseId = "dawn" | "zenith" | "dusk" | "night";

export type FamousProtocolId =
  | "blueprint"
  | "huberman"
  | "attia"
  | "patrick"
  | "combined";

export type BiologyProfileId =
  | "lifting-apob"
  | "female-biology"
  | "sleep-debt"
  | "busy-travel";

export const SHOWCASE_CACHE_BUST = "20261216v9";

/**
 * Returns the local @3x Retina PNG screenshot path with cache-busting query string
 * (`?v=20261216v7`) for any screen slug and active theme ('dark' | 'light').
 */
export function getShowcaseImage(
  slug: string,
  previewTheme: ShowcaseTheme
): string {
  return `/images/app-showcase/${slug}-${previewTheme}.png?v=${SHOWCASE_CACHE_BUST}`;
}

export interface RealPhoneFrameProps {
  src: string;
  alt: string;
  /** Active preview theme so the solid opaque phone canvas matches (#060913 dark / #f8f9f7 light) */
  theme?: ShowcaseTheme;
  /** Image fetch priority following modern-web-guidance optimize-image-priority */
  priority?: "high" | "low" | "default";
  /** 'hero' keeps the 3-phone hero stage compact; 'feature' (default) renders a larger phone relative to text blocks */
  size?: "hero" | "feature";
  /** 'iphone' (393/852, default) for @3x 1179×2556 captures; '9/16' for 1080×1920 editorial Discover / multi-protocol captures so buttons never clip */
  aspect?: "iphone" | "9/16";
  /** Optional muted looping MP4 rendered instead of the static image (falls back to `src` poster under prefers-reduced-motion) */
  videoSrc?: string;
  /** Optional canvas background override behind a video (e.g. '#07040a' for dark breathwork applets in Light Mode) */
  videoBg?: string;
  /** Optional ref attached to the underlying <video> element for syncing paired watch playback */
  videoRef?: React.RefObject<HTMLVideoElement | null>;
  /** Optional interactive overlay rendered inside the clipped phone screen (aligned to % coordinates of the screenshot) */
  overlay?: React.ReactNode;
  /** Optional caption pill displayed below the iPhone bezel */
  caption?: string;
  /** Optional outer container className */
  className?: string;
}

/**
 * Reusable Component: <RealPhoneFrame />
 * - Renders ONLY the active real @3x Retina PNG screenshot (1179 × 2556) inside the iPhone 15 Pro bezel.
 * - Zero image bleed between tabs: no previous image stays stacked underneath, and the frame uses a
 *   solid opaque background (#060913 in dark mode / #f8f9f7 in light mode).
 * - Zero duplicate fake headers or bottom navigation bars.
 */
export function RealPhoneFrame({
  src,
  alt,
  theme,
  priority = "default",
  size = "feature",
  aspect = "iphone",
  videoSrc,
  videoBg,
  videoRef,
  overlay,
  caption,
  className = "",
}: RealPhoneFrameProps) {
  const inferredLight =
    theme === "light" || (!theme && src.includes("-light.png"));
  const solidBg = inferredLight ? "#f8f9f7" : "#060913";
  const screenBg = videoBg || solidBg;
  const finalSrc = src.includes("?v=")
    ? src
    : `${src}${src.includes("?") ? "&" : "?"}v=${SHOWCASE_CACHE_BUST}`;
  const finalVideoSrc = videoSrc
    ? videoSrc.includes("?v=")
      ? videoSrc
      : `${videoSrc}${videoSrc.includes("?") ? "&" : "?"}v=${SHOWCASE_CACHE_BUST}`
    : undefined;

  const isNineSixteen = aspect === "9/16";
  const aspectClass = isNineSixteen ? "aspect-[9/16]" : "aspect-[393/852]";
  const bezelSizeClasses =
    size === "hero"
      ? "w-[265px] sm:w-[285px] rounded-[42px] border-[7px]"
      : isNineSixteen
      ? "w-[310px] sm:w-[355px] lg:w-[380px] rounded-[44px] border-[8px]"
      : "w-[305px] sm:w-[345px] lg:w-[365px] rounded-[48px] border-[8px]";

  return (
    <div className={`relative select-none group ${className}`}>
      {/* iPhone 15 Pro Bezel — Solid Opaque Background, Zero Image Bleed, Zero Fake Chrome */}
      <div
        className={`mx-auto ${aspectClass} ${bezelSizeClasses} border-slate-800/90 shadow-[0_25px_80px_-15px_rgba(16,185,129,0.30)] overflow-hidden relative`}
        style={{ backgroundColor: screenBg }}
      >
        {finalVideoSrc ? (
          <LoopingShowcaseVideo
            src={finalVideoSrc}
            poster={finalSrc}
            alt={alt}
            videoRef={videoRef}
            width={isNineSixteen ? 1080 : 1179}
            height={isNineSixteen ? 1920 : 2556}
            className="block w-full h-full object-cover object-top select-none"
            style={{ backgroundColor: screenBg }}
          />
        ) : (
          <img
            key={finalSrc}
            src={finalSrc}
            alt={alt}
            width={isNineSixteen ? 1080 : 1179}
            height={isNineSixteen ? 1920 : 2556}
            {...(priority === "high"
              ? { fetchPriority: "high" as const }
              : priority === "low"
              ? { fetchPriority: "low" as const, loading: "lazy" as const }
              : { loading: "lazy" as const })}
            className="block w-full h-full object-cover object-top select-none"
            style={{ backgroundColor: screenBg }}
          />
        )}
        {overlay}
      </div>

      {/* Optional Caption Pill */}
      {caption && (
        <div className="mt-2.5 text-center">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-medium border backdrop-blur-md ${
              inferredLight
                ? "bg-white/90 border-slate-900/10 text-slate-700 shadow-sm"
                : "bg-slate-900/80 border-white/10 text-slate-300"
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
            {caption}
          </span>
        </div>
      )}
    </div>
  );
}

export interface IPhoneShowcaseFrameProps {
  screenKey: ShowcaseScreenKey;
  theme: ShowcaseTheme;
  priority?: "high" | "low" | "default";
  caption?: string;
  className?: string;
}

export function IPhoneShowcaseFrame({
  screenKey,
  theme,
  priority = "default",
  caption,
  className = "",
}: IPhoneShowcaseFrameProps) {
  return (
    <RealPhoneFrame
      src={getShowcaseImage(screenKey, theme)}
      alt={caption || `LEVL: OutPace Aging — ${screenKey} (${theme} mode)`}
      theme={theme}
      priority={priority}
      caption={caption}
      className={className}
    />
  );
}
