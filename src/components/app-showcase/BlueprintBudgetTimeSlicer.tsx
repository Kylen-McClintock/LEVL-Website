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
import {
  CREATOR_SLICER_STACKS,
  type SlicerItem,
  type SlicerStackId,
} from "./protocolSlicerData";

type BudgetTier = 0 | 100 | 300;
type TimeTier = 15 | 45 | 90;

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

const MOBILE_PREVIEW_COUNT = 4;

export interface BlueprintBudgetTimeSlicerProps {
  theme: ShowcaseTheme;
  copyMode: CopyMode;
}

export function BlueprintBudgetTimeSlicer({
  theme,
  copyMode,
}: BlueprintBudgetTimeSlicerProps) {
  const [stackId, setStackId] = useState<SlicerStackId>("blueprint");
  const [budget, setBudget] = useState<BudgetTier>(0);
  const [time, setTime] = useState<TimeTier>(45);
  const [mobileTab, setMobileTab] = useState<"kept" | "trimmed">("kept");
  const [mobileExpanded, setMobileExpanded] = useState<boolean>(false);
  const isDark = theme === "dark";
  const isScience = copyMode === "science";

  const activeStack =
    CREATOR_SLICER_STACKS.find((s) => s.id === stackId) ||
    CREATOR_SLICER_STACKS[0];

  const {
    kept,
    trimmed,
    totalMinutes,
    totalCost,
    retainedPct,
    mergedCount,
    fullMinutes,
    fullCost,
  } = useMemo(() => {
    const budgetCap = budget === 300 ? Infinity : budget;
    const timeCap = time === 90 ? Infinity : time;

    // Greedy Pareto ordering: highest modeled weight per combined cost/time unit
    const ranked = [...activeStack.items].sort((a, b) => {
      const effA = a.weight / (1 + a.minutes * 0.08 + a.monthlyUsd * 0.06);
      const effB = b.weight / (1 + b.minutes * 0.08 + b.monthlyUsd * 0.06);
      return effB - effA;
    });

    let usedMin = 0;
    let usedUsd = 0;
    let pct = 0;
    const keptList: SlicerItem[] = [];
    const trimmedList: { item: SlicerItem; reason: "budget" | "time" }[] = [];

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

    keptList.sort((a, b) => b.weight - a.weight);

    const merged = activeStack.items.filter((i) => i.sources.length > 1).length;
    const allMin = activeStack.items.reduce((s, i) => s + i.minutes, 0);
    const allUsd = activeStack.items.reduce((s, i) => s + i.monthlyUsd, 0);

    return {
      kept: keptList,
      trimmed: trimmedList,
      totalMinutes: usedMin,
      totalCost: usedUsd,
      retainedPct: pct,
      mergedCount: merged,
      fullMinutes: allMin,
      fullCost: allUsd,
    };
  }, [activeStack, budget, time]);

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
      {/* Creator Stack Switcher (6 Real Combined Stacks + 90+ More in App) */}
      <div
        className="flex items-center gap-1.5 overflow-x-auto lg:flex-wrap pb-3.5 mb-4 border-b -mx-1 px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ borderColor: cardBorder }}
        role="tablist"
        aria-label="Choose a longevity creator stack to slice"
      >
        {CREATOR_SLICER_STACKS.map((stack) => {
          const isSelected = stack.id === activeStack.id;
          return (
            <button
              key={stack.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => {
                setStackId(stack.id);
                setMobileExpanded(false);
              }}
              className={`px-3 py-1.5 rounded-full border text-xs font-bold inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap transition-all cursor-pointer ${
                isSelected
                  ? isDark
                    ? "bg-white text-slate-950 border-white shadow-sm"
                    : "bg-slate-900 text-white border-slate-900 shadow-sm"
                  : "opacity-75 hover:opacity-100"
              }`}
              style={
                !isSelected
                  ? { backgroundColor: subBg, borderColor: cardBorder }
                  : undefined
              }
            >
              <span aria-hidden="true" className="text-sm leading-none">
                {stack.emoji}
              </span>
              <span>{stack.shortLabel}</span>
            </button>
          );
        })}
        <span
          className="px-2.5 py-1.5 rounded-full border border-dashed text-[11px] font-mono font-semibold shrink-0 whitespace-nowrap"
          style={{ borderColor: cardBorder, color: textSecondary }}
        >
          + 90+ more in app
        </span>
      </div>

      {/* Header + 2 Segmented Controls */}
      <div
        className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 sm:gap-5 pb-4 sm:pb-5 border-b"
        style={{ borderColor: cardBorder }}
      >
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
              <span className="sm:hidden">
                Try It · {activeStack.subProtocols.length} Protocols Combined
              </span>
              <span className="hidden sm:inline">
                Try It Now · {activeStack.subProtocols.length} Protocols Combined
              </span>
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
            {activeStack.headline}
          </h3>

          <div className="hidden sm:flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
            {activeStack.subProtocols.map((label) => (
              <span
                key={label}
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
                {label}
              </span>
            ))}
          </div>
          <div className="text-[11px] font-mono" style={{ color: textSecondary }}>
            <span className="sm:hidden">
              {activeStack.items.length} steps full · {fullMinutes}m · ~$
              {fullCost}/mo · {mergedCount} merged
            </span>
            <span className="hidden sm:inline">
              Full combined stack: {activeStack.items.length} steps ·{" "}
              {fullMinutes}m/day · ~${fullCost}/mo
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

      {/* Mobile / Tablet Compact Toggle Layout (< lg) */}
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
              className="rounded-2xl border px-3.5 py-2.5 space-y-2"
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
              aria-label="Protocol stack breakdown"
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
              Plus 90+ more protocols in LEVL (Casey Means, Matthew Walker,
              Valter Longo &amp; custom stacks). Illustrative non-Rx weighting.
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
              <span
                className="text-xs font-mono"
                style={{ color: textSecondary }}
              >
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

          <p
            className="text-[10.5px] leading-snug pt-0.5 m-0"
            style={{ color: textSecondary }}
          >
            Plus 90+ more protocols in the app — Casey Means, Matthew Walker,
            Valter Longo, and custom stacks.
          </p>
        </div>

        {/* Middle 5 Cols: Kept in Your Stack */}
        <div className="lg:col-span-5 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono font-bold uppercase tracking-wider">
            <span style={{ color: accentEmerald }}>
              Kept · Highest ROI ({kept.length})
            </span>
            <span style={{ color: textSecondary }}>Ranked by impact</span>
          </div>
          <ul className="grid grid-cols-1 gap-1.5 list-none m-0 p-0">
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
              Every step across {activeStack.creator}&rsquo;s combined stack
              fits inside your selected cap ({totalMinutes}m/day, ~$
              {totalCost}/mo).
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
            Illustrative modeled weighting across {activeStack.footnoteLabel}.
            Excludes baseline groceries, prescriptions, and labs.
          </p>
        </div>
      </div>
    </div>
  );
}
