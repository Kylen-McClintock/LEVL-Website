"use client";

import React from "react";
import { LoopingShowcaseVideo } from "./LoopingShowcaseVideo";
import type { ShowcaseTheme } from "./IPhoneShowcaseFrame";

export interface WatchVideoFrameProps {
  videoSrc: string;
  posterSrc: string;
  alt: string;
  theme?: ShowcaseTheme;
  glow?: string;
  /** Optional master video ref (e.g., synced 4-7-8 Zen phone video) */
  syncSourceRef?: React.RefObject<HTMLVideoElement | null>;
  className?: string;
}

/**
 * Titanium Apple Watch bezel (198:242 logical OLED ratio) wrapping a live looping
 * watchOS canvas video (or static poster under `prefers-reduced-motion`).
 * Uses CSS `drop-shadow` outside the element so shadows never clip in Light Mode.
 */
export function WatchVideoFrame({
  videoSrc,
  posterSrc,
  alt,
  theme = "dark",
  glow = "rgba(251, 191, 36, 0.28)",
  syncSourceRef,
  className = "w-[220px]",
}: WatchVideoFrameProps) {
  const isDark = theme === "dark";

  return (
    <div
      className={`relative select-none ${className}`}
      style={{
        filter: isDark
          ? `drop-shadow(0 18px 34px rgba(0, 0, 0, 0.65)) drop-shadow(0 0 24px ${glow})`
          : `drop-shadow(0 18px 28px rgba(15, 23, 42, 0.28)) drop-shadow(0 0 18px ${glow})`,
      }}
    >
      {/* Metallic watch housing */}
      <div
        className="relative aspect-[386/468] w-full rounded-[24%] p-[4.5%]"
        style={{
          background:
            "linear-gradient(145deg, #526074 0%, #0f172a 48%, #334155 100%)",
          boxShadow:
            "inset 0 1.5px 2px rgba(255, 255, 255, 0.34), inset 0 -1px 2px rgba(0, 0, 0, 0.45)",
        }}
      >
        {/* Digital Crown */}
        <div
          aria-hidden="true"
          className="absolute -right-[3.1%] top-[24%] w-[3.4%] h-[15.8%] rounded-r-[4px]"
          style={{
            background: "linear-gradient(180deg, #64748b, #1e293b 50%, #475569)",
          }}
        />
        {/* Side Button */}
        <div
          aria-hidden="true"
          className="absolute -right-[2.1%] top-[47.5%] w-[2.3%] h-[20.5%] rounded-r-[3px] bg-slate-700"
        />

        {/* Pure OLED Screen */}
        <div className="relative w-full h-full rounded-[20%] overflow-hidden bg-[#050308] border border-white/12">
          <LoopingShowcaseVideo
            src={videoSrc}
            poster={posterSrc}
            alt={alt}
            width={396}
            height={484}
            syncSourceRef={syncSourceRef}
            className="block w-full h-full object-cover object-center select-none"
            style={{ backgroundColor: "#050308" }}
          />
        </div>
      </div>
    </div>
  );
}
