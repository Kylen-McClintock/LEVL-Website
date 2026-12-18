"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Sparkles,
  Layers,
  Activity,
  Cpu,
  ShieldCheck,
  GitBranch,
  FlaskConical,
  Users,
  Building2,
  Scale,
  Lock,
  Compass,
  Zap,
  Clock,
  FileText,
  Globe,
  TrendingUp,
} from "lucide-react";
import { Container } from "@/components/ui/Container";

/* ============================================================================
 * DATA: 4 ECOSYSTEM STREAMS FLOWING INTO THE VERIFICATION LAYER
 * ============================================================================ */

type FeederKey = "app" | "b2b2c" | "synergy" | "efficacy";

interface FeederStream {
  key: FeederKey;
  index: string;
  tag: string;
  title: string;
  shortDesc: string;
  pill: string;
  coreTitle: string;
  coreStory: string;
  howVerified: string;
  sharedBenefit: string;
  linkLabel: string;
  linkHref: string;
}

const FEEDER_STREAMS: FeederStream[] = [
  {
    key: "app",
    index: "01",
    tag: "Individuals",
    title: "Everyday Health Apps",
    shortDesc:
      "Daily routines, wearables, and sensor-guided tools capture real life without tedious logging.",
    pill: "Stream 01 · Everyday Health Apps",
    coreTitle: "Real daily life becomes effortless, private personal proof.",
    coreStory:
      "Most health tools give advice and disappear. Apps running on the LEVL Protocol—starting with our flagship app—use watches, wearables, and quick guided micro-apps to record what actually happened and how sleep, energy, recovery, and labs responded.",
    howVerified:
      "Separates what was planned from what actually occurred, and automatically sets aside noisy days (alcohol, acute fever, severe sleep loss) so honest real life never corrupts the signal.",
    sharedBenefit:
      "People finally learn what works in their own biology—while consented, de-identified patterns sharpen the shared verification layer for everyone.",
    linkLabel: "Explore the LEVL App",
    linkHref: "/app/",
  },
  {
    key: "b2b2c",
    index: "02",
    tag: "Open Ecosystem",
    title: "Clinics, Studios & Partner Apps",
    shortDesc:
      "Any clinic, coach, studio, or developer keeps their own aesthetic while speaking one open standard.",
    pill: "Stream 02 · Clinics, Studios & Partner Apps",
    coreTitle: "One open standard behind radically different health experiences.",
    coreStory:
      "No single app fits every human. A physician clinic wants quiet clinical calm; an athlete wants dense heart-rate telemetry; a yoga or cold-plunge studio wants live classes. Every partner can self-host or plug into hosted tools while speaking the same biological language.",
    howVerified:
      "Translates disparate wearables, home devices, and clinical bloodwork into comparable health domains without ever discarding the exact underlying device or lab record.",
    sharedBenefit:
      "Users keep one portable private health vault across apps and clinics, partners launch in weeks instead of years, and verification reflects the full diversity of human life.",
    linkLabel: "See Multi-UI & Portable Applets",
    linkHref: "#content-to-protocol",
  },
  {
    key: "synergy",
    index: "03",
    tag: "Discovery",
    title: "AI & Synergy Discovery",
    shortDesc:
      "AI systems and formulation engines test multi-compound ideas against living human biology.",
    pill: "Stream 03 · AI & Synergy Discovery",
    coreTitle: "Faster biological discovery—held to the exact same neutral proof.",
    coreStory:
      "Modern AI can uncover promising protocols and multi-ingredient combinations far faster than traditional pipelines—including LEVL’s own Synergy Discovery Engine and LIFESPAN+ formulations. Connecting discovery to the Verification Layer closes the loop from lab theory to living humans.",
    howVerified:
      "Predictions are timestamped before adoption, and LEVL’s own AI and formulations submit through the exact same public verification rules as any external team—publishing null or negative results openly.",
    sharedBenefit:
      "AI labs, formulators, and researchers gain a trustworthy human feedback loop that turns abundant hypotheses into verified interventions.",
    linkLabel: "Explore AI Synergy Discovery",
    linkHref: "/platform/",
  },
  {
    key: "efficacy",
    index: "04",
    tag: "Products & Brands",
    title: "Independent Product Efficacy Testing",
    shortDesc:
      "Supplements, devices, and functional health brands run real-world trials across eligible LEVL apps.",
    pill: "Stream 04 · Independent Product & Supplement Testing",
    coreTitle: "Real-world human efficacy studies—ending the supplement hype cycle.",
    coreStory:
      "Honest functional health products are currently drowned out by unverified marketing claims. Any supplement, device, or health brand can fund pre-registered, real-world human studies directly across consenting users on eligible apps running the LEVL Protocol.",
    howVerified:
      "Opt-in cohorts execute standardized protocols with sensor-backed adherence, confounder masking, and objective bloodwork or aging endpoints. Sponsors pay strictly for rigorous study infrastructure—never guaranteed positive badges.",
    sharedBenefit:
      "Consumers see real human proof before buying, opt-in participants can earn subsidized lab panels, and overlapping clinical testing sharpens biological aging accuracy for everyone.",
    linkLabel: "See Incentives & Neutral Governance",
    linkHref: "#incentives-arena",
  },
];

/* ============================================================================
 * DATA: PERSONALIZED CONSTRAINT PROFILES (SECTION 5A)
 * ============================================================================ */

type ConstraintKey = "free" | "standard" | "comprehensive";

const CONSTRAINT_PROFILES: Record<
  ConstraintKey,
  {
    label: string;
    cost: string;
    inputs: string;
    dailyGuidance: string;
    functionalPreview: string;
    agingMeasure: string;
    guardrailNote: string;
  }
> = {
  free: {
    label: "$0 Smartphone Only",
    cost: "$0 / year",
    inputs: "Guided phone functional tests (reaction time, balance, chair stand) + sleep & routine logs",
    dailyGuidance:
      "Prioritizes high-impact, zero-cost interventions (morning sunlight anchoring, post-meal walks, sleep regularity, bodyweight strength) ranked by personal expected lift.",
    functionalPreview: "+14% morning alertness · steadier post-meal energy within 24–72h",
    agingMeasure: "Provisional functional aging trend (±4.32 yrs CI) — sharpened by nested cohort calibration",
    guardrailNote: "Never fabricates a biological age from habit checklists alone.",
  },
  standard: {
    label: "Wearable + Annual Labs",
    cost: "~$95–$215 / year",
    inputs: "Apple Watch / Oura / WHOOP telemetry + sub-$100 home kit + routine or expanded blood panel (ApoB, hs-CRP, HbA1c, Cystatin C)",
    dailyGuidance:
      "Dynamically adapts daily intensity using live sleep debt & HRV, checks timing clashes (e.g., cold plunge vs. strength window), and unlocks specific blood-marker gaps.",
    functionalPreview: "+8 ms nocturnal HRV · −24 mg/dL post-meal glucose spike",
    agingMeasure: "LEVL Pace Pareto Sweet Spot (~94% of $1,500 proteomics validity · ±2.13 yrs CI · 8 organ ages)",
    guardrailNote: "Separates Apple Watch SDNN from Oura/WHOOP RMSSD strictly.",
  },
  comprehensive: {
    label: "Full Multi-Omics & Imaging",
    cost: "$615–$2,000+ / year",
    inputs: "Wearables + expanded clinical bloodwork + epigenetic methylation (DunedinPACE / GrimAge v2) + optional DEXA / proteomics",
    dailyGuidance:
      "Targets organ-specific aging trajectories and highest expected information gain (Next Best Measurement) while tracking direct molecular pace shifts.",
    functionalPreview: "Full multi-system functional & autonomic response curves",
    agingMeasure: "Direct Molecular Pace + Longitudinal Multi-Organ Verification (±1.54–1.79 yrs CI)",
    guardrailNote: "Opt-in overlapping participants help calibrate lower-cost tiers for everyone.",
  },
};

/* ============================================================================
 * COMPONENT: PROTOCOL STORY SECTIONS (PART I)
 * ============================================================================ */

export function ProtocolStorySections() {
  const [rlvrClosed, setRlvrClosed] = useState<boolean>(true);
  const [activeFeeder, setActiveFeeder] = useState<FeederKey>("app");
  const [constraintTier, setConstraintTier] = useState<ConstraintKey>("standard");
  const [arenaTrack, setArenaTrack] = useState<"trackA" | "trackB">("trackA");

  const currentFeeder =
    FEEDER_STREAMS.find((f) => f.key === activeFeeder) ?? FEEDER_STREAMS[0];
  const currentConstraint = CONSTRAINT_PROFILES[constraintTier];

  return (
    <div className="relative">
      {/* ====================================================================
          SECTION 1: HERO + IMMEDIATE PROOF OF LONGEVITY INTRO
         ==================================================================== */}
      <section
        id="overview"
        className="proto-anchor proto-optical-grid relative pt-10 pb-16 sm:pt-16 sm:pb-24 border-b"
        style={{ borderColor: "var(--proto-border)" }}
      >
        {/* Subtle Optical Atmospheric Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[440px] opacity-60"
          style={{
            background:
              "radial-gradient(ellipse 68% 52% at 50% -8%, var(--proto-accent-soft), transparent 72%), radial-gradient(ellipse 46% 38% at 78% 12%, var(--proto-accent-2-soft), transparent 70%)",
          }}
        />

        <Container className="relative z-10">
          <div className="max-w-4xl">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs proto-mono uppercase tracking-widest mb-6"
              style={{
                borderColor: "var(--proto-border-strong)",
                backgroundColor: "var(--proto-surface)",
                color: "var(--proto-accent)",
              }}
            >
              <span
                className="w-2 h-2 rounded-full proto-live-dot"
                style={{ backgroundColor: "var(--proto-accent-3)" }}
              />
              <span>The Open LEVL Protocol · v2.2</span>
            </div>

            <h1 className="proto-display text-4xl sm:text-6xl lg:text-[64px] font-bold leading-[1.04] mb-6">
              The open{" "}
              <span style={{ color: "var(--proto-accent)" }}>
                Verification Layer
              </span>{" "}
              for human longevity.
            </h1>

            <p
              className="text-lg sm:text-xl lg:text-[22px] leading-relaxed max-w-3xl mb-8"
              style={{ color: "var(--proto-body)" }}
            >
              AI and modern science can now invent endless protocols,
              supplements, and treatments. What humanity is missing is a fast,
              trustworthy way to verify what actually improves health and slows
              aging in real life.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-12">
              <a
                href="#rlvr"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all hover:brightness-110"
                style={{
                  backgroundColor: "var(--proto-accent)",
                  color: "var(--proto-accent-ink)",
                }}
              >
                <span>See Why Verification Unlocks LEV</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>

              <Link
                href="/whitepaper/"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border transition-colors"
                style={{
                  borderColor: "var(--proto-border-strong)",
                  backgroundColor: "var(--proto-surface)",
                  color: "var(--proto-fg)",
                }}
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Read Whitepaper v2.2</span>
              </Link>
            </div>
          </div>

          {/* IMMEDIATE INTRO CARD: PROOF OF LONGEVITY */}
          <div className="proto-core rounded-2xl p-6 sm:p-8 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[2px] proto-spectral-beam"
            />
            <div className="grid lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 space-y-3">
                <div
                  className="inline-flex items-center gap-2 text-xs proto-mono uppercase tracking-wider font-semibold"
                  style={{ color: "var(--proto-accent-3)" }}
                >
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Introducing Proof of Longevity</span>
                </div>

                <h2 className="proto-display text-2xl sm:text-3xl font-bold leading-tight">
                  Verifiable human evidence connecting what you plan, what you
                  do, and how your biology responds.
                </h2>

                <p
                  className="text-sm sm:text-base leading-relaxed"
                  style={{ color: "var(--proto-body)" }}
                >
                  Strictly an empirical scientific standard—never hype—
                  <strong style={{ color: "var(--proto-fg)" }}>
                    Proof of Longevity
                  </strong>{" "}
                  turns everyday sensor-verified routines, functional health
                  metrics, and objective aging biomarkers into tamper-resistant
                  evidence of what genuinely works for individuals, products,
                  and AI models.
                </p>

                <div className="pt-2">
                  <a
                    href="#proof-of-longevity"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all"
                    style={{
                      borderColor: "var(--proto-accent)",
                      backgroundColor: "var(--proto-accent-soft)",
                      color: "var(--proto-accent)",
                    }}
                  >
                    <span>Explore Proof of Longevity &amp; BioTraces</span>
                    <ArrowDown className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Crisp 3-Node Visual Proof Strip */}
              <div className="lg:col-span-5">
                <div
                  className="rounded-xl p-4 sm:p-5 border space-y-3"
                  style={{
                    borderColor: "var(--proto-border)",
                    backgroundColor: "var(--proto-surface)",
                  }}
                >
                  <div
                    className="text-xs proto-mono uppercase tracking-wider"
                    style={{ color: "var(--proto-muted)" }}
                  >
                    The Empirical Loop
                  </div>

                  {[
                    {
                      step: "01",
                      title: "Intended Protocol",
                      sub: "Standardized dose, timing & pre-registered prediction",
                      color: "var(--proto-accent)",
                    },
                    {
                      step: "02",
                      title: "Verified Real-Life Execution",
                      sub: "Wearables, micro-apps & confounder checks",
                      color: "var(--proto-accent-2)",
                    },
                    {
                      step: "03",
                      title: "Measured Biological Outcome",
                      sub: "24–72h functional health + biological aging pace",
                      color: "var(--proto-accent-3)",
                    },
                  ].map((node, idx) => (
                    <div key={node.step} className="flex items-start gap-3">
                      <div className="flex flex-col items-center">
                        <span
                          className="w-7 h-7 rounded-lg proto-mono text-xs font-bold flex items-center justify-center border"
                          style={{
                            borderColor: node.color,
                            color: node.color,
                            backgroundColor: "var(--proto-surface-2)",
                          }}
                        >
                          {node.step}
                        </span>
                        {idx < 2 && (
                          <span
                            className="w-px h-4 my-0.5"
                            style={{ backgroundColor: "var(--proto-border-strong)" }}
                          />
                        )}
                      </div>
                      <div className="pt-0.5">
                        <div className="text-sm font-semibold">{node.title}</div>
                        <div
                          className="text-xs"
                          style={{ color: "var(--proto-muted)" }}
                        >
                          {node.sub}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ====================================================================
          SECTION 2: RLVR COMPARISON (CODING & MATH -> LONGEVITY)
          + COMPRESSING FEEDBACK LOOPS TOWARD LEV
         ==================================================================== */}
      <section
        id="rlvr"
        className="proto-anchor py-16 sm:py-24 border-b"
        style={{ borderColor: "var(--proto-border)" }}
      >
        <Container className="space-y-14">
          {/* 2A: RLVR COMPARISON */}
          <div className="space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <div
                  className="text-xs proto-mono uppercase tracking-widest font-semibold"
                  style={{ color: "var(--proto-accent)" }}
                >
                  01 · Why Verification Is Everything
                </div>
                <h2 className="proto-display text-3xl sm:text-4xl font-bold leading-tight">
                  Why AI exploded in math &amp; coding—and what longevity was
                  missing.
                </h2>
                <p
                  className="text-sm sm:text-base leading-relaxed"
                  style={{ color: "var(--proto-body)" }}
                >
                  AI achieved superhuman acceleration in software and
                  mathematics through{" "}
                  <strong style={{ color: "var(--proto-fg)" }}>
                    Reinforcement Learning with Verifiable Rewards (RLVR)
                  </strong>
                  —a simple paradigm where an AI proposes a solution, runs it
                  inside an objective checker, and gets an ungameable reward.
                  Human longevity stalled because it lacked all three pieces of
                  that checker.
                </p>
              </div>

              {/* Interactive Open vs Closed Loop Switch */}
              <div
                className="inline-flex p-1 rounded-xl border self-start"
                style={{
                  borderColor: "var(--proto-border-strong)",
                  backgroundColor: "var(--proto-surface)",
                }}
              >
                <button
                  type="button"
                  onClick={() => setRlvrClosed(false)}
                  className="px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-all"
                  style={{
                    backgroundColor: !rlvrClosed
                      ? "var(--proto-danger-soft)"
                      : "transparent",
                    color: !rlvrClosed
                      ? "var(--proto-danger)"
                      : "var(--proto-muted)",
                  }}
                >
                  Today: Broken Open Loop
                </button>
                <button
                  type="button"
                  onClick={() => setRlvrClosed(true)}
                  className="px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-all"
                  style={{
                    backgroundColor: rlvrClosed
                      ? "var(--proto-accent-soft)"
                      : "transparent",
                    color: rlvrClosed
                      ? "var(--proto-accent)"
                      : "var(--proto-muted)",
                  }}
                >
                  With LEVL: Closed RLVR Loop
                </button>
              </div>
            </div>

            {/* Side-by-Side RLVR Visual Matrix */}
            <div className="grid lg:grid-cols-2 gap-5">
              {/* LEFT: MATH & CODE */}
              <div className="proto-card rounded-2xl p-6 space-y-5">
                <div className="flex items-center justify-between gap-2 pb-3 border-b" style={{ borderColor: "var(--proto-border)" }}>
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center"
                      style={{
                        backgroundColor: "var(--proto-accent-2-soft)",
                        color: "var(--proto-accent-2)",
                      }}
                    >
                      <Cpu className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-sm font-bold">
                        Math &amp; Software Engineering
                      </div>
                      <div
                        className="text-xs"
                        style={{ color: "var(--proto-muted)" }}
                      >
                        Already has verifiable rewards → superhuman speed
                      </div>
                    </div>
                  </div>
                  <span
                    className="text-xs proto-mono px-2.5 py-1 rounded-full font-semibold"
                    style={{
                      backgroundColor: "var(--proto-accent-3-soft)",
                      color: "var(--proto-accent-3)",
                    }}
                  >
                    SOLVED LOOP
                  </span>
                </div>

                <div className="space-y-3">
                  {[
                    {
                      stage: "1. Auditable Execution Harness",
                      desc: "Every proposed function runs inside a deterministic compiler or math proof environment—exact inputs and execution are known.",
                    },
                    {
                      stage: "2. Objective Verifiable Reward",
                      desc: "Unit tests pass or fail, and proofs verify cleanly. The AI gets rapid, unambiguous signal instead of opinion.",
                    },
                    {
                      stage: "3. Isolated, Ungameable Referee",
                      desc: "The test suite is separate from the model—an AI cannot rewrite the grading harness to pretend broken code passed.",
                    },
                  ].map((item) => (
                    <div
                      key={item.stage}
                      className="p-3.5 rounded-xl border flex items-start gap-3"
                      style={{
                        borderColor: "var(--proto-border)",
                        backgroundColor: "var(--proto-surface-2)",
                      }}
                    >
                      <CheckCircle2
                        className="w-4 h-4 mt-0.5 shrink-0"
                        style={{ color: "var(--proto-accent-3)" }}
                        aria-hidden="true"
                      />
                      <div>
                        <div className="text-sm font-semibold">{item.stage}</div>
                        <p
                          className="text-xs leading-relaxed mt-0.5"
                          style={{ color: "var(--proto-muted)" }}
                        >
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* RIGHT: HUMAN LONGEVITY (DYNAMICALLY SWITCHES BETWEEN BROKEN & LEVL) */}
              <div
                className={`rounded-2xl p-6 space-y-5 transition-all ${
                  rlvrClosed ? "proto-core" : "proto-card"
                }`}
              >
                <div
                  className="flex items-center justify-between gap-2 pb-3 border-b"
                  style={{ borderColor: "var(--proto-border)" }}
                >
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center"
                      style={{
                        backgroundColor: rlvrClosed
                          ? "var(--proto-accent-soft)"
                          : "var(--proto-danger-soft)",
                        color: rlvrClosed
                          ? "var(--proto-accent)"
                          : "var(--proto-danger)",
                      }}
                    >
                      <Activity className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-sm font-bold">
                        Human Health &amp; Longevity
                      </div>
                      <div
                        className="text-xs"
                        style={{ color: "var(--proto-muted)" }}
                      >
                        {rlvrClosed
                          ? "With the LEVL Protocol → closed biological RLVR loop"
                          : "Without verification → abundant advice, scarce human proof"}
                      </div>
                    </div>
                  </div>
                  <span
                    className="text-xs proto-mono px-2.5 py-1 rounded-full font-semibold"
                    style={{
                      backgroundColor: rlvrClosed
                        ? "var(--proto-accent-soft)"
                        : "var(--proto-danger-soft)",
                      color: rlvrClosed
                        ? "var(--proto-accent)"
                        : "var(--proto-danger)",
                    }}
                  >
                    {rlvrClosed ? "LEVL CLOSED LOOP" : "STALLED TODAY"}
                  </span>
                </div>

                <div className="space-y-3">
                  {[
                    {
                      stage: "1. Auditable Execution Harness",
                      broken:
                        "Chatbots & articles prescribe stacks with zero visibility into whether, when, or how a real person actually executed them.",
                      closed:
                        "Standardized protocols, wearables, and sensor-bridged micro-apps turn daily behavior into verification-graded BioTraces.",
                    },
                    {
                      stage: "2. Objective Verifiable Reward",
                      broken:
                        "Lifespan takes decades to observe, while chasing short-term feel alone invites reward hacking (e.g., stimulants that hurt sleep).",
                      closed:
                        "Couples dense 24–72h functional health signals (shaping & retention) with 30–365d validated Pace of Aging endpoints (anti-gaming ground truth).",
                    },
                    {
                      stage: "3. Isolated, Ungameable Referee",
                      broken:
                        "Brands grade their own studies, null trials get buried, and AI models are only tested on textbook trivia—not living humans.",
                      closed:
                        "Independent, cryptographically pre-registered evaluation (LEVLBench & LEVL Arena) overseen with the Verifiable Longevity Council.",
                    },
                  ].map((item) => (
                    <div
                      key={item.stage}
                      className="p-3.5 rounded-xl border flex items-start gap-3 transition-colors"
                      style={{
                        borderColor: rlvrClosed
                          ? "var(--proto-border-strong)"
                          : "var(--proto-border)",
                        backgroundColor: "var(--proto-surface)",
                      }}
                    >
                      {rlvrClosed ? (
                        <CheckCircle2
                          className="w-4 h-4 mt-0.5 shrink-0"
                          style={{ color: "var(--proto-accent)" }}
                          aria-hidden="true"
                        />
                      ) : (
                        <XCircle
                          className="w-4 h-4 mt-0.5 shrink-0"
                          style={{ color: "var(--proto-danger)" }}
                          aria-hidden="true"
                        />
                      )}
                      <div>
                        <div className="text-sm font-semibold">{item.stage}</div>
                        <p
                          className="text-xs leading-relaxed mt-0.5"
                          style={{ color: "var(--proto-body)" }}
                        >
                          {rlvrClosed ? item.closed : item.broken}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 2B: COMPRESSING FEEDBACK LOOPS & ACCELERATING LEV DIAGRAM */}
          <div className="proto-card rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="max-w-2xl space-y-2">
                <div
                  className="inline-flex items-center gap-2 text-xs proto-mono uppercase tracking-wider font-semibold"
                  style={{ color: "var(--proto-accent-3)" }}
                >
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Compressing Biological Feedback Loops</span>
                </div>
                <h3 className="proto-display text-2xl sm:text-3xl font-bold leading-tight">
                  How closed verification loops accelerate research toward
                  Longevity Escape Velocity (LEV).
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--proto-body)" }}
                >
                  Every day we delay solving biological aging, over{" "}
                  <strong style={{ color: "var(--proto-fg)" }}>
                    110,000 lives
                  </strong>{" "}
                  are lost globally to chronic age-related disease.{" "}
                  <strong style={{ color: "var(--proto-fg)" }}>
                    Longevity Escape Velocity (LEV)
                  </strong>{" "}
                  is the tipping point where medical science extends healthy
                  lifespan faster than time passes—and reaching it depends on
                  turning slow, sequential 5–10 year trials into rapid, parallel
                  human learning loops.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href="#lev-acceleration"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all"
                  style={{
                    borderColor: "var(--proto-accent-3)",
                    backgroundColor: "var(--proto-accent-3-soft)",
                    color: "var(--proto-accent-3)",
                  }}
                >
                  <span>Deep Dive: LEV Compression</span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </a>
                <Link
                  href="/LEVTrajectory/"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all"
                  style={{
                    borderColor: "var(--proto-border-strong)",
                    backgroundColor: "var(--proto-surface-2)",
                    color: "var(--proto-fg)",
                  }}
                >
                  <span>Live LEV Observatory</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Visual Compression Diagram */}
            <div className="grid lg:grid-cols-12 gap-5 items-stretch">
              {/* Legacy Timeline */}
              <div
                className="lg:col-span-5 rounded-xl p-5 border flex flex-col justify-between gap-4"
                style={{
                  borderColor: "var(--proto-border)",
                  backgroundColor: "var(--proto-surface-2)",
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="text-xs proto-mono uppercase font-semibold"
                    style={{ color: "var(--proto-muted)" }}
                  >
                    Traditional Sequential Research
                  </span>
                  <span
                    className="text-xs proto-mono px-2 py-0.5 rounded"
                    style={{
                      backgroundColor: "var(--proto-danger-soft)",
                      color: "var(--proto-danger)",
                    }}
                  >
                    5–10 yrs / loop
                  </span>
                </div>

                <svg
                  viewBox="0 0 360 118"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Slow traditional sequential trial loop taking 5 to 10 years per cycle"
                >
                  <line
                    x1="16"
                    y1="56"
                    x2="340"
                    y2="56"
                    stroke="currentColor"
                    strokeOpacity="0.22"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                  />
                  <circle cx="40" cy="56" r="10" fill="var(--proto-surface)" stroke="currentColor" strokeOpacity="0.45" strokeWidth="2" />
                  <circle cx="152" cy="56" r="10" fill="var(--proto-surface)" stroke="currentColor" strokeOpacity="0.45" strokeWidth="2" />
                  <circle cx="264" cy="56" r="10" fill="var(--proto-surface)" stroke="currentColor" strokeOpacity="0.45" strokeWidth="2" />
                  <circle cx="336" cy="56" r="7" fill="var(--proto-danger)" />

                  <text x="16" y="32" fontSize="12" fill="currentColor" fillOpacity="0.82" fontWeight="600">
                    Yr 1: Single Idea
                  </text>
                  <text x="112" y="92" fontSize="12" fill="currentColor" fillOpacity="0.65">
                    Yr 4: Recruitment &amp; Silo
                  </text>
                  <text x="230" y="32" fontSize="12" fill="currentColor" fillOpacity="0.65">
                    Yr 8: Paper Readout
                  </text>
                </svg>

                <p className="text-xs leading-relaxed" style={{ color: "var(--proto-muted)" }}>
                  Each study tests one isolated variable on incompatible formats. Even when AI generates 10,000 hypotheses overnight, human validation crawls one slow cycle at a time.
                </p>
              </div>

              {/* LEVL Compressed Parallel Loop */}
              <div
                className="lg:col-span-7 rounded-xl p-5 border flex flex-col justify-between gap-4"
                style={{
                  borderColor: "var(--proto-accent)",
                  backgroundColor: "var(--proto-surface)",
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="text-xs proto-mono uppercase font-semibold"
                    style={{ color: "var(--proto-accent)" }}
                  >
                    LEVL Closed Verification Loops (Parallel &amp; Compounding)
                  </span>
                  <span
                    className="text-xs proto-mono px-2 py-0.5 rounded font-semibold"
                    style={{
                      backgroundColor: "var(--proto-accent-3-soft)",
                      color: "var(--proto-accent-3)",
                    }}
                  >
                    24–72h + 30–365d
                  </span>
                </div>

                <svg
                  viewBox="0 0 500 132"
                  className="w-full h-auto"
                  role="img"
                  aria-label="LEVL compressed parallel feedback loops accelerating progress toward Longevity Escape Velocity"
                >
                  {/* Axes */}
                  <line x1="24" y1="108" x2="476" y2="108" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.5" />
                  {/* Slow baseline curve */}
                  <path
                    d="M 24 104 Q 240 100 472 86"
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity="0.32"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />
                  {/* Accelerated compounding LEV curve */}
                  <path
                    d="M 24 104 C 120 102, 220 82, 310 52 C 375 30, 428 18, 472 14"
                    fill="none"
                    stroke="var(--proto-accent)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  {/* Area highlight */}
                  <path
                    d="M 24 104 C 120 102, 220 82, 310 52 C 375 30, 428 18, 472 14 L 472 86 Q 240 100 24 104 Z"
                    fill="var(--proto-accent)"
                    fillOpacity="0.1"
                  />
                  {/* Rapid micro-loop rings along curve */}
                  <circle cx="115" cy="95" r="10" fill="none" stroke="var(--proto-accent-3)" strokeWidth="2" className="proto-flow-active" />
                  <circle cx="220" cy="76" r="12" fill="none" stroke="var(--proto-accent-3)" strokeWidth="2" className="proto-flow-active" />
                  <circle cx="330" cy="45" r="14" fill="none" stroke="var(--proto-accent-2)" strokeWidth="2" className="proto-flow-active" />
                  <circle cx="472" cy="14" r="6" fill="var(--proto-accent-3)" />

                  <text x="30" y="26" fontSize="12" fill="var(--proto-accent)" fontWeight="700">
                    Compounding Verified Knowledge → Earlier LEV
                  </text>
                  <text x="275" y="101" fontSize="12" fill="currentColor" fillOpacity="0.62">
                    Status-quo siloed pace
                  </text>
                  <text x="66" y="75" fontSize="12" fill="var(--proto-accent-3)" fontWeight="600">
                    24–72h loops
                  </text>
                  <text x="242" y="54" fontSize="12" fill="var(--proto-accent-2)" fontWeight="600">
                    90d Pace of Aging
                  </text>
                </svg>

                <div className="grid sm:grid-cols-3 gap-2.5 text-xs">
                  <div
                    className="p-2.5 rounded-lg border"
                    style={{
                      borderColor: "var(--proto-border)",
                      backgroundColor: "var(--proto-surface-2)",
                    }}
                  >
                    <div className="font-semibold" style={{ color: "var(--proto-accent-3)" }}>
                      Fast Shaping (24–72h)
                    </div>
                    <div style={{ color: "var(--proto-muted)" }}>
                      Sleep, HRV, glucose &amp; energy reach signal in weeks.
                    </div>
                  </div>
                  <div
                    className="p-2.5 rounded-lg border"
                    style={{
                      borderColor: "var(--proto-border)",
                      backgroundColor: "var(--proto-surface-2)",
                    }}
                  >
                    <div className="font-semibold" style={{ color: "var(--proto-accent)" }}>
                      Aging Anchor (30–365d)
                    </div>
                    <div style={{ color: "var(--proto-muted)" }}>
                      Multi-modal blood, functional &amp; epigenetic clocks verify real aging shift.
                    </div>
                  </div>
                  <div
                    className="p-2.5 rounded-lg border"
                    style={{
                      borderColor: "var(--proto-border)",
                      backgroundColor: "var(--proto-surface-2)",
                    }}
                  >
                    <div className="font-semibold" style={{ color: "var(--proto-accent-2)" }}>
                      Parallel Cohorts
                    </div>
                    <div style={{ color: "var(--proto-muted)" }}>
                      Every protocol update calibrates the entire field in parallel.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ====================================================================
          SECTION 3: THE 3 BROKEN LINKS TODAY -> HOW LEVL FIXES EACH ONE
          (Positioned right BEFORE Everything Flows Into the Verification Layer)
         ==================================================================== */}
      <section
        id="three-gaps"
        className="proto-anchor py-16 sm:py-24 border-b"
        style={{ borderColor: "var(--proto-border)" }}
      >
        <Container className="space-y-10">
          <div className="max-w-3xl space-y-3">
            <div
              className="text-xs proto-mono uppercase tracking-widest font-semibold"
              style={{ color: "var(--proto-accent)" }}
            >
              02 · Why Health Advice Fails Today
            </div>
            <h2 className="proto-display text-3xl sm:text-4xl font-bold leading-tight">
              AIs, papers, and creators generate endless longevity advice—yet
              the chain breaks in three places.
            </h2>
            <p
              className="text-sm sm:text-base leading-relaxed"
              style={{ color: "var(--proto-body)" }}
            >
              Before everyday health activity can feed a trustworthy
              verification layer, the LEVL Protocol solves three structural
              bottlenecks that keep modern health advice trapped as noise.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-5">
            {/* GAP A: NOT ACTIONABLE */}
            <article className="proto-card proto-card-hover rounded-2xl p-6 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span
                    className="text-xs proto-mono font-bold px-2.5 py-1 rounded-md"
                    style={{
                      backgroundColor: "var(--proto-danger-soft)",
                      color: "var(--proto-danger)",
                    }}
                  >
                    GAP A · NOT ACTIONABLE
                  </span>
                  <Zap
                    className="w-4 h-4"
                    style={{ color: "var(--proto-accent)" }}
                    aria-hidden="true"
                  />
                </div>

                {/* Problem State */}
                <div
                  className="p-3.5 rounded-xl border space-y-1"
                  style={{
                    borderColor: "var(--proto-border)",
                    backgroundColor: "var(--proto-surface-2)",
                  }}
                >
                  <div
                    className="text-xs proto-mono uppercase"
                    style={{ color: "var(--proto-danger)" }}
                  >
                    Today
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--proto-body)" }}>
                    Brilliant PubMed studies, podcasts, and workout reels die in
                    saved folders—never turning into exact doses, safe timing
                    rules, or guided daily sessions.
                  </p>
                </div>

                {/* LEVL Solution */}
                <div className="space-y-2">
                  <div
                    className="text-xs proto-mono uppercase font-semibold"
                    style={{ color: "var(--proto-accent)" }}
                  >
                    LEVL Protocol Solution
                  </div>
                  <h3 className="proto-display text-xl font-bold">
                    Content-to-Protocol Compiler &amp; Portable Applets
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--proto-body)" }}
                  >
                    Convert any paper, article, or video in one tap into a
                    standardized, safety-checked protocol and live sensor-guided
                    micro-app—previewing expected functional and longevity
                    impact before you ever add it.
                  </p>
                </div>
              </div>

              <a
                href="#content-to-protocol"
                className="inline-flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border transition-colors"
                style={{
                  borderColor: "var(--proto-border-strong)",
                  backgroundColor: "var(--proto-surface-2)",
                  color: "var(--proto-fg)",
                }}
              >
                <span>Deep Dive: Content-to-Protocol &amp; Applets</span>
                <ArrowDown className="w-3.5 h-3.5" style={{ color: "var(--proto-accent)" }} aria-hidden="true" />
              </a>
            </article>

            {/* GAP B: NOT INTEROPERABLE */}
            <article className="proto-card proto-card-hover rounded-2xl p-6 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span
                    className="text-xs proto-mono font-bold px-2.5 py-1 rounded-md"
                    style={{
                      backgroundColor: "var(--proto-danger-soft)",
                      color: "var(--proto-danger)",
                    }}
                  >
                    GAP B · NOT INTEROPERABLE
                  </span>
                  <Layers
                    className="w-4 h-4"
                    style={{ color: "var(--proto-accent-2)" }}
                    aria-hidden="true"
                  />
                </div>

                <div
                  className="p-3.5 rounded-xl border space-y-1"
                  style={{
                    borderColor: "var(--proto-border)",
                    backgroundColor: "var(--proto-surface-2)",
                  }}
                >
                  <div
                    className="text-xs proto-mono uppercase"
                    style={{ color: "var(--proto-danger)" }}
                  >
                    Today
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--proto-body)" }}>
                    Every app, wearable, lab, and clinic stores habits and
                    measurements in incompatible formats—making it impossible to
                    combine or compare evidence across tools.
                  </p>
                </div>

                <div className="space-y-2">
                  <div
                    className="text-xs proto-mono uppercase font-semibold"
                    style={{ color: "var(--proto-accent-2)" }}
                  >
                    LEVL Protocol Solution
                  </div>
                  <h3 className="proto-display text-xl font-bold">
                    Open Modality Standard &amp; Lossless Outcome Ontology
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--proto-body)" }}
                  >
                    An open &ldquo;OpenAPI for Longevity&rdquo; defining
                    unambiguous protocols alongside a lossless outcome hierarchy
                    that keeps exact raw device/lab detail intact while making
                    studies comparable across devices and clinics.
                  </p>
                </div>
              </div>

              <a
                href="#open-standard"
                className="inline-flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border transition-colors"
                style={{
                  borderColor: "var(--proto-border-strong)",
                  backgroundColor: "var(--proto-surface-2)",
                  color: "var(--proto-fg)",
                }}
              >
                <span>Deep Dive: Open Standard &amp; Lossless Roll-Up</span>
                <ArrowDown className="w-3.5 h-3.5" style={{ color: "var(--proto-accent-2)" }} aria-hidden="true" />
              </a>
            </article>

            {/* GAP C: NO VERIFIABLE OUTCOMES */}
            <article className="proto-card proto-card-hover rounded-2xl p-6 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span
                    className="text-xs proto-mono font-bold px-2.5 py-1 rounded-md"
                    style={{
                      backgroundColor: "var(--proto-danger-soft)",
                      color: "var(--proto-danger)",
                    }}
                  >
                    GAP C · NO VERIFIABLE OUTCOMES
                  </span>
                  <TrendingUp
                    className="w-4 h-4"
                    style={{ color: "var(--proto-accent-3)" }}
                    aria-hidden="true"
                  />
                </div>

                <div
                  className="p-3.5 rounded-xl border space-y-1"
                  style={{
                    borderColor: "var(--proto-border)",
                    backgroundColor: "var(--proto-surface-2)",
                  }}
                >
                  <div
                    className="text-xs proto-mono uppercase"
                    style={{ color: "var(--proto-danger)" }}
                  >
                    Today
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--proto-body)" }}>
                    Protocols rarely connect back to objective biology. Wearables
                    miss blood lipids and organ markers, while expensive omics
                    kits are too slow and costly for everyday iteration.
                  </p>
                </div>

                <div className="space-y-2">
                  <div
                    className="text-xs proto-mono uppercase font-semibold"
                    style={{ color: "var(--proto-accent-3)" }}
                  >
                    LEVL Protocol Solution
                  </div>
                  <h3 className="proto-display text-xl font-bold">
                    Functional Health Outcomes &amp; LEVL Pace Fusion
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--proto-body)" }}
                  >
                    Pairs rapid 24–72h functional health signals (sleep, HRV,
                    glucose, clarity) with multi-modal biological aging fusion
                    spanning $0 smartphones to routine bloodwork to epigenetics.
                  </p>
                </div>
              </div>

              <a
                href="#verifiable-outcomes"
                className="inline-flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border transition-colors"
                style={{
                  borderColor: "var(--proto-border-strong)",
                  backgroundColor: "var(--proto-surface-2)",
                  color: "var(--proto-fg)",
                }}
              >
                <span>Deep Dive: Functional Health &amp; LEVL Pace</span>
                <ArrowDown className="w-3.5 h-3.5" style={{ color: "var(--proto-accent-3)" }} aria-hidden="true" />
              </a>
            </article>
          </div>
        </Container>
      </section>

      {/* ====================================================================
          SECTION 4: THE CENTERPIECE — EVERYTHING FLOWS INTO THE
          LONGEVITY VERIFICATION LAYER
         ==================================================================== */}
      <section
        id="verification-layer"
        className="proto-anchor proto-optical-grid py-16 sm:py-24 border-b relative"
        style={{ borderColor: "var(--proto-border)" }}
      >
        <Container className="space-y-8 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-3">
              <div
                className="text-xs proto-mono uppercase tracking-widest font-semibold"
                style={{ color: "var(--proto-accent)" }}
              >
                03 · The Gravitational Center
              </div>
              <h2 className="proto-display text-3xl sm:text-5xl font-bold leading-tight">
                Everything flows into the{" "}
                <span style={{ color: "var(--proto-accent)" }}>
                  Longevity Verification Layer.
                </span>
              </h2>
            </div>
            <p
              className="text-sm sm:text-base max-w-md leading-relaxed"
              style={{ color: "var(--proto-body)" }}
            >
              Every app, clinic, discovery engine, and product trial running on
              the open LEVL Protocol makes verified longevity evidence stronger
              and more accurate for everyone. Select a stream below to inspect
              the flow.
            </p>
          </div>

          {/* 3-ZONE INTERACTIVE CONVERGENCE HUB */}
          <div className="grid lg:grid-cols-12 gap-4 items-stretch">
            {/* LEFT: 4 ECOSYSTEM STREAMS */}
            <div className="lg:col-span-4 flex flex-col gap-3">
              {FEEDER_STREAMS.map((stream) => {
                const isActive = stream.key === activeFeeder;
                return (
                  <button
                    key={stream.key}
                    type="button"
                    onClick={() => setActiveFeeder(stream.key)}
                    aria-pressed={isActive}
                    className="p-4 rounded-xl border text-left cursor-pointer transition-all"
                    style={{
                      borderColor: isActive
                        ? "var(--proto-accent)"
                        : "var(--proto-border)",
                      backgroundColor: isActive
                        ? "var(--proto-accent-soft)"
                        : "var(--proto-surface)",
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="text-xs proto-mono font-bold"
                        style={{ color: "var(--proto-accent)" }}
                      >
                        {stream.index}
                      </span>
                      <span
                        className="text-xs"
                        style={{ color: "var(--proto-muted)" }}
                      >
                        {stream.tag}
                      </span>
                    </div>
                    <div className="text-sm sm:text-base font-semibold mt-1">
                      {stream.title}
                    </div>
                    <p
                      className="text-xs leading-relaxed mt-1"
                      style={{ color: "var(--proto-muted)" }}
                    >
                      {stream.shortDesc}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* MIDDLE: ANIMATED OPTICAL CONVERGENCE CONDUIT */}
            <div className="hidden lg:flex lg:col-span-1 items-center justify-center">
              <svg
                viewBox="0 0 60 360"
                className="w-full h-full max-h-[400px]"
                aria-hidden="true"
              >
                {(
                  [
                    { key: "app", y: 45 },
                    { key: "b2b2c", y: 135 },
                    { key: "synergy", y: 225 },
                    { key: "efficacy", y: 315 },
                  ] as const
                ).map((wire) => {
                  const active = wire.key === activeFeeder;
                  return (
                    <path
                      key={wire.key}
                      d={`M 0 ${wire.y} C 30 ${wire.y}, 30 180, 58 180`}
                      fill="none"
                      stroke={
                        active
                          ? "var(--proto-accent)"
                          : "var(--proto-border-strong)"
                      }
                      strokeWidth={active ? 2.8 : 1.4}
                      className={active ? "proto-flow-active" : undefined}
                    />
                  );
                })}
                <circle cx="55" cy="180" r="5" fill="var(--proto-accent)" />
              </svg>
            </div>

            {/* RIGHT: CENTRAL LONGEVITY VERIFICATION LAYER CORE */}
            <div className="lg:col-span-7 proto-core rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[2px] proto-spectral-beam"
              />

              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-2 text-xs proto-mono uppercase tracking-wider font-semibold"
                    style={{ color: "var(--proto-accent)" }}
                  >
                    <span
                      className="w-2 h-2 rounded-full proto-live-dot"
                      style={{ backgroundColor: "var(--proto-accent-3)" }}
                    />
                    The Longevity Verification Layer
                  </span>
                  <span
                    className="text-xs px-3 py-1 rounded-full border"
                    style={{
                      borderColor: "var(--proto-border-strong)",
                      backgroundColor: "var(--proto-surface)",
                      color: "var(--proto-muted)",
                    }}
                  >
                    {currentFeeder.pill}
                  </span>
                </div>

                <h3 className="proto-display text-2xl sm:text-3xl font-bold leading-snug">
                  {currentFeeder.coreTitle}
                </h3>

                <p
                  className="text-sm sm:text-base leading-relaxed"
                  style={{ color: "var(--proto-body)" }}
                >
                  {currentFeeder.coreStory}
                </p>

                <div className="grid sm:grid-cols-2 gap-3 pt-2">
                  <div
                    className="p-4 rounded-xl border space-y-1.5"
                    style={{
                      borderColor: "var(--proto-border)",
                      backgroundColor: "var(--proto-surface)",
                    }}
                  >
                    <div
                      className="text-xs font-semibold uppercase tracking-wide proto-mono"
                      style={{ color: "var(--proto-accent)" }}
                    >
                      How the Protocol Verifies It
                    </div>
                    <p
                      className="text-xs sm:text-sm leading-relaxed"
                      style={{ color: "var(--proto-body)" }}
                    >
                      {currentFeeder.howVerified}
                    </p>
                  </div>

                  <div
                    className="p-4 rounded-xl border space-y-1.5"
                    style={{
                      borderColor: "var(--proto-accent-3)",
                      backgroundColor: "var(--proto-accent-3-soft)",
                    }}
                  >
                    <div
                      className="text-xs font-semibold uppercase tracking-wide proto-mono"
                      style={{ color: "var(--proto-accent-3)" }}
                    >
                      How Everyone Benefits
                    </div>
                    <p
                      className="text-xs sm:text-sm leading-relaxed"
                      style={{ color: "var(--proto-fg)" }}
                    >
                      {currentFeeder.sharedBenefit}
                    </p>
                  </div>
                </div>
              </div>

              <div
                className="pt-4 border-t flex flex-wrap items-center justify-between gap-3"
                style={{ borderColor: "var(--proto-border)" }}
              >
                <div
                  className="text-xs"
                  style={{ color: "var(--proto-muted)" }}
                >
                  Open, self-hostable, private by default — zero vendor lock-in.
                </div>
                {currentFeeder.linkHref.startsWith("#") ? (
                  <a
                    href={currentFeeder.linkHref}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold"
                    style={{ color: "var(--proto-accent)" }}
                  >
                    <span>{currentFeeder.linkLabel}</span>
                    <ArrowDown className="w-4 h-4" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    href={currentFeeder.linkHref}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold"
                    style={{ color: "var(--proto-accent)" }}
                  >
                    <span>{currentFeeder.linkLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ====================================================================
          SECTION 5: FROM PERSONALIZED RECOMMENDATIONS (N-OF-1)
          TO SCALING UP THE ENTIRE LONGEVITY FIELD
         ==================================================================== */}
      <section
        id="scale-up"
        className="proto-anchor py-16 sm:py-24 border-b"
        style={{ borderColor: "var(--proto-border)" }}
      >
        <Container className="space-y-16">
          {/* 5A: PERSONALIZED RECOMMENDATIONS */}
          <div className="space-y-8">
            <div className="max-w-3xl space-y-3">
              <div
                className="text-xs proto-mono uppercase tracking-widest font-semibold"
                style={{ color: "var(--proto-accent)" }}
              >
                04 · From Personal Clarity to Field-Wide Breakthroughs
              </div>
              <h2 className="proto-display text-3xl sm:text-4xl font-bold leading-tight">
                First, personalized guidance that fits real life—at any budget.
              </h2>
              <p
                className="text-sm sm:text-base leading-relaxed"
                style={{ color: "var(--proto-body)" }}
              >
                A core purpose of the LEVL Protocol is to democratize longevity.
                By pairing standardized protocols with verified biological
                outcomes, recommendation engines can rank each person&rsquo;s{" "}
                <strong style={{ color: "var(--proto-fg)" }}>
                  Next Best Action
                </strong>{" "}
                against whatever biology data they already have—and their exact
                budget, effort tolerance, and risk preferences.
              </p>
            </div>

            {/* Interactive Budget & Data Profile Selector */}
            <div className="proto-card rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-sm font-semibold">
                  See how recommendations adapt to any starting point:
                </div>
                <div
                  className="inline-flex flex-wrap p-1 rounded-xl border gap-1"
                  style={{
                    borderColor: "var(--proto-border-strong)",
                    backgroundColor: "var(--proto-surface-2)",
                  }}
                >
                  {(
                    [
                      { key: "free", label: "$0 Phone Only" },
                      { key: "standard", label: "Wearable + Labs" },
                      { key: "comprehensive", label: "Full Multi-Omics" },
                    ] as const
                  ).map((tab) => {
                    const active = constraintTier === tab.key;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => setConstraintTier(tab.key)}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all"
                        style={{
                          backgroundColor: active
                            ? "var(--proto-accent)"
                            : "transparent",
                          color: active
                            ? "var(--proto-accent-ink)"
                            : "var(--proto-muted)",
                        }}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div
                  className="p-4 rounded-xl border space-y-2"
                  style={{
                    borderColor: "var(--proto-border)",
                    backgroundColor: "var(--proto-surface-2)",
                  }}
                >
                  <div
                    className="text-xs proto-mono uppercase"
                    style={{ color: "var(--proto-accent)" }}
                  >
                    Inputs Available ({currentConstraint.cost})
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed" style={{ color: "var(--proto-body)" }}>
                    {currentConstraint.inputs}
                  </p>
                </div>

                <div
                  className="p-4 rounded-xl border space-y-2"
                  style={{
                    borderColor: "var(--proto-border)",
                    backgroundColor: "var(--proto-surface-2)",
                  }}
                >
                  <div
                    className="text-xs proto-mono uppercase"
                    style={{ color: "var(--proto-accent-2)" }}
                  >
                    Constraint-Aware Next Best Action
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed" style={{ color: "var(--proto-body)" }}>
                    {currentConstraint.dailyGuidance}
                  </p>
                </div>

                <div
                  className="p-4 rounded-xl border space-y-2"
                  style={{
                    borderColor: "var(--proto-accent-3)",
                    backgroundColor: "var(--proto-accent-3-soft)",
                  }}
                >
                  <div
                    className="text-xs proto-mono uppercase"
                    style={{ color: "var(--proto-accent-3)" }}
                  >
                    Transparent Impact Preview
                  </div>
                  <p className="text-xs sm:text-sm font-medium leading-relaxed" style={{ color: "var(--proto-fg)" }}>
                    {currentConstraint.functionalPreview}
                  </p>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--proto-body)" }}>
                    {currentConstraint.agingMeasure}
                  </p>
                </div>
              </div>

              <div
                className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs border-t"
                style={{
                  borderColor: "var(--proto-border)",
                  color: "var(--proto-muted)",
                }}
              >
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" style={{ color: "var(--proto-accent-3)" }} aria-hidden="true" />
                  <span>Guardrail: {currentConstraint.guardrailNote}</span>
                </span>
                <span className="proto-mono">
                  Auditable LEVL Score (Input) ≠ LEVL Pace (Objective Output)
                </span>
              </div>
            </div>
          </div>

          {/* 5B: SCALING FROM N-OF-1 TO ACCELERATING THE ENTIRE FIELD */}
          <div className="space-y-6">
            <div className="max-w-3xl space-y-2">
              <h3 className="proto-display text-2xl sm:text-3xl font-bold leading-tight">
                Then, scaling private N-of-1 experiments into field-wide
                scientific acceleration.
              </h3>
              <p
                className="text-sm sm:text-base leading-relaxed"
                style={{ color: "var(--proto-body)" }}
              >
                Observational tracking is great for personal discovery, but
                scientific credibility requires strictly separating correlation
                from causation. When participants explicitly opt in, findings
                climb a transparent causal ladder—eventually grounding
                whole-human digital twins and virtual-cell simulators in living
                human reality.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  rung: "Stage 1 · E1–E2",
                  title: "Private N-of-1 Proof",
                  icon: Compass,
                  color: "var(--proto-accent)",
                  desc: "Within-person start/stop crossovers reveal what consistently moves your sleep, HRV, glucose, and recovery—with your personal vault private by default.",
                },
                {
                  rung: "Stage 2 · E3–E5",
                  title: "Controlled Human Cohorts",
                  icon: Users,
                  color: "var(--proto-accent-2)",
                  desc: "Opt-in de-identified cohorts advance through matched comparators, negative-control checks, and prospective controlled studies (with mandatory publication of null findings).",
                },
                {
                  rung: "Stage 3 · E6",
                  title: "The Living Longevity Graph",
                  icon: GitBranch,
                  color: "var(--proto-accent-3)",
                  desc: "Static claims ('sauna helps heart health') evolve into living dose, timing, and responder distributions replicated across independent populations.",
                },
                {
                  rung: "Stage 4 · Sim-to-Real",
                  title: "Digital Twins & Virtual Cells",
                  icon: Sparkles,
                  color: "var(--proto-accent)",
                  desc: "Bottom-up virtual cells test billions of molecular ideas in silico; LEVL provides the outside-in human calibration layer closing the simulation-to-reality gap.",
                },
              ].map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.rung}
                    className="proto-card rounded-2xl p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span
                          className="text-xs proto-mono font-bold"
                          style={{ color: step.color }}
                        >
                          {step.rung}
                        </span>
                        <Icon
                          className="w-4 h-4"
                          style={{ color: step.color }}
                          aria-hidden="true"
                        />
                      </div>
                      <h4 className="proto-display text-lg font-bold">
                        {step.title}
                      </h4>
                      <p
                        className="text-xs sm:text-sm leading-relaxed"
                        style={{ color: "var(--proto-body)" }}
                      >
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* ====================================================================
          SECTION 6: ALIGNED INCENTIVES, LEVLBENCH & LEVL ARENA
         ==================================================================== */}
      <section
        id="incentives-arena"
        className="proto-anchor py-16 sm:py-24 border-b"
        style={{ borderColor: "var(--proto-border)" }}
      >
        <Container className="space-y-16">
          {/* 6A: INCENTIVE STRUCTURES */}
          <div className="space-y-8">
            <div className="max-w-3xl space-y-3">
              <div
                className="text-xs proto-mono uppercase tracking-widest font-semibold"
                style={{ color: "var(--proto-accent)" }}
              >
                05 · Aligned Incentives &amp; Neutral Verification
              </div>
              <h2 className="proto-display text-3xl sm:text-4xl font-bold leading-tight">
                A demand-directed ecosystem where honesty pays for everyone.
              </h2>
              <p
                className="text-sm sm:text-base leading-relaxed"
                style={{ color: "var(--proto-body)" }}
              >
                Generic &ldquo;get paid for steps&rdquo; apps fail because
                unstructured telemetry has near-zero scientific value. Instead,
                the LEVL Protocol coordinates a clean,{" "}
                <strong style={{ color: "var(--proto-fg)" }}>
                  fiat-first demand-directed research marketplace
                </strong>{" "}
                where every participant in the health economy wins by adopting
                one open verification standard.
              </p>
            </div>

            {/* 4-Stakeholder Incentive Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  icon: Users,
                  role: "Individuals & Contributors",
                  headline: "Personal proof + subsidized labs",
                  desc: "Keep your own portable private vault. Opt into targeted studies matching your profile to earn subsidized bloodwork, epigenetic tests, platform credits, or direct fiat payouts.",
                },
                {
                  icon: Building2,
                  role: "Apps, Clinics & Creators",
                  headline: "Launch fast, keep your brand",
                  desc: "Self-host the open protocol for free or plug into hosted APIs and Portable Applets—keeping full creative control while giving users real clinical-grade verification.",
                },
                {
                  icon: FlaskConical,
                  role: "Supplements & Health Brands",
                  headline: "Credible human efficacy proof",
                  desc: "Fund pre-registered studies across consenting users on eligible LEVL Protocol apps. Stand out from unverified hype with transparent, independently audited responder data.",
                },
                {
                  icon: Globe,
                  role: "Scientists & AI Labs",
                  headline: "High-signal prospective ground truth",
                  desc: "Define exact baseline, adherence, and lab criteria in an open schema—turning fragmented observational noise into causal, regulatory-grade human evidence.",
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.role}
                    className="proto-card rounded-2xl p-5 space-y-3"
                  >
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center"
                      style={{
                        backgroundColor: "var(--proto-accent-soft)",
                        color: "var(--proto-accent)",
                      }}
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div
                      className="text-xs proto-mono uppercase"
                      style={{ color: "var(--proto-muted)" }}
                    >
                      {card.role}
                    </div>
                    <div className="text-base font-bold">{card.headline}</div>
                    <p
                      className="text-xs sm:text-sm leading-relaxed"
                      style={{ color: "var(--proto-body)" }}
                    >
                      {card.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 6B: DUAL-TRACK LEVLBENCH & LEVL ARENA */}
          <div className="proto-core rounded-2xl p-6 sm:p-8 space-y-8 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[2px] proto-spectral-beam"
            />

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="max-w-2xl space-y-2">
                <div
                  className="text-xs proto-mono uppercase tracking-wider font-semibold"
                  style={{ color: "var(--proto-accent)" }}
                >
                  LEVLBench &amp; LEVL Arena · Open AI Referee
                </div>
                <h3 className="proto-display text-2xl sm:text-3xl font-bold leading-tight">
                  The neutral proving ground where longevity AIs compete on real
                  human outcomes—not textbook quizzes.
                </h3>
              </div>

              <div
                className="inline-flex p-1 rounded-xl border self-start"
                style={{
                  borderColor: "var(--proto-border-strong)",
                  backgroundColor: "var(--proto-surface)",
                }}
              >
                <button
                  type="button"
                  onClick={() => setArenaTrack("trackA")}
                  className="px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-all"
                  style={{
                    backgroundColor:
                      arenaTrack === "trackA"
                        ? "var(--proto-accent)"
                        : "transparent",
                    color:
                      arenaTrack === "trackA"
                        ? "var(--proto-accent-ink)"
                        : "var(--proto-muted)",
                  }}
                >
                  Track A · Blinded Holdouts (Days)
                </button>
                <button
                  type="button"
                  onClick={() => setArenaTrack("trackB")}
                  className="px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-all"
                  style={{
                    backgroundColor:
                      arenaTrack === "trackB"
                        ? "var(--proto-accent-2)"
                        : "transparent",
                    color:
                      arenaTrack === "trackB"
                        ? "#FFFFFF"
                        : "var(--proto-muted)",
                  }}
                >
                  Track B · Live Arena (Wks–Mos)
                </button>
              </div>
            </div>

            {/* Interactive Track Detail */}
            <div className="grid lg:grid-cols-12 gap-5 items-stretch">
              <div
                className="lg:col-span-7 p-5 rounded-xl border space-y-3"
                style={{
                  borderColor: "var(--proto-border)",
                  backgroundColor: "var(--proto-surface)",
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="text-xs proto-mono uppercase font-bold"
                    style={{
                      color:
                        arenaTrack === "trackA"
                          ? "var(--proto-accent)"
                          : "var(--proto-accent-2)",
                    }}
                  >
                    {arenaTrack === "trackA"
                      ? "Track A · Counterfactual Prediction Benchmark"
                      : "Track B · Live Prospective Protocol Arena"}
                  </span>
                  <span
                    className="text-xs proto-mono"
                    style={{ color: "var(--proto-muted)" }}
                  >
                    {arenaTrack === "trackA"
                      ? "CASP-style · Days"
                      : "Tier 0–5 Stratified · Weeks–Months"}
                  </span>
                </div>

                <h4 className="proto-display text-xl font-bold">
                  {arenaTrack === "trackA"
                    ? "Predict hidden human outcomes apples-to-apples in days."
                    : "Recommend and adapt live stacks for real consenting cohorts."}
                </h4>

                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--proto-body)" }}
                >
                  {arenaTrack === "trackA"
                    ? "Competing models—frontier LLMs, open health agents, digital twins, and clinician protocols—receive real, de-identified baseline histories and the exact verified protocols people executed while actual outcomes remain cryptographically sealed. Every model predicts exact shifts + 95% confidence intervals simultaneously."
                    : "Because predicting outcomes is only half the challenge, Track B grades AIs that actually select, sequence, and adapt safe, practical daily and multi-month protocols across every data tier—measuring real adherence, functional health lift, Pace of Aging, and severe safety penalties."}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {(arenaTrack === "trackA"
                    ? [
                        "Calibration & 95% CI Accuracy",
                        "Beat-Persistence Rate",
                        "Responder Stratification",
                        "Zero Retrodiction",
                      ]
                    : [
                        "24–72h Functional Health Lift",
                        "30–365d Pace of Aging Shift",
                        "Real-World Adherence & Burden",
                        "Asymmetric Safety Penalties",
                      ]
                  ).map((metric) => (
                    <span
                      key={metric}
                      className="text-xs px-2.5 py-1 rounded-lg border"
                      style={{
                        borderColor: "var(--proto-border)",
                        backgroundColor: "var(--proto-surface-2)",
                        color: "var(--proto-fg)",
                      }}
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              </div>

              {/* 3 Pillars of Provable Neutrality */}
              <div className="lg:col-span-5 flex flex-col gap-3">
                {[
                  {
                    icon: Lock,
                    title: "Tamper-Proof Pre-Registration (Zero PHI)",
                    desc: "Before a protocol begins, a cryptographic hash enters an append-only Merkle Transparency Log—the same RFC 6962 design securing HTTPS across the web—preventing post-hoc cherry-picking with zero personal data inside.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Hard First-Party Firewall",
                    desc: "LEVL’s own AI and LIFESPAN+ formulations compete through the exact same public API and publish null or unfavorable results openly.",
                  },
                  {
                    icon: Scale,
                    title: "Independent Verifiable Longevity Council",
                    desc: "Unconflicted academic geroscientists, biostatisticians, and AI benchmark leaders govern scoring rules, open clock admissions, and collaboration with BoAC, Biolearn & OHDSI/OMOP.",
                  },
                ].map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="p-4 rounded-xl border flex items-start gap-3"
                      style={{
                        borderColor: "var(--proto-border)",
                        backgroundColor: "var(--proto-surface)",
                      }}
                    >
                      <Icon
                        className="w-4 h-4 mt-0.5 shrink-0"
                        style={{ color: "var(--proto-accent-3)" }}
                        aria-hidden="true"
                      />
                      <div>
                        <div className="text-xs sm:text-sm font-bold">
                          {pillar.title}
                        </div>
                        <p
                          className="text-xs leading-relaxed mt-0.5"
                          style={{ color: "var(--proto-muted)" }}
                        >
                          {pillar.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
