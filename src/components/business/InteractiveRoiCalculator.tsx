"use client";

import React, { useId, useMemo, useState } from "react";
import type { RoiCalculatorConfig } from "@/data/business/types";
import { WORLD_TOKENS, type VisualWorld } from "@/data/business/themes";
import { RotateCcw } from "lucide-react";

interface InteractiveRoiCalculatorProps {
  config: RoiCalculatorConfig;
  world?: VisualWorld;
}

function formatCurrency(val: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Math.round(val));
}

function formatNumber(val: number): string {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 1,
  }).format(val);
}

export function InteractiveRoiCalculator({
  config,
  world = "swiss",
}: InteractiveRoiCalculatorProps) {
  const baseId = useId();
  const tokens = WORLD_TOKENS[world];

  const initialValues = useMemo(() => {
    const map: Record<string, number> = {};
    for (const s of config.sliders) {
      map[s.id] = s.defaultValue;
    }
    return map;
  }, [config]);

  const [values, setValues] = useState<Record<string, number>>(initialValues);

  const handleChange = (id: string, nextVal: number) => {
    setValues((prev) => ({ ...prev, [id]: nextVal }));
  };

  const outputs = useMemo(() => {
    const v = (k: string) => values[k] ?? initialValues[k] ?? 0;

    switch (config.mode) {
      case "creator-revshare": {
        const payingMembers = Math.round((v("followers") * v("conversionPct")) / 100);
        const monthlyGross = payingMembers * v("monthlyPrice");
        const monthlyCreator = monthlyGross * (v("creatorSharePct") / 100);
        const annualCreator = monthlyCreator * 12;
        return [
          { label: "Paying Members", value: formatNumber(payingMembers), sub: `${v("conversionPct")}% of ${formatNumber(v("followers"))}` },
          { label: "Monthly Creator Share", value: formatCurrency(monthlyCreator), sub: `${v("creatorSharePct")}% of ${formatCurrency(monthlyGross)} gross` },
          { label: "Annualized Creator Revenue", value: formatCurrency(annualCreator), sub: "Hypothetical before applicable expenses", highlight: true },
        ];
      }
      case "membership-tiers": {
        const members = Math.round((v("activeClients") * v("enrollPct")) / 100);
        const monthlySubGross = members * v("avgTierPrice");
        const annualSubGross = monthlySubGross * 12;
        const annualExtraSpend = members * v("extraAnnualSpend");
        const annualLevlCost = (499 + members * 8) * 12;
        const annualNetImpact = annualSubGross + annualExtraSpend - annualLevlCost;
        return [
          { label: "Longevity Members", value: formatNumber(members), sub: `${v("enrollPct")}% of ${formatNumber(v("activeClients"))} clients` },
          { label: "Annual Subscription Gross", value: formatCurrency(annualSubGross), sub: `${formatCurrency(monthlySubGross)} / month recurring` },
          { label: "Est. Annual Net Upside", value: formatCurrency(Math.max(0, annualNetImpact)), sub: `Net of est. LEVL Business (${formatCurrency(annualLevlCost)}/yr)`, highlight: true },
        ];
      }
      case "retention-lift": {
        const upgraded = Math.round((v("totalMembers") * v("upgradePct")) / 100);
        const annualUpgradeRev = upgraded * v("upgradeFee") * 12;
        const annualRetentionSaved = v("retainedMembers") * v("baseDues") * 6;
        const annualLevlCost = (upgraded > 150 ? 499 + upgraded * 8 : 249 + upgraded * 6) * 12;
        const netImpact = annualUpgradeRev + annualRetentionSaved - annualLevlCost;
        return [
          { label: "Upgraded Longevity Members", value: formatNumber(upgraded), sub: `${formatCurrency(annualUpgradeRev)}/yr tier revenue` },
          { label: "Retained Dues Value (6m avg)", value: formatCurrency(annualRetentionSaved), sub: `${v("retainedMembers")} saved members @ ${formatCurrency(v("baseDues"))}/mo` },
          { label: "Total Est. Annual Net Lift", value: formatCurrency(Math.max(0, netImpact)), sub: `Net of est. LEVL software (${formatCurrency(annualLevlCost)}/yr)`, highlight: true },
        ];
      }
      case "coach-scale": {
        const totalClients = v("digitalClients") + v("hybridClients");
        const monthlyGross =
          v("digitalClients") * v("digitalPrice") +
          v("hybridClients") * v("hybridPrice");
        const monthlyLevl = 79 + totalClients * 4;
        const annualNet = (monthlyGross - monthlyLevl) * 12;
        return [
          { label: "Total Active Members", value: formatNumber(totalClients), sub: `${v("digitalClients")} digital + ${v("hybridClients")} hybrid` },
          { label: "Monthly Gross Recurring", value: formatCurrency(monthlyGross), sub: `Est. LEVL Coach fee: ${formatCurrency(monthlyLevl)}/mo` },
          { label: "Annualized Net Coaching Revenue", value: formatCurrency(Math.max(0, annualNet)), sub: "Hypothetical before taxes & processing", highlight: true },
        ];
      }
      case "clinic-care": {
        const retainedPatients = Math.round((v("activePatients") * v("retentionLiftPct")) / 100);
        const retainedRev = retainedPatients * v("annualFee");
        const continuityRev = v("continuityMembers") * v("continuityPrice") * 12;
        const totalAnnual = retainedRev + continuityRev;
        return [
          { label: "Retained Annual Concierge Revenue", value: formatCurrency(retainedRev), sub: `${retainedPatients} additional annual renewals` },
          { label: "Digital Continuity Annual Revenue", value: formatCurrency(continuityRev), sub: `${v("continuityMembers")} members @ ${formatCurrency(v("continuityPrice"))}/mo` },
          { label: "Combined Est. Annual Revenue Lift", value: formatCurrency(totalAnnual), sub: "Before custom clinical licensing", highlight: true },
        ];
      }
      case "studio-upgrade": {
        const upgraded = Math.round((v("studioMembers") * v("upgradePct")) / 100);
        const annualTierLift = upgraded * v("tierLift") * 12;
        const annualRetained = v("savedChurnMembers") * v("avgStudioDues") * 6;
        const annualLevlCost = (249 + upgraded * 6) * 12;
        const netImpact = annualTierLift + annualRetained - annualLevlCost;
        return [
          { label: "Longevity+ Upgraded Members", value: formatNumber(upgraded), sub: `${formatCurrency(annualTierLift)}/yr tier uplift` },
          { label: "Churn Reduction Value", value: formatCurrency(annualRetained), sub: `${v("savedChurnMembers")} retained members (6-mo avg)` },
          { label: "Est. Annual Net Studio Lift", value: formatCurrency(Math.max(0, netImpact)), sub: `Net of est. LEVL Studio (${formatCurrency(annualLevlCost)}/yr)`, highlight: true },
        ];
      }
      case "hospitality-poststay": {
        const converted = Math.round((v("annualGuests") * v("postStayPct")) / 100);
        const annualMemberRev = converted * v("monthlyFee") * 12;
        const repeatStayRev = v("repeatBookings") * v("avgStayValue");
        const annualLevlCost = (499 + converted * 8) * 12;
        const netImpact = annualMemberRev + repeatStayRev - annualLevlCost;
        return [
          { label: "Post-Stay Annual Members", value: formatNumber(converted), sub: `${formatCurrency(annualMemberRev)}/yr subscription revenue` },
          { label: "Incremental Repeat Stays", value: formatCurrency(repeatStayRev), sub: `${v("repeatBookings")} repeat bookings @ ${formatCurrency(v("avgStayValue"))}` },
          { label: "Est. Annual Net Impact", value: formatCurrency(Math.max(0, netImpact)), sub: `Net of est. LEVL software (${formatCurrency(annualLevlCost)}/yr)`, highlight: true },
        ];
      }
      case "nutrition-recurring": {
        const annualSub = v("members") * v("monthlyPrice") * 12;
        const annualCohort = v("cohortSeats") * v("cohortFee");
        const annualLevl = (79 + v("members") * 4) * 12;
        const annualNet = annualSub + annualCohort - annualLevl;
        return [
          { label: "Annual Recurring Membership", value: formatCurrency(annualSub), sub: `${v("members")} members @ ${formatCurrency(v("monthlyPrice"))}/mo` },
          { label: "Guided Cohort Revenue", value: formatCurrency(annualCohort), sub: `${v("cohortSeats")} seats @ ${formatCurrency(v("cohortFee"))}` },
          { label: "Est. Annual Net Revenue", value: formatCurrency(Math.max(0, annualNet)), sub: `Net of est. LEVL Coach (${formatCurrency(annualLevl)}/yr)`, highlight: true },
        ];
      }
      case "brand-ltv": {
        const appUsers = Math.round((v("activeSubscribers") * v("appAdoptionPct")) / 100);
        const incrementalRev = appUsers * v("aov") * v("monthsAdded");
        const annualLevl = (499 + appUsers * 8) * 12;
        const netUpside = incrementalRev - annualLevl;
        return [
          { label: "Companion App Subscribers", value: formatNumber(appUsers), sub: `${v("appAdoptionPct")}% of ${formatNumber(v("activeSubscribers"))} subscribers` },
          { label: "Incremental Retained Revenue", value: formatCurrency(incrementalRev), sub: `+${v("monthsAdded")} mo avg retention @ ${formatCurrency(v("aov"))}/mo` },
          { label: "Est. Net Annual Retention Lift", value: formatCurrency(Math.max(0, netUpside)), sub: `After est. platform licensing (${formatCurrency(annualLevl)}/yr)`, highlight: true },
        ];
      }
      case "headless-build-savings": {
        const inHouseBuildCost = (v("engineers") * v("fullyLoadedSalary") * v("buildMonths")) / 12;
        const levlCostOverPeriod = (v("headlessAnnual") * v("buildMonths")) / 12;
        const directSavings = Math.max(0, inHouseBuildCost - levlCostOverPeriod);
        const monthsSaved = Math.max(3, v("buildMonths") - 2);
        return [
          { label: "Est. In-House Build Cost", value: formatCurrency(inHouseBuildCost), sub: `${v("engineers")} engineers × ${v("buildMonths")} months` },
          { label: "Time-to-Market Saved", value: `~${monthsSaved} mos`, sub: "Launch in ~6–8 weeks via Headless LEVL" },
          { label: "Direct Engineering Capital Saved", value: formatCurrency(directSavings), sub: `vs. est. ${formatCurrency(levlCostOverPeriod)} Headless license`, highlight: true },
        ];
      }
    }
  }, [config.mode, initialValues, values]);

  return (
    <div
      className="rounded-[20px] border overflow-hidden shadow-[0_12px_32px_rgba(14,22,19,0.05)]"
      style={{
        borderColor: tokens.hairline,
        backgroundColor: tokens.surfaceBg,
      }}
    >
      {/* Top Header Strip */}
      <div
        className="px-6 sm:px-8 py-6 border-b flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        style={{ borderColor: tokens.hairline }}
      >
        <div className="space-y-1.5">
          <div
            className="text-[11px] font-mono uppercase tracking-[0.14em]"
            style={{ color: tokens.accent }}
          >
            Editable Economics Model · Hypothetical Scenario
          </div>
          <h3
            className={`text-2xl sm:text-3xl ${tokens.displayFontClass}`}
            style={{ color: tokens.fg }}
          >
            {config.title}
          </h3>
          <p className="text-sm max-w-2xl" style={{ color: tokens.muted }}>
            {config.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setValues(initialValues)}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-mono uppercase tracking-wider cursor-pointer self-start sm:self-end hover:opacity-100 opacity-80 transition-opacity"
          style={{ color: tokens.fg, borderColor: tokens.hairlineStrong }}
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Reset defaults</span>
        </button>
      </div>

      {/* Live Architectural KPI Strip — Hairline Columns */}
      <div
        className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x border-b"
        style={{ borderColor: tokens.hairline }}
      >
        {outputs.map((out) => (
          <div
            key={out.label}
            className="px-6 sm:px-8 py-6 space-y-1"
            style={{
              borderColor: tokens.hairline,
              backgroundColor: out.highlight ? tokens.subtleBg : "transparent",
            }}
          >
            <div
              className="text-[11px] font-mono uppercase tracking-[0.12em]"
              style={{ color: out.highlight ? tokens.accent : tokens.muted }}
            >
              {out.label}
            </div>
            <div
              className={`text-3xl sm:text-4xl tabular-nums pt-1 ${
                world === "obsidian"
                  ? "font-sans font-semibold tracking-tight"
                  : "font-serif font-medium tracking-tight"
              }`}
              style={{ color: out.highlight ? tokens.accent : tokens.fg }}
            >
              {out.value}
            </div>
            <div className="text-xs" style={{ color: tokens.muted }}>
              {out.sub}
            </div>
          </div>
        ))}
      </div>

      {/* Editable Sliders Grid — Hairline Cells */}
      <div
        className="grid grid-cols-1 md:grid-cols-2 border-b"
        style={{ borderColor: tokens.hairline }}
      >
        {config.sliders.map((slider, idx) => {
          const val = values[slider.id] ?? slider.defaultValue;
          const inputId = `${baseId}-${slider.id}`;
          const displayVal = `${slider.prefix || ""}${formatNumber(val)}${slider.unit || ""}`;

          return (
            <div
              key={slider.id}
              className="px-6 sm:px-8 py-5 space-y-1.5 border-b md:odd:border-r"
              style={{
                borderColor: tokens.hairline,
                borderBottomWidth:
                  idx >= config.sliders.length - (config.sliders.length % 2 === 0 ? 2 : 1)
                    ? 0
                    : 1,
              }}
            >
              <div className="flex items-baseline justify-between gap-2">
                <label
                  htmlFor={inputId}
                  className="text-sm font-medium"
                  style={{ color: tokens.fg }}
                >
                  {slider.label}
                </label>
                <span
                  className="text-base font-mono font-semibold tabular-nums shrink-0"
                  style={{ color: tokens.accent }}
                >
                  {displayVal}
                </span>
              </div>

              <input
                id={inputId}
                type="range"
                min={slider.min}
                max={slider.max}
                step={slider.step}
                value={val}
                aria-valuetext={displayVal}
                onChange={(e) => handleChange(slider.id, Number(e.target.value))}
                className="business-range"
                style={
                  {
                    "--attr-min": slider.min,
                    "--attr-max": slider.max,
                    "--control-value": val,
                    "--slider-fill-color": tokens.accent,
                  } as React.CSSProperties
                }
              />

              <div
                className="flex items-center justify-between text-[10.5px] font-mono"
                style={{ color: tokens.muted }}
              >
                <span>
                  {slider.prefix || ""}
                  {formatNumber(slider.min)}
                  {slider.unit || ""}
                </span>
                <span>
                  {slider.prefix || ""}
                  {formatNumber(slider.max)}
                  {slider.unit || ""}
                </span>
              </div>

              {slider.helpText && (
                <p className="text-xs pt-0.5" style={{ color: tokens.muted }}>
                  {slider.helpText}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* Footnote */}
      <div
        className="px-6 sm:px-8 py-4 text-xs leading-relaxed"
        style={{ backgroundColor: tokens.subtleBg, color: tokens.muted }}
      >
        <strong style={{ color: tokens.fg }}>Hypothetical Illustration:</strong>{" "}
        {config.footnote}
      </div>
    </div>
  );
}
