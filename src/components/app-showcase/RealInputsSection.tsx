"use client";

import React, { useState } from "react";
import {
  Camera,
  FlaskConical,
  Watch,
  ArrowRight,
  Timer,
  Wind,
  Flame,
  Utensils,
  FileSpreadsheet,
  Sparkles,
} from "lucide-react";
import {
  SHOWCASE_CACHE_BUST,
  type ShowcaseTheme,
} from "./IPhoneShowcaseFrame";
import type { CopyMode } from "./LoopingShowcaseVideo";
import { GlossaryTerm } from "./GlossaryTerm";

export interface RealInputsSectionProps {
  theme: ShowcaseTheme;
  copyMode: CopyMode;
}

const REPLACED_APPS = [
  { icon: Timer, label: "Fasting Timer", sub: "16:8 & window tracker" },
  { icon: Wind, label: "Breathwork App", sub: "Guided sigh & 4-7-8" },
  { icon: Flame, label: "Sauna & Plunge", sub: "Separate thermal timers" },
  { icon: Utensils, label: "AI Macro Scanner", sub: "Plate photo & barcode" },
  { icon: FileSpreadsheet, label: "Lab & Habit Sheet", sub: "Bloodwork & checklists" },
];

export function RealInputsSection({
  theme,
  copyMode,
}: RealInputsSectionProps) {
  const [nutritionView, setNutritionView] = useState<"scan" | "macros">("scan");
  const [wearableView, setWearableView] = useState<"watch" | "clocks">("watch");
  const isDark = theme === "dark";
  const isScience = copyMode === "science";

  const cardBg = isDark
    ? "rgba(11, 14, 23, 0.86)"
    : "rgba(255, 255, 255, 0.94)";
  const cardBorder = isDark
    ? "rgba(255, 255, 255, 0.08)"
    : "rgba(15, 23, 42, 0.08)";
  const textSecondary = isDark ? "#B4B5B8" : "#475569";
  const accentEmerald = isDark ? "#10B981" : "#0D9488";
  const accentCyan = isDark ? "#38BDF8" : "#0284C7";

  return (
    <section
      id="real-inputs"
      className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-28"
    >
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
        <span
          className="text-xs font-mono uppercase tracking-[0.16em] font-bold block mb-2.5"
          style={{ color: accentEmerald }}
        >
          NUTRITION 2.0 · BLOODWORK · WEARABLES
        </span>
        <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.12] mb-3.5">
          Close the Loop with{" "}
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage: isDark
                ? "linear-gradient(135deg, #34D399 0%, #38BDF8 60%, #A78BFA 100%)"
                : "linear-gradient(135deg, #0D9488 0%, #0284C7 60%, #6D28D9 100%)",
            }}
          >
            Real Inputs.
          </span>
        </h2>
        <p
          className="text-sm sm:text-base leading-relaxed"
          style={{ color: textSecondary }}
        >
          {isScience
            ? "Most apps leave meals, serum biomarkers, and wearable telemetry trapped in separate silos. LEVL ingests all three to recalibrate your protocol, dosing, and 28-day aging trajectory."
            : "Snap a plate of food, upload a blood test, and pair the watch you already wear. Every input feeds one calm daily plan—so you stop guessing or logging the same life in five places."}
        </p>
      </div>

      {/* 3-Column Bento Triptych */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">
        {/* Card 1: 1-Photo Meal Scan (Nutrition 2.0) */}
        <article
          className="rounded-3xl border backdrop-blur-xl p-5 sm:p-6 flex flex-col justify-between overflow-hidden"
          style={{ backgroundColor: cardBg, borderColor: cardBorder }}
        >
          <div className="space-y-2.5 mb-5">
            <div className="flex items-center justify-between gap-2">
              <span
                className="inline-flex items-center gap-1.5 text-[10.5px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border"
                style={{
                  borderColor: "rgba(16, 185, 129, 0.35)",
                  backgroundColor: "rgba(16, 185, 129, 0.12)",
                  color: accentEmerald,
                }}
              >
                <Camera className="w-3 h-3" aria-hidden="true" />
                Nutrition 2.0
              </span>
              <div
                className="inline-flex rounded-full p-0.5 border text-[10px] font-mono font-bold"
                style={{ borderColor: cardBorder }}
              >
                {(
                  [
                    { id: "scan", label: "Plate Scan" },
                    { id: "macros", label: "29 Nutrients" },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setNutritionView(t.id)}
                    className={`px-2 py-0.5 rounded-full cursor-pointer transition-colors ${
                      nutritionView === t.id
                        ? "bg-emerald-500 text-slate-950"
                        : "opacity-65 hover:opacity-100"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <h3 className="text-lg sm:text-xl font-extrabold tracking-tight">
              1-Photo Meal Scan
            </h3>
            <p
              className="text-xs sm:text-sm leading-relaxed"
              style={{ color: textSecondary }}
            >
              {isScience
                ? "AI plate vision, barcode lookup, and label OCR resolve macros, fiber, plant diversity, and 29 micronutrients—automatically anchoring your circadian fasting clock."
                : "Take a quick photo, scan a barcode, or type a meal. LEVL breaks down calories, protein, fiber, and 29 nutrients—and syncs directly with your fasting window."}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10.5px] font-mono font-semibold">
              <span
                className={`px-2 py-0.5 rounded-full border ${
                  isDark
                    ? "bg-emerald-500/12 text-emerald-300 border-emerald-500/25"
                    : "bg-emerald-50 text-emerald-800 border-emerald-600/20"
                }`}
              >
                Photo · Barcode · Label OCR
              </span>
              <span
                className={`px-2 py-0.5 rounded-full border ${
                  isDark
                    ? "bg-sky-500/12 text-sky-300 border-sky-500/25"
                    : "bg-sky-50 text-sky-800 border-sky-600/20"
                }`}
              >
                Syncs 12:12–20:4 Fast
              </span>
            </div>
          </div>

          {/* Real Phone Preview Window */}
          <div className="mx-auto w-[238px] sm:w-[252px] h-[340px] rounded-t-[34px] border-t-[6px] border-x-[6px] border-slate-800/90 overflow-hidden bg-[#f8f9f7] shadow-2xl -mb-6">
            <img
              key={nutritionView}
              src={`/images/app-showcase/${
                nutritionView === "scan"
                  ? "input-nutrition-scan-light"
                  : "input-nutrition-macros-light"
              }.png?v=${SHOWCASE_CACHE_BUST}`}
              alt={
                nutritionView === "scan"
                  ? "LEVL Nutrition 2.0 AI Plate Scan — Wild Salmon & Avocado Bowl"
                  : "LEVL Nutrition 2.0 29-Nutrient & Macro Ring"
              }
              width={1179}
              height={2556}
              loading="lazy"
              className="block w-full h-full object-cover object-top select-none"
            />
          </div>
        </article>

        {/* Card 2: Bloodwork → Protocol */}
        <article
          className="rounded-3xl border backdrop-blur-xl p-5 sm:p-6 flex flex-col justify-between overflow-hidden"
          style={{ backgroundColor: cardBg, borderColor: cardBorder }}
        >
          <div className="space-y-2.5 mb-5">
            <div className="flex items-center justify-between gap-2">
              <span
                className="inline-flex items-center gap-1.5 text-[10.5px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border"
                style={{
                  borderColor: "rgba(167, 139, 250, 0.35)",
                  backgroundColor: "rgba(167, 139, 250, 0.12)",
                  color: isDark ? "#C4B5FD" : "#6D28D9",
                }}
              >
                <FlaskConical className="w-3 h-3" aria-hidden="true" />
                Bloodwork → Action
              </span>
              <span
                className="text-[10.5px] font-mono font-semibold"
                style={{ color: textSecondary }}
              >
                Optimal vs. Lab Normal
              </span>
            </div>

            <h3 className="text-lg sm:text-xl font-extrabold tracking-tight">
              Labs Turned Into Habits
            </h3>
            <p
              className="text-xs sm:text-sm leading-relaxed"
              style={{ color: textSecondary }}
            >
              {isScience ? (
                <>
                  Flags sub-optimal markers like{" "}
                  <GlossaryTerm termKey="apob" label="ApoB" theme={theme} />,
                  Fasting Insulin, and hs-CRP against longevity targets—mapping
                  directly to{" "}
                  <GlossaryTerm
                    termKey="mtorc1"
                    label="mTORC1"
                    theme={theme}
                  />{" "}
                  &amp;{" "}
                  <GlossaryTerm termKey="ampk" label="AMPK" theme={theme} />{" "}
                  protocol swaps.
                </>
              ) : (
                <>
                  When a lab sits in the &ldquo;normal&rdquo; range but
                  isn&rsquo;t optimal for longevity (like Fasting Insulin at 6.4
                  or elevated{" "}
                  <GlossaryTerm termKey="apob" label="ApoB" theme={theme} />
                  ), LEVL recommends exact habits to add in one tap.
                </>
              )}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10.5px] font-mono font-semibold">
              <span
                className={`px-2 py-0.5 rounded-full border ${
                  isDark
                    ? "bg-amber-500/12 text-amber-300 border-amber-500/25"
                    : "bg-amber-50 text-amber-800 border-amber-600/20"
                }`}
              >
                Insulin 6.4 → 16:8 + Zone 2
              </span>
              <span
                className={`px-2 py-0.5 rounded-full border ${
                  isDark
                    ? "bg-purple-500/12 text-purple-300 border-purple-500/25"
                    : "bg-purple-50 text-purple-800 border-purple-600/20"
                }`}
              >
                Dotted Glossary Built In
              </span>
            </div>
          </div>

          {/* Real Phone Preview Window */}
          <div className="mx-auto w-[238px] sm:w-[252px] h-[340px] rounded-t-[34px] border-t-[6px] border-x-[6px] border-slate-800/90 overflow-hidden bg-[#f8f9f7] shadow-2xl -mb-6">
            <img
              src={`/images/app-showcase/input-bloodwork-recs-light.png?v=${SHOWCASE_CACHE_BUST}`}
              alt="LEVL Bloodwork — Fasting Serum Insulin 6.4 uIU/mL with recommended protocol interventions"
              width={1179}
              height={2556}
              loading="lazy"
              className="block w-full h-full object-cover object-top select-none"
            />
          </div>
        </article>

        {/* Card 3: Wearables & Multi-Clock Age */}
        <article
          className="rounded-3xl border backdrop-blur-xl p-5 sm:p-6 flex flex-col justify-between overflow-hidden"
          style={{ backgroundColor: cardBg, borderColor: cardBorder }}
        >
          <div className="space-y-2.5 mb-5">
            <div className="flex items-center justify-between gap-2">
              <span
                className="inline-flex items-center gap-1.5 text-[10.5px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border"
                style={{
                  borderColor: "rgba(56, 189, 248, 0.35)",
                  backgroundColor: "rgba(56, 189, 248, 0.12)",
                  color: accentCyan,
                }}
              >
                <Watch className="w-3 h-3" aria-hidden="true" />
                Wearables &amp; Clocks
              </span>
              <div
                className="inline-flex rounded-full p-0.5 border text-[10px] font-mono font-bold"
                style={{ borderColor: cardBorder }}
              >
                {(
                  [
                    { id: "watch", label: "Readiness" },
                    { id: "clocks", label: "3 Bio Clocks" },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setWearableView(t.id)}
                    className={`px-2 py-0.5 rounded-full cursor-pointer transition-colors ${
                      wearableView === t.id
                        ? "bg-sky-400 text-slate-950"
                        : "opacity-65 hover:opacity-100"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <h3 className="text-lg sm:text-xl font-extrabold tracking-tight">
              HealthKit &amp; Health Connect
            </h3>
            <p
              className="text-xs sm:text-sm leading-relaxed"
              style={{ color: textSecondary }}
            >
              {isScience ? (
                <>
                  Pulls sleep staging, SDNN/RMSSD HRV, RHR, and{" "}
                  <GlossaryTerm
                    termKey="vo2max"
                    label="VO₂ max"
                    theme={theme}
                  />{" "}
                  automatically—powering Calico eLife 2025, Klemera-Doubal, and
                  Levine PhenoAge clocks.
                </>
              ) : (
                "Automatically pulls sleep stages, heart rate, and HRV from Apple Watch, Wear OS, Oura, and Whoop—so your recovery score updates before you finish brushing your teeth."
              )}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10.5px] font-mono font-semibold">
              <span
                className={`px-2 py-0.5 rounded-full border ${
                  isDark
                    ? "bg-sky-500/12 text-sky-300 border-sky-500/25"
                    : "bg-sky-50 text-sky-800 border-sky-600/20"
                }`}
              >
                Sleep · HRV · RHR · VO₂ Max
              </span>
              <span
                className={`px-2 py-0.5 rounded-full border ${
                  isDark
                    ? "bg-emerald-500/12 text-emerald-300 border-emerald-500/25"
                    : "bg-emerald-50 text-emerald-800 border-emerald-600/20"
                }`}
              >
                Zero Manual Sync
              </span>
            </div>
          </div>

          {/* Preview: Either Crisp Apple Watch Readiness or 3 Bio-Age Clocks Phone */}
          {wearableView === "watch" ? (
            <div className="flex flex-col items-center justify-center h-[340px] -mb-2">
              <img
                src={`/images/app-showcase/watch-readiness.png?v=${SHOWCASE_CACHE_BUST}`}
                alt="LEVL Apple Watch Readiness & Biometrics — 54 Recover, Sleep Score, Heart Rate, HRV"
                width={900}
                height={1040}
                loading="lazy"
                className="w-[218px] sm:w-[232px] h-auto select-none"
                style={{
                  filter: isDark
                    ? "drop-shadow(0 18px 34px rgba(0,0,0,0.65)) drop-shadow(0 0 22px rgba(251,146,60,0.22))"
                    : "drop-shadow(0 16px 26px rgba(15,23,42,0.24))",
                }}
              />
              <a
                href="#watch-companion"
                className="mt-2 text-[11px] font-mono font-semibold hover:underline inline-flex items-center gap-1"
                style={{ color: accentCyan }}
              >
                <span>Explore all 5 watch screens</span>
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          ) : (
            <div className="mx-auto w-[238px] sm:w-[252px] h-[340px] rounded-t-[34px] border-t-[6px] border-x-[6px] border-slate-800/90 overflow-hidden bg-[#f8f9f7] shadow-2xl -mb-6">
              <img
                src={`/images/app-showcase/intel-bio-age-clocks-light.png?v=${SHOWCASE_CACHE_BUST}`}
                alt="LEVL Established Biological Aging Models — Calico eLife 2025, Klemera-Doubal, Levine PhenoAge"
                width={1080}
                height={1920}
                loading="lazy"
                className="block w-full h-full object-cover object-top select-none"
              />
            </div>
          )}
        </article>
      </div>

      {/* Replace 5 Disconnected Apps Consolidation Bar */}
      <div
        className="rounded-3xl border backdrop-blur-xl p-5 sm:p-6"
        style={{
          backgroundColor: isDark
            ? "rgba(9, 13, 25, 0.88)"
            : "rgba(241, 245, 249, 0.86)",
          borderColor: cardBorder,
        }}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-1 shrink-0 lg:max-w-[230px]">
            <div
              className="text-[10.5px] font-mono font-bold uppercase tracking-[0.14em]"
              style={{ color: textSecondary }}
            >
              5 Logins · 0 Shared Context
            </div>
            <h3 className="text-base sm:text-lg font-extrabold tracking-tight leading-snug">
              Replace 5 Separate Subscriptions.
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 flex-1">
            {REPLACED_APPS.map(({ icon: Icon, label, sub }) => (
              <div
                key={label}
                className="rounded-2xl border px-3 py-2.5 flex flex-col gap-0.5"
                style={{
                  backgroundColor: isDark
                    ? "rgba(15, 23, 42, 0.6)"
                    : "rgba(255, 255, 255, 0.85)",
                  borderColor: cardBorder,
                }}
              >
                <div className="flex items-center gap-1.5 text-xs font-bold line-through decoration-rose-400/70 opacity-80">
                  <Icon
                    className="w-3.5 h-3.5 shrink-0 opacity-75"
                    aria-hidden="true"
                  />
                  <span className="truncate">{label}</span>
                </div>
                <span
                  className="text-[10.5px] leading-tight truncate"
                  style={{ color: textSecondary }}
                >
                  {sub}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <ArrowRight
              className="hidden lg:block w-5 h-5 shrink-0"
              style={{ color: accentEmerald }}
              aria-hidden="true"
            />
            <div
              className="w-full lg:w-auto rounded-2xl border px-4 py-3 flex items-center gap-3"
              style={{
                background: isDark
                  ? "linear-gradient(135deg, rgba(16,185,129,0.16), rgba(14,165,233,0.14))"
                  : "linear-gradient(135deg, rgba(209,250,229,0.9), rgba(224,242,254,0.9))",
                borderColor: "rgba(16, 185, 129, 0.42)",
              }}
            >
              <Sparkles
                className="w-5 h-5 shrink-0"
                style={{ color: accentEmerald }}
                aria-hidden="true"
              />
              <div>
                <div className="text-xs sm:text-sm font-extrabold leading-tight">
                  1 LEVL: OutPace Aging Loop
                </div>
                <div
                  className="text-[11px] leading-tight mt-0.5"
                  style={{ color: isDark ? "#CBD5E1" : "#334155" }}
                >
                  One score. One adaptive day.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
