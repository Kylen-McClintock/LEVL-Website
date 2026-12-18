"use client";

import React, { useState } from "react";
import type { BrandMockupConfig } from "@/data/business/types";
import type { VisualWorld } from "@/data/business/themes";
import { getShowcaseImage } from "@/components/app-showcase/IPhoneShowcaseFrame";
import { Play, Watch, Check } from "lucide-react";

interface BrandedPhonePreviewProps {
  config: BrandMockupConfig;
  world?: VisualWorld;
  backdropImage?: string;
  specimenLabel?: string;
  logoDataUrl?: string | null;
  showWatchCompanion?: boolean;
  activeTabOverride?: "today" | "applet" | "tiers";
  showTabSwitcher?: boolean;
  compact?: boolean;
  className?: string;
}

export function BrandedPhonePreview({
  config,
  world = "swiss",
  backdropImage,
  specimenLabel,
  logoDataUrl,
  showWatchCompanion = true,
  activeTabOverride,
  showTabSwitcher = true,
  compact = false,
  className = "",
}: BrandedPhonePreviewProps) {
  const [internalTab, setInternalTab] = useState<"today" | "applet" | "tiers">("today");
  const activeTab = activeTabOverride ?? internalTab;

  const isLightPhone =
    config.aesthetic === "ivory-clinical" || world === "swiss";

  const phonePalette = isLightPhone
    ? {
        bg: "#FAF9F6",
        surface: "#FFFFFF",
        subtle: "#F1EFE9",
        border: "#E3E1DA",
        fg: "#121716",
        muted: "#636965",
        bezel: "#1C1E21",
        rim: "rgba(255,255,255,0.22)",
      }
    : {
        bg: "#090E0C",
        surface: "#101715",
        subtle: "#16201D",
        border: "rgba(255,255,255,0.10)",
        fg: "#FFFFFF",
        muted: "#8C9C95",
        bezel: "#1A1E26",
        rim: "rgba(255,255,255,0.16)",
      };

  const initials = config.brandName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || "")
    .join("");

  const screenshotSrc = getShowcaseImage(
    config.featuredApplet.screenshotSlug,
    isLightPhone ? "light" : "dark"
  );

  return (
    <div className={`relative w-full h-full ${className}`}>
      {/* Rounded Real Microscopy / Nature Exhibition Stage */}
      <div
        className="relative w-full h-full rounded-[22px] overflow-hidden flex items-center justify-center ring-1 ring-[#121716]/12 shadow-[0_22px_54px_rgba(14,22,19,0.14)]"
        style={{
          minHeight: compact ? "440px" : "560px",
          backgroundColor: "#080D0B",
        }}
      >
        {backdropImage && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={backdropImage}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        {/* Balanced photographic vignette keeping microscopy/nature vivid */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(8,13,11,0.40) 0%, rgba(8,13,11,0.12) 38%, rgba(8,13,11,0.18) 68%, rgba(8,13,11,0.54) 100%)",
          }}
        />

        {/* Top Dark Translucent Specimen Pill (Exact LEVL Platform Signature) */}
        {!compact && (
          <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2">
            <span className="platform-specimen-pill inline-flex items-center gap-2 px-3 py-1.5 rounded-full font-mono text-[9.5px] tracking-[0.11em] uppercase text-white/95">
              <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] shrink-0" />
              <span className="truncate">
                {specimenLabel || "LIVE WHITE-LABEL PREVIEW · POWERED BY LEVL"}
              </span>
            </span>
            <span className="platform-specimen-pill px-2.5 py-1 rounded-full font-mono text-[9.5px] tracking-[0.08em] uppercase text-white/85">
              {config.brandName}
            </span>
          </div>
        )}

        {/* Hardware Composition: Titanium iPhone + Optional Paired Watch */}
        <div
          className={`relative z-10 flex items-end justify-center gap-4 px-5 ${
            compact ? "py-6" : "pt-16 pb-24"
          }`}
        >
          {/* Titanium iPhone 16 Pro Shell */}
          <div
            className={`relative rounded-[40px] p-[6px] shadow-[0_36px_90px_-16px_rgba(0,0,0,0.65)] ${
              compact ? "w-[264px]" : "w-[286px] sm:w-[300px]"
            }`}
            style={{
              background:
                "linear-gradient(145deg, #43474E 0%, #17191D 45%, #2B2F36 100%)",
            }}
          >
            <div
              className="rounded-[34px] overflow-hidden border"
              style={{
                backgroundColor: phonePalette.bg,
                borderColor: phonePalette.rim,
                color: phonePalette.fg,
              }}
            >
              {/* Status Bar */}
              <div
                className="px-5 pt-2.5 pb-2 flex items-center justify-between text-[10px] font-mono"
                style={{ color: phonePalette.muted }}
              >
                <span>9:41</span>
                <div className="w-16 h-3.5 rounded-full bg-black" aria-hidden="true" />
                <span>5G</span>
              </div>

              {/* Clean Brand Masthead */}
              <div
                className="px-4 pb-3 border-b flex items-center justify-between gap-2"
                style={{ borderColor: phonePalette.border }}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {logoDataUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={logoDataUrl}
                      alt={`${config.brandName} logo`}
                      className="w-7 h-7 rounded-lg object-cover shrink-0 border"
                      style={{ borderColor: phonePalette.border }}
                    />
                  ) : (
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center text-[10px] font-bold tracking-wider shrink-0"
                      style={{
                        backgroundColor: config.primaryColor,
                        color: "#FFFFFF",
                      }}
                    >
                      {initials || "LV"}
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold tracking-[0.1em] uppercase truncate">
                      {config.brandName}
                    </div>
                    <div
                      className="text-[9.5px] truncate"
                      style={{ color: phonePalette.muted }}
                    >
                      {config.tagline}
                    </div>
                  </div>
                </div>
                <span
                  className="text-[8.5px] font-mono uppercase tracking-wider shrink-0"
                  style={{ color: phonePalette.muted }}
                >
                  LEVL
                </span>
              </div>

              {/* Minimal Underline Tabs */}
              {showTabSwitcher && (
                <div
                  className="grid grid-cols-3 border-b text-[10px] font-medium"
                  style={{ borderColor: phonePalette.border }}
                >
                  {(
                    [
                      { id: "today", label: "Protocol" },
                      { id: "applet", label: "Live Applet" },
                      {
                        id: "tiers",
                        label: config.membershipTiers ? "Tiers" : "Verified",
                      },
                    ] as const
                  ).map((t) => {
                    const selected = activeTab === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setInternalTab(t.id)}
                        className="py-2 text-center cursor-pointer transition-colors relative"
                        style={{
                          color: selected ? phonePalette.fg : phonePalette.muted,
                          fontWeight: selected ? 700 : 500,
                        }}
                      >
                        {t.label}
                        {selected && (
                          <span
                            className="absolute inset-x-3 bottom-0 h-[2px] rounded-full"
                            style={{ backgroundColor: config.primaryColor }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Screen Body */}
              <div
                className={`p-4 space-y-3 ${
                  compact ? "min-h-[330px]" : "min-h-[360px]"
                }`}
              >
                {activeTab === "today" && (
                  <>
                    <div
                      className="pb-3 border-b space-y-1.5"
                      style={{ borderColor: phonePalette.border }}
                    >
                      <div
                        className="text-[10px] font-mono uppercase tracking-wider flex items-center justify-between"
                        style={{ color: phonePalette.muted }}
                      >
                        <span>{config.headlineMetricLabel}</span>
                        <span>{config.memberName}</span>
                      </div>
                      <div className="flex items-baseline justify-between gap-2">
                        <div
                          className="text-2xl font-serif font-medium tracking-tight tabular-nums whitespace-nowrap shrink-0"
                          style={{ color: phonePalette.fg }}
                        >
                          {config.headlineMetricValue}
                        </div>
                        <div
                          className="text-[10px] font-mono font-medium text-right leading-tight"
                          style={{ color: config.primaryColor }}
                        >
                          {config.headlineMetricDelta}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3 pt-1.5">
                        {config.secondaryMetrics.map((m) => (
                          <div key={m.label}>
                            <div
                              className="text-[9px] font-mono uppercase tracking-wider"
                              style={{ color: phonePalette.muted }}
                            >
                              {m.label}
                            </div>
                            <div className="text-xs font-semibold tabular-nums mt-0.5">
                              {m.value}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Featured Live Applet Bar */}
                    <div
                      className="p-3 rounded-[12px] border flex items-center justify-between gap-2"
                      style={{
                        backgroundColor: phonePalette.subtle,
                        borderColor: phonePalette.border,
                      }}
                    >
                      <div className="min-w-0">
                        <div
                          className="text-[8.5px] font-mono font-bold uppercase tracking-[0.12em]"
                          style={{ color: config.primaryColor }}
                        >
                          {config.featuredApplet.liveTag}
                        </div>
                        <div className="text-xs font-semibold truncate mt-0.5">
                          {config.featuredApplet.name}
                        </div>
                        <div
                          className="text-[10px] truncate"
                          style={{ color: phonePalette.muted }}
                        >
                          {config.featuredApplet.detail}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setInternalTab("applet")}
                        aria-label={`Inspect live ${config.featuredApplet.name} screen`}
                        className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-white cursor-pointer hover:opacity-90"
                        style={{ backgroundColor: config.primaryColor }}
                      >
                        <Play className="w-3 h-3 fill-current ml-0.5" aria-hidden="true" />
                      </button>
                    </div>

                    {/* Daily Coordinated Schedule */}
                    <div className="divide-y" style={{ borderColor: phonePalette.border }}>
                      {config.dailyStack.slice(0, 3).map((item) => (
                        <div
                          key={item.title}
                          className="py-2 flex items-center justify-between gap-2"
                          style={{ borderColor: phonePalette.border }}
                        >
                          <div className="min-w-0">
                            <div className="text-[11px] font-semibold truncate">
                              {item.title}
                            </div>
                            <div
                              className="text-[9.5px] font-mono truncate"
                              style={{ color: phonePalette.muted }}
                            >
                              {item.time} · {item.meta}
                            </div>
                          </div>
                          <span
                            className="text-[9px] font-mono shrink-0"
                            style={{ color: config.primaryColor }}
                          >
                            {item.verifiedTag}
                          </span>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {activeTab === "applet" && (
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span
                        className="text-[9.5px] font-mono uppercase tracking-wider"
                        style={{ color: config.primaryColor }}
                      >
                        Real Production Applet · Re-Themed
                      </span>
                      <Watch
                        className="w-3.5 h-3.5"
                        style={{ color: phonePalette.muted }}
                        aria-hidden="true"
                      />
                    </div>
                    <div
                      className="rounded-[12px] overflow-hidden border aspect-[9/14] max-h-[285px] mx-auto relative"
                      style={{ borderColor: phonePalette.border }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={screenshotSrc}
                        alt={`Real LEVL ${config.featuredApplet.name} production interface`}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div
                      className="text-[10px] leading-snug"
                      style={{ color: phonePalette.muted }}
                    >
                      {config.featuredApplet.detail}
                    </div>
                  </div>
                )}

                {activeTab === "tiers" && (
                  <div className="divide-y" style={{ borderColor: phonePalette.border }}>
                    {config.membershipTiers ? (
                      config.membershipTiers.map((tier) => (
                        <div
                          key={tier.name}
                          className="py-3 space-y-1"
                          style={{ borderColor: phonePalette.border }}
                        >
                          <div className="flex items-baseline justify-between">
                            <span className="text-xs font-bold">{tier.name}</span>
                            <span
                              className="text-xs font-mono font-bold"
                              style={{ color: config.primaryColor }}
                            >
                              {tier.price}
                            </span>
                          </div>
                          <p
                            className="text-[10.5px] leading-snug"
                            style={{ color: phonePalette.muted }}
                          >
                            {tier.highlight}
                          </p>
                        </div>
                      ))
                    ) : (
                      [
                        {
                          t: "Pre-Flight Temporal Spacing",
                          d: "Separates cold immersion from lifting & resolves CYP3A4 clashes automatically.",
                        },
                        {
                          t: "80/20 Survival Shield",
                          d: "Adapts daily stacks automatically when sleep debt or travel strikes.",
                        },
                        {
                          t: "Open LEVL Interoperability",
                          d: "Unifies authorized trainer, clinic, and creator routines without overlap.",
                        },
                      ].map((row) => (
                        <div
                          key={row.t}
                          className="py-3 flex items-start gap-2"
                          style={{ borderColor: phonePalette.border }}
                        >
                          <Check
                            className="w-3.5 h-3.5 shrink-0 mt-0.5"
                            style={{ color: config.primaryColor }}
                            aria-hidden="true"
                          />
                          <div>
                            <div className="text-xs font-semibold">{row.t}</div>
                            <div
                              className="text-[10.5px] leading-snug mt-0.5"
                              style={{ color: phonePalette.muted }}
                            >
                              {row.d}
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Optional Paired Titanium Watch Companion */}
          {showWatchCompanion && !compact && (
            <div
              className="hidden sm:flex flex-col items-center mb-3"
              aria-label="Paired smartwatch companion"
            >
              <div
                className="w-[104px] h-[124px] rounded-[28px] p-[5px] shadow-[0_24px_60px_-10px_rgba(0,0,0,0.65)]"
                style={{
                  background:
                    "linear-gradient(145deg, #525760 0%, #1F2329 50%, #3A3F47 100%)",
                }}
              >
                <div className="w-full h-full rounded-[23px] bg-[#070B09] text-white flex flex-col items-center justify-center p-2.5 relative">
                  <svg viewBox="0 0 80 80" className="w-16 h-16" aria-hidden="true">
                    <circle
                      cx="40"
                      cy="40"
                      r="32"
                      fill="none"
                      stroke="rgba(255,255,255,0.14)"
                      strokeWidth="4"
                    />
                    <circle
                      cx="40"
                      cy="40"
                      r="32"
                      fill="none"
                      stroke={config.primaryColor}
                      strokeWidth="4"
                      strokeDasharray="155 201"
                      strokeLinecap="round"
                      transform="rotate(-90 40 40)"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-base font-mono font-bold tabular-nums leading-none">
                      138
                    </span>
                    <span className="text-[8px] font-mono uppercase tracking-wider text-slate-400 mt-0.5">
                      BPM · Z2
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Signature Frosted Translucent White Rounded Info Dock */}
        {!compact && (
          <div className="absolute bottom-3.5 left-3.5 right-3.5 z-20">
            <div className="platform-glass-dock--airy rounded-[13px] px-4 py-2.5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="font-serif text-[16px] leading-snug text-[#121716] truncate">
                  {config.featuredApplet.name} · {config.headlineMetricValue}
                </div>
                <div className="font-mono text-[9px] uppercase tracking-[0.09em] text-[#4B5753] truncate">
                  {config.illustrativeLabel} · {config.featuredApplet.detail}
                </div>
              </div>
              <span className="shrink-0 font-mono text-[9.5px] font-medium px-2.5 py-1 rounded-full bg-[#121716] text-white tracking-[0.06em] uppercase">
                LEVL OS
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
