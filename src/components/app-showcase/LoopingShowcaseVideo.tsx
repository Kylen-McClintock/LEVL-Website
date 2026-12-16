"use client";

import React, { useEffect, useRef, useState } from "react";

export type CopyMode = "plain" | "science";

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

export interface LoopingShowcaseVideoProps {
  src: string;
  poster: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  /** Optional external ref to inspect or sync playback position */
  videoRef?: React.RefObject<HTMLVideoElement | null>;
  /** Optional master video element to keep this video locked in time with */
  syncSourceRef?: React.RefObject<HTMLVideoElement | null>;
  width?: number;
  height?: number;
}

/**
 * Clean inline muted looping MP4 player for app/watch showcases:
 * - Respects `prefers-reduced-motion: reduce` by rendering the static `poster` image instead of auto-playing.
 * - Pauses automatically via IntersectionObserver when scrolled offscreen to save GPU/battery.
 * - Optionally syncs `currentTime` to a master video element (e.g., watch paired beside 4-7-8 Zen phone).
 */
export function LoopingShowcaseVideo({
  src,
  poster,
  alt,
  className = "block w-full h-full object-cover object-top select-none",
  style,
  videoRef: externalRef,
  syncSourceRef,
  width,
  height,
}: LoopingShowcaseVideoProps) {
  const internalRef = useRef<HTMLVideoElement | null>(null);
  const elRef = externalRef || internalRef;
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const video = elRef.current;
    if (!video || reducedMotion) return;

    const tryPlay = () => {
      if (syncSourceRef?.current && Number.isFinite(syncSourceRef.current.currentTime)) {
        const masterTime = syncSourceRef.current.currentTime;
        if (Math.abs(video.currentTime - masterTime) > 0.25) {
          try {
            video.currentTime = masterTime;
          } catch {}
        }
      }
      video.play().catch(() => {});
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          tryPlay();
        } else {
          video.pause();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(video);

    let syncTimer: number | undefined;
    if (syncSourceRef) {
      syncTimer = window.setInterval(() => {
        const master = syncSourceRef.current;
        if (!master || master.paused || video.paused) return;
        if (!Number.isFinite(master.duration) || master.duration <= 0) return;
        const drift = Math.abs(video.currentTime - master.currentTime);
        if (drift > 0.3 && drift < master.duration - 0.5) {
          try {
            video.currentTime = master.currentTime;
          } catch {}
        }
      }, 1500);
    }

    return () => {
      observer.disconnect();
      if (syncTimer !== undefined) window.clearInterval(syncTimer);
    };
  }, [elRef, reducedMotion, src, syncSourceRef]);

  if (reducedMotion) {
    return (
      <img
        src={poster}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        className={className}
        style={style}
      />
    );
  }

  return (
    <video
      key={src}
      ref={elRef}
      src={src}
      poster={poster}
      aria-label={alt}
      muted
      loop
      playsInline
      autoPlay
      preload="metadata"
      width={width}
      height={height}
      className={className}
      style={style}
    />
  );
}
