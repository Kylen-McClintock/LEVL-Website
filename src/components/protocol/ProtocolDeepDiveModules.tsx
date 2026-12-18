"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUp,
  ArrowRight,
  ShieldCheck,
  Code2,
  AlertTriangle,
  CheckCircle2,
  Sliders,
  ExternalLink,
  Smartphone,
  Building2,
  FlaskConical,
  BookOpen,
} from "lucide-react";
import { Container } from "@/components/ui/Container";

/* ============================================================================
 * DATA: DEEP DIVE 1 — BIOTRACE STAGES & CONFOUNDER SIMULATOR
 * ============================================================================ */

const BIOTRACE_STAGES = [
  {
    id: "pre",
    step: "01",
    label: "Pre-State",
    summary: "Versioned baseline snapshot",
    details:
      "Captures rolling 28-day wearable baselines, coded clinical labs (LOINC/UCUM), active medications (RxNorm), biological age tier, and personal constraints before anything changes.",
  },
  {
    id: "forecast",
    step: "02",
    label: "Forecast",
    summary: "Pre-registered prediction",
    details:
      "Logs which model, clinician, or engine proposed the protocol, expected biological shift + 95% confidence interval, time horizon, and cited studies—hashed into a zero-PHI transparency log prior to adoption.",
  },
  {
    id: "exposure",
    step: "03",
    label: "Exposure",
    summary: "Graded V0–V4 execution",
    details:
      "Records canonical modality ID, exact dose/duration/timing, and verification level—cleanly separating what was recommended (V0–V1) from what sensors or assays verified (V2–V4).",
  },
  {
    id: "outcomes",
    step: "04",
    label: "Outcomes",
    summary: "Confounder-masked response",
    details:
      "Links raw device and lab measurements across 24–72h functional windows and 30–365d aging panels while automatically isolating acute confounders (alcohol, fever, infection, <4h sleep).",
  },
  {
    id: "pol",
    step: "05",
    label: "PoL Record",
    summary: "Adjudicated Proof of Longevity",
    details:
      "Issued when longitudinal BioTraces pass anti-retrodiction checks (outcome strictly after adoption), safety triage, and beat-persistence scoring—proving genuine biological lift.",
  },
] as const;

type ConfounderState = "clean" | "alcohol" | "fever";

const CONFOUNDER_MODES: Record<
  ConfounderState,
  {
    label: string;
    status: string;
    hrvReading: string;
    action: string;
    color: string;
    bg: string;
  }
> = {
  clean: {
    label: "Normal Clean Day",
    status: "INCLUDED IN CAUSAL MODEL",
    hrvReading: "HRV RMSSD: 78 ms (+9% vs 28d baseline)",
    action:
      "No acute confounders detected. BioTrace enters both your personal N-of-1 response curve and any opted-in longitudinal cohort cleanly.",
    color: "var(--proto-accent-3)",
    bg: "var(--proto-accent-3-soft)",
  },
  alcohol: {
    label: "Alcohol Logged",
    status: "CONFOUNDER MASK ACTIVE",
    hrvReading: "HRV RMSSD: 51 ms (−28% acute autonomic suppression)",
    action:
      "Night-of alcohol is masked out of intervention scoring so a good sleep or training protocol isn’t falsely blamed—while your honest log is rewarded, never streak-punished.",
    color: "var(--proto-warn)",
    bg: "var(--proto-warn-soft)",
  },
  fever: {
    label: "Acute Fever (+0.6°C)",
    status: "IMMUNE SPIKE ISOLATED",
    hrvReading: "Wrist Temp +0.6°C · hs-CRP guard triggered",
    action:
      "Acute immune perturbation is quarantined from baseline and Pace of Aging calculations, and daily guidance automatically shifts toward gentle recovery.",
    color: "var(--proto-danger)",
    bg: "var(--proto-danger-soft)",
  },
};

/* ============================================================================
 * DATA: DEEP DIVE 3 — CONTENT COMPILER & MULTI-AESTHETIC APPLETS
 * ============================================================================ */

type ContentSourceKey = "paper" | "reel" | "podcast";

const COMPILED_EXAMPLES: Record<
  ContentSourceKey,
  {
    tabLabel: string;
    sourceTag: string;
    sourceTitle: string;
    protocolName: string;
    specSummary: string;
    popScore: string;
    personalLift: string;
    functionalLift: string;
    safetyGuard: string;
    costEffort: string;
  }
> = {
  paper: {
    tabLabel: "PubMed RCT",
    sourceTag: "SPORTS MEDICINE · PMID 35268055",
    sourceTitle: "Buffey et al. — Interrupting Sitting With Post-Meal Walking",
    protocolName: "Postprandial GLUT4 Glucose Walk",
    specSummary: "12 min brisk walk · within 15 min post-meal · Watch auto-detect",
    popScore: "8.4 / 10",
    personalLift: "+1.9 LEVL",
    functionalLift: "−22 to −28 mg/dL peak post-meal glucose · +10% afternoon clarity",
    safetyGuard: "Clear for your stack · zero timing conflicts",
    costEffort: "$0 · Low effort",
  },
  reel: {
    tabLabel: "Creator Workout Reel",
    sourceTag: "SHORT-FORM VIDEO + PMID 17414804",
    sourceTitle: "“Norwegian 4×4 Intervals for VO2 Max & Arterial Age”",
    protocolName: "Norwegian 4×4 Aerobic Peak Protocol",
    specSummary: "4×4m @ 85–95% Max HR · 3m active recovery · 1×/week · BLE HR lock",
    popScore: "9.4 / 10",
    personalLift: "+2.8 LEVL",
    functionalLift: "+11% deep sleep (T+2) · fills missing cardiorespiratory gap",
    safetyGuard: "Auto-spaced ≥4h away from cold plunge & heavy antioxidant doses",
    costEffort: "$0 · High effort",
  },
  podcast: {
    tabLabel: "Longevity Podcast",
    sourceTag: "PODCAST CLIP + PMID 34652242",
    sourceTitle: "Deliberate Cold Immersion & Autonomic Resilience (Søberg)",
    protocolName: "Cold Water Immersion (50°F–55°F)",
    specSummary: "2–3 min/session · 11 min/week total · AM waking window",
    popScore: "8.1 / 10",
    personalLift: "+1.4 LEVL",
    functionalLift: "+18% morning alertness · dopamine & autonomic resilience",
    safetyGuard: "Pre-flight guard: automatically blocked within 4h after hypertrophy lifting",
    costEffort: "$0–$ · Moderate effort",
  },
};

type AestheticUiKey = "levl" | "clinic" | "athlete" | "creator";

const MULTI_UI_SHOWCASE: Record<
  AestheticUiKey,
  {
    label: string;
    brand: string;
    vibe: string;
    audience: string;
    appletName: string;
    liveContext: string;
    emittedProof: string;
  }
> = {
  levl: {
    label: "LEVL Flagship",
    brand: "LEVL: OutPace Aging",
    vibe: "Dark-luminous consumer execution client across Phone & Watch",
    audience: "Everyday longevity optimizers",
    appletName: "Zone 2 Mitochondrial Base + Cold Plunge Applets",
    liveContext: "Reads 28d HRV baseline, sleep debt & live Apple Watch HR lock",
    emittedProof: "Standardized V3 BioTrace → Personal LEVL Score & N-of-1 ROI",
  },
  clinic: {
    label: "Concierge Clinic UI",
    brand: "Aurelia Longevity Clinic",
    vibe: "Quiet-luxury physician calm with direct clinical lab sync",
    audience: "Physicians & concierge patients",
    appletName: "Embedded Morning Sunlight & ApoB Care Plan Applet",
    liveContext: "Reads clinician LOINC ApoB (62 mg/dL), hs-CRP (0.4) & NOAA solar lux",
    emittedProof: "Standardized V3–V4 BioTrace → Longitudinal physician dashboard",
  },
  athlete: {
    label: "Pro Telemetry HUD",
    brand: "Veloce // Performance HUD",
    vibe: "High-density dark strain, recovery & VO2 telemetry dashboard",
    audience: "Hybrid athletes & performance coaches",
    appletName: "Embedded Zone 2 FATmax Lock & Recovery Adaptation Applet",
    liveContext: "Reads live BLE chest strap, VO2 58 & RMSSD 86 ms readiness",
    emittedProof: "Standardized V3 BioTrace → Cross-cohort cardiorespiratory proof",
  },
  creator: {
    label: "Live Creator Applet",
    brand: "Maya Lin · Live Morning Vinyasa",
    vibe: "1-to-many communal video class running inside any compatible app",
    audience: "Creators, studios & live communities",
    appletName: "Synchronized Live Video + Cohort Calm Telemetry Applet",
    liveContext: "1,240+ live practitioners · auto-adapts gentler flow when HRV is low",
    emittedProof: "Zero standalone app needed · emits verified post-class BioTrace",
  },
};

/* ============================================================================
 * DATA: DEEP DIVE 4 — LOSSLESS OUTCOME ONTOLOGY (L0 -> L3)
 * ============================================================================ */

type OntologyKey = "grip" | "vascular" | "hrv";

const ONTOLOGY_EXAMPLES: Record<
  OntologyKey,
  {
    label: string;
    l0Title: string;
    l0Raw: string;
    l1Calibrated: string;
    l2Domain: string;
    l3Pace: string;
    note: string;
  }
> = {
  grip: {
    label: "Grip Strength",
    l0Title: "Raw Leaf Device & Assay (Never Overwritten)",
    l0Raw: "Jamar Hydraulic: 54.2 kg  |  Camry Digital: 51.8 kg  |  Dead Hang: 108s",
    l1Calibrated: "Age/sex calibrated Handgrip & Endurance z-score (+1.24σ)",
    l2Domain: "Neuromuscular Strength & Physical Resilience",
    l3Pace: "Physical Longevity Domain → LEVL Pace Input",
    note: "Overlapping device users continuously sharpen Jamar ↔ Camry crosswalk curves while preserving exact raw hardware provenance.",
  },
  vascular: {
    label: "Arterial Elasticity",
    l0Title: "Raw Leaf Device & Assay (Never Overwritten)",
    l0Raw: "Clinic SphygmoCor cfPWV: 6.1 m/s  |  Home Cuff baPWV + Brachial BP",
    l1Calibrated: "Cross-device bridged Central Arterial Elasticity z-score (+1.18σ)",
    l2Domain: "Vascular & Endothelial Function",
    l3Pace: "Cardiovascular Organ Age → LEVL Pace Input",
    note: "A vascular scientist can still audit exact SphygmoCor waveform readings while population analyses compare interventions seamlessly.",
  },
  hrv: {
    label: "Autonomic HRV (Strict Separation)",
    l0Title: "Raw Leaf Device & Assay (Strictly Segregated)",
    l0Raw: "Oura / WHOOP / BLE: HRV RMSSD (78 ms)  ≠  Apple Watch: HRV SDNN (64 ms)",
    l1Calibrated: "Metric-family-separated personal 28-day baseline shift (+9% RMSSD)",
    l2Domain: "24–72h Functional Autonomic Recovery & Sleep",
    l3Pace: "High-Frequency Functional Shaping + Latent Leading Biomarker",
    note: "Incompatible metrics (SDNN vs. RMSSD) are NEVER averaged together—preventing one of consumer health tracking’s most common data bugs.",
  },
};

/* ============================================================================
 * DATA: DEEP DIVE 5 — LEVL PACE TIER SLIDER (FROM WHITEPAPER V2.2)
 * ============================================================================ */

const LEVL_PACE_TIERS = [
  {
    tier: "Tier 0 · Phone Only",
    cost: "$0 / yr",
    inputs:
      "Guided smartphone functional tests (Reaction Time, Balance, Chair Stand) + Mile / Waist-to-Height",
    ci: "±4.32 yrs",
    validity: 43.1,
    accessibility: 96.0,
    velocity: "Provisional · Functional Trend",
    highlight:
      "Zero hardware barrier—anyone on earth can start measuring functional trajectory today.",
  },
  {
    tier: "Tier 1–2 · Wearable + Home Kit",
    cost: "~$35 / yr",
    inputs:
      "Tier 0 + Owned Wearable (HRV, RHR, CosinorAge / Sleep Regularity) + <$100 BP cuff, grip & spirometer",
    ci: "±3.28 yrs",
    validity: 57.1,
    accessibility: 83.4,
    velocity: "Provisional · Wearable + Longitudinal Eligible",
    highlight:
      "Adds continuous autonomic, circadian, and respiratory physiology with minimal friction.",
  },
  {
    tier: "Tier 3A · Routine Physical Labs",
    cost: "~$95 / yr",
    inputs:
      "Tier 2 + Standard annual physical labs (CBC, CMP, hs-CRP — partial-safe PhenoAge)",
    ci: "±2.50 yrs",
    validity: 65.8,
    accessibility: 68.0,
    velocity: "Longitudinal · ICC-Filtered Pace (≥2 draws)",
    highlight:
      "Turns routine outpatient bloodwork most adults already get into calibrated aging insight.",
  },
  {
    tier: "Tier 3B · Pareto Sweet Spot",
    cost: "~$215 / yr",
    inputs:
      "Tier 2 + Expanded 25-marker Bortz BloodAge (+ Cystatin C, ApoB, HbA1c, Fasting Insulin)",
    ci: "±2.13 yrs",
    validity: 73.3,
    accessibility: 62.7,
    velocity: "Longitudinal · High-Precision PoA + 8 Organ Ages",
    highlight:
      "Projected ~94% of the clinical validity of $1,500 plasma proteomics (73.3 vs 78.2) at 7× lower cost—pending external cohort replication.",
  },
  {
    tier: "Tier 4 · Epigenetic Anchor",
    cost: "~$614–$780 / yr",
    inputs:
      "Tier 3B + DunedinPACE / GrimAge v2 DNA methylation assay",
    ci: "±1.79 yrs",
    validity: 81.8,
    accessibility: 45.6,
    velocity: "Direct Molecular · Epigenetic + Longitudinal PoA",
    highlight:
      "Adds single-draw molecular pace of aging while calibrating accessible tiers via nested bridge cohorts.",
  },
  {
    tier: "Tier 5 · Full Multi-Omic Ceiling",
    cost: "$2,000+ / yr",
    inputs:
      "Tier 4 + DEXA / CAC / CPET clinical imaging + Plasma Proteomic OrganAge",
    ci: "±1.54 yrs",
    validity: 88.0,
    accessibility: 22.0,
    velocity: "Ceiling · Multi-Omic & Structural Verification",
    highlight:
      "Research frontier anchor calibrating organ-specific aging and structural endpoints across the network.",
  },
];

/* ============================================================================
 * COMPONENT: PROTOCOL DEEP-DIVE MODULES (PART II & PART III)
 * ============================================================================ */

export function ProtocolDeepDiveModules() {
  const [activeStage, setActiveStage] = useState<number>(2);
  const [confounder, setConfounder] = useState<ConfounderState>("clean");
  const [showJson, setShowJson] = useState<boolean>(false);

  const [contentSource, setContentSource] = useState<ContentSourceKey>("paper");
  const [activeUi, setActiveUi] = useState<AestheticUiKey>("levl");
  const [ontologyKey, setOntologyKey] = useState<OntologyKey>("grip");
  const [tierIndex, setTierIndex] = useState<number>(3);

  const selectedStage = BIOTRACE_STAGES[activeStage];
  const activeConfounder = CONFOUNDER_MODES[confounder];
  const compiled = COMPILED_EXAMPLES[contentSource];
  const uiShowcase = MULTI_UI_SHOWCASE[activeUi];
  const ontology = ONTOLOGY_EXAMPLES[ontologyKey];
  const paceTier = LEVL_PACE_TIERS[tierIndex];

  return (
    <div id="deep-dives" className="proto-anchor">
      {/* TRANSITION HEADER: DEPTH UNDERNEATH */}
      <section
        className="py-12 sm:py-16 border-b"
        style={{
          borderColor: "var(--proto-border)",
          backgroundColor: "var(--proto-bg-elevated)",
        }}
      >
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <div
                className="text-xs proto-mono uppercase tracking-widest font-semibold"
                style={{ color: "var(--proto-accent)" }}
              >
                Depth Underneath · Interactive Architecture Reference
              </div>
              <h2 className="proto-display text-3xl sm:text-4xl font-bold leading-tight">
                Inspect every layer of the LEVL Protocol.
              </h2>
              <p
                className="text-sm sm:text-base leading-relaxed"
                style={{ color: "var(--proto-body)" }}
              >
                Explore the interactive modules linked from the story above—from
                BioTrace anatomy and confounder hygiene to lossless device
                calibration and multi-modal Pace of Aging fusion.
              </p>
            </div>
            <a
              href="#overview"
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl border self-start"
              style={{
                borderColor: "var(--proto-border-strong)",
                backgroundColor: "var(--proto-surface)",
                color: "var(--proto-fg)",
              }}
            >
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Overview</span>
            </a>
          </div>
        </Container>
      </section>

      {/* ====================================================================
          DEEP DIVE 1: PROOF OF LONGEVITY & BIOTRACE ANATOMY
         ==================================================================== */}
      <section
        id="proof-of-longevity"
        className="proto-anchor py-16 sm:py-20 border-b"
        style={{ borderColor: "var(--proto-border)" }}
      >
        <Container className="space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <div
                className="text-xs proto-mono uppercase tracking-wider font-semibold"
                style={{ color: "var(--proto-accent-3)" }}
              >
                Deep Dive 01 · Proof of Longevity &amp; BioTraces
              </div>
              <h3 className="proto-display text-2xl sm:text-3xl font-bold">
                From daily BioTrace (01–04) to verified Proof of Longevity (05).
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--proto-body)" }}>
                A <strong style={{ color: "var(--proto-fg)" }}>BioTrace</strong>{" "}
                is the protocol&rsquo;s standardized daily record. Click any
                stage below—and test how confounder hygiene protects signal
                without punishing honest real life.
              </p>
            </div>
            <a
              href="#overview"
              className="inline-flex items-center gap-1 text-xs font-medium"
              style={{ color: "var(--proto-muted)" }}
            >
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Top</span>
            </a>
          </div>

          {/* 5-Stage Interactive Pipeline */}
          <div className="proto-card rounded-2xl p-5 sm:p-6 space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {BIOTRACE_STAGES.map((stage, idx) => {
                const active = idx === activeStage;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setActiveStage(idx)}
                    aria-pressed={active}
                    className="p-3.5 rounded-xl border text-left cursor-pointer transition-all"
                    style={{
                      borderColor: active
                        ? "var(--proto-accent)"
                        : "var(--proto-border)",
                      backgroundColor: active
                        ? "var(--proto-accent-soft)"
                        : "var(--proto-surface-2)",
                    }}
                  >
                    <div
                      className="text-xs proto-mono font-bold"
                      style={{ color: "var(--proto-accent)" }}
                    >
                      {stage.step}
                    </div>
                    <div className="text-sm font-bold mt-0.5">{stage.label}</div>
                    <div
                      className="text-xs mt-0.5"
                      style={{ color: "var(--proto-muted)" }}
                    >
                      {stage.summary}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="grid lg:grid-cols-12 gap-5 items-stretch">
              <div
                className="lg:col-span-7 p-5 rounded-xl border space-y-3"
                style={{
                  borderColor: "var(--proto-border)",
                  backgroundColor: "var(--proto-surface-2)",
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="text-xs proto-mono uppercase font-bold"
                    style={{ color: "var(--proto-accent)" }}
                  >
                    Stage {selectedStage.step} · {selectedStage.label}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowJson((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 text-xs proto-mono px-2.5 py-1 rounded-lg border cursor-pointer"
                    style={{
                      borderColor: "var(--proto-border-strong)",
                      backgroundColor: "var(--proto-surface)",
                      color: "var(--proto-fg)",
                    }}
                  >
                    <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{showJson ? "Hide Schema" : "Inspect JSON"}</span>
                  </button>
                </div>

                <p className="text-sm leading-relaxed" style={{ color: "var(--proto-body)" }}>
                  {selectedStage.details}
                </p>

                {/* V0-V4 Verification Ladder Mini-Strip */}
                <div className="pt-2 space-y-2">
                  <div
                    className="text-xs proto-mono uppercase"
                    style={{ color: "var(--proto-muted)" }}
                  >
                    Intervention Verification Ladder (Intend vs. Do)
                  </div>
                  <div className="grid grid-cols-5 gap-1.5 text-center text-xs">
                    {[
                      { v: "V0", l: "Recommended" },
                      { v: "V1", l: "Scheduled" },
                      { v: "V2", l: "Self-Logged" },
                      { v: "V3", l: "Sensor Verified" },
                      { v: "V4", l: "Clinic / Assay" },
                    ].map((lvl, i) => (
                      <div
                        key={lvl.v}
                        className="p-2 rounded-lg border"
                        style={{
                          borderColor:
                            i >= 3
                              ? "var(--proto-accent-3)"
                              : "var(--proto-border)",
                          backgroundColor:
                            i >= 3
                              ? "var(--proto-accent-3-soft)"
                              : "var(--proto-surface)",
                        }}
                      >
                        <div className="proto-mono font-bold">{lvl.v}</div>
                        <div
                          className="text-[11px] leading-tight mt-0.5"
                          style={{ color: "var(--proto-muted)" }}
                        >
                          {lvl.l}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {showJson && (
                  <pre
                    className="mt-3 p-3.5 rounded-xl border text-xs proto-mono overflow-x-auto leading-relaxed"
                    style={{
                      borderColor: "var(--proto-border-strong)",
                      backgroundColor: "var(--proto-bg)",
                      color: "var(--proto-accent)",
                    }}
                  >{`BioTrace_v0.3 {
  provenance: "MEASURED", // MEASURED | IMPUTED | SYNTHETIC
  forecast_card: { expected_delta: -0.45, interval_95: [-0.72, -0.18], merkle_prereg: "sha256:88f1...c04a" },
  exposure: { canonical_modality_id: "zone_2_cardio", verification_level: "V3", adherence_ratio: 0.92 },
  confounder_mask: { alcohol_logged: ${confounder === "alcohol"}, wrist_temp_spike_gt_05c: ${confounder === "fever"}, hrv_family: "rmssd" },
  proof_of_longevity: { anti_retrodiction_pass: true, safety_triage_pass: true }
}`}</pre>
                )}
              </div>

              {/* Interactive Confounder Simulator */}
              <div
                className="lg:col-span-5 p-5 rounded-xl border flex flex-col justify-between gap-4"
                style={{
                  borderColor: "var(--proto-border)",
                  backgroundColor: "var(--proto-surface)",
                }}
              >
                <div className="space-y-3">
                  <div
                    className="text-xs proto-mono uppercase font-bold"
                    style={{ color: "var(--proto-accent-2)" }}
                  >
                    Interactive · Test Confounder Masking
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(["clean", "alcohol", "fever"] as const).map((mode) => {
                      const active = confounder === mode;
                      return (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setConfounder(mode)}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-all"
                          style={{
                            borderColor: active
                              ? "var(--proto-accent)"
                              : "var(--proto-border)",
                            backgroundColor: active
                              ? "var(--proto-accent-soft)"
                              : "var(--proto-surface-2)",
                            color: active
                              ? "var(--proto-accent)"
                              : "var(--proto-muted)",
                          }}
                        >
                          {CONFOUNDER_MODES[mode].label}
                        </button>
                      );
                    })}
                  </div>

                  <div
                    className="p-4 rounded-xl border space-y-2"
                    style={{
                      borderColor: activeConfounder.color,
                      backgroundColor: activeConfounder.bg,
                    }}
                  >
                    <div
                      className="text-xs proto-mono font-bold"
                      style={{ color: activeConfounder.color }}
                    >
                      {activeConfounder.status}
                    </div>
                    <div className="text-sm font-semibold">
                      {activeConfounder.hrvReading}
                    </div>
                    <p
                      className="text-xs leading-relaxed"
                      style={{ color: "var(--proto-body)" }}
                    >
                      {activeConfounder.action}
                    </p>
                  </div>
                </div>

                <div
                  className="text-xs pt-2 border-t flex items-center gap-2"
                  style={{
                    borderColor: "var(--proto-border)",
                    color: "var(--proto-muted)",
                  }}
                >
                  <ShieldCheck className="w-4 h-4 shrink-0" style={{ color: "var(--proto-accent-3)" }} aria-hidden="true" />
                  <span>
                    Every BioTrace includes CTCAE-lite adverse-event safety triage—halting conflicting stacks immediately if a red flag appears.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ====================================================================
          DEEP DIVE 2: COMPRESSING FEEDBACK LOOPS TOWARD LEV
         ==================================================================== */}
      <section
        id="lev-acceleration"
        className="proto-anchor py-16 sm:py-20 border-b"
        style={{ borderColor: "var(--proto-border)" }}
      >
        <Container className="space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <div
                className="text-xs proto-mono uppercase tracking-wider font-semibold"
                style={{ color: "var(--proto-accent-3)" }}
              >
                Deep Dive 02 · Compressing the Timeline to LEV
              </div>
              <h3 className="proto-display text-2xl sm:text-3xl font-bold">
                Why shortening the biological verification loop changes the
                entire longevity trajectory.
              </h3>
            </div>
            <Link
              href="/LEVTrajectory/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border"
              style={{
                borderColor: "var(--proto-accent-3)",
                backgroundColor: "var(--proto-accent-3-soft)",
                color: "var(--proto-accent-3)",
              }}
            >
              <span>Open Live FutureGraph LEV Observatory</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                stat: "110,000+ / day",
                title: "The human urgency",
                desc: "Chronic age-related disease accounts for ~74% of global mortality (~90% in high-income nations). Every year shaved off translation saves tens of millions of healthy life-years.",
              },
              {
                stat: "~$40,000 / day",
                title: "The traditional clinical bottleneck",
                desc: "Conventional Phase II/III trials cost tens of thousands per day in direct operations and take 5–10 years per readout—while AI now proposes candidates in hours.",
              },
              {
                stat: "Dual-Horizon Loops",
                title: "Compressing validation safely",
                desc: "Pairing 24–72h functional health signals with 30–365d multi-modal Pace of Aging and pluggable validated clocks lets thousands of real-world cohorts learn in parallel without sacrificing scientific rigor.",
              },
            ].map((item) => (
              <div key={item.title} className="proto-card rounded-2xl p-6 space-y-2">
                <div
                  className="proto-display text-2xl font-bold"
                  style={{ color: "var(--proto-accent)" }}
                >
                  {item.stat}
                </div>
                <div className="text-base font-bold">{item.title}</div>
                <p
                  className="text-xs sm:text-sm leading-relaxed"
                  style={{ color: "var(--proto-body)" }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ====================================================================
          DEEP DIVE 3: CONTENT-TO-PROTOCOL COMPILER & PORTABLE APPLETS
         ==================================================================== */}
      <section
        id="content-to-protocol"
        className="proto-anchor py-16 sm:py-20 border-b"
        style={{ borderColor: "var(--proto-border)" }}
      >
        <Container className="space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <div
                className="text-xs proto-mono uppercase tracking-wider font-semibold"
                style={{ color: "var(--proto-accent)" }}
              >
                Deep Dive 03 · Making Advice Actionable Everywhere
              </div>
              <h3 className="proto-display text-2xl sm:text-3xl font-bold">
                Universal Content-to-Protocol Compiler &amp; Portable LEVL
                Applets.
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--proto-body)" }}>
                Turn passive scrolling into safe, verified action—and run the
                exact same sensor-connected micro-app across completely
                different consumer, clinic, and creator interfaces.
              </p>
            </div>
            <a
              href="#three-gaps"
              className="inline-flex items-center gap-1 text-xs font-medium"
              style={{ color: "var(--proto-muted)" }}
            >
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to 3 Gaps</span>
            </a>
          </div>

          <div className="grid lg:grid-cols-12 gap-5">
            {/* Interactive Compiler Demo */}
            <div className="lg:col-span-6 proto-card rounded-2xl p-6 space-y-5">
              <div className="space-y-2">
                <div
                  className="text-xs proto-mono uppercase font-bold"
                  style={{ color: "var(--proto-accent)" }}
                >
                  Interactive · Content → Executable Protocol
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(["paper", "reel", "podcast"] as const).map((k) => {
                    const active = contentSource === k;
                    return (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setContentSource(k)}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-all"
                        style={{
                          borderColor: active
                            ? "var(--proto-accent)"
                            : "var(--proto-border)",
                          backgroundColor: active
                            ? "var(--proto-accent-soft)"
                            : "var(--proto-surface-2)",
                          color: active
                            ? "var(--proto-accent)"
                            : "var(--proto-muted)",
                        }}
                      >
                        {COMPILED_EXAMPLES[k].tabLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Input Box */}
              <div
                className="p-3.5 rounded-xl border space-y-1"
                style={{
                  borderColor: "var(--proto-border)",
                  backgroundColor: "var(--proto-surface-2)",
                }}
              >
                <div
                  className="text-xs proto-mono"
                  style={{ color: "var(--proto-muted)" }}
                >
                  SOURCE INPUT · {compiled.sourceTag}
                </div>
                <div className="text-sm font-semibold">
                  {compiled.sourceTitle}
                </div>
              </div>

              {/* Compiled Output Card */}
              <div
                className="p-4 rounded-xl border space-y-3"
                style={{
                  borderColor: "var(--proto-accent)",
                  backgroundColor: "var(--proto-surface)",
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold">{compiled.protocolName}</span>
                  <span
                    className="text-xs proto-mono px-2 py-0.5 rounded"
                    style={{
                      backgroundColor: "var(--proto-accent-3-soft)",
                      color: "var(--proto-accent-3)",
                    }}
                  >
                    {compiled.costEffort}
                  </span>
                </div>
                <div className="text-xs" style={{ color: "var(--proto-body)" }}>
                  {compiled.specSummary}
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-xs pt-1">
                  <div
                    className="p-2.5 rounded-lg border"
                    style={{
                      borderColor: "var(--proto-border)",
                      backgroundColor: "var(--proto-surface-2)",
                    }}
                  >
                    <div style={{ color: "var(--proto-muted)" }}>Population Score</div>
                    <div className="text-sm font-bold proto-mono mt-0.5">
                      {compiled.popScore}
                    </div>
                  </div>
                  <div
                    className="p-2.5 rounded-lg border"
                    style={{
                      borderColor: "var(--proto-accent-3)",
                      backgroundColor: "var(--proto-accent-3-soft)",
                    }}
                  >
                    <div style={{ color: "var(--proto-accent-3)" }}>
                      Your Personal Lift
                    </div>
                    <div className="text-sm font-bold proto-mono mt-0.5">
                      {compiled.personalLift}
                    </div>
                  </div>
                </div>

                <div className="text-xs space-y-1 pt-1">
                  <div style={{ color: "var(--proto-fg)" }}>
                    <strong>Expected 24–72h Functional Impact:</strong>{" "}
                    {compiled.functionalLift}
                  </div>
                  <div
                    className="inline-flex items-center gap-1.5"
                    style={{ color: "var(--proto-accent-3)" }}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{compiled.safetyGuard}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive One Protocol, Many Aesthetics Switcher */}
            <div className="lg:col-span-6 proto-card rounded-2xl p-6 space-y-5">
              <div className="space-y-2">
                <div
                  className="text-xs proto-mono uppercase font-bold"
                  style={{ color: "var(--proto-accent-2)" }}
                >
                  Interactive · One Protocol, Many Aesthetics (Portable Applets)
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(["levl", "clinic", "athlete", "creator"] as const).map(
                    (k) => {
                      const active = activeUi === k;
                      return (
                        <button
                          key={k}
                          type="button"
                          onClick={() => setActiveUi(k)}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-all"
                          style={{
                            borderColor: active
                              ? "var(--proto-accent-2)"
                              : "var(--proto-border)",
                            backgroundColor: active
                              ? "var(--proto-accent-2-soft)"
                              : "var(--proto-surface-2)",
                            color: active
                              ? "var(--proto-accent-2)"
                              : "var(--proto-muted)",
                          }}
                        >
                          {MULTI_UI_SHOWCASE[k].label}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              <div
                className="p-5 rounded-xl border space-y-3"
                style={{
                  borderColor: "var(--proto-border-strong)",
                  backgroundColor: "var(--proto-surface-2)",
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="text-base font-bold">{uiShowcase.brand}</div>
                  <span
                    className="text-xs proto-mono px-2 py-0.5 rounded border"
                    style={{
                      borderColor: "var(--proto-border)",
                      backgroundColor: "var(--proto-surface)",
                      color: "var(--proto-accent-2)",
                    }}
                  >
                    ZERO TRANSLATION LOSS
                  </span>
                </div>
                <p className="text-xs" style={{ color: "var(--proto-muted)" }}>
                  {uiShowcase.vibe} · Built for {uiShowcase.audience}
                </p>

                <div className="space-y-2 pt-2 text-xs">
                  <div
                    className="p-3 rounded-lg border"
                    style={{
                      borderColor: "var(--proto-border)",
                      backgroundColor: "var(--proto-surface)",
                    }}
                  >
                    <div style={{ color: "var(--proto-muted)" }}>
                      Embedded Portable Applet
                    </div>
                    <div className="font-semibold mt-0.5">
                      {uiShowcase.appletName}
                    </div>
                  </div>
                  <div
                    className="p-3 rounded-lg border"
                    style={{
                      borderColor: "var(--proto-border)",
                      backgroundColor: "var(--proto-surface)",
                    }}
                  >
                    <div style={{ color: "var(--proto-muted)" }}>
                      Permissioned Live Health Context
                    </div>
                    <div className="font-semibold mt-0.5">
                      {uiShowcase.liveContext}
                    </div>
                  </div>
                  <div
                    className="p-3 rounded-lg border"
                    style={{
                      borderColor: "var(--proto-accent-3)",
                      backgroundColor: "var(--proto-accent-3-soft)",
                    }}
                  >
                    <div style={{ color: "var(--proto-accent-3)" }}>
                      Shared Output Into Verification Layer
                    </div>
                    <div className="font-semibold mt-0.5">
                      {uiShowcase.emittedProof}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ====================================================================
          DEEP DIVE 4: OPEN MODALITY STANDARD & LOSSLESS OUTCOME ONTOLOGY
         ==================================================================== */}
      <section
        id="open-standard"
        className="proto-anchor py-16 sm:py-20 border-b"
        style={{ borderColor: "var(--proto-border)" }}
      >
        <Container className="space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <div
                className="text-xs proto-mono uppercase tracking-wider font-semibold"
                style={{ color: "var(--proto-accent-2)" }}
              >
                Deep Dive 04 · Interoperability Without Losing Granularity
              </div>
              <h3 className="proto-display text-2xl sm:text-3xl font-bold">
                Multi-Resolution Outcome Ontology (Lossless Roll-Up L0 → L3).
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--proto-body)" }}>
                A vascular researcher needs exact SphygmoCor waveform detail,
                while population studies need to compare interventions across
                devices. Our ontology stores raw leaf provenance permanently at{" "}
                <strong style={{ color: "var(--proto-fg)" }}>Level 0</strong>{" "}
                while rolling cleanly up into calibrated domains.
              </p>
            </div>
            <a
              href="#three-gaps"
              className="inline-flex items-center gap-1 text-xs font-medium"
              style={{ color: "var(--proto-muted)" }}
            >
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to 3 Gaps</span>
            </a>
          </div>

          <div className="proto-card rounded-2xl p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-sm font-semibold">
                Test how raw devices roll up losslessly:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(["grip", "vascular", "hrv"] as const).map((key) => {
                  const active = ontologyKey === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setOntologyKey(key)}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-all"
                      style={{
                        borderColor: active
                          ? "var(--proto-accent-2)"
                          : "var(--proto-border)",
                        backgroundColor: active
                          ? "var(--proto-accent-2-soft)"
                          : "var(--proto-surface-2)",
                        color: active
                          ? "var(--proto-accent-2)"
                          : "var(--proto-muted)",
                      }}
                    >
                      {ONTOLOGY_EXAMPLES[key].label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { level: "L0 · Raw Leaf", body: ontology.l0Raw, accent: "var(--proto-accent)" },
                { level: "L1 · Calibrated Endpoint", body: ontology.l1Calibrated, accent: "var(--proto-accent-2)" },
                { level: "L2 · Biological Domain", body: ontology.l2Domain, accent: "var(--proto-accent-3)" },
                { level: "L3 · Longevity Vector", body: ontology.l3Pace, accent: "var(--proto-accent)" },
              ].map((col) => (
                <div
                  key={col.level}
                  className="p-4 rounded-xl border space-y-1.5"
                  style={{
                    borderColor: "var(--proto-border)",
                    backgroundColor: "var(--proto-surface-2)",
                  }}
                >
                  <div
                    className="text-xs proto-mono font-bold"
                    style={{ color: col.accent }}
                  >
                    {col.level}
                  </div>
                  <div className="text-xs sm:text-sm font-medium leading-snug">
                    {col.body}
                  </div>
                </div>
              ))}
            </div>

            <div
              className="p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              style={{
                borderColor: "var(--proto-border)",
                backgroundColor: "var(--proto-surface)",
              }}
            >
              <span style={{ color: "var(--proto-body)" }}>{ontology.note}</span>
              <span
                className="proto-mono shrink-0 font-semibold"
                style={{ color: "var(--proto-accent-2)" }}
              >
                Maps to HL7 FHIR · OMOP/OHDSI · LOINC · RxNorm · UCUM
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* ====================================================================
          DEEP DIVE 5: VERIFIABLE OUTCOMES & LEVL PACE PARETO FUSION
         ==================================================================== */}
      <section
        id="verifiable-outcomes"
        className="proto-anchor py-16 sm:py-20 border-b"
        style={{ borderColor: "var(--proto-border)" }}
      >
        <Container className="space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <div
                className="text-xs proto-mono uppercase tracking-wider font-semibold"
                style={{ color: "var(--proto-accent-3)" }}
              >
                Deep Dive 05 · Verifiable Outcomes &amp; LEVL Pace Fusion
              </div>
              <h3 className="proto-display text-2xl sm:text-3xl font-bold">
                Expanding the Biological Age &amp; Pace of Aging Pareto Frontier
                across every budget.
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--proto-body)" }}>
                Single-modality tools get trapped: wearables miss blood lipids
                and kidney reserve, while $1,500 omics panels are too costly for
                frequent iteration. By fusing orthogonal peer-reviewed sub-clocks
                via{" "}
                <strong style={{ color: "var(--proto-fg)" }}>
                  Non-Negative Generalized Least Squares (GLS)
                </strong>{" "}
                so redundant markers are never double-counted, LEVL Pace
                projects frontier expansion at every tier—while overlapping
                bridge cohorts sharpen accessible tiers for everyone.
              </p>
            </div>
            <Link
              href="/research/biological-age-frontier/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border"
              style={{
                borderColor: "var(--proto-accent)",
                backgroundColor: "var(--proto-accent-soft)",
                color: "var(--proto-accent)",
              }}
            >
              <span>Explore Full 40-Model Pareto Benchmark</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Interactive Tier 0 -> Tier 5 Slider */}
          <div className="proto-core rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4" style={{ color: "var(--proto-accent)" }} aria-hidden="true" />
                <label htmlFor="levl-pace-tier-slider" className="text-sm font-semibold">
                  Slide through measurement tiers ({paceTier.tier}):
                </label>
              </div>
              <span
                className="text-xs proto-mono px-3 py-1 rounded-full border font-semibold self-start"
                style={{
                  borderColor: "var(--proto-accent)",
                  backgroundColor: "var(--proto-accent-soft)",
                  color: "var(--proto-accent)",
                }}
              >
                Est. Cost: {paceTier.cost}
              </span>
            </div>

            <div className="space-y-2">
              <input
                id="levl-pace-tier-slider"
                type="range"
                min={0}
                max={LEVL_PACE_TIERS.length - 1}
                step={1}
                value={tierIndex}
                onChange={(e) => setTierIndex(Number(e.target.value))}
                className="w-full proto-slider"
              />
              <div
                className="flex justify-between text-[11px] proto-mono"
                style={{ color: "var(--proto-muted)" }}
              >
                <span>T0 ($0)</span>
                <span>T1–2 (~$35)</span>
                <span>T3A (~$95)</span>
                <span>T3B (~$215)</span>
                <span>T4 (~$614+)</span>
                <span>T5 ($2k+)</span>
              </div>
            </div>

            <div className="grid md:grid-cols-12 gap-4">
              <div
                className="md:col-span-7 p-5 rounded-xl border space-y-3"
                style={{
                  borderColor: "var(--proto-border)",
                  backgroundColor: "var(--proto-surface)",
                }}
              >
                <div className="text-lg font-bold">{paceTier.tier}</div>
                <p className="text-xs sm:text-sm leading-relaxed" style={{ color: "var(--proto-body)" }}>
                  <strong style={{ color: "var(--proto-fg)" }}>Inputs fused:</strong>{" "}
                  {paceTier.inputs}
                </p>
                <p className="text-xs sm:text-sm leading-relaxed" style={{ color: "var(--proto-accent-3)" }}>
                  {paceTier.highlight}
                </p>
              </div>

              <div className="md:col-span-5 grid grid-cols-2 gap-3">
                <div
                  className="p-4 rounded-xl border"
                  style={{
                    borderColor: "var(--proto-border)",
                    backgroundColor: "var(--proto-surface)",
                  }}
                >
                  <div className="text-xs" style={{ color: "var(--proto-muted)" }}>
                    Projected BioAge 95% CI
                  </div>
                  <div
                    className="proto-display text-2xl font-bold mt-1"
                    style={{ color: "var(--proto-accent)" }}
                  >
                    {paceTier.ci}
                  </div>
                </div>
                <div
                  className="p-4 rounded-xl border"
                  style={{
                    borderColor: "var(--proto-border)",
                    backgroundColor: "var(--proto-surface)",
                  }}
                >
                  <div className="text-xs" style={{ color: "var(--proto-muted)" }}>
                    Projected Validity / Access
                  </div>
                  <div className="proto-display text-2xl font-bold mt-1">
                    {paceTier.validity.toFixed(1)}{" "}
                    <span className="text-sm" style={{ color: "var(--proto-muted)" }}>
                      / {paceTier.accessibility.toFixed(0)}
                    </span>
                  </div>
                </div>
                <div
                  className="col-span-2 p-3.5 rounded-xl border text-xs"
                  style={{
                    borderColor: "var(--proto-border)",
                    backgroundColor: "var(--proto-surface-2)",
                    color: "var(--proto-body)",
                  }}
                >
                  <strong style={{ color: "var(--proto-fg)" }}>Velocity Grade:</strong>{" "}
                  {paceTier.velocity}
                </div>
              </div>
            </div>

            <div
              className="text-xs pt-2 border-t flex flex-wrap items-center justify-between gap-2"
              style={{
                borderColor: "var(--proto-border)",
                color: "var(--proto-muted)",
              }}
            >
              <span>
                Claim Discipline: Fused accuracy curves are analytical
                projections (±6–7.5 pt CI) pending external prospective cohort
                validation (e.g., UK Biobank).
              </span>
              <span className="proto-mono">
                Pluggable PoA Registry · Zero Habits-Only BioAge
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* ====================================================================
          PART III: CLAIM DISCIPLINE, EXECUTION ROADMAP, FALSIFIERS &
          4-WAY ECOSYSTEM ADOPTION ROUTER
         ==================================================================== */}
      <section
        id="governance"
        className="proto-anchor py-16 sm:py-24"
        style={{ backgroundColor: "var(--proto-bg-elevated)" }}
      >
        <Container className="space-y-14">
          {/* CLAIM DISCIPLINE & STAGED ROADMAP */}
          <div className="space-y-6">
            <div className="max-w-3xl space-y-2">
              <div
                className="text-xs proto-mono uppercase tracking-widest font-semibold"
                style={{ color: "var(--proto-accent)" }}
              >
                Scientific Integrity &amp; Execution Discipline
              </div>
              <h2 className="proto-display text-3xl sm:text-4xl font-bold">
                Plainly separating what is live today, what is in engineering,
                and what we must prove empirically.
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  badge: "SHIPPED · LIVE",
                  color: "var(--proto-accent-3)",
                  bg: "var(--proto-accent-3-soft)",
                  title: "Multi-Surface Execution Client",
                  items: [
                    "Web, iOS, Android, watchOS & Wear OS",
                    "10+ sensor-bridged live LEVL Applets",
                    "Auditable LEVL Score & confounder N=1",
                    "Longevity Graph & LIFESPAN+ DeepCell",
                  ],
                },
                {
                  badge: "PHASE 1 · 0–6 MO",
                  color: "var(--proto-accent)",
                  bg: "var(--proto-accent-soft)",
                  title: "LEVL Pace + Open Spec v0.1",
                  items: [
                    "9-module GLS LEVL Pace fusion engine",
                    "Open self-hostable Modality & Outcome Spec",
                    "SHA-256 Merkle Transparency Log pre-reg",
                  ],
                },
                {
                  badge: "PHASE 2 · 6–12 MO",
                  color: "var(--proto-accent-2)",
                  bg: "var(--proto-accent-2-soft)",
                  title: "Open UIs, Compilers & Applets",
                  items: [
                    "Portable Applet SDK & Headless LEVL APIs",
                    "Universal Content-to-Protocol Compiler",
                    "First 3rd-party UIs & live creator classes",
                  ],
                },
                {
                  badge: "PHASE 3–5 · 9–36+ MO",
                  color: "var(--proto-muted)",
                  bg: "var(--proto-surface-2)",
                  title: "Dual-Track Arena & Digital Twins",
                  items: [
                    "Track A holdouts + Track B live Arena",
                    "Verifiable Longevity Council & shared tasks",
                    "Firewalled product trials & sim-to-real twins",
                  ],
                },
              ].map((phase) => (
                <div
                  key={phase.title}
                  className="proto-card rounded-2xl p-5 space-y-3"
                >
                  <span
                    className="inline-block text-[11px] proto-mono font-bold px-2.5 py-0.5 rounded-full"
                    style={{ backgroundColor: phase.bg, color: phase.color }}
                  >
                    {phase.badge}
                  </span>
                  <div className="text-base font-bold">{phase.title}</div>
                  <ul
                    className="space-y-1.5 text-xs leading-relaxed"
                    style={{ color: "var(--proto-body)" }}
                  >
                    {phase.items.map((it) => (
                      <li key={it} className="flex items-start gap-2">
                        <span style={{ color: phase.color }}>•</span>
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* 4 Falsification Criteria + Non-Medical Privacy Guardrails */}
            <div className="grid lg:grid-cols-12 gap-5 pt-2">
              <div className="lg:col-span-7 proto-card rounded-2xl p-6 space-y-3">
                <div
                  className="inline-flex items-center gap-2 text-xs proto-mono uppercase font-bold"
                  style={{ color: "var(--proto-warn)" }}
                >
                  <AlertTriangle className="w-4 h-4" aria-hidden="true" />
                  <span>Falsification Criteria · How We Could Be Wrong</span>
                </div>
                <p className="text-xs sm:text-sm" style={{ color: "var(--proto-body)" }}>
                  Real science states up front what evidence would refute it. We
                  commit to testing four core falsifiers early:
                </p>
                <div className="grid sm:grid-cols-2 gap-2.5 text-xs">
                  {[
                    "Capture Ceiling: Real-world adherence fails to sustain high-provenance BioTrace density.",
                    "Endpoint Failure: Multi-modal LEVL Pace fusion fails to beat simpler blood markers in external validation.",
                    "Ecosystem Apathy: External UI builders, AI labs, and consortia prefer closed silos over open standards.",
                    "Validation Demand: Sponsors decline to fund prospective proof—or passive EHRs infer equivalent responses.",
                  ].map((f) => (
                    <div
                      key={f}
                      className="p-3 rounded-xl border leading-relaxed"
                      style={{
                        borderColor: "var(--proto-border)",
                        backgroundColor: "var(--proto-surface-2)",
                        color: "var(--proto-body)",
                      }}
                    >
                      {f}
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 proto-card rounded-2xl p-6 space-y-3">
                <div
                  className="inline-flex items-center gap-2 text-xs proto-mono uppercase font-bold"
                  style={{ color: "var(--proto-accent-3)" }}
                >
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Privacy &amp; Regulatory Sequencing</span>
                </div>
                <ul
                  className="space-y-2.5 text-xs sm:text-sm leading-relaxed"
                  style={{ color: "var(--proto-body)" }}
                >
                  <li>
                    <strong style={{ color: "var(--proto-fg)" }}>
                      Private-by-Default &amp; Self-Hostable:
                    </strong>{" "}
                    Participants retain full ownership, granular 4-way consent
                    controls, JSON/FHIR export, and deletion rights.
                  </li>
                  <li>
                    <strong style={{ color: "var(--proto-fg)" }}>
                      Non-Medical First:
                    </strong>{" "}
                    Begins strictly as general-health and educational
                    infrastructure; HIPAA-covered clinic cohorts expand later
                    under formal BAAs and IRB oversight for interventional
                    studies.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* 4-WAY ECOSYSTEM ADOPTION ROUTER */}
          <div className="proto-core rounded-2xl p-6 sm:p-10 space-y-6 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[2px] proto-spectral-beam"
            />
            <div className="max-w-2xl space-y-2">
              <div
                className="text-xs proto-mono uppercase tracking-widest font-semibold"
                style={{ color: "var(--proto-accent)" }}
              >
                Join &amp; Build on the Open Protocol
              </div>
              <h2 className="proto-display text-2xl sm:text-4xl font-bold">
                Better personal actions today. Faster Proof of Longevity for
                humanity tomorrow.
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  icon: Smartphone,
                  audience: "Individuals",
                  title: "Experience the LEVL App",
                  desc: "Daily sensor-guided Applets, Auditable LEVL Score, and private personal proof.",
                  href: "/app/",
                  cta: "Explore App",
                },
                {
                  icon: Building2,
                  audience: "Apps, Clinics & Creators",
                  title: "Build on Headless LEVL",
                  desc: "Launch custom UIs, white-label clinics, or Portable Applets on one open protocol.",
                  href: "mailto:Kylen@LEVLHealth.com?subject=Build%20on%20the%20LEVL%20Protocol",
                  cta: "Partner With Us",
                },
                {
                  icon: FlaskConical,
                  audience: "Discovery & Brands",
                  title: "Synergy & Product Proof",
                  desc: "Explore our AI Synergy Engine or run independent efficacy cohorts across LEVL apps.",
                  href: "/platform/",
                  cta: "Discovery Platform",
                },
                {
                  icon: BookOpen,
                  audience: "Scientists & AI Labs",
                  title: "Read Whitepaper v2.2",
                  desc: "Full 53-page technical specification, schemas, and Verifiable Longevity Council.",
                  href: "/whitepaper/",
                  cta: "Read Monograph",
                },
              ].map((route) => {
                const Icon = route.icon;
                const cardClass =
                  "p-5 rounded-xl border flex flex-col justify-between gap-4 transition-all hover:-translate-y-0.5";
                const cardStyle = {
                  borderColor: "var(--proto-border-strong)",
                  backgroundColor: "var(--proto-surface)",
                };
                const inner = (
                  <>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span
                          className="text-xs proto-mono uppercase"
                          style={{ color: "var(--proto-muted)" }}
                        >
                          {route.audience}
                        </span>
                        <Icon
                          className="w-4 h-4"
                          style={{ color: "var(--proto-accent)" }}
                          aria-hidden="true"
                        />
                      </div>
                      <div className="text-base font-bold">{route.title}</div>
                      <p
                        className="text-xs leading-relaxed"
                        style={{ color: "var(--proto-muted)" }}
                      >
                        {route.desc}
                      </p>
                    </div>
                    <span
                      className="inline-flex items-center gap-1.5 text-xs font-semibold"
                      style={{ color: "var(--proto-accent)" }}
                    >
                      <span>{route.cta}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </>
                );
                return route.href.startsWith("mailto:") ? (
                  <a
                    key={route.title}
                    href={route.href}
                    className={cardClass}
                    style={cardStyle}
                  >
                    {inner}
                  </a>
                ) : (
                  <Link
                    key={route.title}
                    href={route.href}
                    className={cardClass}
                    style={cardStyle}
                  >
                    {inner}
                  </Link>
                );
              })}
            </div>

            <div
              className="pt-4 border-t flex flex-wrap items-center justify-between gap-3 text-xs"
              style={{
                borderColor: "var(--proto-border)",
                color: "var(--proto-muted)",
              }}
            >
              <span>
                Scientists exploring the Verifiable Longevity Council, AI labs
                testing LEVLBench, or brands piloting Proof of Longevity
                cohorts:
              </span>
              <a
                href="mailto:Kylen@LEVLHealth.com?subject=LEVL%20Protocol%20Collaboration"
                className="proto-mono font-semibold underline underline-offset-4"
                style={{ color: "var(--proto-accent)" }}
              >
                Kylen@LEVLHealth.com
              </a>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
