"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Layers,
  Minus,
  Sparkles,
} from "lucide-react";
import type { CopyMode, ShowcaseTheme } from "./IPhoneShowcaseFrame";

type BudgetTier = 0 | 100 | 300;
type TimeTier = 15 | 45 | 90;
type BlueprintSource = "Core" | "Sleep" | "Nutrition";

interface BlueprintItem {
  id: string;
  name: string;
  scienceTag: string;
  plainTag: string;
  sources: BlueprintSource[];
  minutes: number; // active daily minutes (0 for passive/batched <1m oral intake)
  timeLabel: string;
  monthlyUsd: number; // estimated monthly cost above baseline groceries
  weight: number; // sums strictly to 100 across the 17-item combined stack
}

/**
 * Combines 3 Bryan Johnson Blueprint pillars (Project Blueprint Core,
 * Blueprint Sleep Architecture, and Blueprint Nutrition & Stack) with
 * shared habits deduplicated. Weights sum strictly to 100.
 */
const COMBINED_BLUEPRINT_ITEMS: BlueprintItem[] = [
  {
    id: "sleep-window",
    name: "Consistent 8h Sleep & 65°F Room",
    plainTag: "Deep repair anchor",
    scienceTag: "Slow-wave & glymphatic clearance",
    sources: ["Sleep", "Core"],
    minutes: 0,
    timeLabel: "Passive",
    monthlyUsd: 0,
    weight: 15,
  },
  {
    id: "morning-sun",
    name: "Morning Outdoor Sunlight",
    plainTag: "Sets body clock & mood",
    scienceTag: "ipRGC → SCN phase lock",
    sources: ["Core", "Sleep"],
    minutes: 10,
    timeLabel: "10m",
    monthlyUsd: 0,
    weight: 10,
  },
  {
    id: "meal-cutoff",
    name: "3h Pre-Bed Meal Cutoff",
    plainTag: "Better overnight recovery",
    scienceTag: "Lowers sleeping RHR / preserves HRV",
    sources: ["Sleep", "Nutrition"],
    minutes: 0,
    timeLabel: "Passive",
    monthlyUsd: 0,
    weight: 8,
  },
  {
    id: "caffeine-delay",
    name: "90m Caffeine Delay & Cutoff",
    plainTag: "No 2 PM energy crash",
    scienceTag: "Adenosine clearance window",
    sources: ["Sleep"],
    minutes: 0,
    timeLabel: "Passive",
    monthlyUsd: 0,
    weight: 5,
  },
  {
    id: "dim-lights",
    name: "Dim Overhead Lights Pre-Bed",
    plainTag: "Natural sleepiness",
    scienceTag: "Protects melatonin onset (DLMO)",
    sources: ["Sleep"],
    minutes: 0,
    timeLabel: "Passive",
    monthlyUsd: 0,
    weight: 5,
  },
  {
    id: "wind-down-breath",
    name: "4-7-8 Evening Wind-Down",
    plainTag: "Calms racing thoughts",
    scienceTag: "Parasympathetic downshift",
    sources: ["Sleep"],
    minutes: 5,
    timeLabel: "5m",
    monthlyUsd: 0,
    weight: 5,
  },
  {
    id: "zone2-strength",
    name: "Zone 2 & Strength Base",
    plainTag: "Heart, muscle & stamina",
    scienceTag: "Mitochondria & axial loading",
    sources: ["Core"],
    minutes: 30,
    timeLabel: "30m",
    monthlyUsd: 0,
    weight: 16,
  },
  {
    id: "evoo",
    name: "High-Polyphenol EVOO (30mL)",
    plainTag: "Heart & inflammation staple",
    scienceTag: ">500 mg/kg polyphenols · eNOS",
    sources: ["Core", "Nutrition"],
    minutes: 0,
    timeLabel: "<1m",
    monthlyUsd: 28,
    weight: 5,
  },
  {
    id: "creatine",
    name: "Creatine Monohydrate (5g)",
    plainTag: "Brain & muscle energy",
    scienceTag: "Phosphocreatine ATP buffer",
    sources: ["Core", "Nutrition"],
    minutes: 0,
    timeLabel: "<1m",
    monthlyUsd: 10,
    weight: 4,
  },
  {
    id: "omega-d3",
    name: "Omega-3 EPA/DHA + D3/K2",
    plainTag: "Foundational lipids & bone",
    scienceTag: "Omega-3 index >8%",
    sources: ["Nutrition"],
    minutes: 0,
    timeLabel: "<1m",
    monthlyUsd: 26,
    weight: 3,
  },
  {
    id: "mag-glycine",
    name: "Magnesium + 3g Glycine",
    plainTag: "Calmer sleep architecture",
    scienceTag: "NMDA & thermal sleep onset",
    sources: ["Sleep"],
    minutes: 0,
    timeLabel: "<1m",
    monthlyUsd: 24,
    weight: 2,
  },
  {
    id: "hiit-mobility",
    name: "4×4 HIIT & Mobility Add-On",
    plainTag: "Full 60m Blueprint workout",
    scienceTag: "VO₂ max & tendon remodeling",
    sources: ["Core"],
    minutes: 25,
    timeLabel: "+25m",
    monthlyUsd: 0,
    weight: 6,
  },
  {
    id: "post-meal-walk",
    name: "Post-Meal Walk",
    plainTag: "Steadies blood sugar",
    scienceTag: "Non-insulin GLUT4 uptake",
    sources: ["Nutrition"],
    minutes: 10,
    timeLabel: "10m",
    monthlyUsd: 0,
    weight: 4,
  },
  {
    id: "super-veggie",
    name: "Super Veggie & Nutty Pudding",
    plainTag: "Daily high-fiber meals",
    scienceTag: "Sulforaphane · 45g+ fiber · NRF2",
    sources: ["Nutrition"],
    minutes: 15,
    timeLabel: "15m",
    monthlyUsd: 120,
    weight: 4,
  },
  {
    id: "sauna-cold",
    name: "Sauna & Cold Plunge",
    plainTag: "Heat & cold recovery",
    scienceTag: "HSP-70 & norepinephrine",
    sources: ["Core"],
    minutes: 20,
    timeLabel: "20m",
    monthlyUsd: 90,
    weight: 4,
  },
  {
    id: "red-light",
    name: "Red Light Panel (660/850nm)",
    plainTag: "Skin & joint light session",
    scienceTag: "Complex IV photobiomodulation",
    sources: ["Core"],
    minutes: 10,
    timeLabel: "10m",
    monthlyUsd: 45,
    weight: 2,
  },
  {
    id: "extended-pills",
    name: "Extended 30+ Pill Stack",
    plainTag: "NAD+, taurine, cocoa, collagen…",
    scienceTag: "NMN/NR, spermidine, urolithin A",
    sources: ["Nutrition"],
    minutes: 0,
    timeLabel: "<1m",
    monthlyUsd: 195,
    weight: 2,
  },
];

const BUDGET_OPTIONS: { value: BudgetTier; label: string }[] = [
  { value: 0, label: "$0 / mo" },
  { value: 100, label: "$100 / mo" },
  { value: 300, label: "$300+ / mo" },
];

const TIME_OPTIONS: { value: TimeTier; label: string }[] = [
  { value: 15, label: "15m / day" },
  { value: 45, label: "45m / day" },
  { value: 90, label: "90m+ / day" },
];

const SOURCE_BADGES: { id: BlueprintSource; label: string }[] = [
  { id: "Core", label: "Blueprint Core" },
  { id: "Sleep", label: "Blueprint Sleep" },
  { id: "Nutrition", label: "Blueprint Nutrition & Stack" },
];

export interface BlueprintBudgetTimeSlicerProps {
  theme: ShowcaseTheme;
  copyMode: CopyMode;
}

const MOBILE_PREVIEW_COUNT = 4;

export function BlueprintBudgetTimeSlicer({
  theme,
  copyMode,
}: BlueprintBudgetTimeSlicerProps) {
  const [budget, setBudget] = useState<BudgetTier>(0);
  const [time, setTime] = useState<TimeTier>(45);
  const [mobileTab, setMobileTab] = useState<"kept" | "trimmed">("kept");
  const [mobileExpanded, setMobileExpanded] = useState<boolean>(false);
  const isDark = theme === "dark";
  const isScience = copyMode === "science";

  const { kept, trimmed, totalMinutes, totalCost, retainedPct, mergedCount } =
    useMemo(() => {
      const budgetCap = budget === 300 ? Infinity : budget;
      const timeCap = time === 90 ? Infinity : time;

      // Greedy Pareto ordering: highest impact weight per combined cost/time unit
      const ranked = [...COMBINED_BLUEPRINT_ITEMS].sort((a, b) => {
        const effA = a.weight / (1 + a.minutes * 0.08 + a.monthlyUsd * 0.06);
        const effB = b.weight / (1 + b.minutes * 0.08 + b.monthlyUsd * 0.06);
        return effB - effA;
      });

      const keptList: BlueprintItem[] = [];
      const trimmedList: { item: BlueprintItem; reason: "budget" | "time" }[] =
        [];
      let usedMin = 0;
      let usedUsd = 0;
      let pct = 0;

      for (const item of ranked) {
        const fitsBudget = usedUsd + item.monthlyUsd <= budgetCap;
        const fitsTime = usedMin + item.minutes <= timeCap;
        if (fitsBudget && fitsTime) {
          keptList.push(item);
          usedMin += item.minutes;
          usedUsd += item.monthlyUsd;
          pct += item.weight;
        } else {
          trimmedList.push({
            item,
            reason: !fitsBudget ? "budget" : "time",
          });
        }
      }

      // Sort kept cleanly by weight desc for fast scanning
      keptList.sort((a, b) => b.weight - a.weight);

      const merged = COMBINED_BLUEPRINT_ITEMS.filter(
        (i) => i.sources.length > 1
      ).length;

      return {
        kept: keptList,
        trimmed: trimmedList,
        totalMinutes: usedMin,
        totalCost: usedUsd,
        retainedPct: pct,
        mergedCount: merged,
      };
    }, [budget, time]);

  const cardBg = isDark
    ? "rgba(11, 14, 23, 0.88)"
    : "rgba(255, 255, 255, 0.94)";
  const subBg = isDark
    ? "rgba(6, 9, 19, 0.65)"
    : "rgba(248, 250, 252, 0.92)";
  const cardBorder = isDark
    ? "rgba(255, 255, 255, 0.09)"
    : "rgba(15, 23, 42, 0.09)";
  const textSecondary = isDark ? "#B4B5B8" : "#475569";
  const accentEmerald = isDark ? "#10B981" : "#0D9488";
  const accentCyan = isDark ? "#38BDF8" : "#0284C7";

  return (
    <div
      id="blueprint-budget-slicer"
      className="rounded-3xl border backdrop-blur-xl p-4 sm:p-7 transition-colors duration-300 scroll-mt-32"
      style={{
        backgroundColor: cardBg,
        borderColor: isDark
          ? "rgba(56, 189, 248, 0.22)"
          : "rgba(2, 132, 199, 0.22)",
        boxShadow: isDark
          ? "0 20px 60px -20px rgba(14, 165, 233, 0.16)"
          : "0 16px 40px -20px rgba(15, 23, 42, 0.10)",
      }}
    >
      {/* Header + 2 Segmented Controls */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 sm:gap-5 pb-4 sm:pb-5 border-b" style={{ borderColor: cardBorder }}>
        <div className="space-y-2 sm:space-y-2.5 min-w-0">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[10px] sm:text-[10.5px] font-mono font-bold uppercase tracking-[0.09em]">
            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border"
              style={{
                color: accentCyan,
                borderColor: "rgba(56, 189, 248, 0.35)",
                backgroundColor: "rgba(56, 189, 248, 0.10)",
              }}
            >
              <Layers className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span className="sm:hidden">Try It · 3 Blueprint Protocols</span>
              <span className="hidden sm:inline">Try It Now · 3 Blueprint Protocols Combined</span>
            </span>
            <span
              className="hidden sm:inline-flex px-2 py-0.5 rounded-full border"
              style={{
                color: accentEmerald,
                borderColor: "rgba(16, 185, 129, 0.30)",
                backgroundColor: "rgba(16, 185, 129, 0.10)",
              }}
            >
              {mergedCount} Overlaps Auto-Merged
            </span>
          </div>

          <h3 className="text-lg sm:text-2xl font-extrabold tracking-tight leading-snug">
            Don&rsquo;t have $2M/year or 2 hours a day? Strip Bryan
            Johnson&rsquo;s stack to your reality.
          </h3>

          <div className="hidden sm:flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
            {SOURCE_BADGES.map((s) => (
              <span
                key={s.id}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border font-semibold"
                style={{
                  borderColor: cardBorder,
                  backgroundColor: subBg,
                  color: isDark ? "#CBD5E1" : "#334155",
                }}
              >
                <Check
                  className="w-3 h-3 shrink-0"
                  style={{ color: accentEmerald }}
                  aria-hidden="true"
                />
                {s.label}
              </span>
            ))}
          </div>
          <div className="text-[11px] font-mono" style={{ color: textSecondary }}>
            <span className="sm:hidden">
              Core · Sleep · Nutrition · {mergedCount} overlaps merged
            </span>
            <span className="hidden sm:inline">
              Full combined stack: 17 steps · 125m/day · ~$538/mo
            </span>
          </div>
        </div>

        {/* Budget & Time Segmented Pills */}
        <div className="grid grid-cols-1 sm:flex sm:flex-row gap-2.5 sm:gap-3 shrink-0">
          <div className="space-y-1">
            <div
              className="text-[10px] font-mono font-bold uppercase tracking-wider pl-1"
              style={{ color: textSecondary }}
            >
              Monthly Budget
            </div>
            <div
              className="grid grid-cols-3 sm:inline-flex p-1 rounded-full border w-full sm:w-auto"
              style={{ backgroundColor: subBg, borderColor: cardBorder }}
              role="group"
              aria-label="Monthly budget cap"
            >
              {BUDGET_OPTIONS.map((opt) => {
                const active = budget === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setBudget(opt.value);
                      setMobileExpanded(false);
                    }}
                    className={`px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer whitespace-nowrap text-center ${
                      active
                        ? "bg-emerald-500 text-slate-950 shadow-sm"
                        : "opacity-75 hover:opacity-100"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1">
            <div
              className="text-[10px] font-mono font-bold uppercase tracking-wider pl-1"
              style={{ color: textSecondary }}
            >
              Daily Active Time
            </div>
            <div
              className="grid grid-cols-3 sm:inline-flex p-1 rounded-full border w-full sm:w-auto"
              style={{ backgroundColor: subBg, borderColor: cardBorder }}
              role="group"
              aria-label="Daily active time cap"
            >
              {TIME_OPTIONS.map((opt) => {
                const active = time === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setTime(opt.value);
                      setMobileExpanded(false);
                    }}
                    className={`px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer whitespace-nowrap text-center ${
                      active
                        ? "bg-sky-400 text-slate-950 shadow-sm"
                        : "opacity-75 hover:opacity-100"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Compact Toggle Layout (< lg) — avoids long vertical stacking */}
      {(() => {
        const activeTab: "kept" | "trimmed" =
          trimmed.length === 0 && mobileTab === "trimmed" ? "kept" : mobileTab;
        const activeCount =
          activeTab === "kept" ? kept.length : trimmed.length;
        const visibleKept = mobileExpanded
          ? kept
          : kept.slice(0, MOBILE_PREVIEW_COUNT);
        const visibleTrimmed = mobileExpanded
          ? trimmed
          : trimmed.slice(0, MOBILE_PREVIEW_COUNT);

        return (
          <div className="lg:hidden pt-4 space-y-3">
            {/* Compact Inline Score Strip */}
            <div
              className="rounded-2xl border px-3.5 py-3 space-y-2"
              style={{ backgroundColor: subBg, borderColor: cardBorder }}
            >
              <div className="flex items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-2">
                  <span
                    className="text-3xl font-black font-mono tabular-nums tracking-tight"
                    style={{ color: accentEmerald }}
                  >
                    {retainedPct}%
                  </span>
                  <span
                    className="text-[11px] font-mono"
                    style={{ color: textSecondary }}
                  >
                    modeled ROI
                  </span>
                </div>
                <span className="text-[11px] font-mono font-bold tabular-nums">
                  {totalCost === 0 ? "$0/mo" : `~$${totalCost}/mo`} ·{" "}
                  {totalMinutes}m/day
                </span>
              </div>
              <div
                className="h-1.5 w-full rounded-full overflow-hidden"
                style={{
                  backgroundColor: isDark
                    ? "rgba(255,255,255,0.08)"
                    : "rgba(15,23,42,0.08)",
                }}
              >
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${retainedPct}%`,
                    background:
                      "linear-gradient(90deg, #10B981 0%, #38BDF8 70%, #A78BFA 100%)",
                  }}
                />
              </div>
            </div>

            {/* Kept / Trimmed Segmented Switcher */}
            <div
              role="tablist"
              aria-label="Blueprint stack breakdown"
              className="grid grid-cols-2 p-1 rounded-2xl border"
              style={{ backgroundColor: subBg, borderColor: cardBorder }}
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "kept"}
                onClick={() => {
                  setMobileTab("kept");
                  setMobileExpanded(false);
                }}
                className={`py-2 px-3 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                  activeTab === "kept"
                    ? isDark
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/35"
                      : "bg-emerald-600 text-white shadow-sm"
                    : "opacity-70 hover:opacity-100 border border-transparent"
                }`}
              >
                Kept ({kept.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "trimmed"}
                onClick={() => {
                  setMobileTab("trimmed");
                  setMobileExpanded(false);
                }}
                disabled={trimmed.length === 0}
                className={`py-2 px-3 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                  activeTab === "trimmed"
                    ? isDark
                      ? "bg-white/10 text-white border border-white/15"
                      : "bg-slate-900 text-white shadow-sm"
                    : "opacity-70 hover:opacity-100 border border-transparent"
                }`}
              >
                Trimmed ({trimmed.length})
              </button>
            </div>

            {/* Active Tab Compact Single-Line List */}
            {activeTab === "kept" ? (
              <ul className="space-y-1.5 list-none m-0 p-0">
                {visibleKept.map((item) => (
                  <li
                    key={item.id}
                    className="rounded-xl border px-3 py-2 flex items-center justify-between gap-2 text-xs"
                    style={{
                      backgroundColor: isDark
                        ? "rgba(16, 185, 129, 0.07)"
                        : "rgba(236, 253, 245, 0.72)",
                      borderColor: isDark
                        ? "rgba(16, 185, 129, 0.22)"
                        : "rgba(13, 148, 136, 0.18)",
                    }}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <Check
                        className="w-3.5 h-3.5 shrink-0"
                        style={{ color: accentEmerald }}
                        aria-hidden="true"
                      />
                      <span className="font-semibold truncate">{item.name}</span>
                    </span>
                    <span
                      className="font-mono text-[10px] shrink-0 whitespace-nowrap"
                      style={{ color: textSecondary }}
                    >
                      {item.timeLabel}
                      {item.monthlyUsd > 0 ? ` · $${item.monthlyUsd}` : " · Free"}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="space-y-1.5 list-none m-0 p-0">
                {visibleTrimmed.map(({ item, reason }) => (
                  <li
                    key={item.id}
                    className="rounded-xl border px-3 py-2 flex items-center justify-between gap-2 text-xs opacity-80"
                    style={{
                      backgroundColor: subBg,
                      borderColor: cardBorder,
                    }}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <Minus
                        className="w-3 h-3 shrink-0 opacity-60"
                        aria-hidden="true"
                      />
                      <span className="truncate line-through decoration-slate-500/50">
                        {item.name}
                      </span>
                    </span>
                    <span
                      className="text-[10px] font-mono font-semibold shrink-0 whitespace-nowrap"
                      style={{
                        color:
                          reason === "budget"
                            ? isDark
                              ? "#FCD34D"
                              : "#B45309"
                            : isDark
                            ? "#7DD3FC"
                            : "#0369A1",
                      }}
                    >
                      {reason === "budget"
                        ? `~$${item.monthlyUsd}/mo`
                        : item.timeLabel}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            {activeCount > MOBILE_PREVIEW_COUNT && (
              <button
                type="button"
                aria-expanded={mobileExpanded}
                onClick={() => setMobileExpanded((prev) => !prev)}
                className="w-full py-2 px-3 rounded-xl border text-[11px] font-mono font-bold flex items-center justify-center gap-1.5 cursor-pointer hover:opacity-95 transition-opacity"
                style={{
                  backgroundColor: subBg,
                  borderColor: cardBorder,
                  color: textSecondary,
                }}
              >
                <span>
                  {mobileExpanded
                    ? "Show fewer"
                    : `Show all ${activeCount} ${activeTab} steps`}
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    mobileExpanded ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
            )}

            <Link
              href="/find-your-protocol"
              className="w-full py-2.5 px-3 rounded-xl text-xs font-extrabold bg-gradient-to-r from-emerald-500 to-sky-400 text-slate-950 flex items-center justify-center gap-1.5 hover:opacity-95 transition-opacity"
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Build My Real Stack</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>

            <p
              className="text-[10px] leading-snug text-center m-0"
              style={{ color: textSecondary }}
            >
              Illustrative weighting across Blueprint Core, Sleep &amp;
              Nutrition. Excludes groceries, prescriptions &amp; labs.
            </p>
          </div>
        );
      })()}

      {/* Desktop 3-Column Live Output Bar + Kept / Trimmed Lists (lg+) */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-5 pt-5 items-start">
        {/* Left 3 Cols: Live Modeled Ceiling Gauge */}
        <div
          className="lg:col-span-3 rounded-2xl border p-4 space-y-3"
          style={{ backgroundColor: subBg, borderColor: cardBorder }}
        >
          <div>
            <div
              className="text-[10px] font-mono font-bold uppercase tracking-wider"
              style={{ color: textSecondary }}
            >
              Modeled Ceiling Retained
            </div>
            <div className="flex items-baseline gap-2.5 mt-0.5">
              <span
                className="text-4xl font-black font-mono tabular-nums tracking-tight"
                style={{ color: accentEmerald }}
              >
                {retainedPct}%
              </span>
              <span className="text-xs font-mono" style={{ color: textSecondary }}>
                of full stack
              </span>
            </div>
          </div>

          <div
            className="h-2 w-full rounded-full overflow-hidden"
            style={{
              backgroundColor: isDark
                ? "rgba(255,255,255,0.08)"
                : "rgba(15,23,42,0.08)",
            }}
          >
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${retainedPct}%`,
                background:
                  "linear-gradient(90deg, #10B981 0%, #38BDF8 70%, #A78BFA 100%)",
              }}
            />
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1 text-xs font-mono">
            <div
              className="rounded-xl border px-2.5 py-2"
              style={{ borderColor: cardBorder }}
            >
              <div className="text-[10px] opacity-65">Est. Cost</div>
              <div className="font-extrabold tabular-nums">
                {totalCost === 0 ? "$0/mo" : `~$${totalCost}/mo`}
              </div>
            </div>
            <div
              className="rounded-xl border px-2.5 py-2"
              style={{ borderColor: cardBorder }}
            >
              <div className="text-[10px] opacity-65">Active Time</div>
              <div className="font-extrabold tabular-nums">
                {totalMinutes}m/day
              </div>
            </div>
          </div>

          <Link
            href="/find-your-protocol"
            className="w-full py-2.5 px-3 rounded-xl text-xs font-extrabold bg-gradient-to-r from-emerald-500 to-sky-400 text-slate-950 flex items-center justify-center gap-1.5 hover:opacity-95 transition-opacity"
          >
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Build My Real Stack</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Middle 5 Cols: Kept in Your Stack */}
        <div className="lg:col-span-5 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono font-bold uppercase tracking-wider">
            <span style={{ color: accentEmerald }}>
              Kept · Highest ROI ({kept.length})
            </span>
            <span style={{ color: textSecondary }}>Ranked by impact</span>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5 list-none m-0 p-0">
            {kept.map((item) => (
              <li
                key={item.id}
                className="rounded-xl border px-3 py-2 flex items-center justify-between gap-2 text-xs"
                style={{
                  backgroundColor: isDark
                    ? "rgba(16, 185, 129, 0.08)"
                    : "rgba(236, 253, 245, 0.78)",
                  borderColor: isDark
                    ? "rgba(16, 185, 129, 0.24)"
                    : "rgba(13, 148, 136, 0.20)",
                }}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Check
                    className="w-3.5 h-3.5 shrink-0"
                    style={{ color: accentEmerald }}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <div className="font-bold truncate">{item.name}</div>
                    <div
                      className="text-[10.5px] truncate"
                      style={{ color: textSecondary }}
                    >
                      {isScience ? item.scienceTag : item.plainTag}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0 font-mono text-[10px]">
                  {item.sources.length > 1 && (
                    <span
                      className={`px-1.5 py-0.5 rounded-full font-bold border ${
                        isDark
                          ? "bg-purple-500/15 text-purple-300 border-purple-400/30"
                          : "bg-purple-50 text-purple-800 border-purple-400/30"
                      }`}
                    >
                      Merged
                    </span>
                  )}
                  <span style={{ color: textSecondary }}>
                    {item.timeLabel}
                    {item.monthlyUsd > 0 ? ` · $${item.monthlyUsd}` : " · Free"}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Right 4 Cols: Auto-Trimmed to Fit */}
        <div className="lg:col-span-4 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono font-bold uppercase tracking-wider">
            <span style={{ color: textSecondary }}>
              Auto-Trimmed ({trimmed.length})
            </span>
            <span style={{ color: textSecondary }}>Low penalty</span>
          </div>
          {trimmed.length === 0 ? (
            <div
              className="rounded-xl border p-4 text-xs leading-relaxed"
              style={{
                backgroundColor: subBg,
                borderColor: cardBorder,
                color: textSecondary,
              }}
            >
              Every step across all 3 Blueprint protocols fits inside your
              selected cap ({totalMinutes}m/day, ~${totalCost}/mo).
            </div>
          ) : (
            <ul className="space-y-1.5 list-none m-0 p-0">
              {trimmed.map(({ item, reason }) => (
                <li
                  key={item.id}
                  className="rounded-xl border px-3 py-2 flex items-center justify-between gap-2 text-xs opacity-75"
                  style={{
                    backgroundColor: subBg,
                    borderColor: cardBorder,
                  }}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <Minus
                      className="w-3 h-3 shrink-0 opacity-60"
                      aria-hidden="true"
                    />
                    <span className="truncate line-through decoration-slate-500/50">
                      {item.name}
                    </span>
                  </div>
                  <span
                    className="text-[10px] font-mono font-semibold shrink-0 px-1.5 py-0.5 rounded-full border"
                    style={{
                      borderColor: cardBorder,
                      color:
                        reason === "budget"
                          ? isDark
                            ? "#FCD34D"
                            : "#B45309"
                          : isDark
                          ? "#7DD3FC"
                          : "#0369A1",
                    }}
                  >
                    {reason === "budget"
                      ? `~$${item.monthlyUsd}/mo`
                      : item.timeLabel}
                  </span>
                </li>
              ))}
            </ul>
          )}
          <p
            className="text-[10.5px] leading-snug pt-1 m-0"
            style={{ color: textSecondary }}
          >
            Illustrative modeled weighting across Blueprint Core, Sleep &amp;
            Nutrition. Excludes baseline groceries, prescriptions, and labs.
          </p>
        </div>
      </div>
    </div>
  );
}
