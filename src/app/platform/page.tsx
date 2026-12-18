import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Sparkles,
  FileText,
  FlaskConical,
  Moon,
  Sun,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { PartnerButton } from "@/components/ui/PartnerButton";
import { ScaleHeroGallery } from "@/components/platform/ScaleHeroGallery";
import { SynergyGraphExplorer } from "@/components/platform/SynergyGraphExplorer";
import { SynergyMechanismsShowcase } from "@/components/platform/SynergyMechanismsShowcase";

export const metadata: Metadata = {
  title: "AI Synergy Discovery Engine | LEVL Platform",
  description:
    "From nature’s chemistry to verifiable human longevity. LEVL’s AI Synergy Discovery Engine maps how bioactive compounds reinforce each other across 180+ modalities and 12 Hallmarks of Aging—powering LIFESPAN+ DeepCell & patented Activate and validating results inside the open LEVL Protocol.",
  alternates: {
    canonical: "/platform/",
  },
  openGraph: {
    title: "AI Synergy Discovery Engine | LEVL Platform",
    description:
      "Computational multi-compound formulation discovery, validated in real human biology through the open LEVL Protocol.",
    url: "https://www.levlhealth.com/platform/",
    images: [
      {
        url: "https://www.levlhealth.com/images/platform/zeiss-autofluorescence.jpg",
        width: 1600,
        height: 964,
        alt: "LEVL AI Synergy Discovery Engine — 7-Channel Autofluorescence Microscopy",
      },
    ],
  },
};

const PIPELINE_NEXT = [
  { name: "Focus", domain: "COGNITIVE CLARITY & NEUROPLASTICITY" },
  { name: "Metabolism", domain: "GLYCEMIC STABILITY & AMPK" },
  { name: "Calm", domain: "AUTONOMIC & STRESS RECOVERY" },
];

const PROTOCOL_STAGES = [
  {
    step: "01 · EXECUTE & TRACE",
    title: "LEVL Protocols App & BioTraces",
    summary:
      "Members run daily stacks inside the LEVL App, capturing structured adherence, wearable recovery telemetry, and blood biomarkers across graded verification tiers (V0–V4).",
    tags: ["Wearable BioSync", "Confounder Masking", "Causal Progression E1–E6"],
  },
  {
    step: "02 · DUAL-HORIZON REWARDS",
    title: "Functional Δ & LEVL Pace",
    summary:
      "Measures both immediate 24–72 hour sleep, HRV, and recovery signal alongside longitudinal biological aging speed via pluggable LEVL Pace models (Tier 3B ~$215/yr, ±2.13 yr 95% CI).",
    tags: ["24–72h Functional Signal", "LEVL Pace Frontier", "8 Organ Ages"],
  },
  {
    step: "03 · INDEPENDENT PROOF",
    title: "LEVLBench & Open PoL Records",
    summary:
      "LIFESPAN+ formulations are pre-registered on an append-only SHA-256 Merkle log and evaluated independently under the exact same open rules as third-party brands—feeding verified results back into the Living Graph.",
    tags: ["Independent Neutrality", "Merkle Pre-Registration", "Null Results Open"],
  },
];

const ECOSYSTEM_PARTNERS = [
  {
    role: "Researchers & Labs",
    note: "Structured mechanistic graph & prospective human calibration.",
  },
  {
    role: "Biomarker Companies",
    note: "Turn longitudinal diagnostics into auditable protocol outcomes.",
  },
  {
    role: "Clinicians & Clinics",
    note: "Evidence-linked protocols, adherence telemetry & BioTraces.",
  },
  {
    role: "Formulation Partners",
    note: "Evaluate multi-compound hypotheses under open LEVLBench rules.",
  },
];

const PHOTO_CREDITS = [
  "Giant Sequoias canopy: Tuxyso (Wikimedia Commons, CC BY-SA 3.0)",
  "7-Channel autofluorescence microscopy (ZEISS Axio Observer / Colibri 7): Carl Zeiss Microscopy GLAM (CC BY 2.0)",
  "Cross-polarized beta-alanine crystals: Janeklass (Wikimedia Commons, CC BY 4.0)",
  "Depth-coded phalloidin-stained confocal actin cytoskeleton: Howard Vindin (Wikimedia Commons, CC BY-SA 4.0)",
  "Primary cortical neuron z-stack overlay: Carl Zeiss Microscopy GLAM (CC BY 2.0)",
  "Live Bryum capillare leaf chloroplasts: Des Callaghan (Wikimedia Commons, CC BY-SA 4.0)",
  "Unfurling fern frond 21-frame focus stack: d.j.b. (Wikimedia Commons, CC BY-SA 4.0)",
  "Colored SEM of Coscinodiscus oculus-iridis diatom: Pavel Somov (Wikimedia Commons, CC BY-SA 4.0)",
  "Moon jellyfish (Aurelia aurita): Luc Viatour (Wikimedia Commons, CC BY-SA 3.0)",
  "Alpine woodland sunbeams in mist: Kuhnmi (Wikimedia Commons, CC BY-SA 4.0)",
  "Hallmark 01 (Genomic Instability) — 3D-SIM Prophase 3-color chromosomes: Lothar Schermelleh (Wikimedia Commons, CC BY-SA 3.0)",
  "Hallmark 02 (Telomere Attrition) — Nikon Confocal A1R 3D cellular reconstruction: National Institutes of Health (CC BY 2.0)",
  "Hallmark 03 (Epigenetic Alterations) — Human iPSCs fluorescence: Wikimedia Commons (CC BY-SA 4.0)",
  "Hallmark 04 (Loss of Proteostasis) — Neuroblastoma actin cytoskeleton fluorescence: Wikimedia Commons (CC BY 4.0)",
  "Hallmark 05 (Disabled Macroautophagy) — Living PC-12 multicolor fluorescence: Wikimedia Commons (CC BY-SA 4.0)",
  "Hallmark 06 (Nutrient Sensing) — Mouse kidney Alexa Fluor confocal: Carl Zeiss Microscopy GLAM (CC BY 2.0)",
  "Hallmark 07 (Mitochondrial Dysfunction) — Human fibroblast mitochondrial network: NIH Life: Magnified (CC BY 2.0)",
  "Hallmark 08 (Cellular Senescence) — HEK-293 dual-channel immunofluorescence: Wikimedia Commons (CC BY-SA 4.0)",
  "Hallmark 09 (Stem Cell Exhaustion) — GFP neural progenitor network: Wikimedia Commons (CC BY-SA 4.0)",
  "Hallmark 10 (Intercellular Signaling) — Purkinje neuron dendritic confocal: Wikimedia Commons (CC BY 4.0)",
  "Hallmark 11 (Chronic Inflammation) — Activated immune neutrophil (Leo 1550 SEM): Volker Brinkmann / PLoS Pathogens (CC BY 2.5)",
  "Hallmark 12 (Gut Dysbiosis) — Intestinal mucosal villi microscopy: Wikimedia Commons (CC BY 4.0)",
];

export default function PlatformPage() {
  return (
    <div className="min-h-screen bg-[#F8F9F7] text-[#121716] font-sans flex flex-col selection:bg-[#047857]/15 selection:text-[#047857]">
      <div className="relative z-50">
        <Navbar showCart={false} editorialTheme="light" />
      </div>

      <main className="flex-grow pt-20 md:pt-24">
        {/* ================================================================ */}
        {/* HERO — DESCENDING MACRO -> CELLULAR -> MOLECULAR REAL SCALES     */}
        {/* ================================================================ */}
        <section className="bg-gradient-to-b from-[#FAFBFA] to-[#F4F6F3] border-b border-[#121716]/10 pt-5 sm:pt-8 pb-12 sm:pb-14">
          <Container className="max-w-[1360px]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-end mb-8 sm:mb-9">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2.5 font-mono text-[10.5px] tracking-[0.14em] uppercase text-[#047857] mb-4">
                  <span className="w-5 h-px bg-[#047857]" />
                  AI Synergy Discovery Engine · Open LEVL Protocol
                </div>
                <h1 className="font-serif font-light text-[44px] sm:text-[60px] xl:text-[72px] leading-[0.97] tracking-[-0.032em] text-[#121716]">
                  From nature’s chemistry to{" "}
                  <em className="italic font-light text-[#047857]">
                    verifiable human longevity.
                  </em>
                </h1>
              </div>

              <div className="lg:col-span-5 space-y-5 lg:pb-1.5">
                <p className="text-[15.5px] sm:text-[16px] leading-[1.62] text-[#4B5753] font-light">
                  Single ingredients rarely shift complex aging biology. LEVL’s{" "}
                  <strong className="font-medium text-[#121716]">
                    AI Synergy Discovery Engine
                  </strong>{" "}
                  maps how natural compounds amplify each other across{" "}
                  <strong className="font-medium text-[#121716]">
                    180+ modalities
                  </strong>{" "}
                  and{" "}
                  <strong className="font-medium text-[#121716]">
                    12 Hallmarks of Aging
                  </strong>
                  —turning computational biology into LIFESPAN+ formulations
                  validated inside the open{" "}
                  <strong className="font-medium text-[#121716]">
                    LEVL Protocol
                  </strong>
                  .
                </p>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href="#synergy-mechanisms"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#121716] text-[#FAFBFA] text-[13px] font-medium hover:bg-[#232C2A] transition-colors shadow-[0_8px_22px_rgba(18,23,22,0.14)] whitespace-nowrap"
                  >
                    See How Synergy Works
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                  <Link
                    href="/whitepaper/"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white text-[#121716] border border-[#CBD3CD] hover:border-[#047857] text-[12.5px] font-medium transition-colors whitespace-nowrap"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#047857]" />
                    Whitepaper v2.2
                  </Link>
                  <PartnerButton
                    variant="ghost"
                    size="sm"
                    className="!h-[40px] !px-3.5 !text-[12.5px] !font-medium !text-[#121716] !bg-white/60 !border !border-[#CBD3CD] hover:!border-[#047857] hover:!bg-white !rounded-full whitespace-nowrap"
                  >
                    Partner
                  </PartnerButton>
                </div>
              </div>
            </div>

            <ScaleHeroGallery />
          </Container>
        </section>

        {/* ================================================================ */}
        {/* BAND 01 — THE LIVING LONGEVITY GRAPH (100% Unique Real Plates)   */}
        {/* ================================================================ */}
        <section
          id="living-graph"
          className="scroll-mt-20 bg-white border-b border-[#121716]/10 py-18 sm:py-24"
        >
          <Container className="max-w-[1360px]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-10 sm:mb-12">
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-2.5 font-mono text-[10.5px] tracking-[0.14em] uppercase text-[#047857] mb-3.5">
                  <span className="w-5 h-px bg-[#047857]" />
                  01 · Literature &amp; Knowledge Layer
                </div>
                <h2 className="font-serif font-light text-[38px] sm:text-[48px] leading-[1.04] tracking-[-0.028em] text-[#121716]">
                  The Living{" "}
                  <em className="italic font-light text-[#047857]">
                    Longevity Graph.
                  </em>
                </h2>
              </div>
              <div className="lg:col-span-7">
                <p className="text-[15.5px] sm:text-[16px] leading-[1.65] text-[#4B5753] font-light">
                  Static literature reviews age out the day they are published.
                  LEVL’s Literature Engine structures peer-reviewed science
                  across{" "}
                  <strong className="font-medium text-[#121716]">
                    180+ canonical modalities
                  </strong>{" "}
                  and{" "}
                  <strong className="font-medium text-[#121716]">
                    8 canonical longevity pathways
                  </strong>
                  —marking non-targeted pathways Neutral without over-claiming—and
                  continuously refines evidence weights as verified human
                  outcomes return from the open LEVL Protocol.
                </p>
              </div>
            </div>

            <div className="platform-scroll-reveal">
              <SynergyGraphExplorer />
            </div>
          </Container>
        </section>

        {/* ================================================================ */}
        {/* BAND 02 — THE 4 TYPES OF BIOLOGICAL SYNERGY (Bespoke Macro Art)  */}
        {/* ================================================================ */}
        <section
          id="synergy-mechanisms"
          className="scroll-mt-20 bg-[#F8F9F7] border-b border-[#121716]/10 py-18 sm:py-24"
        >
          <Container className="max-w-[1360px]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-10 sm:mb-12">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2.5 font-mono text-[10.5px] tracking-[0.14em] uppercase text-[#047857] mb-3.5">
                  <span className="w-5 h-px bg-[#047857]" />
                  02 · The Science of Combinations
                </div>
                <h2 className="font-serif font-light text-[38px] sm:text-[48px] leading-[1.04] tracking-[-0.028em] text-[#121716]">
                  How molecules{" "}
                  <em className="italic font-light text-[#047857]">
                    multiply
                  </em>{" "}
                  each other.
                </h2>
              </div>
              <div className="lg:col-span-6">
                <p className="text-[15.5px] sm:text-[16px] leading-[1.65] text-[#4B5753] font-light">
                  In biology,{" "}
                  <strong className="font-medium text-[#121716]">
                    1 + 1 can equal 20
                  </strong>
                  —or cancel out completely. Bioactive compounds synergize in
                  dozens of distinct ways; below are{" "}
                  <strong className="font-medium text-[#121716]">
                    four illustrative mechanisms
                  </strong>{" "}
                  LEVL’s AI Synergy Discovery Engine models across 180+
                  modalities—from unlocking absorption to protecting fragile
                  pathways and converging on cellular repair.
                </p>
              </div>
            </div>

            <div className="platform-scroll-reveal">
              <SynergyMechanismsShowcase />
            </div>
          </Container>
        </section>

        {/* ================================================================ */}
        {/* BAND 03 — LIFESPAN+ DEEPCELL (PM) & PATENTED ACTIVATE (AM)       */}
        {/* ================================================================ */}
        <section
          id="lifespan-plus"
          className="scroll-mt-20 bg-white border-b border-[#121716]/10 py-18 sm:py-24"
        >
          <Container className="max-w-[1360px]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-10 sm:mb-12">
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-2.5 font-mono text-[10.5px] tracking-[0.14em] uppercase text-[#047857] mb-3.5">
                  <span className="w-5 h-px bg-[#047857]" />
                  03 · From Discovery to Form
                </div>
                <h2 className="font-serif font-light text-[38px] sm:text-[48px] leading-[1.04] tracking-[-0.028em] text-[#121716]">
                  LIFESPAN+: DeepCell{" "}
                  <em className="italic font-light text-[#047857]">
                    &amp; Activate.
                  </em>
                </h2>
              </div>
              <div className="lg:col-span-7">
                <p className="text-[15.5px] sm:text-[16px] leading-[1.65] text-[#4B5753] font-light">
                  LIFESPAN+ is where LEVL’s computational synergy models become
                  real daily formulations—pairing evening nocturnal repair
                  (<strong className="font-medium text-[#121716]">DeepCell</strong>)
                  with patented morning fasting-mimetic autophagy
                  (<strong className="font-medium text-[#121716]">Activate</strong>),
                  designed to earn real-world signal inside the open LEVL
                  Protocol.
                </p>
              </div>
            </div>

            {/* Dual Flagship Product Cards: DeepCell (Twilight PM) + Activate (Sunrise AM · Patented) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch platform-scroll-reveal">
              {/* FLAGSHIP 1: LIFESPAN+ DeepCell (Nocturnal / Iteration 09 / Live) */}
              <article className="rounded-[22px] bg-[#F8F9F7] border border-[#E2E6E2] overflow-hidden flex flex-col justify-between shadow-[0_14px_38px_rgba(14,22,19,0.05)]">
                <div>
                  <div className="relative h-[370px] sm:h-[410px] overflow-hidden bg-[#140D12]">
                    {/* Soft ambient edge-bleed from the real twilight backdrop */}
                    <Image
                      src="/images/deepcell-bottle.jpg"
                      alt=""
                      fill
                      aria-hidden="true"
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover scale-125 blur-2xl opacity-75 pointer-events-none"
                    />
                    <div className="absolute inset-0 bg-black/25 pointer-events-none" />
                    <Image
                      src="/images/deepcell-bottle.jpg"
                      alt="LIFESPAN+ DeepCell melatonin-free nighttime longevity complex bottle at twilight"
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-contain object-center pt-10 pb-2 transition-transform duration-700 hover:scale-[1.03]"
                    />
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-10">
                      <span className="platform-specimen-pill inline-flex items-center gap-2 px-3 py-1.5 rounded-full font-mono text-[10px] tracking-[0.1em] text-white/95">
                        <Moon className="w-3 h-3 text-[#C4B5FD]" />
                        EVENING · ITERATION 09 · LIVE
                      </span>
                      <span className="platform-specimen-pill px-3 py-1.5 rounded-full font-mono text-[10px] tracking-[0.08em] text-white/85">
                        NOCTURNAL RENEWAL
                      </span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 space-y-5">
                    <div>
                      <h3 className="font-serif text-[32px] font-normal tracking-[-0.025em] text-[#121716] leading-tight mb-2">
                        LIFESPAN+ DeepCell
                      </h3>
                      <p className="text-[14.5px] leading-[1.64] text-[#4B5753] font-light">
                        LEVL’s live nighttime flagship, refined across 9
                        distinct formulation iterations. Engineered without
                        melatonin to support restorative deep sleep architecture
                        alongside fasting-associated overnight cellular renewal
                        and mitochondrial recovery.
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-2.5">
                      <div className="rounded-[12px] bg-white border border-[#E2E6E2] p-3">
                        <div className="font-mono text-[9.5px] text-[#047857] uppercase">
                          CADENCE
                        </div>
                        <div className="text-sm font-semibold text-[#121716] mt-0.5">
                          PM / Night
                        </div>
                      </div>
                      <div className="rounded-[12px] bg-white border border-[#E2E6E2] p-3">
                        <div className="font-mono text-[9.5px] text-[#047857] uppercase">
                          MATURITY
                        </div>
                        <div className="text-sm font-semibold text-[#121716] mt-0.5">
                          Iteration 09
                        </div>
                      </div>
                      <div className="rounded-[12px] bg-white border border-[#E2E6E2] p-3">
                        <div className="font-mono text-[9.5px] text-[#047857] uppercase">
                          DESIGN
                        </div>
                        <div className="text-sm font-semibold text-[#121716] mt-0.5">
                          Melatonin-Free
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 sm:px-8 pb-7 flex items-center justify-between gap-3">
                  <Link
                    href="/"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#121716] text-white text-[13px] font-medium hover:bg-[#232C2A] transition-colors"
                  >
                    Explore DeepCell
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <span className="font-mono text-[10px] uppercase tracking-[0.09em] text-[#64706B]">
                    ENROLLED IN LEVL PROTOCOL
                  </span>
                </div>
              </article>

              {/* FLAGSHIP 2: LIFESPAN+ Activate (Daytime / Patented US 12,396,994) */}
              <article className="rounded-[22px] bg-[#F8F9F7] border border-[#047857]/25 overflow-hidden flex flex-col justify-between shadow-[0_14px_38px_rgba(14,22,19,0.06)]">
                <div>
                  <div className="relative h-[370px] sm:h-[410px] overflow-hidden bg-[#1A2434]">
                    {/* Soft ambient edge-bleed from the real sunrise backdrop */}
                    <Image
                      src="/images/activate-bottle.jpg"
                      alt=""
                      fill
                      aria-hidden="true"
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover scale-125 blur-2xl opacity-75 pointer-events-none"
                    />
                    <div className="absolute inset-0 bg-black/20 pointer-events-none" />
                    <Image
                      src="/images/activate-bottle.jpg"
                      alt="LIFESPAN+ Activate morning fasting-mimetic autophagy longevity complex bottle at sunrise"
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-contain object-center pt-10 pb-2 transition-transform duration-700 hover:scale-[1.03]"
                    />
                    <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 z-10">
                      <span className="platform-specimen-pill inline-flex items-center gap-2 px-3 py-1.5 rounded-full font-mono text-[10px] tracking-[0.1em] text-white/95">
                        <Sun className="w-3 h-3 text-[#FCD34D]" />
                        MORNING · FASTING-MIMETIC AUTOPHAGY
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#047857] text-white font-mono text-[10px] tracking-[0.08em] shadow-md">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        US 12,396,994
                      </span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 space-y-5">
                    <div>
                      <h3 className="font-serif text-[32px] font-normal tracking-[-0.025em] text-[#121716] leading-tight mb-2">
                        LIFESPAN+ Activate
                      </h3>
                      <p className="text-[14.5px] leading-[1.64] text-[#4B5753] font-light">
                        A morning fasting-mimetic complex designed to engage
                        autophagy and cellular clearance—even with a meal—while
                        supporting steady NAD+ metabolism, cognitive clarity,
                        and clean ATP energy without caffeine.
                      </p>
                    </div>

                    {/* Patent Foundation Box directly tied to Activate */}
                    <div className="rounded-[14px] bg-white border border-[#E2E6E2] border-l-[3px] border-l-[#047857] p-4">
                      <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#047857] mb-1 flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        U.S. PATENT NO. 12,396,994 · AUTOPHAGY FOUNDATION
                      </div>
                      <p className="text-[12.5px] leading-[1.55] text-[#4B5753]">
                        Builds on foundational autophagy-synergy science
                        originating from the{" "}
                        <strong className="font-medium text-[#121716]">
                          University of Colorado
                        </strong>{" "}
                        (issued Aug 26, 2025; inventors Thomas LaRocca &amp;
                        Douglas Seals; continuation filed Aug 2025), maintained
                        per executed license/option agreements alongside ongoing
                        LEVL formulation IP.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="px-6 sm:px-8 pb-7 flex items-center justify-between gap-3">
                  <Link
                    href="/activate/"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#047857] text-white text-[13px] font-medium hover:bg-[#065F46] transition-colors"
                  >
                    Explore Activate
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <span className="font-mono text-[10px] uppercase tracking-[0.09em] text-[#047857]">
                    12 HALLMARKS COVERED
                  </span>
                </div>
              </article>
            </div>

            {/* Compact Future Pipeline Strip with Unique Focus-Stack Fern Visual */}
            <div className="mt-6 rounded-[20px] bg-[#F8F9F7] border border-[#E2E6E2] p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
              <div className="lg:col-span-4 flex items-center gap-4">
                <div className="relative w-20 h-20 rounded-[14px] overflow-hidden shrink-0 ring-1 ring-[#121716]/10 bg-[#122016]">
                  <Image
                    src="/images/platform/emerald-fern-spiral.jpg"
                    alt="Unfurling emerald fern spiral showing biological morphogenesis"
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.11em] text-[#047857]">
                    <FlaskConical className="w-3 h-3" />
                    SYNERGY PIPELINE
                  </div>
                  <div className="font-serif text-[21px] leading-snug text-[#121716]">
                    Next from the engine.
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {PIPELINE_NEXT.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-[14px] bg-white border border-[#E2E6E2] px-4 py-3.5"
                  >
                    <div className="text-[15px] font-semibold text-[#121716]">
                      LIFESPAN+ {item.name}
                    </div>
                    <div className="font-mono text-[9.5px] tracking-[0.06em] text-[#64706B] mt-1">
                      {item.domain}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* ================================================================ */}
        {/* BAND 04 — CONNECTED TO THE OPEN LEVL PROTOCOL (Balanced Proof)   */}
        {/* ================================================================ */}
        <section
          id="open-protocol"
          className="scroll-mt-20 relative overflow-hidden bg-[#0F1513] text-[#F4F7F5] py-20 sm:py-24"
        >
          {/* Seamless Screen-Blended Real Nanoporous Diatom SEM */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 top-0 w-[520px] h-[520px] sm:w-[680px] sm:h-[680px] opacity-30 mix-blend-screen"
            style={{
              WebkitMaskImage:
                "radial-gradient(circle, black 40%, transparent 70%)",
              maskImage: "radial-gradient(circle, black 40%, transparent 70%)",
            }}
          >
            <Image
              src="/images/platform/diatom-sem.jpg"
              alt=""
              fill
              sizes="680px"
              className="object-contain"
            />
          </div>

          <Container className="relative z-10 max-w-[1360px]">
            <div className="max-w-3xl mb-12">
              <div className="inline-flex items-center gap-2.5 font-mono text-[10.5px] tracking-[0.14em] uppercase text-[#34D399] mb-4">
                <span className="w-5 h-px bg-[#34D399]" />
                04 · Connected to the Open LEVL Protocol
              </div>
              <h2 className="font-serif font-light text-[40px] sm:text-[54px] leading-[1.03] tracking-[-0.028em] text-white mb-4">
                Discovery proposes.
                <br />
                Real human biology{" "}
                <em className="italic font-light text-[#34D399]">decides.</em>
              </h2>
              <p className="text-[15.5px] sm:text-[16.5px] leading-[1.64] text-[#F4F7F5]/76 font-light">
                Every formulation generated by LEVL’s Synergy Engine plugs
                directly into the larger open{" "}
                <strong className="font-medium text-white">
                  LEVL Protocol
                </strong>
                —where structured daily tracking, biomarker panels, and
                independent public benchmarking turn hypotheses into measurable
                Proof of Longevity that makes each next iteration smarter.
              </p>
            </div>

            {/* 3-Stage Closed-Loop Verification Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
              {PROTOCOL_STAGES.map((stage, idx) => (
                <div
                  key={stage.step}
                  className={`rounded-[20px] p-6 sm:p-7 backdrop-blur-md flex flex-col justify-between gap-6 ${
                    idx === 2
                      ? "bg-[#10B981]/[0.09] border border-[#34D399]/35"
                      : "bg-white/[0.045] border border-white/12"
                  }`}
                >
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#34D399] mb-2.5">
                      {stage.step}
                    </div>
                    <h3 className="font-serif text-[26px] font-normal text-white leading-snug mb-3">
                      {stage.title}
                    </h3>
                    <p className="text-[14px] leading-[1.62] text-[#F4F7F5]/80 font-light">
                      {stage.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-3 border-t border-white/10">
                    {stage.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] tracking-[0.04em] px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/12 text-[#F4F7F5]/85"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Deep Links into the Open Protocol Surfaces */}
            <div className="flex flex-wrap items-center gap-3 mt-8">
              <Link
                href="/whitepaper/"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#34D399] text-[#09120F] text-[13px] font-semibold hover:bg-[#5EEAD4] transition-colors"
              >
                Read Whitepaper v2.2
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/app/"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.08] border border-white/15 text-white text-[13px] font-medium hover:bg-white/[0.14] transition-colors"
              >
                Explore LEVL Protocols App
                <ArrowUpRight className="w-3.5 h-3.5 text-[#34D399]" />
              </Link>
              <Link
                href="/LEVTrajectory/"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.06] border border-white/12 text-[#F4F7F5]/85 text-[13px] font-medium hover:text-white hover:bg-white/[0.12] transition-colors"
              >
                Model LEV Trajectory
                <ArrowUpRight className="w-3.5 h-3.5 text-[#34D399]" />
              </Link>
            </div>

            {/* Bottom Provenance Bar with Real Moon Jellyfish & Claim Discipline */}
            <div className="mt-10 pt-7 border-t border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="relative w-[88px] h-[56px] rounded-[10px] overflow-hidden border border-white/15 shrink-0 bg-black">
                  <Image
                    src="/images/platform/moon-jellyfish.jpg"
                    alt="Translucent Aurelia aurita moon jellyfish suspended in stillness"
                    fill
                    sizes="88px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#34D399]">
                    OPEN PROTOCOL · VERIFIABLE LONGEVITY v2.2
                  </div>
                  <p className="text-sm text-[#F4F7F5]/85 mt-0.5">
                    Turning frontier AI intelligence into measurable human
                    longevity.
                  </p>
                </div>
              </div>

              <p className="text-[11.5px] leading-relaxed text-[#F4F7F5]/55 max-w-xl">
                <strong className="font-medium text-[#F4F7F5]/75">
                  Claim Discipline:
                </strong>{" "}
                LIFESPAN+ formulations are dietary supplements intended to
                support general cellular and physiological health. Statements
                have not been evaluated by the FDA and are not intended to
                diagnose, treat, cure, or prevent any disease.
              </p>
            </div>
          </Container>
        </section>

        {/* ================================================================ */}
        {/* BAND 05 — ECOSYSTEM & PARTNER CLOSE (Unique Sunlit Alpine Plate) */}
        {/* ================================================================ */}
        <section className="bg-[#F8F9F7] pt-16 sm:pt-20 pb-8">
          <Container className="max-w-[1360px]">
            <div className="relative rounded-[24px] overflow-hidden bg-[#181C18] ring-1 ring-[#121716]/10 shadow-[0_22px_54px_rgba(14,22,19,0.10)] p-5 sm:p-10 lg:p-12">
              <Image
                src="/images/platform/alpine-sunbeams.jpg"
                alt="Golden morning sunlight shining through alpine forest mist"
                fill
                sizes="(max-width: 1360px) 100vw, 1360px"
                className="object-cover object-center"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(12,16,14,0.16) 0%, rgba(12,16,14,0.32) 100%)",
                }}
              />

              {/* Signature More-Transparent Frosted White Glass Panel floating over Sunlit Nature */}
              <div className="relative z-10 platform-glass-dock rounded-[20px] p-6 sm:p-10 lg:p-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                  <div className="lg:col-span-7 space-y-4">
                    <div className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#047857]">
                      <Sparkles className="w-3.5 h-3.5" />
                      BUILT FOR THE LONGEVITY ECOSYSTEM
                    </div>
                    <h2 className="font-serif font-light text-[34px] sm:text-[46px] leading-[1.05] tracking-[-0.028em] text-[#121716]">
                      Help build the intelligence layer for{" "}
                      <em className="italic font-light text-[#047857]">
                        human longevity.
                      </em>
                    </h2>
                    <p className="text-[15px] leading-[1.62] text-[#2F3A36] max-w-2xl">
                      Whether you are researching aging biology, developing
                      synergistic formulations, building biomarker diagnostics,
                      or guiding longevity clinics—collaborate with LEVL’s
                      discovery team or submit candidates to the open LEVL
                      Protocol.
                    </p>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <PartnerButton
                        variant="ghost"
                        size="default"
                        className="!h-11 !px-6 !rounded-full !bg-[#121716] !text-white hover:!bg-[#242E2B] !text-[13.5px] !font-medium !shadow-[0_10px_24px_rgba(18,23,22,0.18)]"
                      >
                        Partner With LEVL
                      </PartnerButton>
                      <Link
                        href="/whitepaper/"
                        className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-white/85 border border-[#121716]/15 hover:border-[#047857] text-[#121716] text-[13.5px] font-medium transition-colors"
                      >
                        Read Whitepaper v2.2
                        <ArrowRight className="w-3.5 h-3.5 text-[#047857]" />
                      </Link>
                      <Link
                        href="/"
                        className="inline-flex items-center gap-1.5 h-11 px-4 rounded-full text-[#121716] hover:text-[#047857] text-[13.5px] font-medium transition-colors"
                      >
                        Explore LIFESPAN+
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {ECOSYSTEM_PARTNERS.map((item) => (
                      <div
                        key={item.role}
                        className="rounded-[14px] bg-white/75 border border-white/80 p-4 backdrop-blur-md"
                      >
                        <div className="text-sm font-semibold text-[#121716] mb-1">
                          {item.role}
                        </div>
                        <p className="text-xs leading-relaxed text-[#4B5753]">
                          {item.note}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Discreet Open-License Scientific Microscopy & Photography Credits */}
            <details className="mt-8 rounded-[14px] border border-[#E2E6E2] bg-white/75 px-5 py-3.5 text-xs text-[#64706B]">
              <summary className="cursor-pointer font-mono text-[10.5px] uppercase tracking-[0.11em] text-[#4B5753] hover:text-[#121716] transition-colors select-none">
                Scientific Microscopy &amp; Nature Photography Credits (22 Real Plates)
              </summary>
              <ul className="mt-3 pt-3 border-t border-[#E2E6E2] grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1.5 text-[11.5px] leading-relaxed">
                {PHOTO_CREDITS.map((credit) => (
                  <li key={credit}>{credit}</li>
                ))}
              </ul>
            </details>
          </Container>
        </section>
      </main>

      <Footer editorialTheme="light" />
    </div>
  );
}
