"use client";

import React from "react";
import {
  Shield,
  Check,
  CheckCircle2,
  ArrowRight,
  RotateCcw,
  Lock,
} from "lucide-react";
import type { CopyMode, ShowcaseTheme } from "./IPhoneShowcaseFrame";

export type SurvivalScenario = "optimal" | "busy" | "sleep";

interface AdjustableHabit {
  id: string;
  tagBusy: string;
  tagSleep: string;
  original: string;
  originalMin: number;
  swapBusy: string;
  swapBusyMin: number;
  swapSleep: string;
  swapSleepMin: number;
  whyPlainBusy: string;
  whyScienceBusy: string;
  whyPlainSleep: string;
  whyScienceSleep: string;
  roiDeltaBusy: number; // % of full-day ROI lost when swapped/deferred
  roiDeltaSleep: number;
  actionType: "swap" | "defer";
}

const KEYSTONE_HABITS = [
  { name: "Morning Circadian Sunlight", detail: "10m outdoor", min: 10 },
  {
    name: "Creatine Monohydrate",
    detailBusy: "5g daily",
    detailSleep: "10g brain-fog rescue",
    min: 1,
  },
  { name: "High-Polyphenol EVOO", detail: "15mL w/ meal", min: 1 },
  { name: "4-7-8 Breath & 65°F Sleep", detail: "5m wind-down", min: 5 },
];

const KEYSTONE_MINUTES = KEYSTONE_HABITS.reduce((s, h) => s + h.min, 0); // 17m

export const SURVIVAL_ADJUSTMENTS: AdjustableHabit[] = [
  {
    id: "strength",
    tagBusy: "Stress Relief Swap",
    tagSleep: "Matched to Your Setup",
    original: "Centenarian Strength & Carry",
    originalMin: 45,
    swapBusy: "15m Restorative Mobility Walk",
    swapBusyMin: 15,
    swapSleep: "20m Finnish Dry Sauna (180°F)",
    swapSleepMin: 20,
    whyPlainBusy: "Keeps joints moving and saves 30 mins without draining you.",
    whyScienceBusy: "Replaces heavy spinal loading with parasympathetic movement.",
    whyPlainSleep: "Protects a tired nervous system while keeping heart benefits.",
    whyScienceSleep: "Avoids cortisol spikes while activating HSP-70 & eNOS.",
    roiDeltaBusy: 5,
    roiDeltaSleep: 3,
    actionType: "swap",
  },
  {
    id: "hiit",
    tagBusy: "Cardiac Protection",
    tagSleep: "Recovery Protection",
    original: "Norwegian 4×4 VO₂ Max HIIT",
    originalMin: 28,
    swapBusy: "Defer to Tomorrow · Streak Safe",
    swapBusyMin: 0,
    swapSleep: "Defer to High-HRV Day",
    swapSleepMin: 0,
    whyPlainBusy: "Moves all-out intervals to a calmer day with zero penalty.",
    whyScienceBusy: "Preserves autonomic reserve during acute travel/work load.",
    whyPlainSleep: "Max-effort sprints on 5h sleep double injury & burnout risk.",
    whyScienceSleep: "High-RPE under sleep debt blunts PGC-1α mitochondrial gains.",
    roiDeltaBusy: 6,
    roiDeltaSleep: 2,
    actionType: "defer",
  },
  {
    id: "cold",
    tagBusy: "Travel Downgrade",
    tagSleep: "Autonomic Guard",
    original: "Cold Plunge 50°F (Søberg)",
    originalMin: 12,
    swapBusy: "60s Cool Shower Rinse",
    swapBusyMin: 1,
    swapSleep: "Skip Today · Rest",
    swapSleepMin: 0,
    whyPlainBusy: "Fast hotel-friendly alertness reset with no tub needed.",
    whyScienceBusy: "Mild norepinephrine cue without full immersion overhead.",
    whyPlainSleep: "Skips extra shock stress when your body needs rest.",
    whyScienceSleep: "Prevents additive sympathetic / adrenal strain on low HRV.",
    roiDeltaBusy: 3,
    roiDeltaSleep: 2,
    actionType: "swap",
  },
  {
    id: "redlight-fast",
    tagBusy: "Time Saver",
    tagSleep: "Cortisol Protection",
    original: "16:8 Fast + Red Light Panel",
    originalMin: 12,
    swapBusy: "Defer Red Light to Tomorrow",
    swapBusyMin: 0,
    swapSleep: "Shorten Fast → 12:12 Window",
    swapSleepMin: 0,
    whyPlainBusy: "Drops the lowest-leverage extra so you actually finish today.",
    whyScienceBusy: "Defers secondary photobiomodulation without breaking streak.",
    whyPlainSleep: "Earlier protein refeed keeps mood and blood sugar steady.",
    whyScienceSleep: "Blunts morning cortisol amplification from prolonged fasting.",
    roiDeltaBusy: 2,
    roiDeltaSleep: 1,
    actionType: "defer",
  },
];

export interface InteractiveSurvivalShieldProps {
  theme: ShowcaseTheme;
  copyMode: CopyMode;
  scenario: SurvivalScenario;
  onScenarioChange: (next: SurvivalScenario) => void;
  selectedIds: string[];
  onToggleId: (id: string) => void;
  onSelectAll: () => void;
  onClearAll: () => void;
  applied: boolean;
  onApply: () => void;
  onEditSwaps: () => void;
}

export function InteractiveSurvivalShield({
  theme,
  copyMode,
  scenario,
  onScenarioChange,
  selectedIds,
  onToggleId,
  onSelectAll,
  onClearAll,
  applied,
  onApply,
  onEditSwaps,
}: InteractiveSurvivalShieldProps) {
  const isDark = theme === "dark";
  const isScience = copyMode === "science";
  const isShieldOn = scenario !== "optimal";
  const isSleep = scenario === "sleep";

  const fullMinutes =
    KEYSTONE_MINUTES +
    SURVIVAL_ADJUSTMENTS.reduce((s, a) => s + a.originalMin, 0); // 114m

  const activeMinutes = !isShieldOn
    ? fullMinutes
    : KEYSTONE_MINUTES +
      SURVIVAL_ADJUSTMENTS.reduce((s, a) => {
        if (!selectedIds.includes(a.id)) return s + a.originalMin;
        return s + (isSleep ? a.swapSleepMin : a.swapBusyMin);
      }, 0);

  const savedMinutes = fullMinutes - activeMinutes;
  const savedPct = Math.round((savedMinutes / fullMinutes) * 100);

  const roiRetained = !isShieldOn
    ? 100
    : Math.max(
        70,
        100 -
          SURVIVAL_ADJUSTMENTS.reduce((s, a) => {
            if (!selectedIds.includes(a.id)) return s;
            return s + (isSleep ? a.roiDeltaSleep : a.roiDeltaBusy);
          }, 0)
      );

  const cardBg = isDark
    ? "rgba(11, 14, 23, 0.86)"
    : "rgba(255, 255, 255, 0.94)";
  const subBg = isDark
    ? "rgba(6, 9, 19, 0.65)"
    : "rgba(248, 250, 252, 0.92)";
  const cardBorder = isDark
    ? "rgba(255, 255, 255, 0.09)"
    : "rgba(15, 23, 42, 0.09)";
  const textSecondary = isDark ? "#B4B5B8" : "#475569";
  const accentEmerald = isDark ? "#10B981" : "#0D9488";

  const deferredCount = SURVIVAL_ADJUSTMENTS.filter(
    (a) =>
      selectedIds.includes(a.id) &&
      (isSleep ? a.swapSleepMin === 0 : a.swapBusyMin === 0)
  ).length;

  return (
    <div
      className="rounded-3xl border backdrop-blur-xl p-5 sm:p-6 space-y-4 transition-all duration-300"
      style={{
        backgroundColor: cardBg,
        borderColor: isShieldOn
          ? applied
            ? "rgba(16, 185, 129, 0.48)"
            : "rgba(245, 158, 11, 0.42)"
          : cardBorder,
      }}
    >
      {/* Top Interactive Master Switch + Scenario Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <button
          type="button"
          role="switch"
          aria-checked={isShieldOn}
          onClick={() => onScenarioChange(isShieldOn ? "optimal" : "busy")}
          className="inline-flex items-center gap-3 text-left cursor-pointer group"
        >
          <span
            className="w-12 h-7 rounded-full p-0.5 transition-colors flex items-center shrink-0"
            style={{
              backgroundColor: isShieldOn
                ? applied
                  ? "#10B981"
                  : "#F59E0B"
                : isDark
                ? "rgba(255,255,255,0.16)"
                : "rgba(15,23,42,0.18)",
            }}
          >
            <span
              className={`w-6 h-6 rounded-full bg-white shadow-md transition-transform ${
                isShieldOn ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </span>
          <span>
            <span className="flex items-center gap-1.5 text-sm font-extrabold">
              <Shield
                className="w-4 h-4 shrink-0"
                style={{
                  color: isShieldOn
                    ? applied
                      ? accentEmerald
                      : "#F59E0B"
                    : textSecondary,
                }}
                aria-hidden="true"
              />
              <span>80/20 Survival Shield</span>
            </span>
            <span
              className="block text-[11px] font-mono"
              style={{ color: textSecondary }}
            >
              {isShieldOn
                ? applied
                  ? "Active · Compressed day locked in"
                  : "Active · Customize swaps below"
                : "Off · Running full 8-habit stack"}
            </span>
          </span>
        </button>

        {/* Scenario Pills */}
        <div
          className="inline-flex p-1 rounded-full border text-[11px] font-bold self-start sm:self-auto"
          style={{ backgroundColor: subBg, borderColor: cardBorder }}
        >
          {(
            [
              { id: "optimal", label: "Full Day" },
              { id: "busy", label: "Busy / Travel" },
              { id: "sleep", label: "Slept 5h 18m" },
            ] as const
          ).map((opt) => {
            const active = scenario === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => onScenarioChange(opt.id)}
                className={`px-2.5 py-1 rounded-full transition-all cursor-pointer whitespace-nowrap ${
                  active
                    ? opt.id === "optimal"
                      ? isDark
                        ? "bg-white text-slate-950"
                        : "bg-slate-900 text-white"
                      : opt.id === "busy"
                      ? "bg-amber-400 text-slate-950"
                      : "bg-rose-400 text-slate-950"
                    : "opacity-70 hover:opacity-100"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live 3-KPI Telemetry Strip */}
      <div className="grid grid-cols-3 gap-2.5">
        <div
          className="rounded-2xl border px-3 py-2.5"
          style={{ backgroundColor: subBg, borderColor: cardBorder }}
        >
          <div
            className="text-[10px] font-mono font-bold uppercase tracking-wider"
            style={{ color: textSecondary }}
          >
            Time Needed
          </div>
          <div className="flex items-baseline gap-1.5 mt-0.5 font-mono">
            <span className="text-lg sm:text-xl font-black tabular-nums">
              {activeMinutes}m
            </span>
            {savedMinutes > 0 && (
              <span
                className="text-[10.5px] font-bold tabular-nums"
                style={{ color: accentEmerald }}
              >
                -{savedPct}%
              </span>
            )}
          </div>
        </div>

        <div
          className="rounded-2xl border px-3 py-2.5"
          style={{ backgroundColor: subBg, borderColor: cardBorder }}
        >
          <div
            className="text-[10px] font-mono font-bold uppercase tracking-wider"
            style={{ color: textSecondary }}
          >
            Core ROI Kept
          </div>
          <div className="flex items-baseline gap-1 mt-0.5 font-mono">
            <span
              className="text-lg sm:text-xl font-black tabular-nums"
              style={{ color: accentEmerald }}
            >
              {roiRetained}%
            </span>
            <span className="text-[10px]" style={{ color: textSecondary }}>
              est.
            </span>
          </div>
        </div>

        <div
          className="rounded-2xl border px-3 py-2.5"
          style={{
            backgroundColor: isShieldOn
              ? isDark
                ? "rgba(16, 185, 129, 0.12)"
                : "rgba(236, 253, 245, 0.85)"
              : subBg,
            borderColor: isShieldOn
              ? "rgba(16, 185, 129, 0.35)"
              : cardBorder,
          }}
        >
          <div
            className="text-[10px] font-mono font-bold uppercase tracking-wider"
            style={{ color: isShieldOn ? accentEmerald : textSecondary }}
          >
            Streak Status
          </div>
          <div
            className="text-sm sm:text-base font-extrabold mt-1 leading-tight"
            style={{ color: isShieldOn ? accentEmerald : undefined }}
          >
            {isShieldOn ? "Safe ✓" : "8 / 8 Full"}
          </div>
        </div>
      </div>

      {/* Body: 3 Interactive Views */}
      {!isShieldOn ? (
        <div className="space-y-2">
          <div
            className="text-[11px] font-mono font-bold uppercase tracking-wider"
            style={{ color: textSecondary }}
          >
            Full Baseline Routine · {fullMinutes} mins total
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
            {KEYSTONE_HABITS.map((h) => (
              <div
                key={h.name}
                className="rounded-xl border px-3 py-2 flex items-center justify-between gap-2"
                style={{ backgroundColor: subBg, borderColor: cardBorder }}
              >
                <span className="font-semibold truncate">{h.name}</span>
                <span
                  className="font-mono text-[10.5px] shrink-0"
                  style={{ color: textSecondary }}
                >
                  {h.min}m
                </span>
              </div>
            ))}
            {SURVIVAL_ADJUSTMENTS.map((a) => (
              <div
                key={a.id}
                className="rounded-xl border px-3 py-2 flex items-center justify-between gap-2"
                style={{ backgroundColor: subBg, borderColor: cardBorder }}
              >
                <span className="font-semibold truncate">{a.original}</span>
                <span
                  className="font-mono text-[10.5px] shrink-0"
                  style={{ color: textSecondary }}
                >
                  {a.originalMin}m
                </span>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => onScenarioChange("busy")}
            className="w-full mt-1 py-2.5 px-4 rounded-2xl text-xs sm:text-sm font-extrabold bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 flex items-center justify-center gap-2 cursor-pointer hover:opacity-95 transition-opacity"
          >
            <Shield className="w-4 h-4" aria-hidden="true" />
            <span>Tap to Test 80/20 Survival Shield</span>
          </button>
        </div>
      ) : applied ? (
        <div className="space-y-3">
          <div
            className="rounded-2xl border px-4 py-3 flex items-center justify-between gap-3"
            style={{
              backgroundColor: isDark
                ? "rgba(16, 185, 129, 0.14)"
                : "rgba(209, 250, 229, 0.85)",
              borderColor: "rgba(16, 185, 129, 0.40)",
            }}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <CheckCircle2
                className="w-5 h-5 shrink-0"
                style={{ color: accentEmerald }}
                aria-hidden="true"
              />
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-extrabold">
                  Compressed Day Active · Saved {savedMinutes} mins
                </div>
                <div
                  className="text-[11px]"
                  style={{ color: isDark ? "#A7F3D0" : "#065F46" }}
                >
                  {deferredCount > 0
                    ? `${deferredCount} secondary ${
                        deferredCount === 1 ? "item" : "items"
                      } deferred to tomorrow — streak 100% protected.`
                    : "All selected swaps applied — streak 100% protected."}
                </div>
              </div>
            </div>
            <span
              className="text-[10.5px] font-mono font-bold px-2.5 py-1 rounded-full shrink-0"
              style={{
                backgroundColor: isDark
                  ? "rgba(16,185,129,0.24)"
                  : "rgba(255,255,255,0.9)",
                color: isDark ? "#6EE7B7" : "#047857",
              }}
            >
              Streak Safe ✓
            </span>
          </div>

          {/* Compressed Today Checklist Preview */}
          <div className="space-y-1.5 text-xs">
            {KEYSTONE_HABITS.map((h) => (
              <div
                key={h.name}
                className="rounded-xl border px-3 py-2 flex items-center justify-between gap-2"
                style={{ backgroundColor: subBg, borderColor: cardBorder }}
              >
                <span className="flex items-center gap-2 font-bold min-w-0">
                  <Lock
                    className="w-3 h-3 shrink-0"
                    style={{ color: accentEmerald }}
                    aria-hidden="true"
                  />
                  <span className="truncate">{h.name}</span>
                </span>
                <span
                  className="font-mono text-[10.5px] shrink-0"
                  style={{ color: accentEmerald }}
                >
                  {"detailSleep" in h
                    ? isSleep
                      ? h.detailSleep
                      : h.detailBusy
                    : h.detail}
                </span>
              </div>
            ))}
            {SURVIVAL_ADJUSTMENTS.map((a) => {
              const isSwapped = selectedIds.includes(a.id);
              const targetMin = isSwapped
                ? isSleep
                  ? a.swapSleepMin
                  : a.swapBusyMin
                : a.originalMin;
              const label = isSwapped
                ? isSleep
                  ? a.swapSleep
                  : a.swapBusy
                : a.original;
              const isDeferred = isSwapped && targetMin === 0;
              return (
                <div
                  key={a.id}
                  className={`rounded-xl border px-3 py-2 flex items-center justify-between gap-2 ${
                    isDeferred ? "opacity-55" : ""
                  }`}
                  style={{ backgroundColor: subBg, borderColor: cardBorder }}
                >
                  <span
                    className={`truncate ${
                      isDeferred
                        ? "line-through"
                        : "font-semibold"
                    }`}
                  >
                    {isDeferred ? `${a.original} → ${label}` : label}
                  </span>
                  <span
                    className="font-mono text-[10.5px] shrink-0"
                    style={{
                      color: isDeferred
                        ? textSecondary
                        : isSwapped
                        ? "#F59E0B"
                        : textSecondary,
                    }}
                  >
                    {isDeferred
                      ? "Deferred"
                      : isSwapped
                      ? `${targetMin}m · Swapped`
                      : `${targetMin}m · Full`}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={onEditSwaps}
              className="flex-1 py-2.5 px-3 rounded-xl border text-xs font-bold cursor-pointer hover:opacity-90"
              style={{ backgroundColor: subBg, borderColor: cardBorder }}
            >
              Adjust Swaps
            </button>
            <button
              type="button"
              onClick={() => onScenarioChange("optimal")}
              className="flex-1 py-2.5 px-3 rounded-xl border text-xs font-bold cursor-pointer hover:opacity-90 inline-flex items-center justify-center gap-1.5"
              style={{ backgroundColor: subBg, borderColor: cardBorder }}
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Revert to Full Stack</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[10.5px] sm:text-[11px] font-mono">
            <span className="font-bold uppercase tracking-wider" style={{ color: textSecondary }}>
              Suggested Adjustments ({selectedIds.length}/
              {SURVIVAL_ADJUSTMENTS.length})
            </span>
            <div className="flex items-center gap-2 font-bold whitespace-nowrap">
              <button
                type="button"
                onClick={onSelectAll}
                className="cursor-pointer hover:underline text-sky-400"
              >
                Select All
              </button>
              <span className="opacity-35">·</span>
              <button
                type="button"
                onClick={onClearAll}
                className="cursor-pointer hover:underline opacity-75 hover:opacity-100"
              >
                Clear
              </button>
            </div>
          </div>

          <div className="space-y-2">
            {SURVIVAL_ADJUSTMENTS.map((a) => {
              const checked = selectedIds.includes(a.id);
              const tag = isSleep ? a.tagSleep : a.tagBusy;
              const swapText = isSleep ? a.swapSleep : a.swapBusy;
              const swapMin = isSleep ? a.swapSleepMin : a.swapBusyMin;
              const saved = a.originalMin - swapMin;
              const why = isSleep
                ? isScience
                  ? a.whyScienceSleep
                  : a.whyPlainSleep
                : isScience
                ? a.whyScienceBusy
                : a.whyPlainBusy;

              return (
                <button
                  key={a.id}
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  onClick={() => onToggleId(a.id)}
                  className="w-full text-left rounded-2xl border p-3 transition-all cursor-pointer flex items-start justify-between gap-3"
                  style={{
                    backgroundColor: checked
                      ? isDark
                        ? "rgba(245, 158, 11, 0.08)"
                        : "rgba(255, 251, 235, 0.90)"
                      : subBg,
                    borderColor: checked
                      ? "rgba(245, 158, 11, 0.36)"
                      : cardBorder,
                  }}
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono font-bold">
                      <span
                        className={`px-2 py-0.5 rounded-full border ${
                          isDark
                            ? "bg-amber-500/15 text-amber-300 border-amber-400/30"
                            : "bg-amber-100 text-amber-800 border-amber-500/30"
                        }`}
                      >
                        {tag}
                      </span>
                      {saved > 0 && (
                        <span style={{ color: accentEmerald }}>
                          Saves {saved}m
                        </span>
                      )}
                    </div>
                    <div className="text-xs sm:text-[13px] font-extrabold leading-snug">
                      <span
                        className={
                          checked ? "line-through opacity-55 mr-1.5" : "mr-1.5"
                        }
                      >
                        {a.original}
                      </span>
                      {checked && (
                        <span style={{ color: isDark ? "#FCD34D" : "#B45309" }}>
                          → {swapText}
                        </span>
                      )}
                    </div>
                    <div
                      className="text-[11px] leading-snug"
                      style={{ color: textSecondary }}
                    >
                      {why}
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                      checked
                        ? "bg-sky-400 border-sky-400 text-slate-950"
                        : "border-slate-500/50"
                    }`}
                  >
                    {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="text-[11px] font-mono flex flex-wrap items-center gap-x-2 gap-y-1 px-1"
            style={{ color: textSecondary }}
          >
            <span className="font-bold" style={{ color: accentEmerald }}>
              + 4 Core 20% Kept:
            </span>
            <span>
              Sunlight · Creatine ({isSleep ? "10g" : "5g"}) · EVOO · 4-7-8
              Sleep
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 pt-1">
            <button
              type="button"
              onClick={() => onScenarioChange("optimal")}
              className="sm:w-40 py-2.5 px-3 rounded-2xl border text-xs font-bold cursor-pointer hover:opacity-90"
              style={{ backgroundColor: subBg, borderColor: cardBorder }}
            >
              Revert to Full
            </button>
            <button
              type="button"
              onClick={onApply}
              disabled={selectedIds.length === 0}
              className="flex-1 py-2.5 px-4 rounded-2xl text-xs sm:text-sm font-extrabold bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 cursor-pointer hover:opacity-95 transition-opacity disabled:opacity-45 disabled:cursor-not-allowed"
            >
              <span>
                Apply {selectedIds.length} Selected{" "}
                {selectedIds.length === 1 ? "Adjustment" : "Adjustments"}
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
