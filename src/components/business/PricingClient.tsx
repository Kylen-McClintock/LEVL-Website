"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { BusinessShell } from "@/components/business/BusinessShell";
import {
  PRICING_DISCLAIMER,
  CREATOR_COMMERCIAL_MODEL,
  BUSINESS_PRICING_TIERS,
  CLINIC_AND_HEADLESS_MODELS,
  DEPLOYMENT_MODELS,
  ADDITIONAL_REVENUE_STREAMS,
  FOUNDING_PARTNER_COHORT,
} from "@/data/business/pricing";
import { WORLD_TOKENS } from "@/data/business/themes";
import { Check, ArrowRight, ShieldCheck } from "lucide-react";

export function PricingClient() {
  const tokens = WORLD_TOKENS.swiss;
  const [modelTab, setModelTab] = useState<"businesses" | "creators" | "clinics-headless">(
    "businesses"
  );

  return (
    <BusinessShell world="swiss">
      {/* Header */}
      <section className="border-b py-16 sm:py-24" style={{ borderColor: tokens.hairline }}>
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
          <div className="max-w-3xl space-y-4">
            <div
              className="text-[11px] font-mono uppercase tracking-[0.16em]"
              style={{ color: tokens.accent }}
            >
              Commercial Models &amp; Configurable Pricing
            </div>
            <h1 className="text-4xl sm:text-6xl font-serif font-medium tracking-[-0.03em] leading-[1.05]">
              Aligned economics from solo creators to enterprise longevity clinics.
            </h1>
            <p className="text-base sm:text-lg leading-relaxed" style={{ color: tokens.body }}>
              One configurable multi-tenant platform supporting revenue-share
              creator launches, SaaS studio and medspa tiers, clinical licensing,
              and Headless LEVL APIs.
            </p>
          </div>

          {/* Transparent Preliminary Hypothesis Notice */}
          <div
            className="rounded-[14px] border border-l-[3px] px-5 py-3.5 text-xs sm:text-sm leading-relaxed max-w-4xl"
            style={{
              borderColor: tokens.hairline,
              borderLeftColor: tokens.accent,
              backgroundColor: tokens.surfaceBg,
              color: tokens.muted,
            }}
          >
            <strong style={{ color: tokens.fg }}>Strategic Pricing Hypothesis:</strong>{" "}
            {PRICING_DISCLAIMER}
          </div>

          {/* Model Switcher Tabs */}
          <div
            className="flex items-center gap-8 border-b overflow-x-auto"
            style={{ borderColor: tokens.hairline }}
          >
            {(
              [
                { id: "businesses", label: "LEVL for Businesses (Coaches, Studios, Medspas, Gyms)" },
                { id: "creators", label: "LEVL for Creators (Rev-Share Model)" },
                { id: "clinics-headless", label: "Clinics & Headless LEVL" },
              ] as const
            ).map((t) => {
              const active = modelTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setModelTab(t.id)}
                  className="py-4 text-sm font-medium whitespace-nowrap cursor-pointer relative"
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
        </div>
      </section>

      {/* Pricing Tables */}
      <section
        className="border-b py-16 sm:py-20"
        style={{ borderColor: tokens.hairline, backgroundColor: tokens.surfaceBg }}
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
          {modelTab === "businesses" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {BUSINESS_PRICING_TIERS.map((tier) => (
                <div
                  key={tier.id}
                  className="rounded-[20px] p-6 sm:p-7 border flex flex-col justify-between space-y-8 shadow-[0_10px_28px_rgba(14,22,19,0.04)]"
                  style={{
                    borderColor: tier.highlighted
                      ? tokens.accent
                      : tokens.hairline,
                    backgroundColor: tier.highlighted
                      ? tokens.pageBg
                      : tokens.surfaceBg,
                  }}
                >
                  <div className="space-y-5">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-mono uppercase tracking-[0.14em]" style={{ color: tokens.accent }}>
                          {tier.badge || tier.deploymentModel}
                        </span>
                      </div>
                      <h2 className="text-3xl font-serif font-medium" style={{ color: tokens.fg }}>
                        {tier.name}
                      </h2>
                      <p className="text-xs leading-relaxed" style={{ color: tokens.muted }}>
                        {tier.targetAudience}
                      </p>
                    </div>

                    <div
                      className="py-4 border-y space-y-2 font-mono text-xs"
                      style={{ borderColor: tokens.hairline }}
                    >
                      <div className="flex justify-between">
                        <span style={{ color: tokens.muted }}>Monthly Base</span>
                        <span className="text-base font-bold" style={{ color: tokens.fg }}>
                          {tier.monthlyBase}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span style={{ color: tokens.muted }}>One-Time Setup</span>
                        <span style={{ color: tokens.fg }}>{tier.setupFee}</span>
                      </div>
                      <div className="flex justify-between">
                        <span style={{ color: tokens.muted }}>Active Members</span>
                        <span style={{ color: tokens.accent }}>{tier.perActiveMember}</span>
                      </div>
                    </div>

                    <ul className="space-y-2.5 text-xs sm:text-sm" style={{ color: tokens.body }}>
                      {tier.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5">
                          <Check
                            className="w-4 h-4 shrink-0 mt-0.5"
                            style={{ color: tokens.accent }}
                            aria-hidden="true"
                          />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href="/business/demo/#apply"
                    className="w-full py-3 px-4 rounded-full text-xs font-semibold tracking-wide text-center block transition-opacity hover:opacity-85"
                    style={{
                      backgroundColor: tier.highlighted
                        ? tokens.primaryBtnBg
                        : "transparent",
                      color: tier.highlighted ? tokens.primaryBtnFg : tokens.fg,
                      border: `1px solid ${tokens.hairlineStrong}`,
                    }}
                  >
                    Scope {tier.name} Pilot →
                  </Link>
                </div>
              ))}
            </div>
          )}

          {modelTab === "creators" && (
            <div
              className="grid grid-cols-1 lg:grid-cols-12 rounded-[20px] overflow-hidden border divide-y lg:divide-y-0 lg:divide-x shadow-[0_10px_28px_rgba(14,22,19,0.04)]"
              style={{ borderColor: tokens.hairline }}
            >
              <div className="lg:col-span-7 p-8 sm:p-10 space-y-6" style={{ borderColor: tokens.hairline }}>
                <div className="space-y-2">
                  <div className="text-[11px] font-mono uppercase tracking-[0.14em]" style={{ color: tokens.accent }}>
                    {CREATOR_COMMERCIAL_MODEL.name}
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-serif font-medium">
                    {CREATOR_COMMERCIAL_MODEL.upfrontCost} for launch partners.{" "}
                    <span className="italic">Keep {CREATOR_COMMERCIAL_MODEL.revShareCreator}.</span>
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed" style={{ color: tokens.body }}>
                    {CREATOR_COMMERCIAL_MODEL.tagline} Platform fee targets{" "}
                    <strong>{CREATOR_COMMERCIAL_MODEL.revSharePlatform}</strong>{" "}
                    {CREATOR_COMMERCIAL_MODEL.revShareBasis}. {CREATOR_COMMERCIAL_MODEL.pricingControl}.
                  </p>
                </div>

                <ul className="space-y-3 text-sm" style={{ color: tokens.body }}>
                  {CREATOR_COMMERCIAL_MODEL.includedCapabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 shrink-0 mt-0.5"
                        style={{ color: tokens.accent }}
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-4 pt-2">
                  <Link
                    href="/business/creators/"
                    className="px-6 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2"
                    style={{
                      backgroundColor: tokens.primaryBtnBg,
                      color: tokens.primaryBtnFg,
                    }}
                  >
                    <span>Open Editable Creator Revenue Calculator</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div
                className="lg:col-span-5 p-8 sm:p-10 space-y-6"
                style={{ borderColor: tokens.hairline, backgroundColor: tokens.pageBg }}
              >
                <div className="text-[11px] font-mono uppercase tracking-[0.14em]" style={{ color: tokens.muted }}>
                  Illustrative Hypothetical Creator Economics
                </div>
                <div className="divide-y border-y text-sm font-mono" style={{ borderColor: tokens.hairline }}>
                  {[
                    { k: "Audience Reach", v: "100,000 followers" },
                    { k: "Conversion Rate", v: "0.5% (500 paying members)" },
                    { k: "Subscription Price", v: "$29 / month" },
                    { k: "Creator Revenue Share", v: "80%" },
                  ].map((r) => (
                    <div key={r.k} className="py-3 flex justify-between" style={{ borderColor: tokens.hairline }}>
                      <span style={{ color: tokens.muted }}>{r.k}</span>
                      <span style={{ color: tokens.fg }}>{r.v}</span>
                    </div>
                  ))}
                </div>
                <div>
                  <div className="text-[11px] font-mono uppercase" style={{ color: tokens.accent }}>
                    Annualized Creator Revenue (Hypothetical)
                  </div>
                  <div className="text-4xl font-serif font-medium mt-1" style={{ color: tokens.accent }}>
                    $139,200 / yr
                  </div>
                  <p className="text-xs mt-2 leading-relaxed" style={{ color: tokens.muted }}>
                    {CREATOR_COMMERCIAL_MODEL.hypotheticalExample.note}
                  </p>
                </div>
              </div>
            </div>
          )}

          {modelTab === "clinics-headless" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {CLINIC_AND_HEADLESS_MODELS.map((m) => (
                <div
                  key={m.id}
                  className="rounded-[20px] border p-8 sm:p-10 flex flex-col justify-between space-y-8 shadow-[0_10px_28px_rgba(14,22,19,0.04)]"
                  style={{ borderColor: tokens.hairline, backgroundColor: tokens.surfaceBg }}
                >
                  <div className="space-y-4">
                    <div className="text-[11px] font-mono uppercase tracking-[0.14em]" style={{ color: tokens.accent }}>
                      {m.pricingNote}
                    </div>
                    <h2 className="text-3xl font-serif font-medium">{m.name}</h2>
                    <p className="text-sm" style={{ color: tokens.muted }}>
                      {m.subtitle}
                    </p>
                    <ul className="space-y-3 text-sm pt-2" style={{ color: tokens.body }}>
                      {m.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <Check
                            className="w-4 h-4 shrink-0 mt-0.5"
                            style={{ color: tokens.accent }}
                            aria-hidden="true"
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={m.id === "clinics" ? "/business/clinics/" : "/business/developers/"}
                    className="text-sm font-medium underline underline-offset-8 inline-flex items-center gap-1.5"
                    style={{ color: tokens.fg }}
                  >
                    <span>Explore {m.name} Architecture</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Deployment Models + Additional Revenue Streams + Data Ethics */}
      <section className="border-b py-20" style={{ borderColor: tokens.hairline }}>
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
          {/* Deployment Models */}
          <div className="space-y-6">
            <div className="text-[11px] font-mono uppercase tracking-[0.16em]" style={{ color: tokens.accent }}>
              Deployment Freedom
            </div>
            <div
              className="grid grid-cols-1 lg:grid-cols-3 border-t border-b divide-y lg:divide-y-0 lg:divide-x"
              style={{ borderColor: tokens.hairline }}
            >
              {DEPLOYMENT_MODELS.map((d) => (
                <div
                  key={d.id}
                  className="py-7 lg:px-7 first:lg:pl-0 last:lg:pr-0 space-y-2.5"
                  style={{ borderColor: tokens.hairline }}
                >
                  <div className="flex justify-between text-[11px] font-mono" style={{ color: tokens.muted }}>
                    <span>{d.tier}</span>
                    <span style={{ color: tokens.accent }}>{d.speed}</span>
                  </div>
                  <h3 className="text-xl font-serif font-medium">{d.name}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: tokens.body }}>
                    {d.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Additional Ecosystem Revenue Streams + Never Selling PHI */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-4">
              <div className="text-[11px] font-mono uppercase tracking-[0.16em]" style={{ color: tokens.accent }}>
                Ecosystem Optionality
              </div>
              <h2 className="text-3xl font-serif font-medium leading-[1.15]">
                Additional revenue layers—without ever selling personal health data.
              </h2>
              <div
                className="rounded-[16px] p-5 border space-y-2"
                style={{ borderColor: tokens.accent, backgroundColor: tokens.surfaceBg }}
              >
                <div className="flex items-center gap-2 text-xs font-mono uppercase font-semibold" style={{ color: tokens.accent }}>
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Core Ethical Boundary</span>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed" style={{ color: tokens.body }}>
                  LEVL is explicitly designed around fiat software, diagnostic,
                  and governed research infrastructure—never charging for the
                  sale of personal health information.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y border-y" style={{ borderColor: tokens.hairline }}>
              {ADDITIONAL_REVENUE_STREAMS.map((r) => (
                <div key={r.title} className="py-5 space-y-1.5" style={{ borderColor: tokens.hairline }}>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-base font-semibold" style={{ color: tokens.fg }}>
                      {r.title}
                    </h3>
                    <span className="text-[10.5px] font-mono uppercase shrink-0" style={{ color: tokens.accent }}>
                      {r.status}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: tokens.muted }}>
                    {r.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Founding Partner Banner with Real Microscopy Plate Backdrop */}
          <div className="relative rounded-[24px] overflow-hidden bg-[#0F1513] p-5 sm:p-8 lg:p-10 ring-1 ring-[#121716]/12 shadow-[0_20px_50px_rgba(14,22,19,0.12)]">
            <Image
              src="/images/discover/hero_cellular_nad_senolytic.jpg"
              alt="Sunlit Mediterranean architectural terrace with apothecary bottles and daily longevity stack"
              fill
              sizes="(max-width: 1380px) 100vw, 1380px"
              className="object-cover object-[center_45%]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(180deg, rgba(10,16,14,0.22) 0%, rgba(10,16,14,0.40) 100%)",
              }}
            />
            <div className="relative z-10 platform-glass-dock rounded-[18px] p-6 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-2 max-w-2xl">
                <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#047857]">
                  Limited Introductory Terms · 10 Design Partner Seats
                </div>
                <h2 className="text-2xl sm:text-3xl font-serif font-light text-[#121716]">
                  {FOUNDING_PARTNER_COHORT.headline}
                </h2>
                <p className="text-sm text-[#2F3A36] leading-relaxed">
                  Founding partners receive waived setup fees, introductory pilot
                  economics, white-glove protocol configuration, and direct
                  product roadmap input.
                </p>
              </div>

              <Link
                href="/business/demo/#apply"
                className="px-7 py-3.5 rounded-full text-sm font-semibold tracking-tight shrink-0 inline-flex items-center gap-2 self-start lg:self-center bg-[#121716] text-white hover:bg-[#232C2A] transition-colors shadow-[0_10px_24px_rgba(18,23,22,0.18)]"
              >
                <span>Apply as a Founding Partner</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </BusinessShell>
  );
}
