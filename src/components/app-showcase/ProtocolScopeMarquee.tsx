"use client";

import React, { useState } from "react";
import type { ShowcaseTheme } from "./IPhoneShowcaseFrame";

interface MarqueeBand {
  id: string;
  eyebrow: string;
  eyebrowAccent: string;
  eyebrowMeta: string;
  variant: "tinted" | "outlined";
  rows: {
    items: string[];
    reverse?: boolean;
    durationSec: number;
  }[];
}

const CLOSED_LOOP_BANDS: MarqueeBand[] = [
  {
    id: "inputs",
    eyebrow: "PROTOCOLS & MODALITIES",
    eyebrowAccent: "EXECUTED DAILY",
    eyebrowMeta: "140 MODALITIES · 98 PROTOCOLS",
    variant: "tinted",
    rows: [
      {
        durationSec: 56,
        items: [
          "Morning Sunlight",
          "Zone 2 Cardio",
          "Norwegian 4×4",
          "Finnish Sauna",
          "Cold Plunge",
          "Delayed Caffeine",
          "Circadian Fasting",
          "NSDR",
          "Cyclic Sighing",
          "Box Breathing",
          "Red Light 660nm",
          "Dead Hangs",
          "Farmer's Carry",
          "Single-Leg Balance",
          "65°F Sleep Room",
          "Post-Meal Walk",
        ],
      },
      {
        durationSec: 62,
        reverse: true,
        items: [
          "High-Polyphenol EVOO",
          "Creatine",
          "Sulforaphane",
          "Omega-3 EPA/DHA",
          "Mg L-Threonate",
          "Glycine",
          "L-Theanine",
          "Vitamin D3 + K2",
          "Berberine",
          "Electrolytes",
          "AI Meal Scan",
          "Peptide Dosing",
          "Blueprint",
          "Outlive 3.0",
          "Huberman",
          "FoundMyFitness",
        ],
      },
    ],
  },
  {
    id: "outputs",
    eyebrow: "BIOLOGY & OUTCOMES",
    eyebrowAccent: "TRACKED OVER TIME",
    eyebrowMeta: "N-OF-1 ATTRIBUTION",
    variant: "outlined",
    rows: [
      {
        durationSec: 60,
        items: [
          "DunedinPACE",
          "Physiological Age",
          "PhenoAge",
          "ApoB",
          "hs-CRP",
          "Fasting Insulin",
          "HbA1c",
          "VO₂ Max",
          "HRV",
          "Deep Sleep",
          "Omega-3 Index",
          "Ferritin",
          "Grip Strength",
          "Bone Density",
          "Autophagy",
          "Ketosis",
        ],
      },
      {
        durationSec: 54,
        reverse: true,
        items: [
          "Heart Health",
          "Brain Longevity",
          "Metabolic Health",
          "Cancer Defense",
          "Hormone Balance",
          "Chronic Inflammation",
          "Cellular Longevity",
          "Readiness",
          "Morning Alertness",
          "Mental Clarity",
          "Sleep Restoration",
          "Vagal Tone",
          "144-Emotion Map",
          "Core Temperature",
          "Reaction Time",
        ],
      },
    ],
  },
];

export interface ProtocolScopeMarqueeProps {
  theme: ShowcaseTheme;
}

/**
 * Quiet, typographic dual-band pill marquee illustrating LEVL's closed loop:
 * Band 1 (tinted): Protocols & modalities executed daily.
 * Band 2 (outlined): Biology, biomarkers & outcomes tracked over time.
 *
 * Interaction & accessibility:
 * - Opt-in animation via `@media (prefers-reduced-motion: no-preference)`.
 * - Hovering anywhere over the section or clicking the section pauses/resumes scrolling
 *   (no visible pause button chrome).
 * - Duplicate seamless-loop track marked `aria-hidden="true"`.
 * - Non-clickable ambient pills so users never chase moving targets.
 */
export function ProtocolScopeMarquee({ theme }: ProtocolScopeMarqueeProps) {
  const [isPaused, setIsPaused] = useState(false);
  const isDark = theme === "dark";

  const togglePaused = () => setIsPaused((prev) => !prev);

  return (
    <section
      id="closed-loop-scope"
      aria-label="What LEVL runs daily and tracks over time. Hover or click to pause."
      data-paused={isPaused ? "true" : "false"}
      onClick={togglePaused}
      onKeyDown={(e) => {
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          togglePaused();
        }
      }}
      tabIndex={0}
      title={isPaused ? "Click to resume scrolling" : "Hover or click to pause"}
      className="levl-marquee-root relative py-14 sm:py-16 border-y overflow-x-clip transition-colors duration-500 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-sky-400"
      style={{
        backgroundColor: isDark
          ? "rgba(9, 13, 25, 0.72)"
          : "rgba(238, 243, 249, 0.72)",
        borderColor: isDark
          ? "rgba(255, 255, 255, 0.06)"
          : "rgba(15, 23, 42, 0.07)",
      }}
    >
      <div className="space-y-9 sm:space-y-11">
        {CLOSED_LOOP_BANDS.map((band) => {
          const isTinted = band.variant === "tinted";
          const pillStyle: React.CSSProperties = isTinted
            ? {
                backgroundColor: isDark
                  ? "rgba(16, 185, 129, 0.13)"
                  : "rgba(209, 238, 236, 0.92)",
                borderColor: isDark
                  ? "rgba(52, 211, 153, 0.20)"
                  : "rgba(13, 148, 136, 0.14)",
                color: isDark ? "#D1FAE5" : "#0F3D3E",
              }
            : {
                backgroundColor: isDark
                  ? "rgba(11, 14, 23, 0.92)"
                  : "rgba(255, 255, 255, 0.96)",
                borderColor: isDark
                  ? "rgba(255, 255, 255, 0.11)"
                  : "rgba(15, 23, 42, 0.10)",
                color: isDark ? "#E2E8F0" : "#1E293B",
                boxShadow: isDark
                  ? "none"
                  : "0 1px 2px rgba(15, 23, 42, 0.04)",
              };

          return (
            <div key={band.id} className="space-y-3.5">
              {/* Aligned Eyebrow Row */}
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-x-1.5 sm:gap-x-2 gap-y-0.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.11em] sm:tracking-[0.14em] min-w-0">
                  <span
                    aria-hidden="true"
                    className={`w-2 h-2 rounded-full shrink-0 ${
                      isTinted ? "" : "border-[1.5px]"
                    }`}
                    style={
                      isTinted
                        ? {
                            backgroundColor: isDark ? "#34D399" : "#0D9488",
                          }
                        : {
                            borderColor: isDark ? "#38BDF8" : "#0284C7",
                            backgroundColor: "transparent",
                          }
                    }
                  />
                  <span
                    className="font-bold"
                    style={{
                      color: isTinted
                        ? isDark
                          ? "#6EE7B7"
                          : "#0F766E"
                        : isDark
                        ? "#7DD3FC"
                        : "#0369A1",
                    }}
                  >
                    {band.eyebrow}
                  </span>
                  <span
                    aria-hidden="true"
                    style={{
                      color: isDark
                        ? "rgba(148,163,184,0.45)"
                        : "rgba(71,85,105,0.45)",
                    }}
                  >
                    ·
                  </span>
                  <span
                    className="font-semibold"
                    style={{
                      color: isTinted
                        ? isDark
                          ? "#6EE7B7"
                          : "#0F766E"
                        : isDark
                        ? "#7DD3FC"
                        : "#0369A1",
                    }}
                  >
                    {band.eyebrowAccent}
                  </span>
                  <span
                    className="hidden sm:inline font-medium tracking-[0.12em] pl-1"
                    style={{
                      color: isDark ? "#64748B" : "#64748B",
                    }}
                  >
                    {band.eyebrowMeta}
                  </span>
                </div>
              </div>

              {/* Dual Scrolling Rows */}
              <div className="space-y-2.5 sm:space-y-3 max-w-[1440px] mx-auto motion-reduce:max-w-7xl motion-reduce:px-4 motion-reduce:sm:px-6 motion-reduce:lg:px-8">
                {band.rows.map((row, rowIdx) => (
                  <div
                    key={`${band.id}-row-${rowIdx}`}
                    className="levl-marquee-viewport"
                  >
                    <div
                      className={`levl-marquee-track ${
                        row.reverse ? "levl-marquee-track--reverse" : ""
                      }`}
                      style={
                        {
                          "--marquee-duration": `${row.durationSec}s`,
                        } as React.CSSProperties
                      }
                    >
                      <ul
                        className="levl-marquee-group--primary flex items-center gap-2.5 sm:gap-3 py-0 pl-0 pr-2.5 sm:pr-3 list-none m-0"
                        aria-label={`${band.eyebrow.toLowerCase()} row ${
                          rowIdx + 1
                        }`}
                      >
                        {row.items.map((label) => (
                          <li
                            key={label}
                            className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-full border text-xs sm:text-sm font-medium whitespace-nowrap select-none tracking-[-0.005em]"
                            style={pillStyle}
                          >
                            {label}
                          </li>
                        ))}
                      </ul>
                      <ul
                        aria-hidden="true"
                        className="levl-marquee-group--clone flex items-center gap-2.5 sm:gap-3 py-0 pl-0 pr-2.5 sm:pr-3 list-none m-0"
                      >
                        {row.items.map((label) => (
                          <li
                            key={`clone-${label}`}
                            className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-full border text-xs sm:text-sm font-medium whitespace-nowrap select-none tracking-[-0.005em]"
                            style={pillStyle}
                          >
                            {label}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
