"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import type { ShowcaseTheme } from "./IPhoneShowcaseFrame";

export interface GlossaryEntry {
  title: string;
  plain: string;
  detail: string;
}

export const GLOSSARY: Record<string, GlossaryEntry> = {
  apob: {
    title: "ApoB (Apolipoprotein B)",
    plain: "Count of plaque-forming cholesterol particles in your blood.",
    detail:
      "A sharper predictor of lifetime cardiovascular risk than standard LDL-C alone. Many preventive cardiologists target <60–70 mg/dL.",
  },
  hsp70: {
    title: "HSP-70 (Heat-Shock Proteins)",
    plain: "Cell-repair chaperones switched on by sauna heat.",
    detail:
      "Refold damaged proteins and support vascular recovery. In a ~180°F Finnish sauna, activation ramps significantly around 16–20 minutes.",
  },
  mtorc1: {
    title: "mTORC1",
    plain: "Your body's main muscle-building and growth switch.",
    detail:
      "Heavy lifting turns it on for hours. Plunging into 50°F water right afterward can blunt that hypertrophy signal—which is why LEVL separates them by 4+ hours.",
  },
  iprgc: {
    title: "ipRGC (Retinal Light Sensors)",
    plain: "Specialized eye cells that set your internal body clock.",
    detail:
      "Detect bright outdoor morning light (10,000+ lux) to anchor your morning alertness and start a ~16-hour countdown to melatonin release at night.",
  },
  scn: {
    title: "SCN (Suprachiasmatic Nucleus)",
    plain: "The master 24-hour clock inside your brain.",
    detail:
      "Syncs cortisol, core body temperature, digestion, and sleep timing to sunrise and sunset cues.",
  },
  ampk: {
    title: "AMPK (Cellular Energy Sensor)",
    plain: "Your body's cleanup and fat-burning switch.",
    detail:
      "Activated by fasting, Zone 2 cardio, and cold exposure. Encourages cellular recycling (autophagy) and better glucose uptake.",
  },
  adenosine: {
    title: "Adenosine",
    plain: "The sleepy molecule that builds up the longer you're awake.",
    detail:
      "Caffeine blocks its receptors temporarily. Waiting ~90 minutes after waking lets leftover morning adenosine clear so you avoid the 2 PM crash.",
  },
  vo2max: {
    title: "VO₂ Max",
    plain: "Your peak aerobic engine—max oxygen used under hard effort.",
    detail:
      "One of the strongest single clinical predictors of long-term healthspan and all-cause survival.",
  },
};

export interface GlossaryTermProps {
  termKey: keyof typeof GLOSSARY;
  label?: string;
  theme?: ShowcaseTheme;
  className?: string;
}

/**
 * Interactive dotted-underline glossary term mirroring the in-app 157-term glossary.
 * Uses Baseline `popover="auto"` toggletip semantics with CSS Anchor Positioning gated
 * inside `@supports (position-area: block-start)` (no external polyfills required).
 */
export function GlossaryTerm({
  termKey,
  label,
  theme = "dark",
  className = "",
}: GlossaryTermProps) {
  const entry = GLOSSARY[termKey];
  const rawId = useId();
  const popoverId = `glossary-${termKey}-${rawId.replace(/:/g, "")}`;
  const popoverRef = useRef<HTMLSpanElement | null>(null);
  const [expanded, setExpanded] = useState(false);
  const isDark = theme === "dark";

  useEffect(() => {
    const el = popoverRef.current;
    if (!el) return;
    const onToggle = (e: Event) => {
      const te = e as ToggleEvent;
      setExpanded(te.newState === "open");
    };
    el.addEventListener("toggle", onToggle);
    return () => el.removeEventListener("toggle", onToggle);
  }, []);

  if (!entry) return <>{label || termKey}</>;

  return (
    <span className={`inline ${className}`}>
      <button
        type="button"
        popoverTarget={popoverId}
        popoverTargetAction="toggle"
        aria-expanded={expanded}
        onClick={(e) => e.stopPropagation()}
        className="inline font-semibold underline decoration-dotted underline-offset-[3px] decoration-[1.5px] cursor-help transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 rounded-sm"
        style={{
          color: isDark ? "#E0E7FF" : "#1E293B",
          textDecorationColor: isDark
            ? "rgba(167, 139, 250, 0.85)"
            : "rgba(109, 40, 217, 0.75)",
        }}
      >
        {label || entry.title}
      </button>
      <span
        ref={popoverRef}
        id={popoverId}
        popover="auto"
        role="tooltip"
        onClick={(e) => e.stopPropagation()}
        className="levl-glossary-popover border text-left font-sans font-normal"
        style={{
          backgroundColor: isDark
            ? "rgba(11, 15, 29, 0.98)"
            : "rgba(255, 255, 255, 0.99)",
          borderColor: isDark
            ? "rgba(167, 139, 250, 0.35)"
            : "rgba(109, 40, 217, 0.25)",
          color: isDark ? "#CBD5E1" : "#334155",
        }}
      >
        <span
          className="block text-[10px] font-mono font-bold uppercase tracking-wider mb-1"
          style={{ color: isDark ? "#C4B5FD" : "#6D28D9" }}
        >
          In-App Glossary
        </span>
        <span
          className="block text-[13px] font-extrabold leading-snug mb-1"
          style={{ color: isDark ? "#F8FAFC" : "#0F172A" }}
        >
          {entry.title}
        </span>
        <span
          className="block text-xs font-semibold mb-1.5"
          style={{ color: isDark ? "#6EE7B7" : "#0F766E" }}
        >
          {entry.plain}
        </span>
        <span className="block text-[11.5px] leading-relaxed m-0 opacity-90">
          {entry.detail}
        </span>
      </span>
    </span>
  );
}
