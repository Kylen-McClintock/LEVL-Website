"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BusinessShell } from "@/components/business/BusinessShell";
import {
  ONE_PAGE_SALES_SHEETS,
  PRODUCT_DEMO_SCRIPTS,
  DISCOVERY_CALL_GUIDE,
  PARTNERSHIP_PROPOSAL_TEMPLATE,
  OUTBOUND_SEQUENCES,
  IMPLEMENTATION_ROADMAP_PHASES,
} from "@/data/business/collateral";
import {
  COMPETITIVE_LANDSCAPE,
  CAPABILITY_READINESS_MATRIX,
} from "@/data/business/competitors";
import {
  FOUNDING_PARTNER_COHORT,
  PERMISSION_SCHEMA_FIELDS,
} from "@/data/business/pricing";
import { WORLD_TOKENS } from "@/data/business/themes";
import { Check, Copy, Printer, ExternalLink } from "lucide-react";

type CollateralTab =
  | "one-pagers"
  | "scripts-discovery"
  | "proposal-offer"
  | "outbound"
  | "competitors"
  | "readiness-roadmap";

export function CollateralHubClient() {
  const tokens = WORLD_TOKENS.swiss;
  const [tab, setTab] = useState<CollateralTab>("one-pagers");
  const [selectedSheetSlug, setSelectedSheetSlug] = useState(
    ONE_PAGE_SALES_SHEETS[0].segmentSlug
  );
  const [competitorFilter, setCompetitorFilter] = useState<string>("All");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {}
  };

  const activeSheet =
    ONE_PAGE_SALES_SHEETS.find((s) => s.segmentSlug === selectedSheetSlug) ||
    ONE_PAGE_SALES_SHEETS[0];

  const categories = [
    "All",
    "Direct Longevity Infrastructure",
    "Creator & Coaching Infrastructure",
    "Fitness & Wellness Infrastructure",
    "Diagnostics & Epigenetic Labs",
  ];

  const filteredCompetitors =
    competitorFilter === "All"
      ? COMPETITIVE_LANDSCAPE
      : COMPETITIVE_LANDSCAPE.filter((c) => c.category === competitorFilter);

  return (
    <BusinessShell world="swiss">
      {/* Header */}
      <section
        className="border-b py-14 sm:py-20 print:hidden"
        style={{ borderColor: tokens.hairline }}
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div
                className="text-[11px] font-mono uppercase tracking-[0.16em]"
                style={{ color: tokens.accent }}
              >
                Sales Enablement, Competitive Intelligence &amp; Launch Roadmap
              </div>
              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-serif font-medium tracking-[-0.03em] leading-[1.06]">
                Commercialization War Room &amp; Collateral Kit.
              </h1>
              <p className="text-base leading-relaxed" style={{ color: tokens.body }}>
                Print-ready one-page sales sheets, 3-minute live demo scripts,
                discovery guides, partnership proposal templates, outbound
                copy, a 17-competitor battlecard matrix, and our honest
                production-vs-roadmap readiness audit.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2.5 rounded-full border text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                style={{ borderColor: tokens.hairlineStrong, backgroundColor: tokens.surfaceBg, color: tokens.fg }}
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Print Current View</span>
              </button>
              <Link
                href="/business/decks/"
                className="px-5 py-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 shadow-[0_8px_20px_rgba(14,22,19,0.14)]"
                style={{
                  backgroundColor: tokens.primaryBtnBg,
                  color: tokens.primaryBtnFg,
                }}
              >
                <span>Open 11-Deck Pitch Studio →</span>
              </Link>
            </div>
          </div>

          {/* Primary Navigation Tabs */}
          <div
            className="flex items-center gap-6 border-b overflow-x-auto"
            style={{ borderColor: tokens.hairline }}
          >
            {(
              [
                { id: "one-pagers", label: "01 · One-Page Sales Sheets" },
                { id: "scripts-discovery", label: "02 · Demo Scripts & Discovery" },
                { id: "proposal-offer", label: "03 · Proposal & Founding Offer" },
                { id: "outbound", label: "04 · Outbound Copy" },
                { id: "competitors", label: "05 · Competitive Landscape (17)" },
                { id: "readiness-roadmap", label: "06 · Readiness & Roadmap" },
              ] as const
            ).map((t) => {
              const active = t.id === tab;
              return (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setTab(t.id)}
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
        </div>
      </section>

      {/* Content Area */}
      <section className="py-12 sm:py-16">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
          {/* ==============================================================
           * TAB 1: ONE-PAGE SALES SHEETS
           * ============================================================== */}
          {tab === "one-pagers" && (
            <div className="space-y-8">
              <div className="flex flex-wrap gap-2 print:hidden">
                {ONE_PAGE_SALES_SHEETS.map((s) => {
                  const selected = s.segmentSlug === selectedSheetSlug;
                  return (
                    <button
                      key={s.segmentSlug}
                      type="button"
                      onClick={() => setSelectedSheetSlug(s.segmentSlug)}
                      className="px-4 py-2 border text-xs font-medium cursor-pointer"
                      style={{
                        borderColor: selected ? tokens.fg : tokens.hairline,
                        backgroundColor: selected ? tokens.fg : tokens.surfaceBg,
                        color: selected ? tokens.pageBg : tokens.fg,
                      }}
                    >
                      {s.title}
                    </button>
                  );
                })}
              </div>

              {/* Clean Printable One-Pager Sheet */}
              <article
                className="rounded-[20px] border p-8 sm:p-12 space-y-8 max-w-5xl shadow-[0_12px_32px_rgba(14,22,19,0.04)]"
                style={{
                  borderColor: tokens.hairlineStrong,
                  backgroundColor: tokens.surfaceBg,
                }}
              >
                <div
                  className="pb-6 border-b flex flex-col sm:flex-row sm:items-end justify-between gap-4"
                  style={{ borderColor: tokens.hairline }}
                >
                  <div className="space-y-2">
                    <div
                      className="text-[11px] font-mono uppercase tracking-[0.16em]"
                      style={{ color: tokens.accent }}
                    >
                      LEVL for Business · Executive One-Page Brief · {activeSheet.title}
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-serif font-medium leading-[1.08]">
                      {activeSheet.headline}
                    </h2>
                    <p className="text-sm sm:text-base" style={{ color: tokens.muted }}>
                      {activeSheet.subheadline}
                    </p>
                  </div>
                  <div className="text-xs font-mono uppercase tracking-wider shrink-0" style={{ color: tokens.muted }}>
                    levlhealth.com/business/{activeSheet.segmentSlug}
                  </div>
                </div>

                <div
                  className="border-l-2 pl-4 py-1 text-sm"
                  style={{ borderColor: tokens.accent, color: tokens.body }}
                >
                  <strong style={{ color: tokens.fg }}>Ideal Partner Profile:</strong>{" "}
                  {activeSheet.idealCustomer}
                </div>

                <div
                  className="grid grid-cols-1 md:grid-cols-2 border-y divide-y md:divide-y-0 md:divide-x"
                  style={{ borderColor: tokens.hairline }}
                >
                  <div className="py-6 md:pr-8 space-y-3" style={{ borderColor: tokens.hairline }}>
                    <div className="text-[11px] font-mono uppercase tracking-[0.14em]" style={{ color: tokens.muted }}>
                      Commercial Bottleneck Today
                    </div>
                    <ul className="space-y-2.5 text-sm" style={{ color: tokens.body }}>
                      {activeSheet.corePain.map((p) => (
                        <li key={p} className="flex items-start gap-2.5">
                          <span style={{ color: tokens.muted }}>—</span>
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="py-6 md:pl-8 space-y-3" style={{ borderColor: tokens.hairline }}>
                    <div className="text-[11px] font-mono uppercase tracking-[0.14em]" style={{ color: tokens.accent }}>
                      What LEVL Delivers
                    </div>
                    <ul className="space-y-2.5 text-sm" style={{ color: tokens.body }}>
                      {activeSheet.levlSolution.map((s) => (
                        <li key={s} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 shrink-0 mt-0.5" style={{ color: tokens.accent }} aria-hidden="true" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  <div className="md:col-span-7 space-y-2.5">
                    <div className="text-[11px] font-mono uppercase tracking-[0.14em]" style={{ color: tokens.muted }}>
                      Key Commercial &amp; Scientific Anchors
                    </div>
                    <ul className="space-y-2 text-sm" style={{ color: tokens.body }}>
                      {activeSheet.keyProofPoints.map((kp) => (
                        <li key={kp} className="flex items-start gap-2">
                          <span style={{ color: tokens.accent }}>·</span>
                          <span>{kp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className="md:col-span-5 p-5 border space-y-3"
                    style={{ borderColor: tokens.hairline, backgroundColor: tokens.pageBg }}
                  >
                    <div className="text-[10.5px] font-mono uppercase tracking-wider" style={{ color: tokens.accent }}>
                      Preliminary Commercial Structure
                    </div>
                    <p className="text-xs sm:text-sm font-medium" style={{ color: tokens.fg }}>
                      {activeSheet.preliminaryPricing}
                    </p>
                    <div className="pt-3 border-t text-xs" style={{ borderColor: tokens.hairline, color: tokens.body }}>
                      <strong>Next Step:</strong> {activeSheet.callToAction}
                    </div>
                    <div className="text-[11px] font-mono" style={{ color: tokens.muted }}>
                      Kylen McClintock · Kylen@LEVLHealth.com
                    </div>
                  </div>
                </div>
              </article>
            </div>
          )}

          {/* ==============================================================
           * TAB 2: DEMO SCRIPTS & DISCOVERY CALL GUIDE
           * ============================================================== */}
          {tab === "scripts-discovery" && (
            <div className="space-y-12">
              <div className="space-y-6">
                <h2 className="text-3xl font-serif font-medium">
                  Short Product Demonstration Scripts
                </h2>
                <div className="space-y-6">
                  {PRODUCT_DEMO_SCRIPTS.map((script) => (
                    <div
                      key={script.id}
                      className="rounded-[18px] border overflow-hidden"
                      style={{ borderColor: tokens.hairline, backgroundColor: tokens.surfaceBg }}
                    >
                      <div
                        className="px-6 py-4 border-b flex flex-wrap items-center justify-between gap-2"
                        style={{ borderColor: tokens.hairline, backgroundColor: tokens.subtleBg }}
                      >
                        <div>
                          <div className="text-base font-semibold">{script.segment}</div>
                          <div className="text-xs" style={{ color: tokens.muted }}>
                            Objective: {script.goal}
                          </div>
                        </div>
                        <span className="text-xs font-mono" style={{ color: tokens.accent }}>
                          {script.duration}
                        </span>
                      </div>
                      <div className="divide-y" style={{ borderColor: tokens.hairline }}>
                        {script.steps.map((st) => (
                          <div
                            key={st.time}
                            className="p-6 grid grid-cols-1 md:grid-cols-12 gap-4"
                            style={{ borderColor: tokens.hairline }}
                          >
                            <div className="md:col-span-3 space-y-1">
                              <div className="text-xs font-mono font-semibold" style={{ color: tokens.accent }}>
                                {st.time}
                              </div>
                              <div className="text-xs font-semibold" style={{ color: tokens.fg }}>
                                {st.action}
                              </div>
                            </div>
                            <div className="md:col-span-9 text-sm leading-relaxed" style={{ color: tokens.body }}>
                              {st.talkTrack}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6 pt-6 border-t" style={{ borderColor: tokens.hairline }}>
                <div className="space-y-1.5">
                  <h2 className="text-3xl font-serif font-medium">
                    Discovery Call Guide &amp; Qualification Signals
                  </h2>
                  <p className="text-sm" style={{ color: tokens.muted }}>
                    {DISCOVERY_CALL_GUIDE.openingFrame}
                  </p>
                </div>

                <div
                  className="grid grid-cols-1 lg:grid-cols-3 border divide-y lg:divide-y-0 lg:divide-x"
                  style={{ borderColor: tokens.hairline, backgroundColor: tokens.surfaceBg }}
                >
                  {DISCOVERY_CALL_GUIDE.sections.map((sec) => (
                    <div key={sec.stage} className="p-6 space-y-3" style={{ borderColor: tokens.hairline }}>
                      <div className="text-xs font-mono uppercase tracking-wider" style={{ color: tokens.accent }}>
                        {sec.stage}
                      </div>
                      <ul className="space-y-3 text-sm" style={{ color: tokens.body }}>
                        {sec.questions.map((q) => (
                          <li key={q} className="leading-relaxed">
                            “{q}”
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {DISCOVERY_CALL_GUIDE.qualificationSignals.map((sig) => (
                    <div
                      key={sig}
                      className="p-5 border text-sm leading-relaxed"
                      style={{ borderColor: tokens.hairline, backgroundColor: tokens.surfaceBg, color: tokens.body }}
                    >
                      {sig}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ==============================================================
           * TAB 3: PARTNERSHIP PROPOSAL & FOUNDING PARTNER OFFER
           * ============================================================== */}
          {tab === "proposal-offer" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="text-3xl font-serif font-medium">
                    {PARTNERSHIP_PROPOSAL_TEMPLATE.title}
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        "proposal",
                        PARTNERSHIP_PROPOSAL_TEMPLATE.sections
                          .map((s) => `${s.heading}\n${s.template}`)
                          .join("\n\n")
                      )
                    }
                    className="px-3.5 py-2 border text-xs font-mono inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                    style={{ borderColor: tokens.hairlineStrong }}
                  >
                    {copiedId === "proposal" ? (
                      <>
                        <Check className="w-3.5 h-3.5" style={{ color: tokens.accent }} aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy Full Template</span>
                      </>
                    )}
                  </button>
                </div>

                <div
                  className="rounded-[18px] border divide-y overflow-hidden"
                  style={{ borderColor: tokens.hairline, backgroundColor: tokens.surfaceBg }}
                >
                  {PARTNERSHIP_PROPOSAL_TEMPLATE.sections.map((s) => (
                    <div key={s.heading} className="p-6 space-y-2" style={{ borderColor: tokens.hairline }}>
                      <h3 className="text-base font-semibold">{s.heading}</h3>
                      <p className="text-sm whitespace-pre-line leading-relaxed" style={{ color: tokens.body }}>
                        {s.template}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 space-y-6">
                <div
                  className="rounded-[20px] border p-6 sm:p-8 space-y-5 shadow-[0_10px_28px_rgba(14,22,19,0.04)]"
                  style={{ borderColor: tokens.hairlineStrong, backgroundColor: tokens.surfaceBg }}
                >
                  <div className="text-[11px] font-mono uppercase tracking-[0.14em]" style={{ color: tokens.accent }}>
                    Initial Validation Wedge · 10 Design Partners
                  </div>
                  <h3 className="text-2xl font-serif font-medium">
                    Founding Partner Offer &amp; Validation Scorecard
                  </h3>
                  <ul className="space-y-2.5 text-sm" style={{ color: tokens.body }}>
                    {FOUNDING_PARTNER_COHORT.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 shrink-0 mt-0.5" style={{ color: tokens.accent }} aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 border-t space-y-2.5" style={{ borderColor: tokens.hairline }}>
                    <div className="text-[11px] font-mono uppercase tracking-wider" style={{ color: tokens.muted }}>
                      KPIs Evaluated Before Heavy Enterprise Buildout
                    </div>
                    <ul className="space-y-1.5 text-xs" style={{ color: tokens.muted }}>
                      {FOUNDING_PARTNER_COHORT.validationMetrics.map((m) => (
                        <li key={m}>— {m}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==============================================================
           * TAB 4: OUTBOUND MESSAGING SEQUENCES
           * ============================================================== */}
          {tab === "outbound" && (
            <div className="space-y-6">
              <h2 className="text-3xl font-serif font-medium">
                Segment-Specific Outbound Messaging
              </h2>
              <div className="space-y-6">
                {OUTBOUND_SEQUENCES.map((seq) => {
                  const fullCopy = `Subject: ${seq.subjectLine}\n\n${seq.openingHook}\n\n${seq.body}\n\n---\nFollow-Up:\n${seq.followUp}`;
                  return (
                    <div
                      key={seq.segmentSlug}
                      className="rounded-[18px] border overflow-hidden"
                      style={{ borderColor: tokens.hairline, backgroundColor: tokens.surfaceBg }}
                    >
                      <div
                        className="px-6 py-4 border-b flex flex-wrap items-center justify-between gap-3"
                        style={{ borderColor: tokens.hairline, backgroundColor: tokens.subtleBg }}
                      >
                        <div>
                          <div className="text-sm font-semibold">{seq.segmentName}</div>
                          <div className="text-xs font-mono" style={{ color: tokens.muted }}>
                            {seq.channel} · Subject: {seq.subjectLine}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy(seq.segmentSlug, fullCopy)}
                          className="px-3.5 py-1.5 border text-xs font-mono inline-flex items-center gap-1.5 cursor-pointer"
                          style={{ borderColor: tokens.hairlineStrong, backgroundColor: tokens.surfaceBg }}
                        >
                          {copiedId === seq.segmentSlug ? (
                            <>
                              <Check className="w-3.5 h-3.5" style={{ color: tokens.accent }} aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Copy Sequence</span>
                            </>
                          )}
                        </button>
                      </div>
                      <div className="p-6 space-y-4 text-sm leading-relaxed" style={{ color: tokens.body }}>
                        <p>{seq.openingHook}</p>
                        <p className="whitespace-pre-line">{seq.body}</p>
                        <div
                          className="pt-4 border-t text-xs"
                          style={{ borderColor: tokens.hairline, color: tokens.muted }}
                        >
                          <strong style={{ color: tokens.fg }}>3-Day Follow-Up:</strong>{" "}
                          {seq.followUp}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ==============================================================
           * TAB 5: COMPETITIVE LANDSCAPE (17 COMPETITORS + LIVENGY / HEADS UP DEEP DIVE)
           * ============================================================== */}
          {tab === "competitors" && (
            <div className="space-y-8">
              {/* Strategic Deep-Dive on Livengy & Heads Up Health */}
              <div
                className="grid grid-cols-1 lg:grid-cols-2 border divide-y lg:divide-y-0 lg:divide-x"
                style={{ borderColor: tokens.hairlineStrong, backgroundColor: tokens.surfaceBg }}
              >
                {COMPETITIVE_LANDSCAPE.filter(
                  (c) => c.name === "Livengy" || c.name === "Heads Up Health"
                ).map((c) => (
                  <div key={c.name} className="p-6 sm:p-8 space-y-3" style={{ borderColor: tokens.hairline }}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono uppercase tracking-[0.14em]" style={{ color: tokens.accent }}>
                        Direct Overlap Deep-Dive
                      </span>
                      <a
                        href={c.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-mono inline-flex items-center gap-1 underline"
                        style={{ color: tokens.muted }}
                      >
                        <span>{c.name}</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    </div>
                    <h3 className="text-2xl font-serif font-medium">{c.name}</h3>
                    <div className="text-xs font-mono" style={{ color: tokens.muted }}>
                      Pricing Signal: {c.pricingSignal}
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: tokens.body }}>
                      {c.deepDiveNote}
                    </p>
                  </div>
                ))}
              </div>

              {/* Filter Bar */}
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => {
                  const active = cat === competitorFilter;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCompetitorFilter(cat)}
                      className="px-3.5 py-2 border text-xs font-medium cursor-pointer"
                      style={{
                        borderColor: active ? tokens.fg : tokens.hairline,
                        backgroundColor: active ? tokens.fg : tokens.surfaceBg,
                        color: active ? tokens.pageBg : tokens.fg,
                      }}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {/* Accessible Responsive Table */}
              <div
                tabIndex={0}
                role="region"
                aria-label="Competitive landscape matrix"
                className="business-table-wrapper border"
                style={{ borderColor: tokens.hairline, backgroundColor: tokens.surfaceBg }}
              >
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr
                      className="border-b text-[11px] font-mono uppercase tracking-wider"
                      style={{ borderColor: tokens.hairlineStrong, backgroundColor: tokens.subtleBg, color: tokens.muted }}
                    >
                      <th className="py-3.5 px-4 font-semibold">Company</th>
                      <th className="py-3.5 px-4 font-semibold">Category &amp; Relation</th>
                      <th className="py-3.5 px-4 font-semibold">Core Strengths &amp; Pricing</th>
                      <th className="py-3.5 px-4 font-semibold">Genuine Market Gaps vs. LEVL</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y" style={{ borderColor: tokens.hairline }}>
                    {filteredCompetitors.map((c) => (
                      <tr key={c.name} className="align-top" style={{ borderColor: tokens.hairline }}>
                        <th className="py-4 px-4 font-semibold whitespace-nowrap">
                          <a
                            href={c.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:underline inline-flex items-center gap-1"
                            style={{ color: tokens.fg }}
                          >
                            <span>{c.name}</span>
                            <ExternalLink className="w-3 h-3 opacity-50" aria-hidden="true" />
                          </a>
                        </th>
                        <td className="py-4 px-4 whitespace-nowrap">
                          <div className="text-xs font-medium" style={{ color: tokens.fg }}>
                            {c.category}
                          </div>
                          <div className="text-[11px] font-mono mt-0.5" style={{ color: tokens.accent }}>
                            {c.relationshipToLevl}
                          </div>
                        </td>
                        <td className="py-4 px-4 space-y-1.5 max-w-sm">
                          <p className="text-xs leading-relaxed" style={{ color: tokens.body }}>
                            {c.positioning}
                          </p>
                          <div className="text-[11px] font-mono" style={{ color: tokens.muted }}>
                            {c.pricingSignal}
                          </div>
                        </td>
                        <td className="py-4 px-4 space-y-1 max-w-md">
                          {c.keyGapsVsLevl.map((g) => (
                            <div key={g} className="text-xs leading-snug" style={{ color: tokens.body }}>
                              — {g}
                            </div>
                          ))}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ==============================================================
           * TAB 6: CAPABILITY READINESS, PERMISSIONS SCHEMA & ROADMAP
           * ============================================================== */}
          {tab === "readiness-roadmap" && (
            <div className="space-y-12">
              <div className="space-y-4">
                <h2 className="text-3xl font-serif font-medium">
                  Honest Capability Readiness Audit (Claim Discipline)
                </h2>
                <p className="text-sm max-w-3xl leading-relaxed" style={{ color: tokens.body }}>
                  Strictly distinguishes shipped December 2026 production code
                  from Phase 1–2 partner platform engineering, third-party
                  integrations requiring partner agreements, and Phase 3–5
                  clinical &amp; scientific network milestones.
                </p>

                <div
                  tabIndex={0}
                  role="region"
                  aria-label="Capability readiness matrix"
                  className="business-table-wrapper border"
                  style={{ borderColor: tokens.hairline, backgroundColor: tokens.surfaceBg }}
                >
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr
                        className="border-b text-[11px] font-mono uppercase tracking-wider"
                        style={{ borderColor: tokens.hairlineStrong, backgroundColor: tokens.subtleBg, color: tokens.muted }}
                      >
                        <th className="py-3.5 px-4 font-semibold">Capability</th>
                        <th className="py-3.5 px-4 font-semibold">Layer</th>
                        <th className="py-3.5 px-4 font-semibold">Status</th>
                        <th className="py-3.5 px-4 font-semibold">Evidence &amp; Scope Note</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y" style={{ borderColor: tokens.hairline }}>
                      {CAPABILITY_READINESS_MATRIX.map((row) => (
                        <tr key={row.capability} style={{ borderColor: tokens.hairline }}>
                          <th className="py-3.5 px-4 font-medium" style={{ color: tokens.fg }}>
                            {row.capability}
                          </th>
                          <td className="py-3.5 px-4 font-mono text-xs" style={{ color: tokens.muted }}>
                            {row.layer}
                          </td>
                          <td className="py-3.5 px-4 whitespace-nowrap font-mono text-xs font-semibold" style={{
                            color:
                              row.status === "Shipped (Dec 2026)"
                                ? tokens.accent
                                : tokens.fg,
                          }}>
                            {row.status}
                          </td>
                          <td className="py-3.5 px-4 text-xs leading-relaxed" style={{ color: tokens.body }}>
                            {row.evidenceNote}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Intervention Permissions Schema */}
              <div className="space-y-4">
                <h2 className="text-2xl font-serif font-medium">
                  Underlying Intervention Permissions Schema
                </h2>
                <div
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l"
                  style={{ borderColor: tokens.hairline, backgroundColor: tokens.surfaceBg }}
                >
                  {PERMISSION_SCHEMA_FIELDS.map((f) => (
                    <div key={f.field} className="p-4 border-r border-b space-y-1" style={{ borderColor: tokens.hairline }}>
                      <div className="text-xs font-mono font-semibold" style={{ color: tokens.accent }}>
                        {f.field}
                      </div>
                      <div className="text-xs font-mono" style={{ color: tokens.muted }}>
                        {f.example}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sequenced Implementation Roadmap */}
              <div className="space-y-4">
                <h2 className="text-2xl font-serif font-medium">
                  Sequenced Commercial Launch Roadmap
                </h2>
                <div
                  className="grid grid-cols-1 lg:grid-cols-2 border-t border-l"
                  style={{ borderColor: tokens.hairline, backgroundColor: tokens.surfaceBg }}
                >
                  {IMPLEMENTATION_ROADMAP_PHASES.map((ph) => (
                    <div key={ph.phase} className="p-6 sm:p-8 border-r border-b space-y-3" style={{ borderColor: tokens.hairline }}>
                      <div className="flex items-center justify-between text-[11px] font-mono uppercase">
                        <span style={{ color: tokens.accent }}>{ph.phase}</span>
                        <span style={{ color: tokens.muted }}>{ph.status}</span>
                      </div>
                      <h3 className="text-xl font-serif font-medium">{ph.focus}</h3>
                      <ul className="space-y-2 text-xs sm:text-sm" style={{ color: tokens.body }}>
                        {ph.deliverables.map((d) => (
                          <li key={d} className="flex items-start gap-2">
                            <span style={{ color: tokens.accent }}>—</span>
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </BusinessShell>
  );
}
