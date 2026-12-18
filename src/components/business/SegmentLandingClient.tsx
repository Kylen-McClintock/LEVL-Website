"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { SegmentConfig } from "@/data/business/types";
import { BUSINESS_SEGMENTS } from "@/data/business/segments";
import {
  WORLD_TOKENS,
  SEGMENT_WORLD_MAP,
  SEGMENT_HERO_IMAGE,
  SEGMENT_SPECIMEN_LABEL,
  SEGMENT_EDITORIAL_PLATES,
} from "@/data/business/themes";
import { BusinessShell } from "@/components/business/BusinessShell";
import { BrandedPhonePreview } from "@/components/business/BrandedPhonePreview";
import { EditorialPlateCard } from "@/components/business/EditorialPlateCard";
import {
  LevlGradientIcon,
  GRADIENT_CYCLE,
  type LevlGradientKey,
  type LevlIconName,
} from "@/components/business/LevlGradientIcon";
import { SegmentInteractiveDemo } from "@/components/business/SegmentInteractiveDemo";
import { InteractiveRoiCalculator } from "@/components/business/InteractiveRoiCalculator";
import { BusinessInquiryForm } from "@/components/business/BusinessInquiryForm";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Presentation,
  Sparkles,
} from "lucide-react";

interface SegmentLandingClientProps {
  segment: SegmentConfig;
}

export function SegmentLandingClient({ segment }: SegmentLandingClientProps) {
  const world = SEGMENT_WORLD_MAP[segment.slug];
  const tokens = WORLD_TOKENS[world];
  const heroImage = SEGMENT_HERO_IMAGE[segment.slug];
  const specimenLabel = SEGMENT_SPECIMEN_LABEL[segment.slug];
  const [plateA, plateB] = SEGMENT_EDITORIAL_PLATES[segment.slug];

  const relatedSegments = BUSINESS_SEGMENTS.filter(
    (s) => s.slug !== segment.slug
  ).slice(0, 4);

  return (
    <BusinessShell world={world}>
      {/* ====================================================================
       * 1. HERO — EDITORIAL TYPOGRAPHY + REAL MICROSCOPY/NATURE STAGE
       * ==================================================================== */}
      <section
        className="border-b pt-10 sm:pt-14 pb-14 sm:pb-18"
        style={{ borderColor: tokens.hairline }}
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div
                className="inline-flex items-center gap-2.5 text-[10.5px] font-mono uppercase tracking-[0.15em]"
                style={{ color: tokens.accent }}
              >
                <span
                  className="w-5 h-px"
                  style={{ backgroundColor: tokens.accent }}
                />
                {segment.heroEyebrow}
              </div>

              <h1
                className={`text-[40px] sm:text-[54px] xl:text-[62px] leading-[1.02] ${tokens.displayFontClass}`}
                style={{ color: tokens.fg }}
              >
                {segment.heroHeadline}
              </h1>

              <p
                className="text-base sm:text-[17px] leading-[1.64] font-light max-w-xl"
                style={{ color: tokens.body }}
              >
                {segment.heroSubheadline}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href={`/business/build/?segment=${segment.slug}`}
                  className="px-5 py-3 rounded-full text-[13.5px] font-semibold tracking-tight inline-flex items-center gap-2 transition-opacity hover:opacity-90 shadow-[0_10px_24px_rgba(14,22,19,0.16)]"
                  style={{
                    backgroundColor: tokens.primaryBtnBg,
                    color: tokens.primaryBtnFg,
                  }}
                >
                  <span>{segment.primaryCtaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <Link
                  href={`/business/decks/?deck=${segment.defaultDeckId}`}
                  className="px-5 py-3 rounded-full text-[13.5px] font-medium border inline-flex items-center gap-2 transition-colors hover:opacity-85"
                  style={{
                    borderColor: tokens.hairlineStrong,
                    backgroundColor: tokens.surfaceBg,
                    color: tokens.fg,
                  }}
                >
                  <Presentation
                    className="w-4 h-4"
                    style={{ color: tokens.accent }}
                    aria-hidden="true"
                  />
                  <span>View {segment.shortName} Deck</span>
                </Link>
              </div>

              {/* Rounded Commercial Model Pill Card */}
              <div
                className="rounded-[16px] border px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                style={{
                  borderColor: tokens.hairline,
                  backgroundColor: tokens.surfaceBg,
                }}
              >
                <div className="space-y-0.5">
                  <div
                    className="text-[10px] font-mono uppercase tracking-[0.13em]"
                    style={{ color: tokens.accent }}
                  >
                    Recommended Commercial Model
                  </div>
                  <div
                    className="text-xs sm:text-sm font-medium"
                    style={{ color: tokens.fg }}
                  >
                    {segment.recommendedPlan}
                  </div>
                </div>
                <Link
                  href="/business/pricing/"
                  className="text-xs font-mono uppercase tracking-wider shrink-0 inline-flex items-center gap-1 hover:underline underline-offset-4"
                  style={{ color: tokens.accent }}
                >
                  <span>Pricing</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <BrandedPhonePreview
                config={segment.mockup}
                world={world}
                backdropImage={heroImage}
                specimenLabel={specimenLabel}
                showWatchCompanion={world === "obsidian" || segment.slug === "clinics"}
              />
            </div>
          </div>

          {/* ================================================================
           * 2-PLATE MICROSCOPY & NATURE EXHIBITION STRIP + ROUNDED KPI RIBBON
           * ================================================================ */}
          <div className="space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <EditorialPlateCard
                plate={plateA}
                minHeightClass="min-h-[260px] sm:min-h-[300px]"
                className="lg:col-span-7"
                priority
              />
              <EditorialPlateCard
                plate={plateB}
                minHeightClass="min-h-[260px] sm:min-h-[300px]"
                className="lg:col-span-5"
              />
            </div>

            {/* Rounded 3-Metric Opportunity Dock */}
            <div
              className="rounded-[20px] border grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x shadow-[0_10px_28px_rgba(14,22,19,0.04)]"
              style={{
                borderColor: tokens.hairline,
                backgroundColor: tokens.surfaceBg,
              }}
            >
              {segment.opportunitySummary.metrics.map((m) => (
                <div
                  key={m.label}
                  className="p-6 space-y-1"
                  style={{ borderColor: tokens.hairline }}
                >
                  <div
                    className="text-[10.5px] font-mono uppercase tracking-[0.12em]"
                    style={{ color: tokens.accent }}
                  >
                    {m.label}
                  </div>
                  <div
                    className={`text-2xl sm:text-[28px] ${tokens.displayFontClass}`}
                    style={{ color: tokens.fg }}
                  >
                    {m.value}
                  </div>
                  <div className="text-xs leading-relaxed" style={{ color: tokens.muted }}>
                    {m.note}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
       * 2. THE BUSINESS PROBLEM VS. OPPORTUNITY
       * ==================================================================== */}
      <section
        className="border-b py-20 sm:py-24"
        style={{ borderColor: tokens.hairline, backgroundColor: tokens.surfaceBg }}
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div
              className="inline-flex items-center gap-2.5 text-[10.5px] font-mono uppercase tracking-[0.14em]"
              style={{ color: tokens.accent }}
            >
              <span className="w-5 h-px" style={{ backgroundColor: tokens.accent }} />
              01 · Why Existing Tools Fall Short
            </div>
            <h2
              className={`text-3xl sm:text-4xl leading-[1.08] ${tokens.displayFontClass}`}
              style={{ color: tokens.fg }}
            >
              {segment.problemStatement.heading}
            </h2>
            <p
              className="text-[15px] leading-[1.64] font-light"
              style={{ color: tokens.body }}
            >
              {segment.problemStatement.description}
            </p>
          </div>

          <div className="lg:col-span-7 space-y-3.5">
            {segment.problemStatement.painPoints.map((p, idx) => (
              <div
                key={p.title}
                className="rounded-[18px] border p-5 sm:p-6 space-y-2.5"
                style={{
                  borderColor: tokens.hairline,
                  backgroundColor: tokens.pageBg,
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="inline-block font-mono text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full"
                    style={{
                      backgroundColor: tokens.accentSoft,
                      color: tokens.accent,
                    }}
                  >
                    0{idx + 1} · REAL-WORLD FRICTION
                  </span>
                  {p.businessImpact && (
                    <span
                      className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border"
                      style={{
                        borderColor: tokens.hairlineStrong,
                        color: tokens.muted,
                        backgroundColor: tokens.surfaceBg,
                      }}
                    >
                      {p.businessImpact}
                    </span>
                  )}
                </div>
                <h3 className="text-base font-semibold" style={{ color: tokens.fg }}>
                  {p.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: tokens.muted }}>
                  {p.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
       * 3. BESPOKE SEGMENT INTERACTIVE DEMONSTRATION
       * ==================================================================== */}
      <section
        id="demo"
        className="border-b py-20 sm:py-24"
        style={{ borderColor: tokens.hairline, backgroundColor: tokens.subtleBg }}
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div
                className="inline-flex items-center gap-2.5 text-[10.5px] font-mono uppercase tracking-[0.14em]"
                style={{ color: tokens.accent }}
              >
                <span className="w-5 h-px" style={{ backgroundColor: tokens.accent }} />
                02 · Interactive Product Demonstration
              </div>
              <h2
                className={`text-3xl sm:text-4xl leading-[1.08] ${tokens.displayFontClass}`}
                style={{ color: tokens.fg }}
              >
                {segment.demoTitle}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed font-light" style={{ color: tokens.body }}>
                {segment.demoSubtitle}
              </p>
            </div>
            <Link
              href={`/business/build/?segment=${segment.slug}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border text-xs font-medium shrink-0 transition-colors hover:opacity-85"
              style={{
                borderColor: tokens.hairlineStrong,
                backgroundColor: tokens.surfaceBg,
                color: tokens.fg,
              }}
            >
              <Sparkles
                className="w-3.5 h-3.5"
                style={{ color: tokens.accent }}
                aria-hidden="true"
              />
              <span>Customize with Your Brand Name &amp; Logo</span>
            </Link>
          </div>

          <SegmentInteractiveDemo kind={segment.demoKind} world={world} />
        </div>
      </section>

      {/* ====================================================================
       * 4. CAPABILITIES, USE CASES & MEMBER EXPERIENCE
       * ==================================================================== */}
      <section
        className="border-b py-20 sm:py-24"
        style={{ borderColor: tokens.hairline, backgroundColor: tokens.surfaceBg }}
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
          <div className="space-y-3.5 max-w-3xl">
            <div
              className="inline-flex items-center gap-2.5 text-[10.5px] font-mono uppercase tracking-[0.14em]"
              style={{ color: tokens.accent }}
            >
              <span className="w-5 h-px" style={{ backgroundColor: tokens.accent }} />
              03 · Platform Capabilities for {segment.shortName}
            </div>
            <h2
              className={`text-3xl sm:text-4xl leading-[1.08] ${tokens.displayFontClass}`}
              style={{ color: tokens.fg }}
            >
              {segment.opportunitySummary.heading}
            </h2>
            <p className="text-[15px] leading-[1.64] font-light" style={{ color: tokens.body }}>
              {segment.opportunitySummary.body}
            </p>
          </div>

          {/* Rounded Value Propositions Grid with Colorful LEVL Gradient Icons */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {segment.valuePropositions.map((vp, idx) => (
              <div
                key={vp.title}
                className="rounded-[20px] border p-6 sm:p-7 flex flex-col justify-between gap-4 hover:shadow-[0_14px_34px_rgba(14,22,19,0.06)] transition-shadow"
                style={{
                  borderColor: tokens.hairline,
                  backgroundColor: tokens.pageBg,
                }}
              >
                <div className="space-y-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <LevlGradientIcon
                      icon={(vp.icon as LevlIconName) || "sparkles"}
                      gradient={
                        (vp.gradient as LevlGradientKey) ||
                        GRADIENT_CYCLE[idx % GRADIENT_CYCLE.length]
                      }
                      size="md"
                    />
                    <span
                      className="inline-block text-[9.5px] font-mono uppercase tracking-[0.11em] px-2.5 py-1 rounded-full shrink-0"
                      style={{
                        backgroundColor: tokens.accentSoft,
                        color: tokens.accent,
                      }}
                    >
                      {vp.capabilityTag}
                    </span>
                  </div>
                  <h3 className="text-[16.5px] font-semibold leading-snug" style={{ color: tokens.fg }}>
                    {vp.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: tokens.muted }}>
                    {vp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Practical Deployment Scenarios */}
          <div className="space-y-5">
            <div
              className="text-[11px] font-mono uppercase tracking-[0.14em]"
              style={{ color: tokens.muted }}
            >
              Practical Deployment Scenarios
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {segment.useCases.map((uc) => (
                <div
                  key={uc.title}
                  className="rounded-[20px] border p-6 sm:p-7 space-y-4"
                  style={{
                    borderColor: tokens.hairline,
                    backgroundColor: tokens.pageBg,
                  }}
                >
                  <h3
                    className={`text-xl ${tokens.displayFontClass}`}
                    style={{ color: tokens.fg }}
                  >
                    {uc.title}
                  </h3>
                  <div className="space-y-2.5 text-sm">
                    <p style={{ color: tokens.muted }}>
                      <strong style={{ color: tokens.fg }}>Challenge:</strong>{" "}
                      {uc.scenario}
                    </p>
                    <p style={{ color: tokens.body }}>
                      <strong style={{ color: tokens.fg }}>With LEVL:</strong>{" "}
                      {uc.levlSolution}
                    </p>
                    <div
                      className="rounded-[12px] p-3 text-xs leading-relaxed"
                      style={{
                        backgroundColor: tokens.accentSoft,
                        color: tokens.accent,
                      }}
                    >
                      <strong>Commercial Outcome:</strong> {uc.outcome}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4-Step Member Experience Journey */}
          <div className="space-y-5">
            <div
              className="text-[11px] font-mono uppercase tracking-[0.14em]"
              style={{ color: tokens.muted }}
            >
              The Member Experience
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {segment.memberJourney.map((step) => (
                <div
                  key={step.step}
                  className="rounded-[18px] border p-5 space-y-2.5"
                  style={{
                    borderColor: tokens.hairline,
                    backgroundColor: tokens.pageBg,
                  }}
                >
                  <span
                    className="inline-block text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full"
                    style={{
                      backgroundColor: tokens.accentSoft,
                      color: tokens.accent,
                    }}
                  >
                    STEP {step.step}
                  </span>
                  <div className="text-base font-semibold" style={{ color: tokens.fg }}>
                    {step.title}
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed" style={{ color: tokens.muted }}>
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
       * 5. MONETIZATION & EDITABLE ROI CALCULATOR
       * ==================================================================== */}
      <section
        className="border-b py-20 sm:py-24"
        style={{ borderColor: tokens.hairline, backgroundColor: tokens.subtleBg }}
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="space-y-3 max-w-3xl">
            <div
              className="inline-flex items-center gap-2.5 text-[10.5px] font-mono uppercase tracking-[0.14em]"
              style={{ color: tokens.accent }}
            >
              <span className="w-5 h-px" style={{ backgroundColor: tokens.accent }} />
              04 · Business Model &amp; Unit Economics
            </div>
            <h2
              className={`text-3xl sm:text-4xl leading-[1.08] ${tokens.displayFontClass}`}
              style={{ color: tokens.fg }}
            >
              Monetization architectures built for recurring revenue.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {segment.monetizationModels.map((m) => (
              <div
                key={m.model}
                className="rounded-[20px] border p-6 sm:p-7 flex flex-col justify-between space-y-4 shadow-[0_8px_24px_rgba(14,22,19,0.04)]"
                style={{
                  borderColor: tokens.hairline,
                  backgroundColor: tokens.surfaceBg,
                }}
              >
                <div className="space-y-2.5">
                  <span
                    className="inline-block text-xs font-mono font-semibold px-3 py-1 rounded-full"
                    style={{
                      backgroundColor: tokens.accentSoft,
                      color: tokens.accent,
                    }}
                  >
                    {m.priceRange}
                  </span>
                  <h3 className="text-lg font-semibold" style={{ color: tokens.fg }}>
                    {m.model}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: tokens.body }}>
                    {m.mechanism}
                  </p>
                </div>
                <div
                  className="pt-4 border-t text-xs leading-relaxed"
                  style={{ borderColor: tokens.hairline, color: tokens.muted }}
                >
                  {m.example}
                </div>
              </div>
            ))}
          </div>

          <InteractiveRoiCalculator config={segment.roiCalculator} world={world} />
        </div>
      </section>

      {/* ====================================================================
       * 6. SCIENTIFIC CREDIBILITY, VERIFICATION & IMPLEMENTATION
       * ==================================================================== */}
      <section
        className="border-b py-20 sm:py-24"
        style={{ borderColor: tokens.hairline, backgroundColor: tokens.surfaceBg }}
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-5">
              <div
                className="inline-flex items-center gap-2.5 text-[10.5px] font-mono uppercase tracking-[0.14em]"
                style={{ color: tokens.accent }}
              >
                <span className="w-5 h-px" style={{ backgroundColor: tokens.accent }} />
                05 · Scientific Integrity &amp; Regulatory Clarity
              </div>
              <h2
                className={`text-3xl leading-[1.1] ${tokens.displayFontClass}`}
                style={{ color: tokens.fg }}
              >
                {segment.scientificCredibility.heading}
              </h2>
              <ul className="space-y-3 text-sm" style={{ color: tokens.body }}>
                {segment.scientificCredibility.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-3">
                    <Check
                      className="w-4 h-4 shrink-0 mt-0.5"
                      style={{ color: tokens.accent }}
                      aria-hidden="true"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div
                className="rounded-[14px] border border-l-[3px] p-4 text-xs leading-relaxed"
                style={{
                  borderColor: tokens.hairline,
                  borderLeftColor: tokens.accent,
                  backgroundColor: tokens.pageBg,
                  color: tokens.muted,
                }}
              >
                <strong style={{ color: tokens.fg }}>Regulatory Positioning:</strong>{" "}
                {segment.scientificCredibility.regulatoryNote}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              {/* Rounded Verification Network Card */}
              <div
                className="rounded-[20px] border p-6 sm:p-7 space-y-3"
                style={{
                  borderColor: tokens.hairline,
                  backgroundColor: tokens.pageBg,
                }}
              >
                <div
                  className="text-[10.5px] font-mono uppercase tracking-[0.14em]"
                  style={{ color: tokens.accent }}
                >
                  Optional Verification Network Value
                </div>
                <div className="text-base font-semibold" style={{ color: tokens.fg }}>
                  {segment.verificationContribution.partnerContribution}
                </div>
                <div
                  className="inline-block text-[11px] font-mono px-2.5 py-1 rounded-full"
                  style={{
                    backgroundColor: tokens.accentSoft,
                    color: tokens.accent,
                  }}
                >
                  Typical Verification Fidelity:{" "}
                  {segment.verificationContribution.typicalVerificationLevel}
                </div>
                <p className="text-sm leading-relaxed" style={{ color: tokens.body }}>
                  {segment.verificationContribution.memberBenefit}
                </p>
              </div>

              {/* Rounded Onboarding Timeline */}
              <div
                className="rounded-[20px] border p-6 space-y-4"
                style={{
                  borderColor: tokens.hairline,
                  backgroundColor: tokens.pageBg,
                }}
              >
                <div
                  className="text-[10.5px] font-mono uppercase tracking-[0.14em]"
                  style={{ color: tokens.muted }}
                >
                  Implementation &amp; Onboarding
                </div>
                <div className="divide-y" style={{ borderColor: tokens.hairline }}>
                  {segment.onboardingSteps.map((st) => (
                    <div
                      key={st.title}
                      className="py-3.5 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-2"
                      style={{ borderColor: tokens.hairline }}
                    >
                      <div
                        className="sm:col-span-3 text-xs font-mono font-semibold"
                        style={{ color: tokens.accent }}
                      >
                        {st.week}
                      </div>
                      <div className="sm:col-span-9 space-y-1">
                        <div className="text-sm font-semibold" style={{ color: tokens.fg }}>
                          {st.title}
                        </div>
                        <div className="text-xs leading-relaxed" style={{ color: tokens.muted }}>
                          {st.detail}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Native Accessible FAQ Accordion inside Rounded Card */}
          <section
            aria-labelledby="segment-faq-heading"
            className="max-w-3xl rounded-[20px] border p-6 sm:p-8 space-y-4"
            style={{
              borderColor: tokens.hairline,
              backgroundColor: tokens.pageBg,
            }}
          >
            <h2
              id="segment-faq-heading"
              className={`text-2xl sm:text-3xl ${tokens.displayFontClass}`}
              style={{ color: tokens.fg }}
            >
              Frequently Asked Questions
            </h2>
            <div className="business-accordion">
              {segment.faqs.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <div
                    className="pb-5 pl-6 pr-2 text-sm leading-relaxed"
                    style={{ color: tokens.body }}
                  >
                    {item.a}
                  </div>
                </details>
              ))}
            </div>
          </section>
        </div>
      </section>

      {/* ====================================================================
       * 7. CONVERSION FRAMED OVER NATURE/MICROSCOPY + ADJACENT VERTICALS
       * ==================================================================== */}
      <section className="py-20 sm:py-24" style={{ backgroundColor: tokens.pageBg }}>
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
          <div className="relative rounded-[24px] overflow-hidden bg-[#0E1512] p-4 sm:p-8 lg:p-10 ring-1 ring-[#121716]/12 shadow-[0_22px_54px_rgba(14,22,19,0.12)]">
            <Image
              src={heroImage}
              alt=""
              fill
              sizes="(max-width: 1380px) 100vw, 1380px"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(180deg, rgba(10,16,14,0.28) 0%, rgba(10,16,14,0.48) 100%)",
              }}
            />
            <div className="relative z-10 max-w-4xl mx-auto">
              <BusinessInquiryForm
                world="swiss"
                glassSurface
                defaultSegment={segment.slug}
                heading={`Launch your ${segment.shortName.toLowerCase()} longevity program.`}
                subheading="Request a custom prototype built around your brand or apply for our initial Founding Partner cohort."
              />
            </div>
          </div>

          <div className="space-y-5">
            <div
              className="text-[11px] font-mono uppercase tracking-[0.14em]"
              style={{ color: tokens.muted }}
            >
              Explore Adjacent Longevity Verticals
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedSegments.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/business/${rel.slug}/`}
                  className="group rounded-[18px] overflow-hidden border transition-all flex flex-col"
                  style={{
                    borderColor: tokens.hairline,
                    backgroundColor: tokens.surfaceBg,
                  }}
                >
                  <div className="relative h-24 w-full overflow-hidden bg-[#0A100E]">
                    <Image
                      src={SEGMENT_HERO_IMAGE[rel.slug]}
                      alt={rel.name}
                      fill
                      sizes="320px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4 space-y-1">
                    <div className="text-sm font-semibold flex items-center justify-between gap-2" style={{ color: tokens.fg }}>
                      <span>{rel.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" style={{ color: tokens.accent }} aria-hidden="true" />
                    </div>
                    <div className="text-xs line-clamp-2" style={{ color: tokens.muted }}>
                      {rel.heroHeadline}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </BusinessShell>
  );
}
