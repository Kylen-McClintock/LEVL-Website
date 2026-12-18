"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface ScalePlate {
  id: "macro" | "cellular" | "molecular";
  step: string;
  scale: string;
  badge: string;
  specimen: string;
  title: string;
  summary: string;
  engineOutput: string;
  image: string;
  alt: string;
  imageClassName?: string;
}

const SCALE_PLATES: ScalePlate[] = [
  {
    id: "macro",
    step: "01",
    scale: "10¹ m",
    badge: "SCALE 10¹ m · MACRO NATURE",
    specimen: "Sequoiadendron giganteum · 3,000+ yr",
    title: "Botanical & natural compound space",
    summary:
      "Billions of years of biological resilience distilled into 180+ canonical bioactive modalities, lifestyle protocols, and safety envelopes.",
    engineOutput: "Inputs: 180+ modalities · 360+ verified PubMed PMIDs",
    image: "/images/platform/sequoia-canopy.jpg",
    alt: "Giant Sequoias canopy photographed looking upward into daylight sky",
    imageClassName: "object-[center_40%]",
  },
  {
    id: "cellular",
    step: "02",
    scale: "10⁻⁵ m",
    badge: "SCALE 10⁻⁵ m · CELLULAR ARCHITECTURE",
    specimen: "ZEISS 7-Channel Autofluorescence",
    title: "12 Hallmarks × 8 Canonical Pathways",
    summary:
      "Every modality is mapped across interconnected aging biology—autophagy, mitochondrial quality control, proteostasis, and nutrient sensing—with explicit Neutral pathway discipline.",
    engineOutput: "Graph: Bayesian mechanistic priors updated by real BioTraces",
    image: "/images/platform/zeiss-autofluorescence.jpg",
    alt: "Seven-channel autofluorescence microscopy revealing luminous emerald cellular architecture",
    imageClassName: "object-center",
  },
  {
    id: "molecular",
    step: "03",
    scale: "10⁻⁹ m",
    badge: "SCALE 10⁻⁹ m · MOLECULAR SYNERGY",
    specimen: "Cross-Polarized Bioactive · 10×",
    title: "Multi-compound synergy scoring",
    summary:
      "Breaks single-ingredient thinking by scoring complementary pairs, filtering biological antagonism and circadian conflict, and enforcing human-feasible active doses.",
    engineOutput: "Output: Synergistic LIFESPAN+ formulations for human testing",
    image: "/images/platform/polarized-beta-alanine.jpg",
    alt: "Cross-polarized light microscopy of iridescent beta-alanine bioactive crystals",
    imageClassName: "object-center",
  },
];

const PROTOCOL_LOOP = [
  {
    num: "01 · LITERATURE & GRAPH",
    title: "Living Longevity Graph",
    detail: "180+ modalities · 360+ PMIDs · Bayesian posterior updates",
  },
  {
    num: "02 · SYNERGY ENGINE",
    title: "Multi-Compound Discovery",
    detail: "Bioavailability, preservation, dual-substrate & multi-node synergy",
  },
  {
    num: "03 · FORMULATIONS",
    title: "DeepCell & Activate",
    detail: "DeepCell (live) · Activate (US 12,396,994) · Pipeline",
  },
  {
    num: "04 · OPEN PROTOCOL PROOF",
    title: "Verified Human Outcomes",
    detail: "LEVL App · LEVL Pace · Independent LEVLBench PoL Records",
    highlight: true,
  },
];

export function ScaleHeroGallery() {
  const [activeScale, setActiveScale] = useState<ScalePlate["id"]>("cellular");
  const current =
    SCALE_PLATES.find((p) => p.id === activeScale) ?? SCALE_PLATES[1];

  return (
    <div className="space-y-5">
      {/* 3-Scale Descending Photography Grid: Macro (10^1 m) -> Cellular (10^-5 m) -> Molecular (10^-9 m) */}
      <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-5">
        {SCALE_PLATES.map((plate, index) => {
          const isSelected = plate.id === activeScale;
          return (
            <button
              key={plate.id}
              type="button"
              onClick={() => setActiveScale(plate.id)}
              onMouseEnter={() => setActiveScale(plate.id)}
              aria-pressed={isSelected}
              className={`group relative text-left rounded-[20px] overflow-hidden bg-[#0A100E] aspect-[4/3.55] sm:aspect-[16/11] lg:aspect-[4/3.65] transition-all duration-500 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#047857] ${
                isSelected
                  ? "ring-2 ring-[#047857]/60 shadow-[0_24px_54px_rgba(14,24,20,0.14)]"
                  : "ring-1 ring-[#121716]/10 shadow-[0_14px_34px_rgba(14,24,20,0.08)] hover:ring-[#047857]/35"
              }`}
            >
              <Image
                src={plate.image}
                alt={plate.alt}
                fill
                priority={index < 2}
                sizes="(max-width: 1024px) 100vw, 33vw"
                className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${plate.imageClassName ?? ""}`}
              />

              {/* Balanced edge vignette preserving photographic vibrancy */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(8,14,12,0.34) 0%, rgba(8,14,12,0) 30%, rgba(8,14,12,0.06) 56%, rgba(8,14,12,0.38) 100%)",
                }}
              />

              {/* Top Scale Pill (preserve lowercase SI unit 'm') */}
              <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                <span className="platform-specimen-pill inline-flex items-center gap-2 px-3 py-1.5 rounded-full font-mono text-[10px] tracking-[0.11em] text-white/95">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
                  {plate.badge}
                </span>
              </div>

              {/* Signature More-Transparent Frosted White Info Box overlaid over vibrant real imagery */}
              <div className="absolute left-3.5 right-3.5 bottom-3.5">
                <div className="platform-glass-dock--airy rounded-[14px] px-4 py-3.5 transition-all duration-300 group-hover:bg-white/78">
                  <div className="font-mono text-[9.5px] uppercase tracking-[0.11em] text-[#047857] font-medium mb-1">
                    {plate.specimen}
                  </div>
                  <div className="font-serif text-[20px] xl:text-[22px] leading-[1.15] tracking-[-0.015em] text-[#121716]">
                    {plate.title}
                  </div>
                </div>
              </div>
            </button>
          );
        })}

        {/* Subtle Optical Scale Connectors on Desktop */}
        <div
          aria-hidden="true"
          className="hidden lg:flex items-center justify-center w-9 h-9 rounded-full bg-white/95 border border-[#121716]/12 shadow-[0_6px_18px_rgba(14,24,20,0.14)] text-[#047857] absolute top-[46%] left-[33.333%] -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none"
        >
          <ArrowRight className="w-4 h-4" />
        </div>
        <div
          aria-hidden="true"
          className="hidden lg:flex items-center justify-center w-9 h-9 rounded-full bg-white/95 border border-[#121716]/12 shadow-[0_6px_18px_rgba(14,24,20,0.14)] text-[#047857] absolute top-[46%] left-[66.666%] -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none"
        >
          <ArrowRight className="w-4 h-4" />
        </div>
      </div>

      {/* Live Scale Readout Ribbon */}
      <div className="rounded-[16px] bg-white border border-[#E2E6E2] px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <span className="inline-flex items-center gap-2 font-mono text-[10.5px] tracking-[0.12em] text-[#047857] bg-[#047857]/[0.07] border border-[#047857]/15 px-3 py-1 rounded-full w-fit shrink-0">
            SCALE {current.step} · {current.scale}
          </span>
          <p className="text-sm text-[#4B5753] leading-relaxed">
            {current.summary}
          </p>
        </div>
        <span className="font-mono text-[11px] text-[#121716] tracking-[0.02em] shrink-0 md:text-right">
          {current.engineOutput}
        </span>
      </div>

      {/* 4-Stage Whitepaper Figure 16 Loop Ticker */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-3 border-t border-[#121716]/10">
        {PROTOCOL_LOOP.map((step) => (
          <div key={step.num} className="space-y-1">
            <div className="font-mono text-[10px] tracking-[0.11em] uppercase text-[#047857]">
              {step.num}
            </div>
            <div
              className={`text-[15px] font-semibold tracking-[-0.01em] ${
                step.highlight ? "text-[#047857]" : "text-[#121716]"
              }`}
            >
              {step.title}
            </div>
            <p className="text-xs text-[#64706B] leading-relaxed">
              {step.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
