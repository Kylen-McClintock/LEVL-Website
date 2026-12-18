"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { BusinessShell } from "@/components/business/BusinessShell";
import { BrandedPhonePreview } from "@/components/business/BrandedPhonePreview";
import {
  EditorialMetricPlate,
  EditorialPlateCard,
} from "@/components/business/EditorialPlateCard";
import { LevlGradientIcon } from "@/components/business/LevlGradientIcon";
import { FlywheelDiagram } from "@/components/business/FlywheelDiagram";
import { BusinessInquiryForm } from "@/components/business/BusinessInquiryForm";
import { BUSINESS_SEGMENTS } from "@/data/business/segments";
import {
  DEPLOYMENT_MODELS,
  FOUNDING_PARTNER_COHORT,
  INTERVENTION_PERMISSION_TIERS,
} from "@/data/business/pricing";
import { LEVL_EIGHT_DIFFERENTIATORS } from "@/data/business/competitors";
import {
  SEGMENT_WORLD_MAP,
  SEGMENT_HERO_IMAGE,
  SEGMENT_SPECIMEN_LABEL,
  type VisualWorld,
} from "@/data/business/themes";
import { ArrowRight, ArrowUpRight, Check, Sparkles } from "lucide-react";

const HERO_SHOWCASE_SLUGS = ["clinics", "creators", "recovery", "medspas"] as const;

export function MasterBusinessClient() {
  const [heroSlug, setHeroSlug] =
    useState<(typeof HERO_SHOWCASE_SLUGS)[number]>("clinics");

  const activeSeg =
    BUSINESS_SEGMENTS.find((s) => s.slug === heroSlug) || BUSINESS_SEGMENTS[4];
  const activeWorld: VisualWorld = SEGMENT_WORLD_MAP[activeSeg.slug];
  const activeBackdrop = SEGMENT_HERO_IMAGE[activeSeg.slug];
  const activeSpecimen = SEGMENT_SPECIMEN_LABEL[activeSeg.slug];

  return (
    <BusinessShell world="swiss">
      {/* ====================================================================
       * 1. HERO — EDITORIAL NEGATIVE SPACE + REAL MICROSCOPY HARDWARE STAGE
       * ==================================================================== */}
      <section className="bg-gradient-to-b from-[#FAFBFA] to-[#F4F6F3] border-b border-[#E2E6E2] pt-10 sm:pt-14 pb-14 sm:pb-18">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Light Editorial Serif + Pill CTAs */}
            <div className="lg:col-span-6 space-y-7">
              <div className="inline-flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#047857]">
                <span className="w-5 h-px bg-[#047857]" />
                Infrastructure for the Longevity Economy
              </div>

              <h1 className="font-serif font-light text-[44px] sm:text-[58px] xl:text-[68px] leading-[0.98] tracking-[-0.032em] text-[#121716]">
                Launch your own longevity program.{" "}
                <em className="italic font-light text-[#047857] block mt-1.5">
                  Powered by LEVL.
                </em>
              </h1>

              <p className="text-[15.5px] sm:text-[17px] leading-[1.64] text-[#4B5753] font-light max-w-xl">
                Give your audience, clients, or patients personalized daily
                protocols, sensor-connected microapps, wearable BioSync, and
                biological age insights—all under your own brand. Making
                launching a longevity membership as turnkey as Shopify.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/business/build/"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#121716] text-[#FAFBFA] text-[13.5px] font-medium hover:bg-[#232C2A] transition-colors shadow-[0_10px_24px_rgba(18,23,22,0.16)]"
                >
                  <span>Build Your Preview</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <Link
                  href="#industries"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-[#121716] border border-[#CBD3CD] hover:border-[#047857] text-[13.5px] font-medium transition-colors"
                >
                  <span>Explore 10 Industries</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#047857]" aria-hidden="true" />
                </Link>
              </div>

              {/* Rounded Partner Switcher Ribbon */}
              <div className="rounded-[18px] bg-white border border-[#E2E6E2] p-4 sm:p-5 space-y-3 shadow-[0_8px_24px_rgba(14,22,19,0.03)]">
                <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.13em] text-[#64706B]">
                  <span>One Infrastructure · Switch Live Partner Preview</span>
                  <span className="text-[#047857]">{activeSeg.mockup.brandName}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {HERO_SHOWCASE_SLUGS.map((slug) => {
                    const seg = BUSINESS_SEGMENTS.find((s) => s.slug === slug)!;
                    const selected = slug === heroSlug;
                    return (
                      <button
                        key={slug}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setHeroSlug(slug)}
                        className={`px-3.5 py-2 rounded-full text-xs font-medium cursor-pointer transition-all ${
                          selected
                            ? "bg-[#121716] text-white shadow-sm"
                            : "bg-[#F4F6F3] text-[#4B5753] hover:text-[#121716] border border-[#E2E6E2]"
                        }`}
                      >
                        {seg.shortName}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Live Hardware Preview Staged Over Real Microscopy / Nature */}
            <div className="lg:col-span-6">
              <BrandedPhonePreview
                config={activeSeg.mockup}
                world={heroSlug === "clinics" ? "swiss" : activeWorld}
                backdropImage={activeBackdrop}
                specimenLabel={activeSpecimen}
                showWatchCompanion
              />
            </div>
          </div>

          {/* ================================================================
           * SIGNATURE 3-PLATE MICROSCOPY & NATURE GALLERY TRIPTYCH
           * (Exact LEVL Platform Frosted Rounded Info Box Aesthetic)
           * ================================================================ */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Main Wide Plate (7 cols): Depth-Coded Confocal Cytoskeleton + 4-Metric Frosted White Glass Dock */}
            <EditorialMetricPlate
              className="lg:col-span-7"
              image="/images/platform/confocal-cytoskeleton.jpg"
              alt="Depth-coded confocal fluorescence microscopy of phalloidin-stained actin cytoskeleton filaments"
              specimenPill="PLATE 01 · DEPTH-CODED CONFOCAL CYTOSKELETON"
              rightPill="WHITE-LABEL LONGEVITY OS"
              objectPosition="object-right-top"
              priority
              metrics={[
                {
                  label: "Live Applets",
                  value: "10+",
                  sublabel: "iOS, WatchOS, Wear OS & Web",
                },
                {
                  label: "Knowledge Graph",
                  value: "180+",
                  sublabel: "Modalities · 360+ PMIDs",
                },
                {
                  label: "Execution Proof",
                  value: "V0–V4",
                  sublabel: "Sensor & facility verified",
                },
                {
                  label: "Time to Launch",
                  value: "Days",
                  sublabel: "Turnkey multi-tenant OS",
                  highlight: true,
                },
              ]}
            />

            {/* Right Stacked Plates (5 cols): Alpine Sunbeams + Polarized Succinic Acid */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
              <EditorialPlateCard
                minHeightClass="min-h-[225px]"
                plate={{
                  image: "/images/platform/alpine-sunbeams.jpg",
                  alt: "Golden morning sunbeams piercing misty alpine woodland",
                  specimenPill: "PLATE 02 · CIRCADIAN & DAILY EXECUTION",
                  headline: "Turn daily habits into live microapps.",
                  subline: "MORNING SUNLIGHT · ZONE 2 · SAUNA · COLD PLUNGE",
                  badge: "V3 LIVE",
                  objectPosition: "object-[center_45%]",
                }}
              />

              <EditorialPlateCard
                minHeightClass="min-h-[225px]"
                plate={{
                  image: "/images/platform/synergy-glynac-crystals.jpg",
                  alt: "Cross-polarized light microscopy of emerald and gold GlyNAC amino-acid synergy crystals",
                  specimenPill: "PLATE 03 · POLARIZED MICROSCOPY · GLYNAC CRYSTALS",
                  headline: "Verified outcomes at population scale.",
                  subline: "CONFOUNDER-MASKED N=1 · BAYESIAN BIOTRACES",
                  badge: "RLVR",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
       * 2. THE COMMERCIAL THESIS — 8 ROUNDED DIFFERENTIATOR CARDS
       * ==================================================================== */}
      <section className="bg-white border-b border-[#E2E6E2] py-20 sm:py-24">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7 space-y-3.5">
              <div className="inline-flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#047857]">
                <span className="w-5 h-px bg-[#047857]" />
                01 · Why Partners Build on LEVL
              </div>
              <h2 className="font-serif font-light text-[36px] sm:text-[48px] leading-[1.05] tracking-[-0.028em] text-[#121716]">
                You own trust and distribution.{" "}
                <em className="italic font-light text-[#047857]">
                  LEVL powers daily execution.
                </em>
              </h2>
            </div>
            <p className="lg:col-span-5 text-[15.5px] leading-[1.64] text-[#4B5753] font-light">
              Health creators, medspas, gyms, recovery studios, coaches, and
              clinics already hold the customer relationship—yet building
              wearable pipelines, safety spacing engines, lab parsers, and
              interactive smartwatch apps takes years and millions of dollars.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {LEVL_EIGHT_DIFFERENTIATORS.map((d) => (
              <div
                key={d.id}
                className="rounded-[20px] bg-[#F8F9F7] border border-[#E2E6E2] p-6 flex flex-col justify-between gap-4 hover:border-[#047857]/40 hover:shadow-[0_14px_34px_rgba(14,22,19,0.06)] transition-all"
              >
                <div className="space-y-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <LevlGradientIcon icon={d.icon} gradient={d.gradient} size="md" />
                    <span className="font-mono text-[9.5px] uppercase tracking-wider text-[#64706B] text-right leading-snug pt-0.5 max-w-[140px]">
                      {d.versus}
                    </span>
                  </div>
                  <h3 className="text-[16.5px] font-semibold tracking-[-0.015em] text-[#121716] leading-snug">
                    {d.title}
                  </h3>
                  <p className="text-[13px] leading-[1.6] text-[#4B5753]">
                    {d.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
       * 3. TEN TAILORED INDUSTRIES — VISUAL MICROSCOPY & NATURE CARD GRID
       * ==================================================================== */}
      <section
        id="industries"
        className="bg-[#F8F9F7] border-b border-[#E2E6E2] py-20 sm:py-24"
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3.5 max-w-2xl">
              <div className="inline-flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#047857]">
                <span className="w-5 h-px bg-[#047857]" />
                02 · Tailored By Industry
              </div>
              <h2 className="font-serif font-light text-[36px] sm:text-[48px] leading-[1.05] tracking-[-0.028em] text-[#121716]">
                Built for ten distinct{" "}
                <em className="italic font-light text-[#047857]">
                  longevity business models.
                </em>
              </h2>
            </div>
            <p className="text-[15px] max-w-md leading-[1.6] text-[#4B5753] font-light">
              Select your vertical to explore its tailored interactive product
              demonstration, scientific microscopy plates, monetization
              playbook, and editable ROI calculator.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {BUSINESS_SEGMENTS.map((seg, idx) => {
              const plateImg = SEGMENT_HERO_IMAGE[seg.slug];
              return (
                <Link
                  key={seg.slug}
                  href={`/business/${seg.slug}/`}
                  className="group rounded-[20px] overflow-hidden bg-white border border-[#E2E6E2] hover:border-[#047857]/45 shadow-[0_10px_28px_rgba(14,22,19,0.04)] hover:shadow-[0_18px_40px_rgba(14,22,19,0.09)] transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Real Microscopy / Nature Header Plate */}
                    <div className="relative h-32 w-full overflow-hidden bg-[#0A100E]">
                      <Image
                        src={plateImg}
                        alt={seg.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                      />
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(8,12,14,0.34) 0%, rgba(8,12,14,0.05) 55%, rgba(8,12,14,0.48) 100%)",
                        }}
                      />
                      <span className="platform-specimen-pill absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[8.5px] uppercase tracking-[0.1em] text-white/95">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
                        {String(idx + 1).padStart(2, "0")} · {seg.priorityTier}
                      </span>
                    </div>

                    <div className="p-5 space-y-2">
                      <h3 className="font-serif text-[20px] leading-snug text-[#121716] group-hover:text-[#047857] transition-colors">
                        {seg.name}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#64706B] line-clamp-3">
                        {seg.heroHeadline}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 py-3.5 border-t border-[#E2E6E2] flex items-center justify-between text-xs font-medium text-[#121716]">
                    <span>Explore Vertical</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 text-[#047857] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
       * 4. THREE DEPLOYMENT MODELS — ROUNDED ARCHITECTURE CARDS
       * ==================================================================== */}
      <section className="bg-white border-b border-[#E2E6E2] py-20 sm:py-24">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="max-w-3xl space-y-3.5">
            <div className="inline-flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#047857]">
              <span className="w-5 h-px bg-[#047857]" />
              03 · White-Label Architecture
            </div>
            <h2 className="font-serif font-light text-[36px] sm:text-[48px] leading-[1.05] tracking-[-0.028em] text-[#121716]">
              Choose how much of LEVL you need—from{" "}
              <em className="italic font-light text-[#047857]">
                turnkey apps to Headless APIs.
              </em>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {DEPLOYMENT_MODELS.map((m) => (
              <div
                key={m.id}
                className="rounded-[20px] bg-[#F8F9F7] border border-[#E2E6E2] p-7 flex flex-col justify-between space-y-6 shadow-[0_8px_24px_rgba(14,22,19,0.03)]"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.11em] px-3 py-1 rounded-full bg-[#047857]/10 text-[#047857] font-medium">
                      {m.tier}
                    </span>
                    <span className="font-mono text-[10.5px] text-[#64706B]">
                      {m.speed}
                    </span>
                  </div>
                  <h3 className="font-serif text-[26px] font-normal text-[#121716] leading-snug">
                    {m.name}
                  </h3>
                  <div className="text-xs font-mono text-[#047857]">
                    Best for: {m.bestFor}
                  </div>
                  <p className="text-sm leading-relaxed text-[#4B5753]">
                    {m.description}
                  </p>
                </div>

                <ul className="space-y-2.5 pt-5 border-t border-[#E2E6E2] text-xs sm:text-[13px] text-[#121716]">
                  {m.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 shrink-0 mt-0.5 text-[#047857]"
                        aria-hidden="true"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
       * 5. MEASUREMENT, MICROSCOPY PROOF & REGULATORY PERMISSION TIERS
       * ==================================================================== */}
      <section className="bg-[#F8F9F7] border-b border-[#E2E6E2] py-20 sm:py-24">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3.5">
              <div className="inline-flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#047857]">
                <span className="w-5 h-px bg-[#047857]" />
                04 · Measurement &amp; Permissions
              </div>
              <h2 className="font-serif font-light text-[34px] sm:text-[42px] leading-[1.08] tracking-[-0.025em] text-[#121716]">
                Scientific rigor without{" "}
                <em className="italic font-light text-[#047857]">
                  regulatory ambiguity.
                </em>
              </h2>
              <p className="text-[15px] leading-[1.64] text-[#4B5753] font-light">
                LEVL combines HealthKit, Health Connect, Dexcom CGM, AI
                bloodwork PDF extraction, and functional fitness benchmarks
                today—while actively engineering our unified 9-module GLS{" "}
                <strong className="font-medium text-[#121716]">LEVL Pace</strong>{" "}
                engine and exploring prospective at-home methylation testing
                integrations (such as TruDiagnostic and Muhdo; exploratory, not
                yet established agreements).
              </p>
            </div>

            <EditorialPlateCard
              minHeightClass="min-h-[250px]"
              plate={{
                image: "/images/platform/moss-chloroplasts.jpg",
                alt: "Brightfield microscopy of living moss leaf cells packed with emerald chloroplasts",
                specimenPill: "PLATE 04 · BRIGHTFIELD · CELLULAR CHLOROPLASTS",
                headline: "Multi-resolution measurement, clearly governed.",
                subline: "WEARABLES · LOINC LABS · PROSPECTIVE METHYLATION",
                badge: "TIERED",
              }}
            />
          </div>

          <div className="lg:col-span-7 space-y-4">
            {INTERVENTION_PERMISSION_TIERS.map((tier) => (
              <div
                key={tier.tier}
                className="rounded-[18px] bg-white border border-[#E2E6E2] border-l-[3px] border-l-[#047857] p-6 grid grid-cols-1 sm:grid-cols-12 gap-4 shadow-[0_8px_24px_rgba(14,22,19,0.03)]"
              >
                <div className="sm:col-span-4 space-y-1.5">
                  <span className="inline-block font-mono text-[10px] font-semibold uppercase tracking-[0.11em] px-2.5 py-1 rounded-full bg-[#047857]/10 text-[#047857]">
                    {tier.tier}
                  </span>
                  <div className="text-xs text-[#64706B] pt-1">
                    {tier.audience}
                  </div>
                </div>
                <div className="sm:col-span-8 space-y-1.5">
                  <div className="text-[15px] font-semibold text-[#121716]">
                    {tier.oversight}
                  </div>
                  <p className="text-xs sm:text-[13.5px] leading-relaxed text-[#4B5753]">
                    {tier.examples} —{" "}
                    <span className="text-[#121716] font-medium">
                      {tier.controls}.
                    </span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
       * 6. DARK SANCTUARY CONTRAST BAND — THE VERIFICATION NETWORK FLYWHEEL
       *    (Matches /platform/ Band 04 with screen-blended Diatom SEM!)
       * ==================================================================== */}
      <section className="relative overflow-hidden bg-[#0F1513] text-[#F4F7F5] py-20 sm:py-24">
        {/* Seamless Screen-Blended Nanoporous Diatom SEM */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 top-0 w-[480px] h-[480px] sm:w-[640px] sm:h-[640px] opacity-25 mix-blend-screen"
          style={{
            WebkitMaskImage:
              "radial-gradient(circle, black 38%, transparent 70%)",
            maskImage: "radial-gradient(circle, black 38%, transparent 70%)",
          }}
        >
          <Image
            src="/images/platform/diatom-sem.jpg"
            alt=""
            fill
            sizes="640px"
            className="object-contain"
          />
        </div>

        <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-4 max-w-3xl">
              <div className="inline-flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#34D399]">
                <span className="w-5 h-px bg-[#34D399]" />
                05 · The Verification Network (Whitepaper v2.2)
              </div>
              <h2 className="font-serif font-light text-[38px] sm:text-[52px] leading-[1.04] tracking-[-0.028em] text-white">
                The distribution network that funds{" "}
                <em className="italic font-light text-[#34D399]">
                  the evidence network.
                </em>
              </h2>
              <p className="text-[15.5px] leading-[1.64] text-[#F4F7F5]/75 font-light">
                When intelligence makes invention cheap, evaluation becomes the
                bottleneck. Every partner on LEVL delivers superior daily value
                to their own members—while consenting participants build the
                longitudinal human evidence base needed to learn what truly
                extends healthy life.
              </p>
            </div>
            <Link
              href="/business/decks/?deck=investor"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#34D399] text-[#09120F] text-[13px] font-semibold hover:bg-[#5EEAD4] transition-colors shrink-0 w-fit"
            >
              <span>View Updated Investor Pitch Deck</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <FlywheelDiagram world="obsidian" variant="circular" />
        </div>
      </section>

      {/* ====================================================================
       * 7. FOUNDING 10-PARTNER COHORT — FLOATING FROSTED GLASS OVER NATURE
       *    (Matches /platform/ Band 05 Sunlit Nature Close!)
       * ==================================================================== */}
      <section className="bg-[#F8F9F7] py-16 sm:py-22">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="relative rounded-[24px] overflow-hidden bg-[#121A15] ring-1 ring-[#121716]/12 shadow-[0_24px_60px_rgba(14,22,19,0.12)] p-4 sm:p-8 lg:p-10">
            <Image
              src="/images/platform/sequoia-canopy.jpg"
              alt="Giant Sequoias canopy towering into clear daylight sky"
              fill
              sizes="(max-width: 1380px) 100vw, 1380px"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(180deg, rgba(10,16,13,0.22) 0%, rgba(10,16,13,0.42) 100%)",
              }}
            />

            {/* Floating Translucent Frosted White Rounded Glass Panel */}
            <div className="relative z-10 platform-glass-dock rounded-[20px] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-6">
                <div className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#047857]">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  06 · Initial Go-To-Market Cohort
                </div>
                <h2 className="font-serif font-light text-[34px] sm:text-[42px] leading-[1.06] tracking-[-0.025em] text-[#121716]">
                  {FOUNDING_PARTNER_COHORT.headline}
                </h2>
                <p className="text-[15px] leading-[1.6] text-[#2F3A36]">
                  {FOUNDING_PARTNER_COHORT.subheadline}
                </p>

                <div className="space-y-2.5">
                  {FOUNDING_PARTNER_COHORT.allocation.map((slot) => (
                    <Link
                      key={slot.slug}
                      href={`/business/${slot.slug}/`}
                      className="rounded-[14px] bg-white/80 border border-white/90 hover:border-[#047857]/40 px-4 py-3 flex items-center justify-between gap-4 transition-colors"
                    >
                      <div>
                        <div className="text-sm font-semibold text-[#121716]">
                          {slot.segment}
                        </div>
                        <div className="text-xs text-[#4B5753] mt-0.5">
                          {slot.focus}
                        </div>
                      </div>
                      <span className="font-mono text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#047857]/12 text-[#047857] shrink-0">
                        {slot.count} {slot.count === 1 ? "slot" : "slots"}
                      </span>
                    </Link>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2.5 pt-1">
                  <Link
                    href="/business/pricing/"
                    className="px-3.5 py-2 rounded-full bg-white/85 border border-[#121716]/15 hover:border-[#047857] text-xs font-medium text-[#121716] transition-colors"
                  >
                    Commercial Pricing →
                  </Link>
                  <Link
                    href="/business/decks/"
                    className="px-3.5 py-2 rounded-full bg-white/85 border border-[#121716]/15 hover:border-[#047857] text-xs font-medium text-[#121716] transition-colors"
                  >
                    11 Pitch Decks →
                  </Link>
                  <Link
                    href="/business/collateral/"
                    className="px-3.5 py-2 rounded-full bg-white/85 border border-[#121716]/15 hover:border-[#047857] text-xs font-medium text-[#121716] transition-colors"
                  >
                    Sales Kit →
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7">
                <BusinessInquiryForm world="swiss" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </BusinessShell>
  );
}
