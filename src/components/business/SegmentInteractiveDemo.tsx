"use client";

import React, { useState } from "react";
import type { DemoKind } from "@/data/business/types";
import { WORLD_TOKENS, type VisualWorld } from "@/data/business/themes";
import {
  Check,
  AlertTriangle,
  Play,
  Copy,
  ArrowRight,
} from "lucide-react";

interface SegmentInteractiveDemoProps {
  kind: DemoKind;
  world?: VisualWorld;
}

/* ============================================================================
 * 1. CREATORS — CONTENT-TO-PROTOCOL COMPILER
 * ============================================================================ */
const CREATOR_SOURCES = [
  {
    id: "youtube",
    label: "YouTube Library (50 Videos)",
    sourceTitle: "“My Complete Daily Longevity & VO2max Blueprint” · 42m Video",
    rawExcerpt:
      "Get 10–15 minutes of outdoor sunlight within 30 minutes of waking, delay caffeine 90 minutes, do 45m Zone 2 cardio 3×/wk plus Norwegian 4×4 once weekly, take 5g creatine, and do 3m cold plunge at 50°F + 20m sauna.",
    compiledModalities: [
      {
        canonicalId: "morning_sunlight_circadian",
        name: "Morning Sunlight Anchoring",
        dose: "10–15m outdoor · NOAA solar elevation auto-dosed",
        applet: "Morning Sunlight Applet",
        pmid: "PMID 37738616",
        popScore: "8.8 / 10",
        personalLift: "+1.4 LEVL",
        functionalLift: "Sleep onset -11m · Morning alertness +18%",
      },
      {
        canonicalId: "zone_2_fatmax_cardio",
        name: "Zone 2 Mitochondrial Base",
        dose: "45m · 3×/wk · 132–145 BPM calibrated personal HR",
        applet: "Zone 2 HR Lock (Watch)",
        pmid: "PMID 37880373",
        popScore: "9.4 / 10",
        personalLift: "+2.3 LEVL",
        functionalLift: "Resting HR -3 bpm · Aerobic base",
      },
      {
        canonicalId: "cold_immersion_soberg_v2",
        name: "Cold Immersion (50°F Søberg)",
        dose: "3m/session · 11m/wk target · Shock-gate breath cues",
        applet: "Cold Plunge Timer (Watch)",
        pmid: "PMID 34652242",
        popScore: "8.1 / 10",
        personalLift: "+0.9 LEVL",
        functionalLift: "Autonomic resilience & mood lift",
      },
    ],
    clashCaught:
      "Pre-Flight Temporal Spacing detected a hypertrophy clash: automatically moved 50°F Cold Plunge 4+ hours away from strength sessions while pairing Finnish Sauna post-lift.",
  },
  {
    id: "podcast",
    label: "Podcast Episode (90m)",
    sourceTitle: "Ep. #118 · “Post-Meal Glucose Spikes, Sleep Architecture & Recovery”",
    rawExcerpt:
      "Walk 12 minutes right after lunch and dinner to blunt glucose excursion, finish dinner 3 hours before bed, add 5 minutes of cyclic sighing breathwork when stressed, and pair omega-3 + vitamin D with high-polyphenol EVOO.",
    compiledModalities: [
      {
        canonicalId: "postprandial_glut4_walk",
        name: "12-Min Postprandial GLUT4 Walk",
        dose: "12m brisk walk · 15m post-meal · 2×/day",
        applet: "Watch Auto-Walk Trigger",
        pmid: "PMID 35268055",
        popScore: "8.4 / 10",
        personalLift: "+1.9 LEVL",
        functionalLift: "Post-meal glucose peak -22 to -28 mg/dL",
      },
      {
        canonicalId: "cyclic_sighing_stanford",
        name: "Cyclic Sighing (Stanford RCT)",
        dose: "5m daily · Double nasal inhale + extended oral exhale",
        applet: "Cyclic Sighing Pacer",
        pmid: "PMID 36630953",
        popScore: "8.2 / 10",
        personalLift: "+1.1 LEVL",
        functionalLift: "Acute stress & respiratory rate drop",
      },
      {
        canonicalId: "evoo_fat_soluble_pairing",
        name: "EVOO + Omega-3 / D3 Pairing",
        dose: "15mL high-polyphenol EVOO w/ midday meal",
        applet: "Circadian Stack Reminder",
        pmid: "PMID 38384842",
        popScore: "8.6 / 10",
        personalLift: "+1.2 LEVL",
        functionalLift: "Polyphenol & fat-soluble bioavailability",
      },
    ],
    clashCaught:
      "Auto-anchored dinner cutoff 3 hours prior to wearable sleep onset and enforced 9-hour caffeine clearance guard.",
  },
  {
    id: "pdf",
    label: "Course / Protocol PDF",
    sourceTitle: "“12-Week Strength, Mobility & Sleep Optimization Guide.pdf”",
    rawExcerpt:
      "Strength train 3×/wk focusing on grip, hinge, and squat stability; take 5g creatine daily (10g on short-sleep days); hold a 14:10 eating window; use 4-7-8 breathing before bed.",
    compiledModalities: [
      {
        canonicalId: "centenarian_strength_block",
        name: "Centenarian Strength & Grip",
        dose: "45m · 3×/wk · Auto-adapts via 80/20 Shield on <6h sleep",
        applet: "Strength Set & Rest Watch App",
        pmid: "PMID 35030113",
        popScore: "9.6 / 10",
        personalLift: "+2.6 LEVL",
        functionalLift: "Lean mass, grip force & metabolic reserve",
      },
      {
        canonicalId: "creatine_adaptive_dose",
        name: "Creatine (Adaptive Rescue)",
        dose: "5g daily baseline → 10g auto-suggested on <6h sleep",
        applet: "1-Tap Morning Stack",
        pmid: "PMID 38418482",
        popScore: "8.7 / 10",
        personalLift: "+1.3 LEVL",
        functionalLift: "Cognitive resilience under sleep debt",
      },
      {
        canonicalId: "fasting_circadian_14_10",
        name: "Circadian 14:10 Eating Window",
        dose: "Auto-shortens to 12:12 on high-stress / luteal phases",
        applet: "Fasting Window Tracker",
        pmid: "PMID 37024597",
        popScore: "8.3 / 10",
        personalLift: "+1.0 LEVL",
        functionalLift: "Nocturnal resting HR & deep sleep support",
      },
    ],
    clashCaught:
      "80/20 Survival Shield rule attached: when member wearable logs <6h sleep or -12% HRV, heavy squats auto-swap to 15m mobility + 10g creatine.",
  },
];

function ContentToProtocolDemo({ world }: { world: VisualWorld }) {
  const tokens = WORLD_TOKENS[world];
  const [sourceId, setSourceId] = useState(CREATOR_SOURCES[0].id);
  const [published, setPublished] = useState(false);
  const source = CREATOR_SOURCES.find((s) => s.id === sourceId) || CREATOR_SOURCES[0];

  return (
    <div
      className="rounded-[20px] border overflow-hidden shadow-[0_12px_32px_rgba(14,22,19,0.05)]"
      style={{ borderColor: tokens.hairline, backgroundColor: tokens.surfaceBg }}
    >
      {/* Top Source Tabs */}
      <div
        className="flex flex-wrap items-center justify-between border-b px-6"
        style={{ borderColor: tokens.hairline }}
      >
        <div className="flex items-center gap-6 overflow-x-auto">
          {CREATOR_SOURCES.map((src) => {
            const active = src.id === sourceId;
            return (
              <button
                key={src.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setSourceId(src.id);
                  setPublished(false);
                }}
                className="py-4 text-xs sm:text-sm font-medium whitespace-nowrap cursor-pointer relative transition-colors"
                style={{ color: active ? tokens.fg : tokens.muted }}
              >
                {src.label}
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
        <span
          className="hidden sm:inline text-[10.5px] font-mono uppercase tracking-[0.14em]"
          style={{ color: tokens.accent }}
        >
          Content → Executable App
        </span>
      </div>

      {/* Step 01 Raw Input */}
      <div
        className="px-6 sm:px-8 py-5 border-b space-y-2"
        style={{ borderColor: tokens.hairline, backgroundColor: tokens.subtleBg }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-wider">
          <span style={{ color: tokens.accent }}>01 · Authorized Creator Source</span>
          <span style={{ color: tokens.muted }}>{source.sourceTitle}</span>
        </div>
        <p className="text-sm italic leading-relaxed" style={{ color: tokens.body }}>
          &ldquo;{source.rawExcerpt}&rdquo;
        </p>
      </div>

      {/* Step 02 Compiled Hairline Grid */}
      <div
        className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x border-b"
        style={{ borderColor: tokens.hairline }}
      >
        {source.compiledModalities.map((m) => (
          <div
            key={m.canonicalId}
            className="p-6 flex flex-col justify-between space-y-4"
            style={{ borderColor: tokens.hairline }}
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 text-[10.5px] font-mono">
                <span style={{ color: tokens.accent }}>{m.canonicalId}</span>
                <span style={{ color: tokens.muted }}>{m.pmid}</span>
              </div>
              <h4 className="text-base font-semibold" style={{ color: tokens.fg }}>
                {m.name}
              </h4>
              <p className="text-xs leading-relaxed" style={{ color: tokens.muted }}>
                {m.dose}
              </p>
            </div>

            <div
              className="pt-4 border-t space-y-1.5 text-xs"
              style={{ borderColor: tokens.hairline }}
            >
              <div className="flex items-center justify-between font-mono">
                <span style={{ color: tokens.muted }}>Pop / Personal:</span>
                <span style={{ color: tokens.accent }} className="font-semibold">
                  {m.popScore} · {m.personalLift}
                </span>
              </div>
              <div style={{ color: tokens.body }}>{m.functionalLift}</div>
              <div
                className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider pt-1"
                style={{ color: tokens.fg }}
              >
                <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                <span>{m.applet}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Step 03 Safety Guard & Approve */}
      <div className="px-6 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <AlertTriangle
            className="w-4 h-4 shrink-0 mt-0.5"
            style={{ color: tokens.accent }}
            aria-hidden="true"
          />
          <p className="text-xs sm:text-sm leading-relaxed" style={{ color: tokens.body }}>
            <strong style={{ color: tokens.fg }}>Pre-Flight Safety &amp; Spacing Audit:</strong>{" "}
            {source.clashCaught}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setPublished((p) => !p)}
          className="px-5 py-2.5 text-xs font-semibold tracking-wide shrink-0 cursor-pointer inline-flex items-center gap-2 transition-opacity hover:opacity-85"
          style={{
            backgroundColor: published ? tokens.accent : tokens.primaryBtnBg,
            color: published
              ? world === "obsidian"
                ? "#05070B"
                : "#FFFFFF"
              : tokens.primaryBtnFg,
          }}
        >
          {published ? (
            <>
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Draft Compiled to Preview</span>
            </>
          ) : (
            <span>Approve &amp; Compile Draft App</span>
          )}
        </button>
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. MEDSPAS — MULTI-TIER MEMBERSHIP ARCHITECTURE
 * ============================================================================ */
function MedspaTiersDemo({ world }: { world: VisualWorld }) {
  const tokens = WORLD_TOKENS[world];
  const [selectedTier, setSelectedTier] = useState<"foundation" | "cellular" | "executive">("cellular");

  const tiers = {
    foundation: {
      name: "Tier 01 · Vitality & Glow Foundation",
      price: "$149 / mo",
      inClinic: [
        "10% preferred member pricing on aesthetics & facials",
        "Annual functional vitality & skin-health baseline",
      ],
      dailyApp: [
        "Branded daily sleep, circadian light & hydration rituals",
        "Wearable BioSync (Apple Watch, Oura, WHOOP)",
        "660nm home red-light & breathwork Applets",
      ],
      diagnostics: "Client bloodwork PDF upload with longitudinal charts",
      rebooking: "Automated 90-day aesthetic maintenance reminders",
    },
    cellular: {
      name: "Tier 02 · Cellular Optimization Membership",
      price: "$299 / mo",
      inClinic: [
        "1 monthly IV therapy, red-light lounge, or recovery session",
        "15% member pricing on aesthetic procedures",
        "Lean-mass & protein preservation protocols for GLP-1 clients",
      ],
      dailyApp: [
        "Full personalized longevity stack + 80/20 Survival Shield",
        "Timed retail supplement & skincare refill orchestration",
        "Branded AI Coach grounded strictly in clinic-approved content",
      ],
      diagnostics: "Quarterly blood panel trends + automated re-draw cadence",
      rebooking: "Direct in-app Zenoti / Mindbody 1-tap booking links",
    },
    executive: {
      name: "Tier 03 · Executive Aesthetics & Longevity",
      price: "$599 / mo",
      inClinic: [
        "2 monthly recovery, IV, or cellular sanctuary visits",
        "Quarterly provider longevity review & VIP aesthetic bank",
      ],
      dailyApp: [
        "Complete multi-modality Applet library + watch telemetry",
        "Care-team adherence & recovery dashboards",
        "Curated at-home stack with automatic refill coordination",
      ],
      diagnostics:
        "Comprehensive quarterly bloodwork + prospective at-home methylation kit workflow (TruDiagnostic / Muhdo under exploration)",
      rebooking: "Concierge quarterly diagnostic & aesthetic scheduling",
    },
  };
  const current = tiers[selectedTier];

  return (
    <div
      className="rounded-[20px] border overflow-hidden shadow-[0_12px_32px_rgba(14,22,19,0.05)]"
      style={{ borderColor: tokens.hairline, backgroundColor: tokens.surfaceBg }}
    >
      <div
        className="flex flex-wrap items-center gap-6 px-6 border-b overflow-x-auto"
        style={{ borderColor: tokens.hairline }}
      >
        {(
          [
            { id: "foundation", label: "Foundation · $149/mo" },
            { id: "cellular", label: "Cellular+ · $299/mo" },
            { id: "executive", label: "Executive · $599/mo" },
          ] as const
        ).map((t) => {
          const active = selectedTier === t.id;
          return (
            <button
              key={t.id}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedTier(t.id)}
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

      <div
        className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x"
        style={{ borderColor: tokens.hairline }}
      >
        <div className="p-6 sm:p-8 space-y-4" style={{ borderColor: tokens.hairline }}>
          <div className="text-[11px] font-mono uppercase tracking-[0.14em]" style={{ color: tokens.accent }}>
            In-Clinic Services Linked
          </div>
          <div>
            <h4 className={`text-xl ${tokens.displayFontClass}`} style={{ color: tokens.fg }}>
              {current.name}
            </h4>
            <div className="text-2xl font-mono font-semibold mt-1" style={{ color: tokens.accent }}>
              {current.price}
            </div>
          </div>
          <ul className="space-y-2.5 text-sm" style={{ color: tokens.body }}>
            {current.inClinic.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 shrink-0 mt-0.5" style={{ color: tokens.accent }} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-6 sm:p-8 space-y-4" style={{ borderColor: tokens.hairline }}>
          <div className="text-[11px] font-mono uppercase tracking-[0.14em]" style={{ color: tokens.muted }}>
            Daily At-Home Branded App
          </div>
          <ul className="space-y-3 text-sm" style={{ color: tokens.body }}>
            {current.dailyApp.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 shrink-0 mt-0.5" style={{ color: tokens.fg }} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-6 sm:p-8 space-y-6" style={{ borderColor: tokens.hairline }}>
          <div className="space-y-1.5">
            <div className="text-[11px] font-mono uppercase tracking-[0.14em]" style={{ color: tokens.muted }}>
              Diagnostics &amp; Biomarkers
            </div>
            <p className="text-sm leading-relaxed" style={{ color: tokens.body }}>
              {current.diagnostics}
            </p>
          </div>
          <div className="pt-5 border-t space-y-1.5" style={{ borderColor: tokens.hairline }}>
            <div className="text-[11px] font-mono uppercase tracking-[0.14em]" style={{ color: tokens.muted }}>
              Between-Visit Rebooking
            </div>
            <p className="text-sm leading-relaxed" style={{ color: tokens.body }}>
              {current.rebooking}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 3. GYMS — FUNCTIONAL AGE & LONGEVITY BENCHMARK CONSOLE
 * ============================================================================ */
function GymFunctionalAgeDemo({ world }: { world: VisualWorld }) {
  const tokens = WORLD_TOKENS[world];
  const [pillar, setPillar] = useState<"strength" | "cardio" | "recovery">("strength");

  const pillars = {
    strength: {
      title: "Strength & Neuromuscular Age",
      score: "30 yrs",
      delta: "-8 yrs vs. chronological 38",
      benchmarks: [
        { name: "Dominant Grip Strength", value: "54.2 kg", note: "Top 10% age/sex percentile (Jamar / Digital)" },
        { name: "Two-Hand Dead Hang", value: "108 sec", note: "Shoulder stability & endurance benchmark" },
        { name: "5× Chair Stand Power", value: "6.4 sec", note: "Lower-body functional longevity anchor" },
      ],
      action: "Auto-blocks post-lift 50°F cold plunges for 4h to protect hypertrophy while pairing post-lift sauna.",
    },
    cardio: {
      title: "Cardiovascular VO2max Age",
      score: "32 yrs",
      delta: "VO2max 51.4 mL/kg/min · Top 5%",
      benchmarks: [
        { name: "Weekly Zone 2 Volume", value: "165 / 180m", note: "Apple Watch & BLE HR Lock Applet" },
        { name: "Norwegian 4×4 Peak HR", value: "178 BPM", note: "Auto-deferred if overnight HRV drops -12%" },
        { name: "1-Min Heart Rate Recovery", value: "-34 BPM", note: "Strong autonomic vagal rebound" },
      ],
      action: "Members launch your branded Zone 2 & 4×4 Applets right on the gym treadmill, bike, or rower.",
    },
    recovery: {
      title: "23-Hour Sleep & Recovery Index",
      score: "89 / 95",
      delta: "Sleep Regularity Index 88%",
      benchmarks: [
        { name: "Nocturnal HRV (RMSSD)", value: "76 ms", note: "Strictly segregated from Apple Watch SDNN" },
        { name: "Post-Lift Sauna Exposure", value: "60m / wk", note: "180°F Finnish sauna sequenced post-lift" },
        { name: "Quarterly Club Re-Test", value: "In 18 days", note: "Auto-prompts member benchmark booking" },
      ],
      action: "Connects the 1 hour inside your club to the 23 hours outside—making renewal obvious.",
    },
  };
  const active = pillars[pillar];

  return (
    <div
      className="rounded-[20px] border overflow-hidden shadow-[0_12px_32px_rgba(14,22,19,0.05)]"
      style={{ borderColor: tokens.hairline, backgroundColor: tokens.surfaceBg }}
    >
      <div
        className="flex items-center gap-6 px-6 border-b overflow-x-auto"
        style={{ borderColor: tokens.hairline }}
      >
        {(
          [
            { id: "strength", label: "Strength Age" },
            { id: "cardio", label: "Cardio / VO2max Age" },
            { id: "recovery", label: "23-Hour Recovery" },
          ] as const
        ).map((tab) => {
          const isCurrent = pillar === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={isCurrent}
              onClick={() => setPillar(tab.id)}
              className="py-4 text-xs sm:text-sm font-medium whitespace-nowrap cursor-pointer relative"
              style={{ color: isCurrent ? tokens.fg : tokens.muted }}
            >
              {tab.label}
              {isCurrent && (
                <span
                  className="absolute inset-x-0 bottom-0 h-[2px]"
                  style={{ backgroundColor: tokens.accent }}
                />
              )}
            </button>
          );
        })}
      </div>

      <div
        className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x"
        style={{ borderColor: tokens.hairline }}
      >
        <div
          className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between space-y-4"
          style={{ borderColor: tokens.hairline, backgroundColor: tokens.subtleBg }}
        >
          <div>
            <div className="text-[11px] font-mono uppercase tracking-[0.14em]" style={{ color: tokens.accent }}>
              {active.title}
            </div>
            <div className="text-4xl font-semibold tabular-nums mt-2" style={{ color: tokens.fg }}>
              {active.score}
            </div>
            <div className="text-xs font-mono mt-1" style={{ color: tokens.accent }}>
              {active.delta}
            </div>
          </div>
          <p className="text-xs leading-relaxed pt-4 border-t" style={{ borderColor: tokens.hairline, color: tokens.body }}>
            {active.action}
          </p>
        </div>

        <div
          className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x"
          style={{ borderColor: tokens.hairline }}
        >
          {active.benchmarks.map((b) => (
            <div key={b.name} className="p-6 flex flex-col justify-between space-y-3" style={{ borderColor: tokens.hairline }}>
              <div className="text-[11px] font-mono uppercase tracking-wider" style={{ color: tokens.muted }}>
                {b.name}
              </div>
              <div className="text-2xl font-semibold tabular-nums" style={{ color: tokens.fg }}>
                {b.value}
              </div>
              <div className="text-xs leading-relaxed" style={{ color: tokens.muted }}>
                {b.note}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 4. COACHES — ROSTER & 1-TO-MANY AUTOMATED TRIAGE
 * ============================================================================ */
const COACH_CLIENTS = [
  {
    id: "jordan",
    name: "Jordan K.",
    tier: "Hybrid · $299/mo",
    status: "80/20 Shield Triggered",
    signals: "Sleep 5h 42m · HRV RMSSD -14% · High Lower-Body Strain",
    autoAction:
      "LEVL automatically pivoted Heavy Back Squats → 12m Coach Mobility Flow + boosted Creatine 5g → 10g.",
    coachTimeSaved: "0 manual texts needed · Streak 100% protected",
  },
  {
    id: "elena",
    name: "Elena R.",
    tier: "Digital · $59/mo",
    status: "Peak Surge Ready",
    signals: "Sleep 8h 10m · HRV +9% · RHR 49 BPM",
    autoAction:
      "Green-lit Norwegian 4×4 VO2max HIIT Watch Applet + post-session Finnish Sauna 20m.",
    coachTimeSaved: "Automated progression · 96% 28-day adherence",
  },
  {
    id: "priya",
    name: "Priya M.",
    tier: "Hybrid · $299/mo",
    status: "Infradian Adapted",
    signals: "Late Luteal Phase · Basal Temp +0.7°F · Normal Luteal HRV Dip",
    autoAction:
      "Infradian Engine prevented false overtraining alert; shifted HIIT → Zone 2 and fasting 16:8 → 12:12.",
    coachTimeSaved: "Female-physiology accurate automatically",
  },
  {
    id: "david",
    name: "David T.",
    tier: "Digital · $59/mo",
    status: "Travel Mode Active",
    signals: "Timezone +3h · Hotel gym only",
    autoAction:
      "Compressed 114m routine → 22m travel anchors (sunlight, 60s cold rinse, 15m hotel mobility, 4-7-8 breath).",
    coachTimeSaved: "Retains member during travel weeks",
  },
];

function CoachScalingDemo({ world }: { world: VisualWorld }) {
  const tokens = WORLD_TOKENS[world];
  const [clientId, setClientId] = useState(COACH_CLIENTS[0].id);
  const client = COACH_CLIENTS.find((c) => c.id === clientId) || COACH_CLIENTS[0];

  return (
    <div
      className="rounded-[20px] border overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x shadow-[0_12px_32px_rgba(14,22,19,0.05)]"
      style={{ borderColor: tokens.hairline, backgroundColor: tokens.surfaceBg }}
    >
      <div className="lg:col-span-5 divide-y" style={{ borderColor: tokens.hairline }}>
        <div
          className="px-6 py-3.5 text-[11px] font-mono uppercase tracking-[0.14em]"
          style={{ color: tokens.muted, backgroundColor: tokens.subtleBg }}
        >
          Active Roster Sample (112 Clients)
        </div>
        {COACH_CLIENTS.map((c) => {
          const active = c.id === clientId;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={active}
              onClick={() => setClientId(c.id)}
              className="w-full text-left px-6 py-4 flex items-center justify-between gap-3 cursor-pointer transition-colors"
              style={{
                borderColor: tokens.hairline,
                backgroundColor: active ? tokens.subtleBg : "transparent",
              }}
            >
              <div>
                <div className="text-sm font-semibold" style={{ color: tokens.fg }}>
                  {c.name}
                </div>
                <div className="text-xs font-mono" style={{ color: tokens.muted }}>
                  {c.tier}
                </div>
              </div>
              <span
                className="text-[10.5px] font-mono"
                style={{ color: active ? tokens.accent : tokens.muted }}
              >
                {c.status}
              </span>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5" style={{ borderColor: tokens.hairline }}>
        <div className="space-y-4">
          <div className="flex items-baseline justify-between gap-3">
            <h4 className={`text-2xl ${tokens.displayFontClass}`} style={{ color: tokens.fg }}>
              {client.name}
            </h4>
            <span className="text-xs font-mono" style={{ color: tokens.accent }}>
              {client.status}
            </span>
          </div>

          <div
            className="border-l-2 pl-4 py-2 text-xs font-mono"
            style={{ borderColor: tokens.accent, backgroundColor: tokens.subtleBg, color: tokens.body }}
          >
            {client.signals}
          </div>

          <div className="space-y-1.5">
            <div className="text-[11px] font-mono uppercase tracking-[0.14em]" style={{ color: tokens.muted }}>
              Autonomous LEVL Protocol Adjustment
            </div>
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: tokens.body }}>
              {client.autoAction}
            </p>
          </div>
        </div>

        <div
          className="pt-4 border-t text-xs font-mono flex items-center gap-2"
          style={{ borderColor: tokens.hairline, color: tokens.accent }}
        >
          <Check className="w-4 h-4" aria-hidden="true" />
          <span>{client.coachTimeSaved}</span>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 5. CLINICS — AURELIA LONGEVITY CLINIC CONSOLE
 * ============================================================================ */
function ClinicAureliaDemo({ world }: { world: VisualWorld }) {
  const tokens = WORLD_TOKENS[world];
  const [view, setView] = useState<"patient" | "clinician" | "permissions">("patient");

  return (
    <div
      className="rounded-[20px] border overflow-hidden shadow-[0_12px_32px_rgba(14,22,19,0.05)]"
      style={{ borderColor: tokens.hairline, backgroundColor: tokens.surfaceBg }}
    >
      <div
        className="flex flex-wrap items-center justify-between px-6 border-b"
        style={{ borderColor: tokens.hairline }}
      >
        <div className="flex items-center gap-6 overflow-x-auto">
          {(
            [
              { id: "patient", label: "01 · Patient Daily Ritual (8,700 hrs)" },
              { id: "clinician", label: "02 · Physician V0–V4 Brief (90d Visit)" },
              { id: "permissions", label: "03 · Wellness vs. Clinical Permissions" },
            ] as const
          ).map((t) => {
            const active = view === t.id;
            return (
              <button
                key={t.id}
                type="button"
                aria-pressed={active}
                onClick={() => setView(t.id)}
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
        <span className="hidden md:inline text-[10.5px] font-mono uppercase tracking-[0.14em]" style={{ color: tokens.muted }}>
          Aurelia Concept · Whitepaper Plate 4
        </span>
      </div>

      {view === "patient" && (
        <div
          className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x"
          style={{ borderColor: tokens.hairline }}
        >
          <div className="lg:col-span-6 p-6 sm:p-8 space-y-5" style={{ borderColor: tokens.hairline }}>
            <div className="text-[11px] font-mono uppercase tracking-[0.14em]" style={{ color: tokens.accent }}>
              Aurelia Longevity Clinic · Physician Care Plan
            </div>
            <h4 className="text-3xl font-serif font-medium" style={{ color: tokens.fg }}>
              Good morning, Claire.
            </h4>
            <p className="text-sm leading-relaxed" style={{ color: tokens.body }}>
              <strong>Dr. Sarah Chen, MD:</strong> Sleep regularity rose to 89% this week. Stay steady on morning sunlight anchoring and evening magnesium; re-draw ApoB in 28 days.
            </p>
            <div
              className="grid grid-cols-3 border-t border-b divide-x"
              style={{ borderColor: tokens.hairline }}
            >
              {[
                { k: "LEVL Pace", v: "0.84×", s: "-0.07× / 90d" },
                { k: "ApoB (LOINC)", v: "62", s: "mg/dL · Optimal" },
                { k: "hs-CRP", v: "0.4", s: "mg/L · Calm" },
              ].map((m) => (
                <div key={m.k} className="p-3.5" style={{ borderColor: tokens.hairline }}>
                  <div className="text-[10px] font-mono uppercase" style={{ color: tokens.muted }}>
                    {m.k}
                  </div>
                  <div className="text-xl font-serif font-medium mt-0.5" style={{ color: tokens.fg }}>
                    {m.v}
                  </div>
                  <div className="text-[10px] font-mono" style={{ color: tokens.accent }}>
                    {m.s}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-8 space-y-4" style={{ borderColor: tokens.hairline }}>
            <div
              className="p-4 border-l-2 space-y-1"
              style={{ borderColor: tokens.accent, backgroundColor: tokens.subtleBg }}
            >
              <div className="flex items-center justify-between text-[10.5px] font-mono uppercase" style={{ color: tokens.accent }}>
                <span>Embedded LEVL Applet</span>
                <span>NOAA Lux Auto-Sync</span>
              </div>
              <div className="text-sm font-semibold" style={{ color: tokens.fg }}>
                Morning Sunlight Anchoring · 10:00
              </div>
              <div className="text-xs" style={{ color: tokens.muted }}>
                Clear sky · 14° elevation · Emits V3 verified BioTrace on completion.
              </div>
            </div>

            <div className="divide-y border-y" style={{ borderColor: tokens.hairline }}>
              {[
                { t: "08:30 AM", name: "Omega-3 EPA/DHA 2,000mg w/ breakfast", tag: "V2 Verified" },
                { t: "12:30 PM", name: "Zone 2 Brisk Walk · 35m @ 124–136 BPM", tag: "V3 Watch" },
                { t: "09:10 PM", name: "Evening Sleep & Cellular Protocol · 45m pre-bed", tag: "Scheduled" },
              ].map((row) => (
                <div
                  key={row.name}
                  className="py-3 flex items-center justify-between gap-2 text-xs"
                  style={{ borderColor: tokens.hairline }}
                >
                  <span style={{ color: tokens.body }}>
                    <strong className="font-mono mr-2" style={{ color: tokens.muted }}>
                      {row.t}
                    </strong>
                    {row.name}
                  </span>
                  <span className="font-mono shrink-0" style={{ color: tokens.accent }}>
                    {row.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {view === "clinician" && (
        <div
          className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x"
          style={{ borderColor: tokens.hairline }}
        >
          {[
            {
              kicker: "Intention-to-Treat (V0–V1)",
              stat: "4 Core Modalities",
              body: "Morning sunlight, 150m/wk Zone 2, EPA/DHA 2g, and >85% sleep regularity prescribed at Day 0.",
            },
            {
              kicker: "Per-Protocol Verified (V2–V4)",
              stat: "88% Corroborated",
              body: "74 of 84 clean days corroborated via Watch HR, NOAA lux window, and timestamped logs. 6 travel/illness days masked automatically.",
            },
            {
              kicker: "90-Day LOINC Provenance",
              stat: "ApoB 78 → 62",
              body: "Raw L0 assay metadata preserved (12h fasting, 07:45 draw, Labcorp). Zero CTCAE-lite adverse events flagged.",
            },
          ].map((col) => (
            <div key={col.kicker} className="p-6 sm:p-8 space-y-2" style={{ borderColor: tokens.hairline }}>
              <div className="text-[11px] font-mono uppercase tracking-[0.14em]" style={{ color: tokens.accent }}>
                {col.kicker}
              </div>
              <div className="text-2xl font-serif font-medium" style={{ color: tokens.fg }}>
                {col.stat}
              </div>
              <p className="text-sm leading-relaxed" style={{ color: tokens.muted }}>
                {col.body}
              </p>
            </div>
          ))}
        </div>
      )}

      {view === "permissions" && (
        <div
          className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x"
          style={{ borderColor: tokens.hairline }}
        >
          {[
            {
              tier: "Tier 1 · General Wellness",
              owner: "Self-Guided Branded App",
              body: "Sleep hygiene, morning light, Zone 2 cardio, breathwork, hydration, and educational content.",
            },
            {
              tier: "Tier 2 · Advanced Wellness",
              owner: "Screened + Pre-Flight Safety Guards",
              body: "50°F cold immersion, high-heat sauna, extended fasting, and coordinated multi-compound stacks.",
            },
            {
              tier: "Tier 3 · Clinical Functionality",
              owner: "Independently Licensed Clinicians (BAA Roadmap)",
              body: "Diagnostic ordering, clinical interpretation, prescriptions, and covered-entity PHI workflows under formal BAAs.",
            },
          ].map((p) => (
            <div key={p.tier} className="p-6 sm:p-8 space-y-2" style={{ borderColor: tokens.hairline }}>
              <div className="text-[11px] font-mono uppercase tracking-[0.14em]" style={{ color: tokens.accent }}>
                {p.tier}
              </div>
              <div className="text-sm font-semibold" style={{ color: tokens.fg }}>
                {p.owner}
              </div>
              <p className="text-sm leading-relaxed" style={{ color: tokens.muted }}>
                {p.body}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * 6. RECOVERY STUDIOS — FACILITY → WEARABLE → OUTCOME VERIFICATION
 * ============================================================================ */
const RECOVERY_STEPS = [
  {
    step: 1,
    code: "01 · V4 FACILITY RECORD",
    title: "Studio Bay Exposure Check-In",
    metric: "Tub #2 · 50.2°F × 3m 00s + Sauna 185°F × 20m",
    detail:
      "Member taps an NFC studio bay tag or opens your branded Applet. Verified water/air temperatures and session timestamps record automatically.",
  },
  {
    step: 2,
    code: "02 · V3–V4 SENSOR LOCK",
    title: "Live Wearable Physiological Corroboration",
    metric: "Peak Sauna HR 138 BPM · Cold Shock Gate Cleared",
    detail:
      "Apple Watch / Wear OS / BLE heart rate confirms thermal load while Pre-Flight Spacing automatically blocks cold immersion within 4h of heavy lifting.",
  },
  {
    step: 3,
    code: "03 · CONFOUNDER-MASKED",
    title: "T+1 Sleep & Autonomic HRV Response",
    metric: "Deep Sleep +19% (1h 48m) · HRV RMSSD +9 ms",
    detail:
      "BioSync links the session to tonight's sleep and HRV—automatically masking alcohol, wrist-temperature fever spikes, or <4h nights.",
  },
  {
    step: 4,
    code: "04 · LONGITUDINAL RETENTION",
    title: "Compounding Personal Thermal ROI",
    metric: "11m Cold + 58m Sauna / wk · Resting HR -4 BPM",
    detail:
      "Members see unmistakable personal proof inside your branded app—turning occasional drop-in passes into habitual multi-year memberships.",
  },
];

function RecoveryVerificationDemo({ world }: { world: VisualWorld }) {
  const tokens = WORLD_TOKENS[world];
  const [activeStep, setActiveStep] = useState(1);
  const current = RECOVERY_STEPS.find((s) => s.step === activeStep) || RECOVERY_STEPS[0];

  return (
    <div
      className="rounded-[20px] border overflow-hidden shadow-[0_12px_32px_rgba(14,22,19,0.05)]"
      style={{ borderColor: tokens.hairline, backgroundColor: tokens.surfaceBg }}
    >
      <div
        className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x border-b"
        style={{ borderColor: tokens.hairline }}
      >
        {RECOVERY_STEPS.map((s) => {
          const active = s.step === activeStep;
          return (
            <button
              key={s.step}
              type="button"
              aria-pressed={active}
              onClick={() => setActiveStep(s.step)}
              className="p-5 text-left cursor-pointer transition-colors"
              style={{
                borderColor: tokens.hairline,
                backgroundColor: active ? tokens.subtleBg : "transparent",
              }}
            >
              <div
                className="text-[10.5px] font-mono uppercase tracking-wider"
                style={{ color: active ? tokens.accent : tokens.muted }}
              >
                {s.code}
              </div>
              <div className="text-sm font-semibold mt-1" style={{ color: tokens.fg }}>
                {s.title}
              </div>
            </button>
          );
        })}
      </div>

      <div className="p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="text-[11px] font-mono uppercase tracking-[0.14em]" style={{ color: tokens.accent }}>
            {current.code}
          </div>
          <h4 className={`text-2xl ${tokens.displayFontClass}`} style={{ color: tokens.fg }}>
            {current.title}
          </h4>
          <div className="text-sm font-mono font-semibold" style={{ color: tokens.accent }}>
            {current.metric}
          </div>
          <p className="text-sm leading-relaxed" style={{ color: tokens.body }}>
            {current.detail}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setActiveStep((prev) => (prev % 4) + 1)}
          className="px-5 py-2.5 text-xs font-semibold tracking-wide inline-flex items-center gap-2 self-start md:self-center shrink-0 cursor-pointer"
          style={{
            backgroundColor: tokens.primaryBtnBg,
            color: tokens.primaryBtnFg,
          }}
        >
          <span>Next Stage</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

/* ============================================================================
 * 7. SPAS — 3-PHASE PRE-ARRIVAL / RETREAT / POST-STAY CONTINUITY
 * ============================================================================ */
function SpaContinuityDemo({ world }: { world: VisualWorld }) {
  const tokens = WORLD_TOKENS[world];
  const [phase, setPhase] = useState<"pre" | "stay" | "home">("home");
  const phases = {
    pre: {
      title: "14 Days Pre-Arrival · Circadian & Travel Calibration",
      highlights: [
        "Syncs guest wearable baseline (sleep regularity, resting HR, HRV) prior to arrival",
        "Delivers tailored jet-lag light timing & hydration prep aligned to flight itinerary",
        "Informs spa & concierge teams of guest wellness goals before check-in",
      ],
    },
    stay: {
      title: "On-Property Immersion · Sanctuary Companion",
      highlights: [
        "Guides thermal circuits, morning walks, breathwork, and movement calmly",
        "Logs treatments and vitality benchmarks into the guest's private branded vault",
        "Zero noisy notifications—editorial stillness matching five-star hospitality",
      ],
    },
    home: {
      title: "Day 1–365 Post-Stay · 'Retreat at Home' Membership",
      highlights: [
        "Compresses retreat rituals into realistic 20-minute workday anchors via 80/20 Shield",
        "Converts 5-day stay guests into $99–$199/mo recurring wellness subscribers",
        "Quarterly vitality reviews trigger personalized invitations for seasonal return stays",
      ],
    },
  };
  const current = phases[phase];

  return (
    <div
      className="rounded-[20px] border overflow-hidden shadow-[0_12px_32px_rgba(14,22,19,0.05)]"
      style={{ borderColor: tokens.hairline, backgroundColor: tokens.surfaceBg }}
    >
      <div
        className="flex items-center gap-6 px-6 border-b overflow-x-auto"
        style={{ borderColor: tokens.hairline }}
      >
        {(
          [
            { id: "pre", label: "01 · Pre-Arrival (14d)" },
            { id: "stay", label: "02 · On-Property Retreat" },
            { id: "home", label: "03 · Post-Stay Membership" },
          ] as const
        ).map((p) => {
          const active = phase === p.id;
          return (
            <button
              key={p.id}
              type="button"
              aria-pressed={active}
              onClick={() => setPhase(p.id)}
              className="py-4 text-xs sm:text-sm font-medium whitespace-nowrap cursor-pointer relative"
              style={{ color: active ? tokens.fg : tokens.muted }}
            >
              {p.label}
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

      <div className="p-6 sm:p-8 space-y-4">
        <h4 className={`text-2xl ${tokens.displayFontClass}`} style={{ color: tokens.fg }}>
          {current.title}
        </h4>
        <ul className="space-y-3 text-sm" style={{ color: tokens.body }}>
          {current.highlights.map((h) => (
            <li key={h} className="flex items-start gap-3">
              <Check className="w-4 h-4 shrink-0 mt-0.5" style={{ color: tokens.accent }} aria-hidden="true" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ============================================================================
 * 8. NUTRITION — POST-MEAL CGM & CIRCADIAN TIMING SIMULATOR
 * ============================================================================ */
function NutritionCgmDemo({ world }: { world: VisualWorld }) {
  const tokens = WORLD_TOKENS[world];
  const [walkEnabled, setWalkEnabled] = useState(true);

  return (
    <div
      className="rounded-[20px] border overflow-hidden shadow-[0_12px_32px_rgba(14,22,19,0.05)]"
      style={{ borderColor: tokens.hairline, backgroundColor: tokens.surfaceBg }}
    >
      <div
        className="px-6 sm:px-8 py-5 border-b flex flex-wrap items-center justify-between gap-4"
        style={{ borderColor: tokens.hairline }}
      >
        <div>
          <div className="text-[11px] font-mono uppercase tracking-[0.14em]" style={{ color: tokens.accent }}>
            Live Dexcom CGM + 12-Min Postprandial Walk (PMID 35268055)
          </div>
          <h4 className={`text-xl mt-1 ${tokens.displayFontClass}`} style={{ color: tokens.fg }}>
            Post-Meal Glycemic Excursion Comparison
          </h4>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={walkEnabled}
          onClick={() => setWalkEnabled((w) => !w)}
          className="px-4 py-2 text-xs font-mono uppercase tracking-wider border cursor-pointer"
          style={{
            backgroundColor: walkEnabled ? tokens.primaryBtnBg : "transparent",
            color: walkEnabled ? tokens.primaryBtnFg : tokens.fg,
            borderColor: tokens.hairlineStrong,
          }}
        >
          {walkEnabled ? "12m Walk Applet: ON" : "12m Walk Applet: OFF"}
        </button>
      </div>

      <div
        className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x"
        style={{ borderColor: tokens.hairline }}
      >
        <div className="p-6 sm:p-8 space-y-1" style={{ borderColor: tokens.hairline }}>
          <div className="text-[11px] font-mono uppercase" style={{ color: tokens.muted }}>
            Peak Post-Meal Glucose
          </div>
          <div
            className="text-3xl font-serif font-medium tabular-nums"
            style={{ color: walkEnabled ? tokens.accent : tokens.fg }}
          >
            {walkEnabled ? "118 mg/dL" : "148 mg/dL"}
          </div>
          <div className="text-xs" style={{ color: tokens.muted }}>
            {walkEnabled ? "-24 to -30 mg/dL blunted spike" : "Unmitigated sedentary peak"}
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-1" style={{ borderColor: tokens.hairline }}>
          <div className="text-[11px] font-mono uppercase" style={{ color: tokens.muted }}>
            Afternoon Cognitive Clarity
          </div>
          <div className="text-3xl font-serif font-medium" style={{ color: tokens.fg }}>
            {walkEnabled ? "Steady" : "2:30 PM Dip"}
          </div>
          <div className="text-xs" style={{ color: tokens.muted }}>
            Non-insulin GLUT4 muscle glucose uptake
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-1" style={{ borderColor: tokens.hairline }}>
          <div className="text-[11px] font-mono uppercase" style={{ color: tokens.muted }}>
            Client Capture Friction
          </div>
          <div className="text-3xl font-serif font-medium tabular-nums" style={{ color: tokens.fg }}>
            0–5 sec
          </div>
          <div className="text-xs" style={{ color: tokens.muted }}>
            Omni-Log OCR/voice + passive CGM &amp; watch sync
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 9. SUPPLEMENT BRANDS — COMPANION & NEUTRALITY FIREWALL
 * ============================================================================ */
function BrandCompanionDemo({ world }: { world: VisualWorld }) {
  const tokens = WORLD_TOKENS[world];
  const [tab, setTab] = useState<"ritual" | "firewall">("ritual");

  return (
    <div
      className="rounded-[20px] border overflow-hidden shadow-[0_12px_32px_rgba(14,22,19,0.05)]"
      style={{ borderColor: tokens.hairline, backgroundColor: tokens.surfaceBg }}
    >
      <div
        className="flex items-center gap-6 px-6 border-b"
        style={{ borderColor: tokens.hairline }}
      >
        {(
          [
            { id: "ritual", label: "01 · Bottle QR → Circadian Daily Ritual" },
            { id: "firewall", label: "02 · Scientific Neutrality Firewall" },
          ] as const
        ).map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              aria-pressed={active}
              onClick={() => setTab(t.id)}
              className="py-4 text-xs sm:text-sm font-medium cursor-pointer relative"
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

      {tab === "ritual" ? (
        <div
          className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x"
          style={{ borderColor: tokens.hairline }}
        >
          {[
            {
              step: "01 · Bottle QR Scan",
              detail:
                "Customer scans lot-coded QR code; formulation auto-schedules into its optimal circadian window (AM fasted, midday lipid-paired, or 45m pre-bed).",
            },
            {
              step: "02 · Interaction & Synergy Check",
              detail:
                "Automatically resolves mineral absorption clashes and pairs synergistic habits (light, breathwork, meal cutoff) to maximize consistent benefit.",
            },
            {
              step: "03 · Adherence & Refill Sync",
              detail:
                "Compassionate non-punitive reminders plus honest within-person wearable trend summaries extend refill lifetime without spam.",
            },
          ].map((c) => (
            <div key={c.step} className="p-6 sm:p-8 space-y-2" style={{ borderColor: tokens.hairline }}>
              <div className="text-[11px] font-mono uppercase tracking-[0.14em]" style={{ color: tokens.accent }}>
                {c.step}
              </div>
              <p className="text-sm leading-relaxed" style={{ color: tokens.body }}>
                {c.detail}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-6 sm:p-8 space-y-3">
          <div className="text-[11px] font-mono uppercase tracking-[0.14em]" style={{ color: tokens.accent }}>
            Hard Governance Separation · Brand Experience vs. Scientific Verification
          </div>
          <p className="text-sm sm:text-base leading-relaxed max-w-3xl" style={{ color: tokens.body }}>
            Your white-label companion app exclusively highlights your brand, products, and customer experience. Independently, any formulation entering empirical Proof of Longevity studies is evaluated under identical Merkle-pre-registered, confounder-masked rules—including LEVL&apos;s own LIFESPAN+ formulations—publishing null or unfavorable findings transparently.
          </p>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * 10. DEVELOPERS — HEADLESS LEVL PROTOCOL & API SANDBOX
 * ============================================================================ */
const HEADLESS_SNIPPETS = {
  modality: {
    label: "CanonicalModality",
    endpoint: "GET /v1/modalities/cold_immersion_soberg_v2",
    code: `{
  "modality_id": "cold_immersion_soberg_v2",
  "version": "2.1.0",
  "dose_bounds": { "temp_f": [50, 55], "duration_min": [2, 3], "weekly_target_min": 11 },
  "circadian_slot": "morning_or_pre_training",
  "hallmarks": ["mitochondrial_biogenesis", "autonomic_resilience"],
  "safety_edges": {
    "synergy": ["finnish_sauna_180f"],
    "temporal_antagonism": [{ "modality": "resistance_hypertrophy", "min_spacing_hours": 4 }]
  },
  "permissions": {
    "intended_use": "advanced_wellness",
    "risk_tier": "moderate_screened",
    "restricted_populations": ["uncontrolled_hypertension", "pregnancy"]
  },
  "evidence_anchor": { "grade": "E5_RCT", "pmid": "34652242" }
}`,
  },
  biotrace: {
    label: "BioTrace v0.3 → PoL",
    endpoint: "POST /v1/biotraces (Lossless Outcome Roll-Up)",
    code: `{
  "biotrace_id": "bt_9f3c2a18",
  "record_provenance": "MEASURED",
  "deployment_mode": "managed_saas",
  "data_richness_tier": "tier_3b_expanded_blood_wearable",
  "exposure": {
    "canonical_modality_id": "zone_2_cardio",
    "levl_applet_id": "levl.applet.zone2_cardio@2.1",
    "verification_level": "V3",
    "corroborating_signals": ["watchos_live_hr_ble", "gps_cadence"],
    "adherence_ratio": 0.92
  },
  "confounder_mask": {
    "alcohol_logged": false,
    "wrist_temp_spike_gt_05c": false,
    "hrv_metric_family": "rmssd",
    "adverse_event_ctcae_grade": 0
  },
  "observations_lossless": [{
    "l0_leaf_assay": "sphygmocor_cfpwv_supine",
    "l0_raw_value": 5.65, "unit": "m/s",
    "l1_calibrated_endpoint": "central_arterial_elasticity_z",
    "l2_domain": "vascular_endothelial_health"
  }],
  "consent_permissions": {
    "service_delivery": true,
    "model_training": false,
    "independent_validation": false
  }
}`,
  },
  spacing: {
    label: "Pre-Flight Spacing API",
    endpoint: "POST /v1/engines/preflight-spacing",
    code: `// Input: Proposed daily schedule
{
  "user_state": { "sleep_hours": 5.7, "hrv_rmssd_delta_pct": -14, "cycle_phase": "follicular" },
  "proposed_stack": [
    { "modality_id": "centenarian_strength", "time": "08:00" },
    { "modality_id": "cold_immersion_soberg_v2", "time": "09:00" }
  ]
}

// Response: Deterministic Guard + 80/20 Bandwidth Adaptation
{
  "bandwidth_mode": "survival_80_20",
  "clashes_detected": [{
    "type": "temporal_antagonism",
    "rule": "Post-lift cold immersion blunts mTORC1 hypertrophy signaling",
    "auto_resolution": "Move cold immersion to 13:00+ or rest day"
  }],
  "recommended_swap": {
    "replace": "centenarian_strength",
    "with": "restorative_mobility_15m",
    "add_rescue": "creatine_monohydrate_10g"
  }
}`,
  },
};

function HeadlessSandboxDemo({ world }: { world: VisualWorld }) {
  const tokens = WORLD_TOKENS[world];
  const [tab, setTab] = useState<keyof typeof HEADLESS_SNIPPETS>("modality");
  const [copied, setCopied] = useState(false);
  const current = HEADLESS_SNIPPETS[tab];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(current.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <div
      className="rounded-[20px] border overflow-hidden shadow-[0_12px_32px_rgba(14,22,19,0.05)]"
      style={{ borderColor: tokens.hairline, backgroundColor: "#05070B", color: "#FFFFFF" }}
    >
      <div
        className="flex flex-wrap items-center justify-between gap-3 px-6 border-b"
        style={{ borderColor: "rgba(255,255,255,0.11)" }}
      >
        <div className="flex items-center gap-6 overflow-x-auto">
          {(Object.keys(HEADLESS_SNIPPETS) as Array<keyof typeof HEADLESS_SNIPPETS>).map(
            (key) => {
              const active = tab === key;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setTab(key)}
                  className="py-4 text-xs font-mono whitespace-nowrap cursor-pointer relative"
                  style={{ color: active ? "#FFFFFF" : "#8B95A5" }}
                >
                  {HEADLESS_SNIPPETS[key].label}
                  {active && (
                    <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#10B981]" />
                  )}
                </button>
              );
            }
          )}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-slate-300 hover:text-white cursor-pointer py-2"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Copy JSON</span>
            </>
          )}
        </button>
      </div>

      <div
        className="px-6 py-2.5 border-b flex items-center justify-between text-[11px] font-mono text-emerald-400"
        style={{ borderColor: "rgba(255,255,255,0.08)", backgroundColor: "#0A0E15" }}
      >
        <span>{current.endpoint}</span>
        <span className="text-slate-500">LEVL Protocol v0.1 Spec</span>
      </div>
      <pre className="p-6 text-xs font-mono text-slate-200 overflow-x-auto leading-relaxed">
        <code>{current.code}</code>
      </pre>
    </div>
  );
}

/* ============================================================================
 * DISPATCHER
 * ============================================================================ */
export function SegmentInteractiveDemo({
  kind,
  world = "swiss",
}: SegmentInteractiveDemoProps) {
  switch (kind) {
    case "content-to-protocol":
      return <ContentToProtocolDemo world={world} />;
    case "medspa-tiers":
      return <MedspaTiersDemo world={world} />;
    case "gym-functional-age":
      return <GymFunctionalAgeDemo world={world} />;
    case "coach-scaling":
      return <CoachScalingDemo world={world} />;
    case "clinic-aurelia":
      return <ClinicAureliaDemo world={world} />;
    case "recovery-verification":
      return <RecoveryVerificationDemo world={world} />;
    case "spa-continuity":
      return <SpaContinuityDemo world={world} />;
    case "nutrition-cgm":
      return <NutritionCgmDemo world={world} />;
    case "brand-companion":
      return <BrandCompanionDemo world={world} />;
    case "headless-sandbox":
      return <HeadlessSandboxDemo world={world} />;
  }
}
