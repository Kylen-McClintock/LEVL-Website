"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { BusinessShell } from "@/components/business/BusinessShell";
import { SegmentInteractiveDemo } from "@/components/business/SegmentInteractiveDemo";
import { BusinessInquiryForm } from "@/components/business/BusinessInquiryForm";
import { FOUNDING_PARTNER_COHORT } from "@/data/business/pricing";
import { WORLD_TOKENS } from "@/data/business/themes";
import type { DemoKind } from "@/data/business/types";
import { ArrowRight, Sparkles, Presentation } from "lucide-react";

const DEMO_TABS: { id: DemoKind; label: string; subtitle: string }[] = [
  {
    id: "content-to-protocol",
    label: "01 · Content-to-Protocol (Creators)",
    subtitle:
      "Watch authorized creator videos, podcasts, and PDFs compile into structured Canonical Modalities, PubMed evidence anchors, and live Applets.",
  },
  {
    id: "clinic-aurelia",
    label: "02 · Aurelia Clinic (8,700 Hours)",
    subtitle:
      "Inspect the quiet-luxury concierge patient ritual alongside physician V0–V4 adherence summaries and wellness vs. clinical permission tiers.",
  },
  {
    id: "recovery-verification",
    label: "03 · Sauna & Plunge Verification",
    subtitle:
      "Follow a studio bay exposure from NFC check-in through live watch HR corroboration into confounder-masked T+1 sleep & HRV recovery.",
  },
  {
    id: "medspa-tiers",
    label: "04 · Medspa Multi-Tier Membership",
    subtitle:
      "Toggle Foundation, Cellular+, and Executive memberships linking in-clinic treatments to daily at-home longevity routines.",
  },
  {
    id: "headless-sandbox",
    label: "05 · Headless LEVL API Sandbox",
    subtitle:
      "Explore CanonicalModality, BioTrace v0.3 → PoL Record, and Pre-Flight Temporal Spacing JSON contracts.",
  },
];

export function DemoHubClient() {
  const tokens = WORLD_TOKENS.swiss;
  const [activeDemo, setActiveDemo] = useState<DemoKind>("content-to-protocol");
  const currentTab = DEMO_TABS.find((t) => t.id === activeDemo) || DEMO_TABS[0];

  return (
    <BusinessShell world="swiss">
      {/* Header + Interactive Multi-Capability Sandbox */}
      <section className="border-b py-16 sm:py-20" style={{ borderColor: tokens.hairline }}>
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-4 max-w-3xl">
              <div
                className="text-[11px] font-mono uppercase tracking-[0.16em]"
                style={{ color: tokens.accent }}
              >
                Interactive Product Demonstration Hub
              </div>
              <h1 className="text-4xl sm:text-6xl font-serif font-medium tracking-[-0.03em] leading-[1.05]">
                Experience LEVL&apos;s white-label &amp; protocol engine live.
              </h1>
              <p className="text-base sm:text-lg leading-relaxed" style={{ color: tokens.body }}>
                Test-drive five flagship capabilities across creator publishing,
                clinical continuity, physical recovery studios, aesthetic
                memberships, and Headless APIs—or book a custom walkthrough
                styled in your own brand.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/business/build/"
                className="px-5 py-3 rounded-full text-xs font-semibold tracking-wide inline-flex items-center gap-2 shadow-[0_8px_20px_rgba(14,22,19,0.14)]"
                style={{
                  backgroundColor: tokens.primaryBtnBg,
                  color: tokens.primaryBtnFg,
                }}
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Build Your Branded App</span>
              </Link>
              <Link
                href="/business/decks/"
                className="px-5 py-3 rounded-full text-xs font-medium border inline-flex items-center gap-2"
                style={{ borderColor: tokens.hairlineStrong, backgroundColor: tokens.surfaceBg, color: tokens.fg }}
              >
                <Presentation className="w-3.5 h-3.5" aria-hidden="true" />
                <span>11 Pitch Decks</span>
              </Link>
            </div>
          </div>

          {/* Clean Tab Strip */}
          <div
            className="flex items-center gap-6 border-b overflow-x-auto"
            style={{ borderColor: tokens.hairline }}
          >
            {DEMO_TABS.map((t) => {
              const active = t.id === activeDemo;
              return (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveDemo(t.id)}
                  className="py-4 text-xs sm:text-sm font-medium whitespace-nowrap cursor-pointer relative"
                  style={{ color: active ? tokens.fg : tokens.muted }}
                >
                  {t.label}
                  {active && (
                    <span
                      className="absolute inset-x-0 bottom-0 h-[2px]"
                      style={{ backgroundColor: tokens.accent }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="space-y-5">
            <p className="text-sm sm:text-base max-w-3xl" style={{ color: tokens.body }}>
              {currentTab.subtitle}
            </p>
            <SegmentInteractiveDemo
              kind={activeDemo}
              world={activeDemo === "headless-sandbox" ? "obsidian" : "swiss"}
            />
          </div>
        </div>
      </section>

      {/* Founding Partner Application & Demo Request over Sunlit Nature */}
      <section
        id="apply"
        className="py-16 sm:py-22"
        style={{ backgroundColor: tokens.pageBg }}
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="relative rounded-[24px] overflow-hidden bg-[#0F1513] p-4 sm:p-8 lg:p-10 ring-1 ring-[#121716]/12 shadow-[0_22px_54px_rgba(14,22,19,0.12)]">
            <Image
              src="/images/platform/synergy-urolithin-coq10.jpg"
              alt="Sunlit crystal glass slab holding ruby pomegranate arils and amber CoQ10 droplets"
              fill
              sizes="(max-width: 1380px) 100vw, 1380px"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(180deg, rgba(10,18,14,0.22) 0%, rgba(10,18,14,0.44) 100%)",
              }}
            />
            <div className="relative z-10 platform-glass-dock rounded-[20px] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-6">
                <div className="font-mono text-[10.5px] uppercase tracking-[0.15em] text-[#047857]">
                  Book a Walkthrough · Apply for Pilot
                </div>
                <h2 className="text-3xl sm:text-4xl font-serif font-light leading-[1.08] text-[#121716]">
                  We&apos;ll show you a working prototype built for your exact brand.
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#2F3A36]">
                  Rather than a generic slide walk, our founding team configures a
                  live preview using your visual identity, core protocols, and
                  membership model—then reviews real pilot economics together.
                </p>

                <div className="space-y-2.5 pt-1">
                  <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#4B5753]">
                    Initial 10 Founding Design Partners
                  </div>
                  <div className="space-y-2">
                    {FOUNDING_PARTNER_COHORT.allocation.map((item) => (
                      <div
                        key={item.slug}
                        className="rounded-[12px] bg-white/80 border border-white/90 px-4 py-2.5 flex items-center justify-between text-sm"
                      >
                        <span className="font-medium text-[#121716]">{item.segment}</span>
                        <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-[#047857]/12 text-[#047857]">
                          {item.count} {item.count === 1 ? "partner" : "partners"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href="/business/collateral/"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/85 border border-[#121716]/15 hover:border-[#047857] text-xs font-medium text-[#121716] transition-colors"
                >
                  <span>Inspect Capability Readiness &amp; Roadmap</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#047857]" aria-hidden="true" />
                </Link>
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
