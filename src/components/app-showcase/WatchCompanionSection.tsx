"use client";

import React, { useState } from "react";
import { Watch, Activity, WifiOff, LayoutGrid } from "lucide-react";
import {
  SHOWCASE_CACHE_BUST,
  type ShowcaseTheme,
  type CopyMode,
} from "./IPhoneShowcaseFrame";
import { WatchVideoFrame } from "./WatchVideoFrame";

interface WatchScreenSpec {
  id: string;
  label: string;
  platform: "Apple Watch · watchOS" | "Wear OS · Round";
  src: string;
  width: number;
  height: number;
  shape: "rect" | "round";
  accent: string;
  glow: string;
  metricPill: string;
  headline: string;
  descriptionPlain: string;
  descriptionScience: string;
  highlights: string[];
  hasLiveVideo?: boolean;
}

const WATCH_SCREENS: WatchScreenSpec[] = [
  {
    id: "readiness",
    label: "Readiness",
    platform: "Apple Watch · watchOS",
    src: `/images/app-showcase/watch-readiness.png?v=${SHOWCASE_CACHE_BUST}`,
    width: 900,
    height: 1040,
    shape: "rect",
    accent: "#FBBF24",
    glow: "rgba(251, 146, 60, 0.24)",
    metricPill: "54 Recover · 5h 18m · 42 ms HRV",
    headline: "Morning readiness before you pick up your phone.",
    descriptionPlain:
      "Glance at last night's sleep, resting heart rate, and recovery right on your wrist. When sleep runs short, LEVL eases up your day on your phone automatically.",
    descriptionScience:
      "Glance at overnight sleep staging, resting heart rate, and SDNN HRV directly on your wrist. When autonomic recovery dips, LEVL triggers Poor Sleep Triage on your phone automatically.",
    highlights: [
      "Deep / REM / Core sleep bar",
      "RHR & HRV (SDNN) delta",
      "Triggers auto sleep triage",
    ],
  },
  {
    id: "cold-plunge",
    label: "Cold Plunge",
    platform: "Wear OS · Round",
    src: `/images/app-showcase/watch-cold-plunge.png?v=${SHOWCASE_CACHE_BUST}`,
    width: 900,
    height: 900,
    shape: "round",
    accent: "#38BDF8",
    glow: "rgba(56, 189, 248, 0.26)",
    metricPill: "50°F · Shock Gate Passed · 84 BPM",
    headline: "Eyes on your breath. Cold shock gate on your wrist.",
    descriptionPlain:
      "A bright, clutter-free ring made for wet hands and cold water. A white dot marks the first 60-second shock hurdle alongside your heart rate—tap the checkmark when you step out.",
    descriptionScience:
      "Full-bleed Luminous Minimalism OLED ring built for wet hands. A crisp white tick marks the 60-second cold-shock gate alongside live HR and cumulative Søberg weekly credit.",
    highlights: [
      "60s cold shock gate marker",
      "Live HR & Søberg weekly credit",
      "One-tap completion & pause",
    ],
  },
  {
    id: "breathwork",
    label: "Breathwork",
    platform: "Apple Watch · watchOS",
    src: `/images/app-showcase/watch-breathwork.png?v=${SHOWCASE_CACHE_BUST}`,
    width: 900,
    height: 900,
    shape: "round",
    accent: "#FBBF24",
    glow: "rgba(251, 191, 36, 0.28)",
    metricPill: "4-7-8 Sleep · 4s In · 7s Hold · 8s Out",
    headline: "Eyes-closed haptic pacing on a warm nocturnal OLED canvas.",
    descriptionPlain:
      "Gentle wrist taps guide you through 4-7-8 sleep breathing (or Cyclic Sighing) in bed or between meetings—no harsh blue light, watching your live heart rate settle in real time.",
    descriptionScience:
      "Circadian-safe honey-amber to dusk-plum Silk Lotus with 7 melting lunar pearls for 4-7-8 parasympathetic downshift (plus Cyclic Sighing). Distinct inhale, hold, and exhale haptics track live RSA HR drop.",
    highlights: [
      "Zero harsh blue light at night",
      "7 melting lunar hold pearls",
      "Inhale / hold / exhale haptics",
    ],
    hasLiveVideo: true,
  },
  {
    id: "sauna",
    label: "Finnish Sauna",
    platform: "Apple Watch · watchOS",
    src: `/images/app-showcase/watch-sauna.png?v=${SHOWCASE_CACHE_BUST}`,
    width: 900,
    height: 1040,
    shape: "rect",
    accent: "#FB923C",
    glow: "rgba(249, 115, 22, 0.28)",
    metricPill: "180°F · Core 100.8°F · 124 BPM",
    headline: "Track your sauna session without bringing a phone.",
    descriptionPlain:
      "Leave your phone outside the 180°F heat. Watch your ring climb toward the white cellular-repair marker with live heart rate—it saves offline and syncs the moment you reconnect.",
    descriptionScience:
      "Leave your phone outside the 180°F cabin. Watch your ember ring climb toward the white heat-shock protein (HSP-70) threshold with estimated core temp and live HR, syncing via offline outbox.",
    highlights: [
      "Cabin & estimated core temp",
      "White HSP-70 threshold pip",
      "Offline outbox auto-sync",
    ],
  },
  {
    id: "zone2",
    label: "Zone 2 HR",
    platform: "Apple Watch · watchOS",
    src: `/images/app-showcase/watch-zone2.png?v=${SHOWCASE_CACHE_BUST}`,
    width: 900,
    height: 1040,
    shape: "rect",
    accent: "#10B981",
    glow: "rgba(16, 185, 129, 0.26)",
    metricPill: "In Zone · 134 BPM · Haptic Drift Guard",
    headline: "Stay locked inside your easy fat-burning zone.",
    descriptionPlain:
      "A 5-zone color bar keeps you comfortably in Zone 2 (128–142 BPM) instead of drifting too hard—nudging your wrist softly if your pace creeps up.",
    descriptionScience:
      "A 5-zone color bar with a glowing pearl marker keeps you squarely in your FatMax aerobic corridor (128–142 BPM) instead of drifting into Zone 3—nudging your wrist via haptic drift guard.",
    highlights: [
      "5-zone live pearl indicator",
      "Haptic drift guard alert",
      "Mirrored phone session sync",
    ],
  },
];

const PLATFORM_CAPABILITIES = [
  {
    icon: Watch,
    label: "Native watchOS & Wear OS",
    detail: "Square Apple Watch & round Wear OS layouts",
  },
  {
    icon: Activity,
    label: "HealthKit & Health Connect",
    detail: "Live HR, HRV, sleep stages & VO₂ max sync",
  },
  {
    icon: WifiOff,
    label: "Offline Outbox Queue",
    detail: "Complete sessions phone-free; syncs on return",
  },
  {
    icon: LayoutGrid,
    label: "Widgets, Complications & Tiles",
    detail: "Quick-launch applets & 144-emotion check-ins",
  },
];

export interface WatchCompanionSectionProps {
  theme: ShowcaseTheme;
  copyMode?: CopyMode;
}

export function WatchCompanionSection({
  theme,
  copyMode = "plain",
}: WatchCompanionSectionProps) {
  const [activeId, setActiveId] = useState<string>("breathwork");
  const [breathVariant, setBreathVariant] = useState<"478" | "cyclic">("478");
  const isDark = theme === "dark";
  const isScience = copyMode === "science";
  const active =
    WATCH_SCREENS.find((w) => w.id === activeId) || WATCH_SCREENS[2];
  const showLive478Watch =
    activeId === "breathwork" && breathVariant === "478";

  const cardBg = isDark
    ? "rgba(11, 14, 23, 0.84)"
    : "rgba(255, 255, 255, 0.92)";
  const cardBorder = isDark
    ? "rgba(255, 255, 255, 0.08)"
    : "rgba(15, 23, 42, 0.08)";
  const textSecondary = isDark ? "#B4B5B8" : "#475569";

  return (
    <section
      id="watch-companion"
      className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-28"
    >
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
        <span
          className="text-xs font-mono uppercase tracking-[0.16em] font-bold block mb-2.5"
          style={{ color: isDark ? "#38BDF8" : "#0284C7" }}
        >
          APPLE WATCH (watchOS) &amp; WEAR OS · WRIST COMPANION
        </span>
        <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.12] mb-3.5">
          The Science Lives on Your Phone.
          <span
            className="bg-clip-text text-transparent block mt-0.5"
            style={{
              backgroundImage: isDark
                ? "linear-gradient(135deg, #FB923C 0%, #38BDF8 50%, #34D399 100%)"
                : "linear-gradient(135deg, #EA580C 0%, #0284C7 50%, #0D9488 100%)",
            }}
          >
            The Moment Lives on Your Wrist.
          </span>
        </h2>
        <p
          className="text-sm sm:text-base leading-relaxed"
          style={{ color: textSecondary }}
        >
          Run sauna, cold plunge, Zone 2, and eyes-closed breathwork with your
          phone tucked away—powered by our new Luminous Minimalism OLED watch
          applets, haptic pacing, and automatic HealthKit / Health Connect sync.
        </p>
      </div>

      {/* Interactive 5-Watch Selector Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-8 sm:mb-10">
        {WATCH_SCREENS.map((w) => {
          const isSelected = w.id === activeId;
          return (
            <button
              key={w.id}
              type="button"
              onClick={() => setActiveId(w.id)}
              aria-pressed={isSelected}
              className="px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer inline-flex items-center gap-2"
              style={{
                backgroundColor: isSelected
                  ? isDark
                    ? "rgba(255, 255, 255, 0.10)"
                    : "#0F172A"
                  : cardBg,
                borderColor: isSelected ? w.accent : cardBorder,
                color: isSelected
                  ? "#FFFFFF"
                  : isDark
                  ? "#CBD5E1"
                  : "#334155",
                boxShadow: isSelected ? `0 0 20px -4px ${w.glow}` : "none",
              }}
            >
              <span
                aria-hidden="true"
                className={`w-2 h-2 shrink-0 ${
                  w.shape === "round" ? "rounded-full" : "rounded-[3px]"
                }`}
                style={{ backgroundColor: w.accent }}
              />
              <span>{w.label}</span>
              <span className="hidden sm:inline text-[10px] font-mono opacity-65">
                {w.hasLiveVideo
                  ? "Live"
                  : w.shape === "round"
                  ? "Wear OS"
                  : "watchOS"}
              </span>
            </button>
          );
        })}
      </div>

      {/* Desktop 5-Watch Alternating Gallery (Apple Watch + Round Wear OS) */}
      <div className="hidden lg:flex items-center justify-center gap-3 xl:gap-5 relative py-4 mb-10">
        {/* Subtle ambient radial glow tied to the focused watch */}
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[260px] rounded-full blur-[90px] pointer-events-none transition-all duration-500"
          style={{
            background: `radial-gradient(circle, ${active.glow} 0%, transparent 72%)`,
            opacity: isDark ? 0.85 : 0.45,
          }}
        />
        {WATCH_SCREENS.map((w) => {
          const isSelected = w.id === activeId;
          const isLiveSlot = w.id === "breathwork" && showLive478Watch;
          const baseWidth =
            isLiveSlot
              ? "w-[222px] xl:w-[242px] py-2"
              : w.shape === "round"
              ? isSelected
                ? "w-[238px] xl:w-[258px]"
                : "w-[178px] xl:w-[196px]"
              : isSelected
              ? "w-[228px] xl:w-[248px]"
              : "w-[172px] xl:w-[188px]";
          return (
            <button
              key={w.id}
              type="button"
              onClick={() => setActiveId(w.id)}
              aria-label={`Inspect ${w.label} on ${w.platform}`}
              className={`relative z-10 flex flex-col items-center cursor-pointer transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400 rounded-3xl ${
                isSelected
                  ? "-translate-y-2 opacity-100"
                  : isDark
                  ? "opacity-75 hover:opacity-100 hover:-translate-y-1"
                  : "opacity-90 hover:opacity-100 hover:-translate-y-1"
              }`}
            >
              <div className={`${baseWidth} transition-all duration-300`}>
                {isLiveSlot ? (
                  <WatchVideoFrame
                    videoSrc={`/videos/app-showcase/watch-breathwork-478.mp4?v=${SHOWCASE_CACHE_BUST}`}
                    posterSrc={`/images/app-showcase/watch-breathwork-478-poster.png?v=${SHOWCASE_CACHE_BUST}`}
                    alt="LEVL: OutPace Aging — 4-7-8 Deep Sleep Silk Lotus on Apple Watch"
                    theme={theme}
                    glow="rgba(251, 191, 36, 0.30)"
                    className="w-full"
                  />
                ) : (
                  <img
                    src={w.src}
                    alt={`LEVL: OutPace Aging — ${w.label} (${w.platform})`}
                    width={w.width}
                    height={w.height}
                    loading="lazy"
                    className="block w-full h-auto select-none pointer-events-none"
                    style={{
                      filter: isSelected
                        ? isDark
                          ? `drop-shadow(0 18px 34px rgba(0,0,0,0.62)) drop-shadow(0 0 24px ${w.glow})`
                          : `drop-shadow(0 18px 30px rgba(15,23,42,0.28)) drop-shadow(0 0 18px ${w.glow})`
                        : isDark
                        ? "drop-shadow(0 14px 24px rgba(0,0,0,0.52))"
                        : "drop-shadow(0 12px 22px rgba(15,23,42,0.20))",
                    }}
                  />
                )}
              </div>
              <span
                className="mt-1.5 text-[11px] font-mono font-semibold tracking-wide transition-colors"
                style={{
                  color: isSelected
                    ? w.accent
                    : isDark
                    ? "#94A3B8"
                    : "#64748B",
                }}
              >
                {isLiveSlot ? "4-7-8 Sleep · Live" : w.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Mobile / Tablet Active Watch Stage */}
      <div className="flex lg:hidden justify-center relative py-2 mb-7">
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[220px] rounded-full blur-[70px] pointer-events-none"
          style={{
            background: `radial-gradient(circle, ${active.glow} 0%, transparent 72%)`,
            opacity: isDark ? 0.8 : 0.45,
          }}
        />
        <div
          className={`relative z-10 ${
            showLive478Watch
              ? "w-[220px] sm:w-[246px]"
              : active.shape === "round"
              ? "w-[260px] sm:w-[290px]"
              : "w-[245px] sm:w-[275px]"
          }`}
        >
          {showLive478Watch ? (
            <WatchVideoFrame
              videoSrc={`/videos/app-showcase/watch-breathwork-478.mp4?v=${SHOWCASE_CACHE_BUST}`}
              posterSrc={`/images/app-showcase/watch-breathwork-478-poster.png?v=${SHOWCASE_CACHE_BUST}`}
              alt="LEVL: OutPace Aging — 4-7-8 Deep Sleep Silk Lotus on Apple Watch"
              theme={theme}
              glow="rgba(251, 191, 36, 0.30)"
              className="w-full"
            />
          ) : (
            <img
              key={active.src}
              src={active.src}
              alt={`LEVL: OutPace Aging — ${active.label} (${active.platform})`}
              width={active.width}
              height={active.height}
              loading="lazy"
              className="block w-full h-auto select-none"
              style={{
                filter: isDark
                  ? `drop-shadow(0 16px 30px rgba(0,0,0,0.6)) drop-shadow(0 0 20px ${active.glow})`
                  : `drop-shadow(0 16px 26px rgba(15,23,42,0.24))`,
              }}
            />
          )}
        </div>
      </div>

      {/* Focused Watch Detail Bar */}
      <div
        className="max-w-4xl mx-auto rounded-3xl border backdrop-blur-xl p-5 sm:p-6 mb-8 transition-all duration-300"
        style={{
          backgroundColor: cardBg,
          borderColor: isDark
            ? "rgba(255, 255, 255, 0.10)"
            : "rgba(15, 23, 42, 0.09)",
        }}
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
              <span
                className="px-2.5 py-0.5 rounded-full font-bold border"
                style={{
                  borderColor: `${active.accent}55`,
                  backgroundColor: `${active.accent}18`,
                  color: active.accent,
                }}
              >
                {activeId === "breathwork"
                  ? breathVariant === "478"
                    ? "Apple Watch · watchOS · Live"
                    : "Wear OS · Round"
                  : active.platform}
              </span>
              <span style={{ color: textSecondary }}>
                {activeId === "breathwork" && breathVariant === "cyclic"
                  ? "Cyclic Sighing · Long Sigh 4s · 58 BPM"
                  : active.metricPill}
              </span>
              {activeId === "breathwork" && (
                <div
                  className="inline-flex rounded-full p-0.5 border text-[10px] font-mono font-bold ml-auto"
                  style={{ borderColor: cardBorder }}
                >
                  {(
                    [
                      { id: "478", label: "4-7-8 Live" },
                      { id: "cyclic", label: "Cyclic Sigh" },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setBreathVariant(opt.id)}
                      className={`px-2 py-0.5 rounded-full cursor-pointer transition-colors ${
                        breathVariant === opt.id
                          ? "bg-amber-400 text-slate-950"
                          : "opacity-65 hover:opacity-100"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <h3 className="text-base sm:text-lg font-extrabold tracking-tight">
              {active.headline}
            </h3>
            <p
              className="text-xs sm:text-sm leading-relaxed"
              style={{ color: textSecondary }}
            >
              {isScience ? active.descriptionScience : active.descriptionPlain}
            </p>
          </div>
          <div className="flex flex-wrap md:flex-col gap-1.5 shrink-0">
            {active.highlights.map((item) => (
              <span
                key={item}
                className="text-[11px] font-mono font-semibold px-3 py-1 rounded-full border whitespace-nowrap"
                style={{
                  borderColor: cardBorder,
                  backgroundColor: isDark
                    ? "rgba(6, 9, 19, 0.6)"
                    : "rgba(248, 249, 247, 0.9)",
                  color: isDark ? "#E2E8F0" : "#1E293B",
                }}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 4-Item Native Wrist Capability Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 max-w-5xl mx-auto">
        {PLATFORM_CAPABILITIES.map(({ icon: Icon, label, detail }) => (
          <div
            key={label}
            className="rounded-2xl border p-3.5 sm:p-4 flex items-start gap-3"
            style={{
              backgroundColor: cardBg,
              borderColor: cardBorder,
            }}
          >
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border"
              style={{
                backgroundColor: isDark
                  ? "rgba(56, 189, 248, 0.10)"
                  : "rgba(2, 132, 199, 0.08)",
                borderColor: isDark
                  ? "rgba(56, 189, 248, 0.25)"
                  : "rgba(2, 132, 199, 0.20)",
              }}
            >
              <Icon
                className="w-4 h-4"
                style={{ color: isDark ? "#38BDF8" : "#0284C7" }}
                aria-hidden="true"
              />
            </div>
            <div className="min-w-0">
              <div className="text-xs sm:text-[13px] font-bold leading-snug">
                {label}
              </div>
              <div
                className="text-[11px] leading-snug mt-0.5"
                style={{ color: textSecondary }}
              >
                {detail}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
