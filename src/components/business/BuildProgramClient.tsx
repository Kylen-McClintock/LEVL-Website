"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { BusinessShell } from "@/components/business/BusinessShell";
import { BrandedPhonePreview } from "@/components/business/BrandedPhonePreview";
import { BusinessInquiryForm } from "@/components/business/BusinessInquiryForm";
import { BUSINESS_SEGMENTS, getSegmentBySlug } from "@/data/business/segments";
import {
  WORLD_TOKENS,
  SEGMENT_WORLD_MAP,
  SEGMENT_HERO_IMAGE,
  SEGMENT_SPECIMEN_LABEL,
  type VisualWorld,
} from "@/data/business/themes";
import type { BrandMockupConfig, SegmentSlug } from "@/data/business/types";
import { Upload, X, Presentation, ArrowRight, Check } from "lucide-react";

const FEATURE_OPTIONS = [
  { id: "biosync", label: "Wearable BioSync (HealthKit / Health Connect / CGM)" },
  { id: "applets", label: "Live Sensor-Connected LEVL Applets" },
  { id: "compiler", label: "Content-to-Protocol Compiler" },
  { id: "aicoach", label: "Branded AI Coach (Partner-Approved Content)" },
  { id: "bloodwork", label: "AI Bloodwork PDF Dashboard" },
  { id: "methylation", label: "Prospective At-Home Methylation Testing Hook" },
  { id: "challenges", label: "Community Longevity Challenges" },
  { id: "commerce", label: "Partner / Third-Party / LEVL Supplement Commerce" },
];

const PROTOCOL_OPTIONS = [
  { id: "sunlight", label: "Morning Sunlight Anchoring", time: "07:15 AM", meta: "NOAA Solar Lux Applet", tag: "V3 Applet", slug: "applet-sunlight" },
  { id: "zone2", label: "Zone 2 Aerobic Base Cardio", time: "12:30 PM", meta: "45m · Live Watch HR Lock", tag: "V3 Watch", slug: "applet-zone2" },
  { id: "cold", label: "Cold Water Immersion (50°F)", time: "08:00 AM", meta: "3m Søberg Shock Gate · 4h+ from lift", tag: "V3–V4", slug: "applet-thermal" },
  { id: "sauna", label: "Finnish Dry Sauna (180°F)", time: "05:30 PM", meta: "20m · HSP-70 & Core Temp Applet", tag: "V3–V4", slug: "applet-sauna" },
  { id: "strength", label: "Centenarian Strength & Grip", time: "04:30 PM", meta: "45m · 80/20 Auto-Adapt Shield", tag: "V3 Watch", slug: "applet-centenarian" },
  { id: "fasting", label: "Circadian Eating Window (14:10)", time: "06:30 PM", meta: "3h pre-sleep cutoff · Metabolic Dial", tag: "V2 Applet", slug: "applet-fasting" },
  { id: "breathwork", label: "Cyclic Sighing / 4-7-8 Breath", time: "09:30 PM", meta: "5m Stanford RCT / Zen Pacer", tag: "V2 Applet", slug: "applet-breathwork" },
  { id: "supplements", label: "Timed Supplement & Stack Sync", time: "09:15 PM", meta: "Spacing-checked circadian stack", tag: "V2 Verified", slug: "intel-longevity-score" },
];

const CURATED_COLORS = [
  { label: "Clinical Emerald", hex: "#0B6E4F" },
  { label: "Surgical Teal", hex: "#10B981" },
  { label: "Brushed Bronze", hex: "#9A6E3F" },
  { label: "Obsidian Ink", hex: "#0E1111" },
  { label: "Telemetry Blue", hex: "#0EA5E9" },
  { label: "Deep Indigo", hex: "#4F46E5" },
];

function formatUsd(n: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Math.round(n));
}

export function BuildProgramClient() {
  const tokens = WORLD_TOKENS.obsidian;
  const searchParams = useSearchParams();
  const initialSlug = (searchParams.get("segment") as SegmentSlug) || "creators";
  const initialSeg = getSegmentBySlug(initialSlug) || BUSINESS_SEGMENTS[0];

  const [segmentSlug, setSegmentSlug] = useState<SegmentSlug>(initialSeg.slug);
  const [brandName, setBrandName] = useState(initialSeg.mockup.brandName);
  const [tagline, setTagline] = useState(initialSeg.mockup.tagline);
  const [logoDataUrl, setLogoDataUrl] = useState<string | null>(null);
  const [previewWorld, setPreviewWorld] = useState<VisualWorld>(
    SEGMENT_WORLD_MAP[initialSeg.slug]
  );
  const [primaryColor, setPrimaryColor] = useState(
    SEGMENT_WORLD_MAP[initialSeg.slug] === "swiss"
      ? "#0B6E4F"
      : SEGMENT_WORLD_MAP[initialSeg.slug] === "luxury"
      ? "#9A6E3F"
      : "#10B981"
  );
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    "biosync",
    "applets",
    "aicoach",
    "bloodwork",
  ]);
  const [selectedProtocols, setSelectedProtocols] = useState<string[]>([
    "sunlight",
    "zone2",
    "sauna",
    "breathwork",
  ]);
  const [memberCount, setMemberCount] = useState(
    initialSeg.slug === "creators" ? 500 : 150
  );
  const [monthlyPrice, setMonthlyPrice] = useState(
    initialSeg.slug === "creators"
      ? 29
      : initialSeg.slug === "medspas"
      ? 249
      : initialSeg.slug === "clinics"
      ? 399
      : 99
  );
  const [tierName, setTierName] = useState("Core Longevity Membership");
  const [vipPrice, setVipPrice] = useState(
    initialSeg.slug === "creators" ? 79 : 299
  );

  const handleSegmentChange = (slug: SegmentSlug) => {
    const seg = getSegmentBySlug(slug);
    if (!seg) return;
    setSegmentSlug(slug);
    setBrandName(seg.mockup.brandName);
    setTagline(seg.mockup.tagline);
    const w = SEGMENT_WORLD_MAP[slug];
    setPreviewWorld(w);
    setPrimaryColor(w === "swiss" ? "#0B6E4F" : w === "luxury" ? "#9A6E3F" : "#10B981");
    setMemberCount(slug === "creators" ? 500 : 150);
    setMonthlyPrice(
      slug === "creators" ? 29 : slug === "medspas" ? 249 : slug === "clinics" ? 399 : 99
    );
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setLogoDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const toggleItem = (
    list: string[],
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    id: string
  ) => {
    setter(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
  };

  const activeSegment = getSegmentBySlug(segmentSlug) || BUSINESS_SEGMENTS[0];

  const liveMockupConfig: BrandMockupConfig = useMemo(() => {
    const chosenProtocols = PROTOCOL_OPTIONS.filter((p) =>
      selectedProtocols.includes(p.id)
    );
    const primaryProtocol = chosenProtocols[0] || PROTOCOL_OPTIONS[0];

    return {
      brandName: brandName.trim() || "YOUR BRAND",
      tagline: tagline.trim() || "Personalized Longevity Program",
      illustrativeLabel: "Live Interactive Program Preview",
      aesthetic: previewWorld === "obsidian" ? "pro-hud" : "ivory-clinical",
      primaryColor,
      accentColor: primaryColor,
      memberName: "Claire",
      headlineMetricLabel:
        segmentSlug === "clinics"
          ? "LEVL Pace (Tier 3B Est.)"
          : segmentSlug === "gyms"
          ? "Functional Fitness Age"
          : "Daily Protocol Pace",
      headlineMetricValue:
        segmentSlug === "clinics"
          ? "0.84×"
          : segmentSlug === "gyms"
          ? "31 yrs"
          : "88 / 92",
      headlineMetricDelta: `${chosenProtocols.length} active protocols`,
      secondaryMetrics: [
        { label: "Features Active", value: `${selectedFeatures.length} modules` },
        { label: "BioSync Status", value: selectedFeatures.includes("biosync") ? "Connected" : "Optional" },
      ],
      featuredApplet: {
        name: primaryProtocol.label,
        detail: primaryProtocol.meta,
        liveTag: "CONFIGURED APPLET",
        screenshotSlug: primaryProtocol.slug,
      },
      dailyStack: (chosenProtocols.length > 0 ? chosenProtocols : PROTOCOL_OPTIONS.slice(0, 3)).map(
        (p) => ({
          time: p.time,
          title: p.label,
          meta: p.meta,
          verifiedTag: p.tag,
        })
      ),
      membershipTiers: [
        {
          name: tierName || "Core Membership",
          price: `$${monthlyPrice}/mo`,
          highlight: `${selectedProtocols.length} protocols · ${selectedFeatures.length} LEVL modules`,
        },
        {
          name: "VIP / Concierge Tier",
          price: `$${vipPrice}/mo`,
          highlight: "Adds priority reviews, bloodwork cadence & challenges",
        },
      ],
    };
  }, [
    brandName,
    tagline,
    previewWorld,
    primaryColor,
    segmentSlug,
    selectedFeatures,
    selectedProtocols,
    tierName,
    monthlyPrice,
    vipPrice,
  ]);

  const grossMonthly = memberCount * monthlyPrice;
  const grossAnnual = grossMonthly * 12;
  const isCreatorModel = segmentSlug === "creators";
  const estimatedPartnerAnnual = isCreatorModel
    ? grossAnnual * 0.8
    : Math.max(0, grossAnnual - (249 + memberCount * 6) * 12);

  const customDeckUrl = `/business/decks/?deck=${encodeURIComponent(
    activeSegment.defaultDeckId
  )}&brand=${encodeURIComponent(brandName || activeSegment.mockup.brandName)}&members=${memberCount}&price=${monthlyPrice}&world=${previewWorld}`;

  const programSnapshot = JSON.stringify(
    {
      segment: segmentSlug,
      brandName,
      tagline,
      visualWorld: previewWorld,
      primaryColor,
      features: selectedFeatures,
      protocols: selectedProtocols,
      pricingHypothesis: {
        tierName,
        monthlyPrice,
        vipPrice,
        estimatedMembers: memberCount,
        hypotheticalAnnualGross: grossAnnual,
      },
    },
    null,
    2
  );

  return (
    <BusinessShell world="obsidian">
      {/* Header Band */}
      <section className="border-b py-14 sm:py-20" style={{ borderColor: tokens.hairline }}>
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div
              className="text-[11px] font-mono uppercase tracking-[0.16em]"
              style={{ color: tokens.accent }}
            >
              Interactive Configuration Studio · Real-Time White-Label Preview
            </div>
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-sans font-semibold tracking-[-0.03em] leading-[1.06]">
              Build your longevity program.
            </h1>
            <p className="text-base sm:text-lg leading-relaxed" style={{ color: tokens.body }}>
              Configure your business type, brand identity, logo, protocols, and
              membership tiers—preview your live branded app immediately, then
              export a custom-branded pitch deck or request a walkthrough.
            </p>
          </div>
          <div className="text-xs font-mono uppercase tracking-wider shrink-0" style={{ color: tokens.muted }}>
            One Platform · Self-Service Architecture
          </div>
        </div>
      </section>

      {/* Main 2-Column Studio */}
      <section className="border-b" style={{ borderColor: tokens.hairline }}>
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
          <div
            className="grid grid-cols-1 lg:grid-cols-12 lg:divide-x"
            style={{ borderColor: tokens.hairline }}
          >
            {/* Left 7 Columns: Configuration Controls */}
            <div className="lg:col-span-7 py-10 lg:pr-10 space-y-10">
              {/* Step 1: Industry */}
              <div className="space-y-3">
                <div className="text-[11px] font-mono uppercase tracking-[0.14em]" style={{ color: tokens.accent }}>
                  01 · Business Type
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {BUSINESS_SEGMENTS.map((seg) => {
                    const active = seg.slug === segmentSlug;
                    return (
                      <button
                        key={seg.slug}
                        type="button"
                        aria-pressed={active}
                        onClick={() => handleSegmentChange(seg.slug)}
                        className="p-3 rounded-[12px] border text-left text-xs font-medium cursor-pointer transition-colors"
                        style={{
                          borderColor: active ? tokens.accent : tokens.hairline,
                          backgroundColor: active ? tokens.accent : tokens.surfaceBg,
                          color: active ? "#09120F" : tokens.body,
                        }}
                      >
                        {seg.shortName}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Brand Identity & Logo */}
              <div className="space-y-4 pt-6 border-t" style={{ borderColor: tokens.hairline }}>
                <div className="text-[11px] font-mono uppercase tracking-[0.14em]" style={{ color: tokens.accent }}>
                  02 · Brand Identity, Logo &amp; Aesthetic World
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="builder-brand-name" className="text-xs font-mono uppercase tracking-wider" style={{ color: tokens.muted }}>
                      Business / Brand Name
                    </label>
                    <input
                      id="builder-brand-name"
                      type="text"
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      className="min-h-[46px] w-full rounded-[12px] border px-3.5 py-2 text-sm bg-[#101715] text-white"
                      style={{ borderColor: tokens.hairlineStrong }}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="builder-tagline" className="text-xs font-mono uppercase tracking-wider" style={{ color: tokens.muted }}>
                      Program Tagline
                    </label>
                    <input
                      id="builder-tagline"
                      type="text"
                      value={tagline}
                      onChange={(e) => setTagline(e.target.value)}
                      className="min-h-[46px] w-full rounded-[12px] border px-3.5 py-2 text-sm bg-[#101715] text-white"
                      style={{ borderColor: tokens.hairlineStrong }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                  {/* Logo Upload */}
                  <div className="space-y-1.5">
                    <span className="text-xs font-mono uppercase tracking-wider block" style={{ color: tokens.muted }}>
                      Upload Brand Logo (Local Preview)
                    </span>
                    <div className="flex items-center gap-3">
                      <label
                        htmlFor="builder-logo-upload"
                        className="min-h-[44px] px-4 rounded-full border inline-flex items-center gap-2 text-xs font-medium cursor-pointer hover:bg-white/5"
                        style={{ borderColor: tokens.hairlineStrong, color: tokens.fg }}
                      >
                        <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{logoDataUrl ? "Replace Logo" : "Upload PNG / JPG / SVG"}</span>
                      </label>
                      <input
                        id="builder-logo-upload"
                        type="file"
                        accept="image/*"
                        onChange={handleLogoUpload}
                        className="visually-hidden"
                      />
                      {logoDataUrl && (
                        <button
                          type="button"
                          onClick={() => setLogoDataUrl(null)}
                          className="text-xs font-mono text-slate-400 hover:text-white inline-flex items-center gap-1 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Clear</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Aesthetic World */}
                  <div className="space-y-1.5">
                    <span className="text-xs font-mono uppercase tracking-wider block" style={{ color: tokens.muted }}>
                      App &amp; Stage Aesthetic
                    </span>
                    <div className="grid grid-cols-3 rounded-full overflow-hidden border p-0.5" style={{ borderColor: tokens.hairlineStrong }}>
                      {(
                        [
                          { id: "swiss", label: "Gallery Light" },
                          { id: "obsidian", label: "Dark Micro" },
                          { id: "luxury", label: "Sanctuary" },
                        ] as const
                      ).map((w) => (
                        <button
                          key={w.id}
                          type="button"
                          aria-pressed={previewWorld === w.id}
                          onClick={() => setPreviewWorld(w.id)}
                          className="py-2 rounded-full text-xs font-medium cursor-pointer transition-colors"
                          style={{
                            backgroundColor:
                              previewWorld === w.id ? tokens.accent : "transparent",
                            color: previewWorld === w.id ? "#09120F" : tokens.muted,
                          }}
                        >
                          {w.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Color Palette */}
                <div className="space-y-2">
                  <span className="text-xs font-mono uppercase tracking-wider block" style={{ color: tokens.muted }}>
                    Brand Accent Color
                  </span>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {CURATED_COLORS.map((c) => (
                      <button
                        key={c.hex}
                        type="button"
                        onClick={() => setPrimaryColor(c.hex)}
                        aria-label={`Select ${c.label}`}
                        className="px-3 py-1.5 rounded-full border text-xs flex items-center gap-2 cursor-pointer"
                        style={{
                          borderColor:
                            primaryColor.toLowerCase() === c.hex.toLowerCase()
                              ? "#FFFFFF"
                              : tokens.hairline,
                        }}
                      >
                        <span
                          className="w-3 h-3 rounded-full border border-white/25"
                          style={{ backgroundColor: c.hex }}
                          aria-hidden="true"
                        />
                        <span>{c.label}</span>
                      </button>
                    ))}
                    <label className="px-3 py-1.5 rounded-full border text-xs flex items-center gap-2 cursor-pointer" style={{ borderColor: tokens.hairline }}>
                      <span>Custom:</span>
                      <input
                        type="color"
                        value={primaryColor}
                        onChange={(e) => setPrimaryColor(e.target.value)}
                        className="w-5 h-5 bg-transparent border-0 cursor-pointer"
                      />
                    </label>
                  </div>
                </div>
              </div>

              {/* Step 3: Protocols */}
              <div className="space-y-3 pt-6 border-t" style={{ borderColor: tokens.hairline }}>
                <div className="text-[11px] font-mono uppercase tracking-[0.14em]" style={{ color: tokens.accent }}>
                  03 · Recommended Daily Protocols &amp; Applets ({selectedProtocols.length} Selected)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {PROTOCOL_OPTIONS.map((p) => {
                    const checked = selectedProtocols.includes(p.id);
                    return (
                      <button
                        key={p.id}
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => toggleItem(selectedProtocols, setSelectedProtocols, p.id)}
                        className="p-3.5 rounded-[14px] border text-left flex items-start justify-between gap-3 cursor-pointer transition-colors"
                        style={{
                          borderColor: checked ? tokens.accent : tokens.hairline,
                          backgroundColor: checked ? "rgba(52,211,153,0.09)" : tokens.surfaceBg,
                        }}
                      >
                        <div>
                          <div className="text-xs font-semibold text-white">{p.label}</div>
                          <div className="text-[11px] font-mono mt-0.5" style={{ color: tokens.muted }}>
                            {p.meta}
                          </div>
                        </div>
                        <span
                          className="w-4 h-4 border flex items-center justify-center shrink-0 mt-0.5"
                          style={{
                            borderColor: checked ? tokens.accent : tokens.hairlineStrong,
                            backgroundColor: checked ? tokens.accent : "transparent",
                            color: "#05070B",
                          }}
                        >
                          {checked && <Check className="w-3 h-3 stroke-[3]" aria-hidden="true" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 4: Platform Features */}
              <div className="space-y-3 pt-6 border-t" style={{ borderColor: tokens.hairline }}>
                <div className="text-[11px] font-mono uppercase tracking-[0.14em]" style={{ color: tokens.accent }}>
                  04 · Platform Capabilities ({selectedFeatures.length} Enabled)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {FEATURE_OPTIONS.map((f) => {
                    const checked = selectedFeatures.includes(f.id);
                    return (
                      <label
                        key={f.id}
                        className="flex items-center gap-3 p-3 rounded-[12px] border text-xs cursor-pointer"
                        style={{
                          borderColor: checked ? tokens.accent : tokens.hairline,
                          backgroundColor: checked ? "rgba(16,185,129,0.07)" : "transparent",
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleItem(selectedFeatures, setSelectedFeatures, f.id)}
                          className="accent-emerald-500 w-4 h-4"
                        />
                        <span className="text-slate-200">{f.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Step 5: Membership Tiers & Hypothetical Revenue */}
              <div className="space-y-4 pt-6 border-t" style={{ borderColor: tokens.hairline }}>
                <div className="text-[11px] font-mono uppercase tracking-[0.14em]" style={{ color: tokens.accent }}>
                  05 · Membership Pricing &amp; Hypothetical Revenue Estimate
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="builder-tier-name" className="text-xs font-mono uppercase tracking-wider" style={{ color: tokens.muted }}>
                      Core Tier Name
                    </label>
                    <input
                      id="builder-tier-name"
                      type="text"
                      value={tierName}
                      onChange={(e) => setTierName(e.target.value)}
                      className="min-h-[46px] w-full rounded-[12px] border px-3.5 py-2 text-sm bg-[#101715] text-white"
                      style={{ borderColor: tokens.hairlineStrong }}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="builder-vip-price" className="text-xs font-mono uppercase tracking-wider" style={{ color: tokens.muted }}>
                      VIP Tier Monthly Price ($)
                    </label>
                    <input
                      id="builder-vip-price"
                      type="number"
                      min={19}
                      max={2000}
                      value={vipPrice}
                      onChange={(e) => setVipPrice(Number(e.target.value) || 0)}
                      className="min-h-[46px] w-full rounded-[12px] border px-3.5 py-2 text-sm font-mono bg-[#101715] text-white"
                      style={{ borderColor: tokens.hairlineStrong }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <label htmlFor="builder-members" style={{ color: tokens.body }}>
                        Estimated Paying Members
                      </label>
                      <span className="font-mono font-semibold" style={{ color: tokens.accent }}>
                        {memberCount.toLocaleString()}
                      </span>
                    </div>
                    <input
                      id="builder-members"
                      type="range"
                      min={20}
                      max={2500}
                      step={10}
                      value={memberCount}
                      onChange={(e) => setMemberCount(Number(e.target.value))}
                      className="business-range"
                      style={
                        {
                          "--attr-min": 20,
                          "--attr-max": 2500,
                          "--control-value": memberCount,
                          "--slider-fill-color": tokens.accent,
                        } as React.CSSProperties
                      }
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <label htmlFor="builder-price" style={{ color: tokens.body }}>
                        Core Monthly Price
                      </label>
                      <span className="font-mono font-semibold" style={{ color: tokens.accent }}>
                        ${monthlyPrice}/mo
                      </span>
                    </div>
                    <input
                      id="builder-price"
                      type="range"
                      min={9}
                      max={599}
                      step={5}
                      value={monthlyPrice}
                      onChange={(e) => setMonthlyPrice(Number(e.target.value))}
                      className="business-range"
                      style={
                        {
                          "--attr-min": 9,
                          "--attr-max": 599,
                          "--control-value": monthlyPrice,
                          "--slider-fill-color": tokens.accent,
                        } as React.CSSProperties
                      }
                    />
                  </div>
                </div>

                <div
                  className="grid grid-cols-1 sm:grid-cols-3 rounded-[16px] overflow-hidden border divide-y sm:divide-y-0 sm:divide-x"
                  style={{ borderColor: tokens.hairline, backgroundColor: tokens.surfaceBg }}
                >
                  <div className="p-4" style={{ borderColor: tokens.hairline }}>
                    <div className="text-[10px] font-mono uppercase" style={{ color: tokens.muted }}>
                      Gross Monthly Subscription
                    </div>
                    <div className="text-xl font-semibold tabular-nums mt-1">
                      {formatUsd(grossMonthly)}
                    </div>
                  </div>
                  <div className="p-4" style={{ borderColor: tokens.hairline }}>
                    <div className="text-[10px] font-mono uppercase" style={{ color: tokens.muted }}>
                      Gross Annual Volume
                    </div>
                    <div className="text-xl font-semibold tabular-nums mt-1">
                      {formatUsd(grossAnnual)}
                    </div>
                  </div>
                  <div className="p-4" style={{ borderColor: tokens.hairline }}>
                    <div className="text-[10px] font-mono uppercase" style={{ color: tokens.accent }}>
                      Est. Annual Partner Net*
                    </div>
                    <div className="text-xl font-semibold tabular-nums mt-1" style={{ color: tokens.accent }}>
                      {formatUsd(estimatedPartnerAnnual)}
                    </div>
                  </div>
                </div>
                <p className="text-[11px]" style={{ color: tokens.muted }}>
                  *Hypothetical estimate ({isCreatorModel ? "80% preliminary creator share" : "net of preliminary Studio tier estimate"}) before payment processing, taxes, and expenses.
                </p>
              </div>
            </div>

            {/* Right 5 Columns: Sticky Live Hardware Stage + Deck Generator */}
            <div className="lg:col-span-5 py-10 lg:pl-10">
              <div className="lg:sticky lg:top-24 space-y-6">
                <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.14em]" style={{ color: tokens.muted }}>
                  <span>Real-Time Branded Preview</span>
                  <span style={{ color: tokens.accent }}>{previewWorld} world</span>
                </div>

                <BrandedPhonePreview
                  config={liveMockupConfig}
                  world={previewWorld}
                  backdropImage={SEGMENT_HERO_IMAGE[segmentSlug]}
                  specimenLabel={SEGMENT_SPECIMEN_LABEL[segmentSlug]}
                  logoDataUrl={logoDataUrl}
                  showWatchCompanion
                />

                <div className="space-y-3">
                  <Link
                    href={customDeckUrl}
                    className="w-full py-3.5 px-5 rounded-full text-sm font-semibold inline-flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
                    style={{
                      backgroundColor: tokens.primaryBtnBg,
                      color: tokens.primaryBtnFg,
                    }}
                  >
                    <Presentation className="w-4 h-4" aria-hidden="true" />
                    <span>Generate Custom Branded Pitch Deck</span>
                  </Link>

                  <a
                    href="#submit-program"
                    className="w-full py-3.5 px-5 rounded-full border text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors hover:bg-white/5"
                    style={{ borderColor: tokens.hairlineStrong, color: tokens.fg }}
                  >
                    <span>Request Demo With This Configuration</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Attached Spec Lead Capture */}
      <section id="submit-program" className="py-20">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <BusinessInquiryForm
            world="obsidian"
            defaultSegment={segmentSlug}
            heading={`Preview ${brandName || "your brand"} with our founding team.`}
            subheading="Your configured brand identity, protocols, features, and hypothetical economics are attached automatically."
            programSnapshot={programSnapshot}
          />
        </div>
      </section>
    </BusinessShell>
  );
}
