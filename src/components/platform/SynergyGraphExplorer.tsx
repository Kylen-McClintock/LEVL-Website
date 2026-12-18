"use client";

import React, { useId, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Sparkles, ShieldCheck } from "lucide-react";
import { HALLMARKS, MOLECULES, BENEFITS } from "@/data/periodicTableData";

const FEATURED_SYNERGY_IDS = [
  "urolithin_a",
  "apigenin",
  "fisetin",
  "berberine",
  "nac",
  "sulforaphane",
] as const;

const HALLMARK_MAP = new Map(HALLMARKS.map((h) => [h.id, h.label]));
const BENEFIT_MAP = new Map(BENEFITS.map((b) => [b.id, b.label]));

const CURATED_PAIRS = FEATURED_SYNERGY_IDS.map((id) =>
  MOLECULES.find((m) => m.id === id)
).filter((m): m is NonNullable<typeof m> => Boolean(m && m.synergyDetails));

export function SynergyGraphExplorer() {
  const [selectedId, setSelectedId] = useState<string>(
    CURATED_PAIRS[0]?.id ?? "urolithin_a"
  );
  const baseId = useId();
  const active =
    CURATED_PAIRS.find((m) => m.id === selectedId) ?? CURATED_PAIRS[0];

  return (
    <div className="space-y-10">
      {/* Concept C Signature Gallery Triptych: Rounded Boxes + Generous White Negative Space + More-Transparent Frosted Glass Info Docks */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Main Wide Plate (7 cols): Real Depth-Coded Confocal Cytoskeleton + Transparent 4-Column Glass Info Dock */}
        <article className="lg:col-span-7 relative rounded-[20px] overflow-hidden bg-[#070B09] min-h-[420px] sm:min-h-[470px] ring-1 ring-[#121716]/10 shadow-[0_18px_46px_rgba(14,22,19,0.08)] group">
          <Image
            src="/images/platform/confocal-cytoskeleton.jpg"
            alt="Depth-coded confocal fluorescence microscopy of phalloidin-stained actin cytoskeleton filaments"
            fill
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover object-right-top scale-[1.16] origin-top-right transition-transform duration-700 ease-out group-hover:scale-[1.2]"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(6,12,10,0.38) 0%, rgba(6,12,10,0) 28%, rgba(6,12,10,0.08) 58%, rgba(5,10,8,0.52) 100%)",
            }}
          />

          {/* Top Specimen Badges — Narrative-Relevant */}
          <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
            <span className="platform-specimen-pill inline-flex items-center gap-2 px-3 py-1.5 rounded-full font-mono text-[10px] tracking-[0.11em] uppercase text-white/95">
              <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
              CELLULAR ARCHITECTURE · 12 HALLMARKS OF AGING
            </span>
            <span className="platform-specimen-pill px-3 py-1.5 rounded-full font-mono text-[10px] tracking-[0.09em] uppercase text-white/85">
              LIVING LONGEVITY GRAPH
            </span>
          </div>

          {/* Kylen's Signature More-Transparent Frosted White 4-Metric Info Dock */}
          <div className="absolute left-4 right-4 bottom-4">
            <div className="platform-glass-dock rounded-[16px] px-4 py-4 sm:px-6 sm:py-4 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5">
              <div className="sm:border-r sm:border-[#121716]/12 sm:pr-4">
                <div className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#4B5753] mb-1">
                  Knowledge Graph
                </div>
                <div className="text-[22px] sm:text-[24px] font-semibold tracking-[-0.025em] text-[#121716] leading-none">
                  180+
                </div>
                <div className="text-[11px] text-[#3F4A46] mt-1">
                  Canonical modalities
                </div>
              </div>

              <div className="sm:border-r sm:border-[#121716]/12 sm:pr-4">
                <div className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#4B5753] mb-1">
                  Biological Space
                </div>
                <div className="text-[22px] sm:text-[24px] font-semibold tracking-[-0.025em] text-[#121716] leading-none">
                  12 × 8
                </div>
                <div className="text-[11px] text-[#3F4A46] mt-1">
                  Hallmarks &amp; pathways
                </div>
              </div>

              <div className="sm:border-r sm:border-[#121716]/12 sm:pr-4">
                <div className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#4B5753] mb-1">
                  Evidence Priors
                </div>
                <div className="text-[22px] sm:text-[24px] font-semibold tracking-[-0.025em] text-[#121716] leading-none">
                  360+
                </div>
                <div className="text-[11px] text-[#3F4A46] mt-1">
                  Verified PubMed PMIDs
                </div>
              </div>

              <div>
                <div className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#4B5753] mb-1">
                  Human Proof Loop
                </div>
                <div className="text-[22px] sm:text-[24px] font-semibold tracking-[-0.025em] text-[#047857] leading-none">
                  Closed-Loop
                </div>
                <div className="text-[11px] text-[#3F4A46] mt-1">
                  LEVL Protocol Outcomes
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Right Stacked Unique Real Microscopy Plates (5 cols): Cortical Neurons + Living Botanical Chloroplasts */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
          <article className="relative rounded-[20px] overflow-hidden bg-[#080B10] min-h-[225px] ring-1 ring-[#121716]/10 shadow-[0_14px_36px_rgba(14,22,19,0.08)] group">
            <Image
              src="/images/platform/zeiss-neurons.jpg"
              alt="Fluorescence z-stack microscopy of primary cortical neural networks"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-left-top scale-[1.12] origin-top-left transition-transform duration-700 ease-out group-hover:scale-[1.16]"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(180deg, rgba(8,11,16,0.34) 0%, rgba(8,11,16,0) 35%, rgba(8,11,16,0.45) 100%)",
              }}
            />
            <span className="platform-specimen-pill absolute top-3.5 left-3.5 inline-flex items-center gap-2 px-3 py-1 rounded-full font-mono text-[9.5px] tracking-[0.11em] uppercase text-white/95">
              <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
              NEURAL &amp; CELLULAR SIGNALING
            </span>

            <div className="absolute left-3.5 right-3.5 bottom-3.5">
              <div className="platform-glass-dock--airy rounded-[13px] px-4 py-3">
                <div className="font-serif text-[19px] leading-snug text-[#121716]">
                  Mapping how compounds protect living networks.
                </div>
                <div className="font-mono text-[9.5px] uppercase tracking-[0.09em] text-[#4B5753] mt-0.5">
                  MECHANISMS LINKED TO SLEEP, COGNITION &amp; CELLULAR REPAIR
                </div>
              </div>
            </div>
          </article>

          <article className="relative rounded-[20px] overflow-hidden bg-[#0F1B12] min-h-[225px] ring-1 ring-[#121716]/10 shadow-[0_14px_36px_rgba(14,22,19,0.08)] group">
            <Image
              src="/images/platform/moss-chloroplasts.jpg"
              alt="Live microscopic view of luminous emerald plant leaf cells and chloroplasts"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(180deg, rgba(10,18,12,0.34) 0%, rgba(10,18,12,0) 35%, rgba(10,18,12,0.42) 100%)",
              }}
            />
            <span className="platform-specimen-pill absolute top-3.5 left-3.5 inline-flex items-center gap-2 px-3 py-1 rounded-full font-mono text-[9.5px] tracking-[0.11em] uppercase text-white/95">
              <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
              BOTANICAL BIOACTIVES · CELLULAR ENERGY
            </span>

            <div className="absolute left-3.5 right-3.5 bottom-3.5">
              <div className="platform-glass-dock--airy rounded-[13px] px-4 py-3 flex items-center justify-between gap-3">
                <div>
                  <div className="font-serif text-[19px] leading-snug text-[#121716]">
                    Nature’s defense molecules, scored for humans.
                  </div>
                  <div className="font-mono text-[9.5px] uppercase tracking-[0.09em] text-[#4B5753] mt-0.5">
                    EXPLICIT NEUTRAL PATHWAY DISCIPLINE · UPDATED BY HUMAN DATA
                  </div>
                </div>
                <span className="shrink-0 font-mono text-[10px] font-medium px-2.5 py-1 rounded-full bg-[#121716] text-white tracking-[0.06em]">
                  LIVE
                </span>
              </div>
            </div>
          </article>
        </div>
      </div>

      {/* Live Interactive Sample from LEVL's Real 96-Molecule Synergy Dataset */}
      {active && (
        <div className="rounded-[20px] bg-[#F8F9F7] border border-[#E2E6E2] p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#121716]/10">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#047857] mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                LIVE SAMPLE FROM THE LIVING LONGEVITY GRAPH
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-normal tracking-[-0.02em] text-[#121716]">
                Inspect real multi-compound{" "}
                <em className="italic text-[#047857]">synergy priors.</em>
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#64706B] max-w-md leading-relaxed">
              Every pair below is pulled live from LEVL’s curated mechanistic
              graph, linking literature priors and pathway synergy to peer-reviewed
              sources.
            </p>
          </div>

          {/* Single-Row Accessible Tablist (modern-web-guidance tabs pattern) */}
          <div
            role="tablist"
            aria-label="Featured multi-compound synergy pairs"
            className="platform-tablist gap-1 border-b border-[#121716]/10 mt-5"
          >
            {CURATED_PAIRS.map((mol) => {
              const isSelected = mol.id === active.id;
              return (
                <button
                  key={mol.id}
                  id={`${baseId}-tab-${mol.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(mol.id)}
                  className={`platform-tab px-4 py-3 text-sm whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#047857] ${
                    isSelected
                      ? "text-[#121716] font-medium"
                      : "text-[#64706B] hover:text-[#121716]"
                  }`}
                >
                  {mol.name}{" "}
                  <span className="text-[#047857]/80 font-mono text-xs">
                    + {mol.synergyDetails?.partner.split(" (")[0]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Tab Panel */}
          <div
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${active.id}`}
            tabIndex={0}
            className="pt-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#047857] rounded-xl"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.11em] px-2.5 py-1 rounded-full bg-white border border-[#D8DFDA] text-[#121716]">
                    PRIMARY: {active.name}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.11em] px-2.5 py-1 rounded-full bg-[#047857]/10 border border-[#047857]/20 text-[#047857]">
                    SYNERGY PARTNER: {active.synergyDetails?.partner}
                  </span>
                </div>

                <div className="rounded-[16px] bg-white border border-[#E2E6E2] p-5 space-y-3">
                  <div className="font-mono text-[10px] uppercase tracking-[0.11em] text-[#047857]">
                    COMPLEMENTARY MECHANISM
                  </div>
                  <p className="text-[15px] leading-relaxed text-[#121716]">
                    {active.synergyDetails?.mechanism}
                  </p>
                  <div className="pt-3 border-t border-[#E2E6E2]">
                    <div className="font-mono text-[10px] uppercase tracking-[0.11em] text-[#64706B] mb-1">
                      EXPECTED SYNERGY SIGNAL
                    </div>
                    <p className="text-sm leading-relaxed text-[#4B5753]">
                      {active.synergyDetails?.impact}
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between gap-4">
                <div className="rounded-[16px] bg-white border border-[#E2E6E2] p-5 space-y-4">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.11em] text-[#64706B] mb-2">
                      TARGETED HALLMARKS OF AGING
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {active.hallmarks.map((h) => (
                        <span
                          key={h}
                          className="text-xs px-2.5 py-1 rounded-full bg-[#F2F5F3] text-[#121716] border border-[#E2E6E2]"
                        >
                          {HALLMARK_MAP.get(h) ?? h}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.11em] text-[#64706B] mb-2">
                      FUNCTIONAL HEALTH DOMAINS
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {active.benefits.map((b) => (
                        <span
                          key={b}
                          className="text-xs px-2.5 py-1 rounded-full bg-[#047857]/[0.07] text-[#047857] border border-[#047857]/15 font-medium"
                        >
                          {BENEFIT_MAP.get(b) ?? b}
                        </span>
                      ))}
                    </div>
                  </div>

                  {active.sources && active.sources.length > 0 && (
                    <div className="pt-3 border-t border-[#E2E6E2]">
                      <div className="font-mono text-[10px] uppercase tracking-[0.11em] text-[#64706B] mb-2">
                        LINKED LITERATURE PRIORS
                      </div>
                      <div className="space-y-1.5">
                        {active.sources.slice(0, 2).map((src) => (
                          <a
                            key={src.id}
                            href={src.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-start justify-between gap-2 text-xs text-[#4B5753] hover:text-[#047857] transition-colors group"
                          >
                            <span className="line-clamp-1">
                              {src.text.replace(/\\-/g, "-")}
                            </span>
                            <ArrowUpRight className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#047857]" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2.5 text-xs text-[#4B5753] px-1">
                  <ShieldCheck className="w-4 h-4 text-[#047857] shrink-0" />
                  <span>
                    Non-targeted pathways are explicitly labeled{" "}
                    <strong className="font-medium text-[#121716]">
                      Neutral
                    </strong>
                    ; evidence weights update continuously as real-world human
                    outcomes return from the open LEVL Protocol.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
