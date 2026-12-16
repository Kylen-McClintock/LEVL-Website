"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Sun,
  Moon,
  Sparkles,
  KeyRound,
  ArrowRight,
  ChevronDown,
  Watch,
  Smartphone,
  Activity,
  FileText,
  BookOpen,
  FlaskConical,
} from "lucide-react";
import {
  RealPhoneFrame,
  getShowcaseImage,
  SHOWCASE_CACHE_BUST,
  type ShowcaseSlug,
  type ShowcaseTheme,
  type CopyMode,
  type FamousProtocolId,
} from "@/components/app-showcase/IPhoneShowcaseFrame";
import { ProtocolScopeMarquee } from "@/components/app-showcase/ProtocolScopeMarquee";
import { WatchCompanionSection } from "@/components/app-showcase/WatchCompanionSection";
import { WatchVideoFrame } from "@/components/app-showcase/WatchVideoFrame";
import { RealInputsSection } from "@/components/app-showcase/RealInputsSection";
import { BlueprintBudgetTimeSlicer } from "@/components/app-showcase/BlueprintBudgetTimeSlicer";
import {
  InteractiveSurvivalShield,
  SURVIVAL_ADJUSTMENTS,
  type SurvivalScenario,
} from "@/components/app-showcase/InteractiveSurvivalShield";
import {
  GlossaryTerm,
  type GLOSSARY,
} from "@/components/app-showcase/GlossaryTerm";
import {
  EarlyAccessModal,
  type ModalTab,
} from "@/components/app-showcase/EarlyAccessModal";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";

const LEVL_WEB_APP_URL =
  "https://2026-levl-protocols-app.vercel.app/app/today/";

/* ============================================================================
 * SECTION 1 — HERO & CORE VIEWS SHOWCASE (4 DISTINCT VIEW TABS)
 * ============================================================================ */

interface HeroScreenOption {
  slug: ShowcaseSlug;
  label: string;
  shortLabel: string;
  caption: string;
}

const HERO_SCREEN_OPTIONS: HeroScreenOption[] = [
  {
    slug: "today-morning-tasks",
    label: "Morning Protocol Stack",
    shortLabel: "Morning Stack",
    caption: "LEVL: OutPace Aging — Morning Protocol Stack (Focus View)",
  },
  {
    slug: "today-protocols",
    label: "Protocol-by-Protocol View",
    shortLabel: "By Protocol",
    caption:
      "LEVL: OutPace Aging — Protocol-by-Protocol View (Bryan Johnson Blueprint)",
  },
  {
    slug: "today-feed",
    label: "Full Daily Command Center",
    shortLabel: "Today Overview",
    caption: "LEVL: OutPace Aging — Full Daily Command Center (Today Overview)",
  },
  {
    slug: "longevity-score",
    label: "Longevity Score",
    shortLabel: "Longevity Score",
    caption: "LEVL: OutPace Aging — Daily Longevity Score & 28-Day Pace",
  },
];

/* ============================================================================
 * LEADING PROTOCOLS × PERSONALIZED TO YOU (#famous-protocols)
 * Single-Screen 5-Protocol Interactive Selector + Synced @3x Screenshots
 * ============================================================================ */

interface LeadingProtocolSpec {
  id: FamousProtocolId;
  emoji: string;
  title: string;
  shortName: string;
  badge: string;
  screenshotSlug: ShowcaseSlug;
  aspect?: "iphone" | "9/16";
  adjustedFrom: string;
  adjustedTo: string;
  coreAnchors: string;
  plainWhy: string;
  clinicalWhy: string;
  scoreLine: string;
}

const LEADING_PROTOCOLS: LeadingProtocolSpec[] = [
  {
    id: "blueprint",
    emoji: "🧬",
    title: "Bryan Johnson — Blueprint",
    shortName: "Bryan Johnson Blueprint",
    badge: "Full-Stack Longevity",
    screenshotSlug: "discover-blueprint",
    aspect: "9/16",
    adjustedFrom: "11 AM final meal & 50+ pills",
    adjustedTo: "12.5h eating window & 6 core anchors",
    coreAnchors: "High-polyphenol EVOO, morning sunlight, 65°F sleep room",
    plainWhy:
      "Keeps Blueprint’s highest-impact habits while dropping the extreme 11 AM meal cutoff and 50-pill routine.",
    clinicalWhy:
      "Preserves Blueprint’s core high-ROI levers while removing extreme 18h fasting windows that can strain thyroid T3 and adherence.",
    scoreLine: "94/100 · 0.72 DunedinPACE",
  },
  {
    id: "huberman",
    emoji: "☀️",
    title: "Andrew Huberman — Neuro-Circadian",
    shortName: "Huberman Neuro-Circadian",
    badge: "Circadian & Focus",
    screenshotSlug: "discover-huberman",
    aspect: "9/16",
    adjustedFrom: "Ice bath right after lifting",
    adjustedTo: "Moved to rest day to protect muscle growth",
    coreAnchors: "Morning sunlight, 90m caffeine delay, 20m afternoon NSDR",
    plainWhy:
      "Locks in your morning body clock and delays caffeine 90 minutes so you skip the afternoon crash.",
    clinicalWhy:
      "Anchors the SCN cortisol pulse on waking, clears morning adenosine before caffeine, and restores focus with afternoon NSDR.",
    scoreLine: "93/100 · 0.73 DunedinPACE",
  },
  {
    id: "attia",
    emoji: "🫀",
    title: "Peter Attia — Outlive 3.0",
    shortName: "Peter Attia Outlive 3.0",
    badge: "Cardio & Strength",
    screenshotSlug: "discover-attia",
    aspect: "9/16",
    adjustedFrom: "4×4 intervals on short sleep",
    adjustedTo: "Swapped to Zone 2 until recovery rebounds",
    coreAnchors: "Zone 2 cardio, centenarian strength, ApoB monitoring",
    plainWhy:
      "Builds long-term aerobic capacity and strength while easing off automatically after a poor night’s sleep.",
    clinicalWhy:
      "Protects autonomic recovery when HRV dips while maintaining weekly Zone 2 volume (<2.0 mmol/L lactate), axial loading, and ApoB targets.",
    scoreLine: "95/100 · 0.71 DunedinPACE",
  },
  {
    id: "patrick",
    emoji: "🔥",
    title: "Rhonda Patrick — FoundMyFitness",
    shortName: "Rhonda Patrick FoundMyFitness",
    badge: "Sauna & Micronutrients",
    screenshotSlug: "discover-patrick",
    aspect: "9/16",
    adjustedFrom: "Pre-lift sauna & overlapping doses",
    adjustedTo: "Post-lift 174°F sauna & verified daily stack",
    coreAnchors: "20m dry sauna, sulforaphane, omega-3 EPA/DHA",
    plainWhy:
      "Pairs Finnish sauna with strength days for recovery and keeps key micronutrients cleanly dosed.",
    clinicalWhy:
      "Sequences 174°F+ dry sauna post-lift to amplify HSP-70 and eNOS while keeping sulforaphane and omega-3 dosing verified.",
    scoreLine: "92/100 · 0.73 DunedinPACE",
  },
  {
    id: "combined",
    emoji: "✨",
    title: "Combine Multiple Protocols",
    shortName: "Combined Multi-Protocol Stack",
    badge: "Merged & Spaced",
    screenshotSlug: "protocol-combined",
    aspect: "iphone",
    adjustedFrom: "Duplicate doses & timing clashes",
    adjustedTo: "Merged to one safe dose, spaced automatically",
    coreAnchors: "8-vector overlap radar, clash check, one unified feed",
    plainWhy:
      "Run several routines together in one schedule—overlapping supplements merge and clashing habits get spaced apart.",
    clinicalWhy:
      "Deduplicates overlapping nutraceuticals to stay within safe upper limits and separates AMPK/cold exposure from post-lift mTORC1 signaling.",
    scoreLine: "96/100 · 0.71 DunedinPACE",
  },
];

/* ============================================================================
 * SECTION 3 (#modality-applets): MODALITY-SPECIFIC INTERACTIVE APPLETS (ALL 10)
 * ============================================================================ */

interface ModalityAppletCardSpec {
  id: string;
  emoji: string;
  title: string;
  mobileTitle: string;
  subtitle: string;
  detailsPlain: string;
  detailsScience: string;
  badges: string[];
  slug: ShowcaseSlug;
  /** Filename (without .png) in /images/app-showcase/ for Zen Mode; omit if applet has no Zen Mode */
  zenImage?: string;
  /** Left offset (%) of the in-screenshot ✨ Zen pill when in Standard Mode */
  zenButtonLeftPct?: number;
  caption: string;
  hasVideo?: boolean;
}

const MODALITY_APPLETS: ModalityAppletCardSpec[] = [
  {
    id: "breathwork",
    emoji: "🌬️",
    title: "Guided Breathwork",
    mobileTitle: "Breathwork",
    subtitle: "4-7-8 Zen · Cyclic Sigh · Box",
    detailsPlain:
      "Tap Zen Mode to fade out every button and breathe with a warm, blue-light-free Silk Lotus for 4-7-8 sleep (4s in · 7s hold · 8s out)—or switch to Cyclic Sighing for a fast daytime stress brake. Syncs live to your watch.",
    detailsScience:
      "Candlelit Silk Lotus & 7 melting lunar pearls for 4-7-8 parasympathetic downshift (zero sleep-disrupting blue, 432/528/396 Hz tones), plus Stanford RCT Cyclic Sighing (2.3s+1.2s / 5s) and Box Breathing with mirrored watch HR.",
    badges: [
      "4-7-8 Zen + Watch Sync",
      "Cyclic Sigh (2.3s+1.2s / 5s)",
      "Zero Blue Light at Night",
    ],
    slug: "applet-breathwork",
    zenImage: "applet-breathwork-cyclic-zen",
    zenButtonLeftPct: 49.5,
    caption:
      "Guided Breathwork • Live 4-7-8 Zen Mode (Phone) & Synced Watch",
    hasVideo: true,
  },
  {
    id: "fasting",
    emoji: "⏳",
    title: "24h Fasting & Autophagy",
    mobileTitle: "24h Fasting",
    subtitle: "12:12 → 20:4 · Ketosis Dial",
    detailsPlain:
      "A clean 24-hour clock tied to your real dinner and breakfast times—showing exactly when your body shifts into fat-burning and deep cellular cleanup, with one-tap ±30m adjustments.",
    detailsScience:
      "Celestial 24-hour metabolic dial anchored to your exact last meal and planned first meal—pinpointing Shift (+4h), Fat Burn (+12h), and Ketosis (+16h) milestones with one-tap ±30m circadian window tuning.",
    badges: [
      "24h Celestial Metabolic Dial",
      "Fat Burn & Ketosis Markers",
      "12:12 · 14:10 · 16:8 · 18:6 · 20:4",
    ],
    slug: "applet-fasting",
    zenImage: "applet-fasting-zen",
    zenButtonLeftPct: 49.5,
    caption:
      "Celestial 24h Fasting & Autophagy • Live Metabolic Stage Dial",
  },
  {
    id: "thermal",
    emoji: "🧊",
    title: "Cold Plunge Timer",
    mobileTitle: "Cold Plunge",
    subtitle: "39°F–55°F · Shock Gate",
    detailsPlain:
      "Dial in your exact water temperature for plunge or cold shower. Marks the first 60-second gasp hurdle so you stay calm, estimates your mood/focus lift, and tallies your weekly 11-minute goal.",
    detailsScience:
      "Temperature-calibrated cold immersion and cold shower pacer with a 60-second Cold Shock Gate marker, estimated skin temperature, norepinephrine/dopamine surge curves, and cumulative 11-min/wk Søberg credit.",
    badges: [
      "60s Cold Shock Gate Pacer",
      "Norepinephrine & Dopamine Est.",
      "11m/wk Søberg Credit Tracker",
    ],
    slug: "applet-thermal",
    zenImage: "applet-thermal-zen",
    zenButtonLeftPct: 49.5,
    caption:
      "Cold Water Immersion • 60s Shock Gate & Søberg Credit Applet",
  },
  {
    id: "sauna",
    emoji: "🔥",
    title: "Finnish Dry Sauna",
    mobileTitle: "Finnish Sauna",
    subtitle: "180°F · Core Temp & HSP-70",
    detailsPlain:
      "Works for dry Finnish, infrared, and steam saunas. Estimates how warm your core gets, lights up the cellular-repair mark around 16 minutes, and tells you how much water and sodium to replace.",
    detailsScience:
      "Dedicated Dry Finnish, Infrared, and Steam cabin pacer modeling estimated core temperature, real-time physiological milestones (Vasodilation, Cardio Zone, HSP-70 @ 16m, HGH Surge), and sweat/sodium replacement.",
    badges: [
      "Dry Finnish · Infrared · Steam",
      "HSP-70 @ 16m & Est. Core Temp",
      "Sweat & Electrolyte Loss Est.",
    ],
    slug: "applet-sauna",
    zenImage: "applet-sauna-zen",
    zenButtonLeftPct: 49.5,
    caption:
      "Finnish Dry Sauna • Live Core Temp & HSP-70 Milestone Applet",
  },
  {
    id: "sunlight",
    emoji: "☀️",
    title: "Morning Sunlight",
    mobileTitle: "Morning Sun",
    subtitle: "Solar Arc · Live Sky Lux",
    detailsPlain:
      "Reads your real sky brightness so you get the exact outdoor minutes you need—5 minutes on a bright morning, up to 30 when overcast—and predicts tonight's ideal sleepiness window.",
    detailsScience:
      "NOAA solar-angle arc that calibrates target outdoor viewing duration (5m clear sky to 30m overcast) from ambient sky lux, bare-eye/outdoor toggles, and logs your cumulative ipRGC dose and estimated melatonin onset.",
    badges: [
      "NOAA Solar Angle & Live Weather",
      "ipRGC Clock Light Dose (Lux·min)",
      "Est. Melatonin Onset Timer",
    ],
    slug: "applet-sunlight",
    zenImage: "applet-sunlight-zen",
    zenButtonLeftPct: 60.5,
    caption:
      "Morning Sunlight Viewing • Live Solar Arc & ipRGC Dose Meter",
  },
  {
    id: "redlight",
    emoji: "🔴",
    title: "Red Light (660 / 850nm)",
    mobileTitle: "Red Light",
    subtitle: "Mask & Panel · Biphasic Curve",
    detailsPlain:
      "Pick your LED mask or panel distance and whether you're targeting skin or deeper joints. Shows the exact sweet-spot timer so you don't under- or over-do a session.",
    detailsScience:
      "Photobiomodulation dosing studio for LED masks and panels (6\" / 12\" / 18\") with live beam-power irradiance scaling, Skin (18 J/cm²) vs. Deep Tissue (32 J/cm²) presets, and a biphasic Complex IV response curve.",
    badges: [
      "633/660nm Red + 830/850nm NIR",
      "Skin 18 J vs. Deep Tissue 32 J",
      "Biphasic Complex IV Curve",
    ],
    slug: "applet-redlight",
    zenImage: "applet-redlight-zen",
    zenButtonLeftPct: 49.5,
    caption:
      "Red Light Therapy • Photobiomodulation Irradiance & Dose Curve",
  },
  {
    id: "hiit",
    emoji: "🫀",
    title: "Norwegian 4×4 HIIT",
    mobileTitle: "Norwegian 4×4",
    subtitle: "4×4m Zone 5 · VO₂ Max",
    detailsPlain:
      "Paces the gold-standard heart-fitness workout: four 4-minute hard pushes with 3-minute easy recoveries, displaying your target heart rate and how hard it should feel.",
    detailsScience:
      "Guides 4 rounds of 4-minute Zone 5 (85–95% Max HR) intervals paired with 3-minute active recovery bars, showing live target BPM, RPE cues, estimated VO₂ max, strain, and modality calibration.",
    badges: [
      "4 Rounds × 4-Min Zone 5",
      "Target BPM & RPE Cues",
      "Est. VO₂ Max & Strain",
    ],
    slug: "applet-hiit",
    zenImage: "applet-hiit-zen",
    zenButtonLeftPct: 49.5,
    caption:
      "Norwegian 4×4 VO2 Max HIIT Pacer • 4×4m Zone 5 Interval Companion",
  },
  {
    id: "zone2",
    emoji: "🚴",
    title: "Zone 2 Cardio Pacer",
    mobileTitle: "Zone 2 Cardio",
    subtitle: "FatMax · Talk-Test Lock",
    detailsPlain:
      "Keeps your walk, bike, ruck, jog, row, or stair session in the easy conversational sweet spot that builds stamina and cellular energy—tap Gasping or Too Easy to auto-tune your pace.",
    detailsScience:
      "Locks in steady-state aerobic output across incline walk, bike, ruck, jog, row, or stairs with a luminous HR corridor, FatMax g/min estimate, and an interactive conversational talk-test that auto-adjusts load.",
    badges: [
      "6 Cardio Modalities & MAF Cap",
      "FatMax g/min & Fat Oxidation",
      "Conversational Talk-Test Lock",
    ],
    slug: "applet-zone2",
    zenImage: "applet-zone2-zen",
    zenButtonLeftPct: 49.5,
    caption:
      "Zone 2 Mitochondrial Base Cardio • FatMax Corridor & Talk-Test",
  },
  {
    id: "centenarian",
    emoji: "🏋️",
    title: "Centenarian Strength",
    mobileTitle: "Strength",
    subtitle: "4-Pillar Longevity Circuit",
    detailsPlain:
      "Four practical longevity moves—dead hang, farmer's carry, squat hold, and single-leg balance—with targets tailored to your age so you stay strong and steady decades from now.",
    detailsScience:
      "Structured longevity circuit (Overhead Dead Hang, Loaded Farmer's Carry, 90° Goblet Squat Hold, Single-Leg Balance) with age-calibrated targets, set timers, editable exercises, and volume tracking.",
    badges: [
      "Dead Hang & Farmer's Carry",
      "Goblet Squat & Balance Pillar",
      "Age-Calibrated Hold Targets",
    ],
    slug: "applet-centenarian",
    zenImage: "applet-centenarian-zen",
    zenButtonLeftPct: 49.5,
    caption:
      "Centenarian Decathlon Strength • 4-Pillar Longevity Circuit",
  },
  {
    id: "peptide",
    emoji: "💉",
    title: "Peptide Reconstitution",
    mobileTitle: "Peptide Mix",
    subtitle: "U-100 Syringe · 8-Zone Map",
    detailsPlain:
      "Removes the guesswork from mixing math. Enter vial strength, water volume, and target dose to see the exact mark on a 30U, 50U, or 100U syringe—plus a tracker for rotating sites.",
    detailsScience:
      "Interactive 30U / 50U / 100U insulin syringe visualizer converting vial mass (mg), bacteriostatic water (mL), and target dose (mcg) into exact plunger units alongside an 8-zone subcutaneous site rotation tracker.",
    badges: [
      "30U / 50U / 100U Syringe Guide",
      "mg / mL / mcg Reconstitution",
      "8-Zone SubQ Site Rotation",
    ],
    slug: "applet-peptide",
    caption:
      "Peptide Reconstitution & Rotation • U-100 Syringe & 8-Zone Matrix",
  },
];

/* ============================================================================
 * SECTION 4 (#core-intelligence): BIOLOGICAL INTELLIGENCE & OUTCOME ATTRIBUTION
 * ============================================================================ */

interface CoreIntelligenceCardSpec {
  id: string;
  emoji: string;
  title: string;
  subtitle: string;
  detailsPlain: string;
  detailsScience: string;
  badges: string[];
  slug: ShowcaseSlug;
  caption: string;
  hasVideo?: boolean;
}

const CORE_INTELLIGENCE_CARDS: CoreIntelligenceCardSpec[] = [
  {
    id: "longevity-score",
    emoji: "🏆",
    title: "Longevity Score",
    subtitle: "0–100 Composite Biological Score",
    detailsPlain:
      "One simple daily number showing what you've banked today versus your routine's maximum potential—so you always know where you stand without digging through charts.",
    detailsScience:
      "A live 0–100 composite biological score combining your 7-day protocol execution consistency, clinical stack potency across all 8 longevity vectors, and verified blood/wearable biomarkers.",
    badges: [
      "84 / 89 Daily Pace vs. Ceiling",
      "82 / 99 28-Day Rolling Pace",
      "Top 11% Peer Pace Ceiling",
    ],
    slug: "longevity-score",
    caption:
      "Longevity Score • Live Daily Pace vs. Protocol Ceiling & 28-Day Trajectory",
  },
  {
    id: "outcome-roi",
    emoji: "📈",
    title: "N-of-1 Outcome & Biomarker Attribution",
    subtitle: "Lag-Adjusted Protocol Correlation",
    detailsPlain:
      "Connects the habits you actually complete with how you sleep, feel, and test—so you keep the 3 habits moving the needle and drop expensive ones doing nothing.",
    detailsScience:
      "Correlates your protocol adherence against subjective wellbeing, wearable HRV/deep sleep, and blood panels to isolate which modalities genuinely move your biology.",
    badges: [
      "ROI: 100% Realized (93/91 PTS)",
      "+15% Cross-Modality Synergy",
      "14-Day Adherence Tracking",
    ],
    slug: "intel-outcome-roi",
    caption:
      "N-of-1 Outcome & Biomarker Attribution • Protocol Correlation Engine",
  },
  {
    id: "hallmarks-radar",
    emoji: "🛡️",
    title: "8 Biological Vectors & Hallmarks of Aging Radar",
    subtitle: "8 Canonical Vectors & 12 Hallmarks",
    detailsPlain:
      "A visual spider chart of your entire routine—compare yourself against Blueprint or Outlive in one glance to spot gaps like gut health, sleep, or inflammation.",
    detailsScience:
      "Maps your active stack across all 8 canonical longevity vectors (Heart Health, Brain Longevity, Metabolic Health, Cancer Defense, Testosterone, Chronic Inflammation, Bone Density, Cellular Longevity) to expose blind spots.",
    badges: [
      "8 Canonical Longevity Vectors",
      "12 Hallmarks of Aging Radar",
      "95% Cellular Defense Index",
    ],
    slug: "intel-hallmarks-radar",
    caption:
      "8 Biological Vectors & Hallmarks of Aging Radar • Stack Coverage Polygon",
  },
  {
    id: "physiological-age",
    emoji: "🧬",
    title: "Physiological & Epigenetic Age Testing",
    subtitle: "Functional Bio-Age & DunedinPACE",
    detailsPlain:
      "Estimate how old your body acts today using quick zero-equipment tests like reaction time, balance, and grip—plus optional bloodwork—with clear confidence ranges.",
    detailsScience:
      "Tracks your functional physiological age and pace of aging (VO2 Max, grip strength, DEXA BMD, ApoB, hs-CRP, DunedinPACE) relative to your chronological age.",
    badges: [
      "28 yrs Physiological Age",
      "ΔAge: -6 yrs vs Chronological",
      "Calico Full Model • 100% Coverage",
    ],
    slug: "intel-physiological-age",
    caption:
      "Physiological & Epigenetic Age Testing • Functional Bio-Age & Pace of Aging",
  },
  {
    id: "emotion-checkin",
    emoji: "🎭",
    title: "Daily Emotion, Energy & Autonomic Check-in",
    subtitle: "144-Emotion Map · 10s Check-In",
    detailsPlain:
      "Glide across 144 nuanced feelings instead of picking a generic 1–5 smiley. When you tap \"Spent,\" LEVL translates it into energy, mood, and stress—and offers instant survival cuts.",
    detailsScience:
      "10-second morning and evening circumplex check-in spanning 144 affective states to quantify autonomic tone, mental clarity, and sleep restoration for N-of-1 lag correlation.",
    badges: [
      "144-Word Interactive Map",
      "Auto-Triggers Survival Cuts",
      "N-of-1 Correlation Signal",
    ],
    slug: "intel-emotion-checkin",
    caption:
      "144-Emotion Check-In • Live Pan Across the 2D Feelings Map",
    hasVideo: true,
  },
  {
    id: "ai-coach",
    emoji: "🤖",
    title: "AI Longevity Coach",
    subtitle: "Stack, Labs & PubMed Grounded",
    detailsPlain:
      "An advisor that actually knows what's on your schedule, what you slept, and what's in your latest bloodwork—giving straight, cited answers instead of generic chatbot advice.",
    detailsScience:
      "Context-aware biological copilot grounded in your active protocol stack, lab biomarkers, and peer-reviewed PubMed clinical trials.",
    badges: [
      "Active Protocol Stack Context",
      "Lab Biomarker Synthesis",
      "PubMed Clinical Citations",
    ],
    slug: "intel-ai-coach",
    caption:
      "AI Longevity Coach • Context-Aware Biological Copilot",
  },
];

/* ============================================================================
 * COMPRESSED 4-COLUMN CIRCADIAN SPACING TIMELINE (#circadian-engine)
 * ============================================================================ */

interface CircadianSpacingSpec {
  id: string;
  label: string;
  window: string;
  darkAccent: string;
  lightAccent: string;
  rule: string;
  plainNote: string;
  sciencePrefix: string;
  glossaryKey: keyof typeof GLOSSARY;
  glossaryLabel: string;
  scienceSuffix: string;
}

const CIRCADIAN_SPACING_RULES: CircadianSpacingSpec[] = [
  {
    id: "dawn",
    label: "Dawn",
    window: "06:00–10:00",
    darkAccent: "#F59E0B",
    lightAccent: "#D97706",
    rule: "Caffeine 90m after wake",
    plainNote:
      "Get outside for 10m of morning light first, hydrate, and wait ~90 minutes for coffee so leftover sleepiness clears without a 2 PM crash.",
    sciencePrefix: "Outdoor light triggers ",
    glossaryKey: "iprgc",
    glossaryLabel: "ipRGC",
    scienceSuffix: " → SCN anchoring while delayed caffeine clears morning adenosine.",
  },
  {
    id: "midday",
    label: "Midday",
    window: "10:00–14:00",
    darkAccent: "#0EA5E9",
    lightAccent: "#0284C7",
    rule: "EVOO with fat-solubles",
    plainNote:
      "Pair Vitamin D3/K2, omega-3, and polyphenols with olive oil for better absorption, plus creatine and a 10–15 minute walk after eating.",
    sciencePrefix: "Oleic-acid lipid pairing boosts polyphenol AUC; post-meal walking drives ",
    glossaryKey: "ampk",
    glossaryLabel: "AMPK",
    scienceSuffix: " & non-insulin GLUT4 glucose uptake.",
  },
  {
    id: "afternoon",
    label: "Afternoon",
    window: "14:00–18:00",
    darkAccent: "#6366F1",
    lightAccent: "#4F46E5",
    rule: "Cold plunge 4h+ from lift",
    plainNote:
      "Strength and stamina peak late afternoon. LEVL places sauna after lifting and pushes 50°F ice baths at least 4 hours away from heavy strength work.",
    sciencePrefix: "Separating cold immersion from heavy resistance protects ",
    glossaryKey: "mtorc1",
    glossaryLabel: "mTORC1",
    scienceSuffix: " hypertrophy while post-lift sauna amplifies HSP-70.",
  },
  {
    id: "evening",
    label: "Evening",
    window: "18:00–22:00",
    darkAccent: "#A855F7",
    lightAccent: "#7C3AED",
    rule: "Last meal 3h before bed",
    plainNote:
      "Finish dinner 3 hours early, dim overhead lights 90 minutes before sleep, drop the room to ~65°F, and wind down with warm 4-7-8 breathing.",
    sciencePrefix: "Protects dim-light melatonin onset and ",
    glossaryKey: "scn",
    glossaryLabel: "SCN",
    scienceSuffix: " core-temperature drop (~1.0°C) for deeper slow-wave sleep.",
  },
];

const ROTATING_PERSONALIZATION_WORDS = [
  "Goals.",
  "Schedule.",
  "Budget.",
  "Biology.",
  "Real Life.",
] as const;

const FAQ_ITEMS = [
  {
    q: "How do I use LEVL: OutPace Aging on iOS, Android, Apple Watch, Wear OS, and Web?",
    a: "LEVL: OutPace Aging runs across iOS, Android, and Web—plus native companion apps for Apple Watch (watchOS) and round Wear OS with live HealthKit and Google Health Connect sync. Once you unlock access with your VIP code or early access invite, launch immediately from any browser, install it to your home screen, or pair your watch to run sauna, cold plunge, Zone 2, and breathwork applets phone-free with offline auto-sync.",
  },
  {
    q: "How does LEVL: OutPace Aging personalize leading protocols to my biology?",
    a: "Leading protocols like Bryan Johnson’s Blueprint, Andrew Huberman’s neuro-circadian routine, Peter Attia’s Outlive framework, or Rhonda Patrick’s micronutrient stack were often designed around a single individual’s schedule and physiology. LEVL: OutPace Aging cross-checks every modality against your goals, schedule, budget, sex/hormone profile, lifting days, sleep readiness (Oura, Whoop, Apple Watch), and blood biomarkers (ApoB, hs-CRP, Fasting Insulin)—automatically blocking pathway clashes like post-lift cold plunges or extreme fasts that impair thyroid and hormone signaling.",
  },
  {
    q: "Can I combine multiple protocols without overlapping supplements or conflicting workouts?",
    a: "Yes. When you select multiple protocols in LEVL: OutPace Aging, the Multi-Protocol Stack Merger automatically deduplicates overlapping compounds, resolves biochemical timing clashes (such as separating AMPK agonists and cold immersion from mTORC1 heavy resistance training by at least 4 hours), and sequences your combined stack into four clean circadian time blocks.",
  },
  {
    q: "How does LEVL: OutPace Aging identify what actually works for my body?",
    a: "Most apps only track whether you checked a box. LEVL: OutPace Aging runs a closed-loop N-of-1 Outcome & Biomarker Attribution engine—correlating your 7-day and 28-day protocol adherence against your Daily Emotion, Energy & Autonomic Check-ins, wearable HRV and deep sleep trends, functional physiological tests, and blood panels to isolate which specific habits genuinely move your biology.",
  },
  {
    q: "How is my live 0–100 Longevity Score calculated?",
    a: "Your Longevity Score is a live 0–100 composite biological metric combining three pillars: (1) your rolling 7-day protocol execution consistency, (2) the clinical evidence potency of your active stack across all 8 canonical longevity vectors, and (3) your verified functional, wearable, and blood biomarker trajectories.",
  },
  {
    q: "What happens on busy travel days or nights when I get poor sleep?",
    a: "Rigid 25-step checklists cause all-or-nothing burnout. On high-stress or travel days, one tap activates the 80/20 Survival Shield—pruning secondary tasks and protecting the vital 20% keystone habits that drive 80%+ of your biological ROI while keeping your adherence streak alive. On mornings after <6 hours of sleep or low HRV, Poor Sleep Recovery Triage automatically pauses high-CNS strain (like Norwegian 4×4 HIIT) while prioritizing morning sunlight, hydration, a 10g Creatine cognitive rescue dose, and a 20-minute afternoon NSDR reset.",
  },
  {
    q: "What are the 10 built-in Modality-Specific Interactive Applets?",
    a: "Instead of static checkboxes, every major modality launches a dedicated Luminous Minimalism biometric timer or dosing studio: (1) Guided Breathwork & Vagal Pacer, (2) Celestial 24h Fasting & Autophagy Dial, (3) Cold Plunge & Shock Gate Timer, (4) Finnish Dry Sauna (180°F+) with estimated core temp & HSP-70 milestones, (5) Morning Sunlight & NOAA Solar Arc, (6) Red Light Therapy (660nm / 850nm) biphasic dosing studio, (7) Norwegian 4×4 VO2 Max HIIT Pacer, (8) Zone 2 Mitochondrial Base Pacer, (9) Centenarian Decathlon Strength Circuit, and (10) Peptide Reconstitution & 8-Zone SubQ Rotation.",
  },
  {
    q: "What are the 8 Biological Vectors and 12 Hallmarks of Aging tracked in the app?",
    a: "LEVL maps your active routine across 8 canonical biological vectors—Heart Health, Brain Longevity, Metabolic Health, Cancer Defense, Hormone Optimization, Chronic Inflammation, Bone Density & Muscle, and Cellular Longevity—as well as the 12 canonical Hallmarks of Aging (including Autophagy, Mitochondrial Function, Epigenetic Alterations, Cellular Senescence, and Telomere Attrition) so you can immediately spot and fill coverage blind spots.",
  },
  {
    q: "Does LEVL: OutPace Aging adapt protocols for female physiology and hormone health?",
    a: "Yes. Female physiology has distinct hypothalamic-pituitary-gonadal (HPG) and thyroid sensitivity to caloric and thermal stressors. LEVL protects Kisspeptin and Free T3 signaling by converting aggressive 18-hour fasts into hormone-safe 12.5-hour circadian windows with a 30g morning protein anchor, prioritizing heavy axial bone loading (Piezo1 osteoblast activation), tracking ferritin/iron status, and calibrating cold exposure to 55°F–58°F.",
  },
  {
    q: "Do I need expensive lab panels, DEXA scans, or wearables to get started?",
    a: "No. You can start immediately using built-in functional physiological age benchmarks (dead hang grip endurance, single-leg eyes-closed balance, goblet squat hold, VO2 max pacing), 10-second daily autonomic check-ins, and circadian protocol tracking. Whenever you connect wearables or log blood panels (like ApoB, hs-CRP, HbA1c, or DunedinPACE), the attribution engine incorporates them automatically.",
  },
  {
    q: "How does the AI Longevity Coach differ from a generic chatbot?",
    a: "The AI Longevity Coach is a context-aware biological copilot grounded directly in your active protocol stack, circadian schedule, logged biomarkers, and peer-reviewed PubMed clinical trials. It can explain the mechanism behind any modality in your feed, flag supplement timing interactions, or adjust today’s routine based on how you feel.",
  },
  {
    q: "How do I get Early Access or unlock the app immediately with a VIP Invite Code?",
    a: "Click 'Join Early Access' to reserve your spot in the next onboarding cohort, or click 'Unlock with VIP Code' if you have received an activation code from the LEVL team, a clinical partner, or an early member to launch your daily command center immediately.",
  },
];

export default function LevlAppShowcasePage() {
  const [previewTheme, setPreviewTheme] = useState<ShowcaseTheme>("dark");
  const [copyMode, setCopyMode] = useState<CopyMode>("plain");
  const [heroActiveSlug, setHeroActiveSlug] =
    useState<ShowcaseSlug>("today-morning-tasks");
  const [rotatingWordIdx, setRotatingWordIdx] = useState<number>(0);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalInitialTab, setModalInitialTab] = useState<ModalTab>("waitlist");

  // Leading Protocols × Personalized to You state (5 Leading Protocols)
  const [selectedProtocolId, setSelectedProtocolId] =
    useState<FamousProtocolId>("blueprint");

  // Section 3 (#adaptive-8020): Interactive 80/20 Survival Shield
  const [survivalScenario, setSurvivalScenario] =
    useState<SurvivalScenario>("busy");
  const [survivalSelectedIds, setSurvivalSelectedIds] = useState<string[]>(() =>
    SURVIVAL_ADJUSTMENTS.map((a) => a.id)
  );
  const [survivalApplied, setSurvivalApplied] = useState<boolean>(false);

  // Section 3 (#modality-applets): 10 Interactive Modality Execution Applets
  const [activeAppletId, setActiveAppletId] = useState<string>("breathwork");
  const [breathworkVariant, setBreathworkVariant] = useState<"478" | "cyclic">(
    "478"
  );
  const [appletZenMode, setAppletZenMode] = useState<boolean>(true);
  const breathPhoneVideoRef = useRef<HTMLVideoElement | null>(null);

  // Section 4 (#core-intelligence): 6 Core Longevity Intelligence Cards (Default: 'longevity-score')
  const [activeIntelId, setActiveIntelId] =
    useState<string>("longevity-score");

  const isDark = previewTheme === "dark";
  const isScience = copyMode === "science";

  // Rotate "Personalized to Your [Goals. / Schedule. / Budget. / Biology. / Real Life.]"
  useEffect(() => {
    const timer = window.setInterval(() => {
      setRotatingWordIdx(
        (prev) => (prev + 1) % ROTATING_PERSONALIZATION_WORDS.length
      );
    }, 2200);
    return () => window.clearInterval(timer);
  }, []);

  // Hydrate stored theme & copy-mode overrides on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("levl_app_showcase_theme");
      if (stored === "light" || stored === "dark") {
        setPreviewTheme(stored);
      }
      const storedCopy = localStorage.getItem("levl_app_showcase_copy_mode");
      if (storedCopy === "plain" || storedCopy === "science") {
        setCopyMode(storedCopy);
      }
    } catch {}
  }, []);

  const applyCopyMode = (target: CopyMode) => {
    setCopyMode(target);
    try {
      localStorage.setItem("levl_app_showcase_copy_mode", target);
    } catch {}
  };

  /**
   * Follows modern-web-guidance `dark-mode-toggle`:
   * - Check divergence against current system preference ONLY at storage time.
   * - If target matches system preference, remove stored value rather than pinning it.
   */
  const applyThemeChange = (target: ShowcaseTheme) => {
    setPreviewTheme(target);
    try {
      const systemPref: ShowcaseTheme = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches
        ? "dark"
        : "light";

      if (target !== systemPref) {
        localStorage.setItem("levl_app_showcase_theme", target);
      } else {
        localStorage.removeItem("levl_app_showcase_theme");
      }

      let meta = document.querySelector(
        'meta[name="color-scheme"]'
      ) as HTMLMetaElement | null;
      if (!meta) {
        meta = document.createElement("meta");
        meta.name = "color-scheme";
        document.head.appendChild(meta);
      }
      meta.content = target !== systemPref ? target : "light dark";
    } catch {}
  };

  const toggleTheme = () => {
    const nextTheme: ShowcaseTheme = previewTheme === "dark" ? "light" : "dark";
    applyThemeChange(nextTheme);
  };

  const openModal = (tab: ModalTab) => {
    setModalInitialTab(tab);
    setModalOpen(true);
  };

  const activeHeroIndex = Math.max(
    0,
    HERO_SCREEN_OPTIONS.findIndex((o) => o.slug === heroActiveSlug)
  );
  const activeHeroOption = HERO_SCREEN_OPTIONS[activeHeroIndex];
  const leftHeroOption =
    HERO_SCREEN_OPTIONS[
      (activeHeroIndex + HERO_SCREEN_OPTIONS.length - 1) %
        HERO_SCREEN_OPTIONS.length
    ];
  const rightHeroOption =
    HERO_SCREEN_OPTIONS[(activeHeroIndex + 1) % HERO_SCREEN_OPTIONS.length];

  const activeProtocolSpec =
    LEADING_PROTOCOLS.find((p) => p.id === selectedProtocolId) ||
    LEADING_PROTOCOLS[0];

  const handleSurvivalScenarioChange = (next: SurvivalScenario) => {
    setSurvivalScenario(next);
    setSurvivalApplied(false);
    if (next !== "optimal") {
      setSurvivalSelectedIds((prev) =>
        prev.length === 0 ? SURVIVAL_ADJUSTMENTS.map((a) => a.id) : prev
      );
    }
  };

  const handleToggleSurvivalId = (id: string) => {
    setSurvivalSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const survivalPhoneSrc =
    survivalScenario === "optimal"
      ? getShowcaseImage("today-feed", previewTheme)
      : survivalApplied
        ? `/images/app-showcase/adaptive-applied-today-light.png?v=${SHOWCASE_CACHE_BUST}`
        : survivalScenario === "sleep"
          ? getShowcaseImage("adaptive-sleep-triage", previewTheme)
          : getShowcaseImage("adaptive-8020-shield", previewTheme);

  const survivalPhoneCaption =
    survivalScenario === "optimal"
      ? "Full Daily Stack • All Circadian Windows Active (/today)"
      : survivalApplied
        ? `Compressed Today Feed • ${survivalSelectedIds.length} Adjustment${survivalSelectedIds.length === 1 ? "" : "s"} Applied · Streak Safe ✓`
        : survivalScenario === "sleep"
          ? "Poor Sleep Triage (5h 18m / Low HRV) • Recovery Adaptations Ready"
          : "80/20 Survival Shield • Select Swaps & Deferrals Over /today";

  const activeAppletSpec =
    MODALITY_APPLETS.find((a) => a.id === activeAppletId) ||
    MODALITY_APPLETS[0];

  const isBreathwork = activeAppletSpec.id === "breathwork";
  const activeAppletHasZen = Boolean(activeAppletSpec.zenImage);
  const isAppletShowingZen = activeAppletHasZen && appletZenMode;

  const activeAppletSrc = isBreathwork
    ? breathworkVariant === "478"
      ? isAppletShowingZen
        ? `/images/app-showcase/breathwork-478-zen-poster.png?v=${SHOWCASE_CACHE_BUST}`
        : `/images/app-showcase/applet-breathwork-478-standard.png?v=${SHOWCASE_CACHE_BUST}`
      : isAppletShowingZen
        ? `/images/app-showcase/applet-breathwork-cyclic-zen.png?v=${SHOWCASE_CACHE_BUST}`
        : getShowcaseImage("applet-breathwork", previewTheme)
    : isAppletShowingZen && activeAppletSpec.zenImage
      ? `/images/app-showcase/${activeAppletSpec.zenImage}.png?v=${SHOWCASE_CACHE_BUST}`
      : getShowcaseImage(activeAppletSpec.slug, previewTheme);

  const activeAppletVideoSrc = isBreathwork
    ? breathworkVariant === "478" && isAppletShowingZen
      ? `/videos/app-showcase/breathwork-478-zen.mp4?v=${SHOWCASE_CACHE_BUST}`
      : breathworkVariant === "cyclic" && !isAppletShowingZen
        ? `/videos/app-showcase/breathwork-cyclic-live.mp4?v=${SHOWCASE_CACHE_BUST}`
        : undefined
    : undefined;

  const activeAppletZenLeftPct =
    isBreathwork && breathworkVariant === "cyclic"
      ? 60.5
      : activeAppletSpec.zenButtonLeftPct ?? 49.5;

  const activeAppletCaption = isBreathwork
    ? breathworkVariant === "478"
      ? isAppletShowingZen
        ? "4-7-8 Sleep Breathwork • Zen Mode + Synced Apple Watch"
        : "4-7-8 Sleep Breathwork • Tap ✨ Zen for Pure Visuals"
      : isAppletShowingZen
        ? "Cyclic Sighing • Zen Mode (Tap Screen to Exit)"
        : "Cyclic Sighing • Live Luminous Pacer"
    : isAppletShowingZen
      ? `${activeAppletSpec.title} • Zen Mode (Tap Screen to Exit)`
      : activeAppletHasZen
        ? `${activeAppletSpec.title} • Tap ✨ Zen Inside Phone`
        : activeAppletSpec.caption;

  const activeIntelSpec =
    CORE_INTELLIGENCE_CARDS.find((c) => c.id === activeIntelId) ||
    CORE_INTELLIGENCE_CARDS[0];

  // Align tokens with levlhealth.com (--color-levl-bg #060913, --color-levl-cyan #0ea5e9, --color-levl-magenta #e879f9) + Daylight Quartz Light Mode
  const tokens = {
    canvasBg: isDark ? "var(--color-levl-bg, #060913)" : "#F8F9F7",
    cardBg: isDark ? "rgba(11, 14, 23, 0.82)" : "rgba(255, 255, 255, 0.90)",
    cardBorder: isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(15, 23, 42, 0.08)",
    textPrimary: isDark ? "#F9FAFB" : "#0F172A",
    textSecondary: isDark ? "#B4B5B8" : "#475569",
    accentEmerald: isDark ? "#10B981" : "#0D9488",
    accentCyan: isDark ? "#0ea5e9" : "#0284C7",
    accentMagenta: isDark ? "#e879f9" : "#a21caf",
    dawnAmber: isDark ? "#F59E0B" : "#D97706",
    zenithSky: isDark ? "#0EA5E9" : "#0284C7",
    duskIndigo: isDark ? "#6366F1" : "#4F46E5",
    nightViolet: isDark ? "#A855F7" : "#7C3AED",
  };

  return (
    <div
      className="min-h-screen font-sans relative transition-colors duration-500 overflow-x-hidden flex flex-col"
      style={{
        backgroundColor: tokens.canvasBg,
        color: tokens.textPrimary,
        colorScheme: previewTheme,
      }}
    >
      {/* Global Twilight / Botanical Background Orbs aligned with levlhealth.com */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden transition-opacity duration-700"
      >
        <div
          className="absolute top-[-10%] right-[-5%] w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] rounded-full blur-[120px]"
          style={{
            background: isDark
              ? "radial-gradient(circle, #1E2C5A 0%, transparent 70%)"
              : "radial-gradient(circle, #E6F3EB 0%, transparent 70%)",
            opacity: isDark ? 0.45 : 0.85,
          }}
        />
        <div
          className="absolute top-[38%] left-[-10%] w-[90vw] h-[90vw] max-w-[1000px] max-h-[1000px] rounded-full blur-[150px]"
          style={{
            background: isDark
              ? "radial-gradient(circle, #151C3B 0%, transparent 70%)"
              : "radial-gradient(circle, #F0EDFB 0%, transparent 70%)",
            opacity: isDark ? 0.5 : 0.85,
          }}
        />
        <div
          className="absolute bottom-[-10%] right-[10%] w-[85vw] h-[85vw] max-w-[900px] max-h-[900px] rounded-full blur-[130px]"
          style={{
            background: isDark
              ? "radial-gradient(circle, #1B1237 0%, transparent 70%)"
              : "radial-gradient(circle, rgba(224, 242, 254, 0.75) 0%, transparent 70%)",
            opacity: isDark ? 0.5 : 0.8,
          }}
        />
      </div>

      {/* ====================================================================
          SHARED SITE <Navbar /> + ATTACHED SECONDARY SUB-BAR AT TOP OF /app
         ==================================================================== */}
      <Navbar
        showCart={false}
        forceSolidDark={true}
        subBar={
          <div
            className="border-t backdrop-blur-xl transition-colors duration-300 mt-1"
            style={{
              backgroundColor: isDark
                ? "rgba(6, 9, 19, 0.92)"
                : "rgba(248, 249, 247, 0.96)",
              borderColor: tokens.cardBorder,
              color: tokens.textPrimary,
            }}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 sm:h-13 flex items-center justify-between gap-3">
              {/* Left: LEVL: OutPace Aging Badge + Non-Overlapping Section Jump Links */}
              <div className="flex items-center gap-2.5 xl:gap-3.5 min-w-0 flex-1 overflow-x-auto hide-scrollbar">
                <a
                  href="#overview"
                  className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-mono font-bold border shrink-0 whitespace-nowrap"
                  style={{
                    backgroundColor: isDark
                      ? "rgba(14, 165, 233, 0.12)"
                      : "rgba(2, 132, 199, 0.10)",
                    borderColor: isDark
                      ? "rgba(14, 165, 233, 0.35)"
                      : "rgba(2, 132, 199, 0.30)",
                    color: tokens.accentCyan,
                  }}
                >
                  <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                  <span>LEVL: OutPace Aging</span>
                </a>

                <nav className="hidden lg:flex items-center gap-3 xl:gap-4 text-[11.5px] xl:text-xs font-semibold tracking-wide shrink-0">
                  {[
                    { label: "Protocols", href: "#famous-protocols" },
                    { label: "80/20", href: "#adaptive-8020" },
                    { label: "Applets", href: "#modality-applets" },
                    { label: "Intelligence", href: "#core-intelligence" },
                    { label: "Watch", href: "#watch-companion" },
                    { label: "FAQ", href: "#faq" },
                  ].map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="transition-opacity hover:opacity-100 opacity-75 whitespace-nowrap shrink-0"
                    >
                      {item.label}
                    </a>
                  ))}
                  <Link
                    href="/find-your-protocol"
                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] xl:text-xs font-bold border transition-all hover:opacity-100 whitespace-nowrap shrink-0"
                    style={{
                      borderColor: tokens.accentCyan,
                      color: tokens.accentCyan,
                    }}
                  >
                    <Sparkles className="w-3 h-3 shrink-0" />
                    <span>Find My Protocol</span>
                  </Link>
                </nav>
              </div>

              {/* Right: Plain/Science Toggle + Sun/Moon Toggle + VIP Code + Join Early Access */}
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    applyCopyMode(isScience ? "plain" : "science")
                  }
                  title={
                    isScience
                      ? "Switch to Plain English copy"
                      : "Switch to Clinical Science copy"
                  }
                  aria-label={
                    isScience
                      ? "Switch to Plain English copy"
                      : "Switch to Clinical Science copy"
                  }
                  className="hidden md:flex w-8 h-8 rounded-full items-center justify-center border transition-all cursor-pointer hover:scale-105 shrink-0"
                  style={{
                    backgroundColor: isScience
                      ? isDark
                        ? "rgba(167, 139, 250, 0.16)"
                        : "rgba(109, 40, 217, 0.10)"
                      : tokens.cardBg,
                    borderColor: isScience
                      ? isDark
                        ? "rgba(167, 139, 250, 0.45)"
                        : "rgba(109, 40, 217, 0.35)"
                      : tokens.cardBorder,
                  }}
                >
                  {isScience ? (
                    <FlaskConical
                      className="w-3.5 h-3.5 text-purple-400"
                      aria-hidden="true"
                    />
                  ) : (
                    <BookOpen
                      className="w-3.5 h-3.5 text-emerald-400"
                      aria-hidden="true"
                    />
                  )}
                </button>

                <button
                  type="button"
                  onClick={toggleTheme}
                  title={`Switch to ${isDark ? "Light Mode" : "Dark Mode"}`}
                  aria-label={`Switch to ${
                    isDark ? "Light Mode" : "Dark Mode"
                  }`}
                  className="w-8 h-8 rounded-full flex items-center justify-center border transition-all cursor-pointer hover:scale-105 shrink-0"
                  style={{
                    backgroundColor: tokens.cardBg,
                    borderColor: tokens.cardBorder,
                  }}
                >
                  {isDark ? (
                    <Moon className="w-4 h-4 text-sky-400" />
                  ) : (
                    <Sun className="w-4 h-4 text-amber-500" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => openModal("vip")}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer hover:opacity-90 whitespace-nowrap shrink-0"
                  style={{
                    borderColor: tokens.cardBorder,
                    backgroundColor: isDark
                      ? "rgba(255,255,255,0.04)"
                      : "rgba(15,23,42,0.04)",
                  }}
                >
                  <KeyRound className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  <span className="hidden xl:inline">Unlock VIP Code</span>
                  <span className="xl:hidden">VIP Code</span>
                </button>

                <button
                  type="button"
                  onClick={() => openModal("waitlist")}
                  className="inline-flex items-center gap-1 px-3 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-extrabold bg-gradient-to-r from-emerald-500 to-sky-400 text-slate-950 shadow-lg shadow-emerald-500/20 hover:opacity-95 transition-all cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span className="hidden sm:inline">Join Early Access</span>
                  <span className="sm:hidden">Early Access</span>
                  <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                </button>
              </div>
            </div>
          </div>
        }
      />

      <main className="relative z-10 flex-grow">
        {/* ====================================================================
            SECTION 1 — HERO SECTION (#overview)
           ==================================================================== */}
        <section
          id="overview"
          className="pt-8 sm:pt-12 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center scroll-mt-36"
        >
          {/* Top Eyebrow Pill */}
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-mono font-bold tracking-widest uppercase border mb-4"
            style={{
              backgroundColor: isDark
                ? "rgba(14, 165, 233, 0.10)"
                : "rgba(2, 132, 199, 0.10)",
              borderColor: isDark
                ? "rgba(14, 165, 233, 0.30)"
                : "rgba(2, 132, 199, 0.30)",
              color: tokens.accentCyan,
            }}
          >
            <span>✦ LEVL: OUTPACE AGING • PERSONALIZED LONGEVITY PROTOCOLS APP</span>
          </div>

          {/* Main H1 Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.06] max-w-5xl mx-auto mb-5">
            Longevity Science,{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: isDark
                  ? "linear-gradient(135deg, #10B981 0%, #0ea5e9 55%, #e879f9 100%)"
                  : "linear-gradient(135deg, #0D9488 0%, #0284C7 55%, #4F46E5 100%)",
              }}
            >
              Calibrated to Your Biology.
            </span>
          </h1>

          {/* Standout Sub-Headline Banner (Directly below <h1>, all on one line) */}
          <p className="text-lg sm:text-2xl md:text-[28px] lg:text-[34px] font-bold tracking-tight max-w-6xl mx-auto mb-5 leading-snug sm:whitespace-nowrap">
            Identify what <em className="italic font-serif">actually</em> works to{" "}
            <span
              className="bg-clip-text text-transparent font-extrabold whitespace-nowrap"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, #34D399 0%, #38BDF8 50%, #F472B6 100%)",
              }}
            >
              slow your pace of aging.
            </span>
          </p>

          {/* Concise 1–2 Sentence Supporting Description */}
          <p
            className="text-base sm:text-lg max-w-3xl mx-auto leading-relaxed mb-8"
            style={{ color: tokens.textSecondary }}
          >
            {isScience ? (
              <>
                Follow and personalize leading longevity protocols, execute
                modalities with live biometric applets, and track N-of-1
                outcomes across{" "}
                <GlossaryTerm termKey="apob" label="ApoB" theme={previewTheme} />
                ,{" "}
                <GlossaryTerm
                  termKey="vo2max"
                  label="VO₂ max"
                  theme={previewTheme}
                />
                , all 8 biological vectors, and 12 Hallmarks of Aging.
              </>
            ) : (
              "Turn proven longevity routines into one calm daily plan adapted to your sleep, schedule, and labs—with built-in breathwork, sauna, fasting, and watch timers that show what genuinely works for your body."
            )}
          </p>

          {/* Hero CTA Cluster */}
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3.5 sm:gap-4 mb-8">
            <Link
              href="/find-your-protocol"
              className="w-full sm:w-auto px-8 py-4 rounded-full font-extrabold text-sm sm:text-base bg-gradient-to-r from-emerald-500 via-emerald-400 to-sky-400 text-slate-950 shadow-xl shadow-emerald-500/25 hover:scale-[1.02] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Find My Protocol (60s Quiz)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={() => openModal("waitlist")}
              className="w-full sm:w-auto px-7 py-4 rounded-full font-bold text-sm sm:text-base border backdrop-blur-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2 cursor-pointer"
              style={{
                backgroundColor: tokens.cardBg,
                borderColor: tokens.cardBorder,
              }}
            >
              <span>Join Early Access</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => openModal("vip")}
              className="w-full sm:w-auto px-7 py-4 rounded-full font-bold text-sm sm:text-base border backdrop-blur-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2 cursor-pointer"
              style={{
                backgroundColor: tokens.cardBg,
                borderColor: tokens.cardBorder,
              }}
            >
              <KeyRound className="w-4 h-4 text-sky-400" />
              <span>Unlock with VIP Code →</span>
            </button>
          </div>

          {/* Hero Interactive Theme + Plain English / Clinical Science Bar + 4-Screen Primary Toggle */}
          <div className="flex flex-col items-center justify-center gap-3 mb-10">
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <div
                className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-full border backdrop-blur-xl shadow-lg"
                style={{
                  backgroundColor: tokens.cardBg,
                  borderColor: tokens.cardBorder,
                }}
              >
                <span
                  className="text-xs font-mono font-semibold pl-2.5 pr-1"
                  style={{ color: tokens.textSecondary }}
                >
                  Theme:
                </span>
                <button
                  type="button"
                  onClick={() => applyThemeChange("dark")}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    isDark
                      ? "bg-slate-900 text-white shadow-md border border-white/15"
                      : "opacity-70 hover:opacity-100"
                  }`}
                >
                  <span>🌙 Dark</span>
                </button>
                <button
                  type="button"
                  onClick={() => applyThemeChange("light")}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    !isDark
                      ? "bg-white text-slate-900 shadow-md border border-slate-900/10"
                      : "opacity-70 hover:opacity-100"
                  }`}
                >
                  <span>☀️ Light</span>
                </button>
              </div>

              <div
                className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-full border backdrop-blur-xl shadow-lg"
                style={{
                  backgroundColor: tokens.cardBg,
                  borderColor: tokens.cardBorder,
                }}
              >
                <span
                  className="text-xs font-mono font-semibold pl-2.5 pr-1"
                  style={{ color: tokens.textSecondary }}
                >
                  Language:
                </span>
                <button
                  type="button"
                  onClick={() => applyCopyMode("plain")}
                  aria-pressed={!isScience}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    !isScience
                      ? isDark
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/40"
                        : "bg-emerald-50 text-emerald-800 border border-emerald-600/25 shadow-sm"
                      : "opacity-70 hover:opacity-100"
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Plain English</span>
                </button>
                <button
                  type="button"
                  onClick={() => applyCopyMode("science")}
                  aria-pressed={isScience}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    isScience
                      ? isDark
                        ? "bg-purple-500/20 text-purple-200 border border-purple-400/45"
                        : "bg-purple-50 text-purple-800 border border-purple-600/25 shadow-sm"
                      : "opacity-70 hover:opacity-100"
                  }`}
                >
                  <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Clinical Science</span>
                </button>
              </div>
            </div>

            {/* Step 3.1: Primary Interactive Toggle on the Hero Phone Frame */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {HERO_SCREEN_OPTIONS.map((tab) => {
                const isSelected = heroActiveSlug === tab.slug;
                return (
                  <button
                    key={tab.slug}
                    type="button"
                    onClick={() => setHeroActiveSlug(tab.slug)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-gradient-to-r from-emerald-500 to-sky-400 text-slate-950 border-emerald-400 shadow-md shadow-emerald-500/20"
                        : "opacity-75 hover:opacity-100"
                    }`}
                    style={
                      !isSelected
                        ? {
                            backgroundColor: tokens.cardBg,
                            borderColor: tokens.cardBorder,
                          }
                        : undefined
                    }
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Hero Visual: Real @3x Retina Screenshots Inside <RealPhoneFrame /> */}
          <div className="relative max-w-6xl mx-auto pt-2 pb-6">
            {/* Mobile Single Active Phone */}
            <div className="block lg:hidden">
              <RealPhoneFrame
                src={getShowcaseImage(activeHeroOption.slug, previewTheme)}
                theme={previewTheme}
                alt={activeHeroOption.caption}
                priority="high"
                caption={activeHeroOption.caption}
              />
            </div>

            {/* Desktop 3-Phone Perspective Stage (All Real @3x Retina Screenshots) */}
            <div className="hidden lg:flex items-center justify-center relative min-h-[620px]">
              {/* Left Tilted Phone (-8deg, scale-90): Adjacent Hero View */}
              <div
                onClick={() => setHeroActiveSlug(leftHeroOption.slug)}
                title={`Click to focus: ${leftHeroOption.label}`}
                className="transform -rotate-[8deg] scale-90 -mr-10 z-10 hover:z-30 hover:rotate-0 hover:scale-95 transition-all duration-500 cursor-pointer"
              >
                <RealPhoneFrame
                  src={getShowcaseImage(leftHeroOption.slug, previewTheme)}
                  theme={previewTheme}
                  alt={leftHeroOption.caption}
                  priority="default"
                  size="hero"
                  caption={leftHeroOption.label}
                />
              </div>

              {/* Center Foreground Phone: Active Selected Hero Tab */}
              <div className="z-20 transform scale-100 hover:scale-[1.02] transition-all duration-500">
                <RealPhoneFrame
                  src={getShowcaseImage(activeHeroOption.slug, previewTheme)}
                  theme={previewTheme}
                  alt={activeHeroOption.caption}
                  priority="high"
                  size="hero"
                  caption={activeHeroOption.caption}
                />
              </div>

              {/* Right Tilted Phone (+8deg, scale-90): Next Hero View */}
              <div
                onClick={() => setHeroActiveSlug(rightHeroOption.slug)}
                title={`Click to focus: ${rightHeroOption.label}`}
                className="transform rotate-[8deg] scale-90 -ml-10 z-10 hover:z-30 hover:rotate-0 hover:scale-95 transition-all duration-500 cursor-pointer"
              >
                <RealPhoneFrame
                  src={getShowcaseImage(rightHeroOption.slug, previewTheme)}
                  theme={previewTheme}
                  alt={rightHeroOption.caption}
                  priority="default"
                  size="hero"
                  caption={rightHeroOption.label}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            NATIVE PLATFORM & HEALTHKIT / HEALTH CONNECT SYNC STRIP
           ==================================================================== */}
        <section
          aria-label="Supported platforms and methodology"
          className="border-y py-4 backdrop-blur-xl"
          style={{
            backgroundColor: isDark
              ? "rgba(9, 13, 25, 0.72)"
              : "rgba(255, 255, 255, 0.80)",
            borderColor: tokens.cardBorder,
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-mono">
            <span className="inline-flex items-center gap-2 font-semibold">
              <Smartphone
                className="w-3.5 h-3.5 shrink-0"
                style={{ color: tokens.accentCyan }}
                aria-hidden="true"
              />
              <span>iOS · Android · Web</span>
            </span>
            <span aria-hidden="true" className="hidden sm:inline opacity-25">
              |
            </span>
            <a
              href="#watch-companion"
              className="inline-flex items-center gap-2 font-semibold hover:opacity-100 opacity-90 transition-opacity"
            >
              <Watch
                className="w-3.5 h-3.5 shrink-0"
                style={{ color: tokens.accentEmerald }}
                aria-hidden="true"
              />
              <span>Apple Watch &amp; Wear OS</span>
            </a>
            <span aria-hidden="true" className="hidden sm:inline opacity-25">
              |
            </span>
            <span
              className="inline-flex items-center gap-2"
              style={{ color: tokens.textSecondary }}
            >
              <Activity
                className="w-3.5 h-3.5 shrink-0"
                style={{ color: tokens.accentEmerald }}
                aria-hidden="true"
              />
              <span>Syncs with Apple HealthKit &amp; Health Connect</span>
            </span>
            <span aria-hidden="true" className="hidden md:inline opacity-25">
              |
            </span>
            <Link
              href="/whitepaper"
              className="inline-flex items-center gap-1.5 font-semibold hover:underline"
              style={{ color: tokens.accentCyan }}
            >
              <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Methodology Whitepaper →</span>
            </Link>
          </div>
        </section>

        {/* ====================================================================
            CLOSED-LOOP DUAL-BAND MARQUEE (RIGHT UNDER HERO & PLATFORM STRIP)
           ==================================================================== */}
        <ProtocolScopeMarquee theme={previewTheme} />

        {/* ====================================================================
            SECTION 2 — "LEADING PROTOCOLS × PERSONALIZED TO YOU" (#famous-protocols)
            Single-Screen 2-Column Layout: Left Header + 5 Clickable Protocol Cards | Right Synced <RealPhoneFrame />
           ==================================================================== */}
        <section
          id="famous-protocols"
          className="py-14 lg:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-28"
        >
          <div id="mastermind-stacks" className="scroll-mt-28" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left 6 Cols: Compact Header + 5 Click-to-Expand Leading Protocol Cards */}
            <div className="lg:col-span-6 space-y-4">
              <div>
                <span
                  className="text-xs font-mono uppercase tracking-widest font-bold block mb-2"
                  style={{ color: tokens.accentCyan }}
                >
                  LEADING PROTOCOLS × PERSONALIZED TO YOU
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-2.5 leading-tight">
                  <span className="block">
                    Follow Leading Longevity Protocols.
                  </span>
                  <span className="inline-flex items-baseline mt-0.5 whitespace-nowrap">
                    <span
                      className="bg-clip-text text-transparent mr-[0.26em]"
                      style={{
                        backgroundImage: isDark
                          ? "linear-gradient(135deg, #0ea5e9 0%, #10B981 100%)"
                          : "linear-gradient(135deg, #0284C7 0%, #0D9488 100%)",
                      }}
                    >
                      Personalized to <em className="italic">Your</em>
                    </span>
                    <span
                      onClick={() =>
                        setRotatingWordIdx(
                          (prev) =>
                            (prev + 1) % ROTATING_PERSONALIZATION_WORDS.length
                        )
                      }
                      title="Click to cycle"
                      className="inline-grid text-left cursor-pointer align-baseline"
                    >
                      {ROTATING_PERSONALIZATION_WORDS.map((word, idx) => {
                        const isActive = idx === rotatingWordIdx;
                        return (
                          <span
                            key={word}
                            aria-hidden={!isActive}
                            className={`col-start-1 row-start-1 justify-self-start text-left bg-clip-text text-transparent transition-all duration-300 whitespace-nowrap ${
                              isActive
                                ? "opacity-100 translate-y-0"
                                : "opacity-0 translate-y-2 pointer-events-none select-none"
                            }`}
                            style={{
                              backgroundImage: isDark
                                ? "linear-gradient(135deg, #10B981 0%, #38BDF8 45%, #e879f9 100%)"
                                : "linear-gradient(135deg, #0D9488 0%, #0284C7 45%, #4F46E5 100%)",
                            }}
                          >
                            {word}
                          </span>
                        );
                      })}
                    </span>
                  </span>
                </h2>
                <p
                  className="text-sm sm:text-base leading-relaxed"
                  style={{ color: tokens.textSecondary }}
                >
                  Famous routines were built for one person’s lab panels, budget,
                  and schedule—not yours. Click any protocol below to see its
                  live{" "}
                  <strong style={{ color: tokens.textPrimary }}>
                    LEVL: OutPace Aging
                  </strong>{" "}
                  screen and how it adapts to your biology in one tap.
                </p>
              </div>

              {/* 5 Click-to-Expand Protocol Cards (Only Active Card Expands) */}
              <div className="space-y-2.5">
                {LEADING_PROTOCOLS.map((proto) => {
                  const isSelected = proto.id === selectedProtocolId;
                  const panelId = `protocol-panel-${proto.id}`;
                  return (
                    <div
                      key={proto.id}
                      className="rounded-2xl border backdrop-blur-xl transition-all"
                      style={{
                        backgroundColor: isSelected
                          ? isDark
                            ? "rgba(15, 23, 42, 0.88)"
                            : "#FFFFFF"
                          : tokens.cardBg,
                        borderColor: isSelected
                          ? isDark
                            ? "rgba(56, 189, 248, 0.42)"
                            : "rgba(2, 132, 199, 0.38)"
                          : tokens.cardBorder,
                        boxShadow: isSelected
                          ? isDark
                            ? "0 12px 30px -14px rgba(14, 165, 233, 0.25)"
                            : "0 12px 26px -14px rgba(15, 23, 42, 0.14)"
                          : "none",
                      }}
                    >
                      <h3 className="m-0">
                        <button
                          type="button"
                          aria-expanded={isSelected}
                          aria-controls={panelId}
                          onClick={() => setSelectedProtocolId(proto.id)}
                          className="w-full px-4 py-3 sm:px-5 sm:py-3.5 text-left flex items-center justify-between gap-3 cursor-pointer"
                        >
                          <span className="flex items-center gap-3 min-w-0">
                            <span className="text-lg leading-none shrink-0">
                              {proto.emoji}
                            </span>
                            <span className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 min-w-0">
                              <span className="font-bold text-sm sm:text-[15px] tracking-tight">
                                {proto.title}
                              </span>
                              <span
                                className="text-[11px] font-mono"
                                style={{ color: tokens.textSecondary }}
                              >
                                {proto.badge}
                              </span>
                            </span>
                          </span>

                          <ChevronDown
                            className={`w-4 h-4 shrink-0 transition-transform ${
                              isSelected
                                ? "rotate-180 opacity-100"
                                : "opacity-50"
                            }`}
                          />
                        </button>
                      </h3>

                      {isSelected && (
                        <div
                          id={panelId}
                          className="px-4 sm:px-5 pb-4 pt-3 border-t space-y-3 text-xs sm:text-sm"
                          style={{ borderColor: tokens.cardBorder }}
                        >
                          <p
                            className="leading-relaxed m-0"
                            style={{ color: tokens.textSecondary }}
                          >
                            {isScience ? proto.clinicalWhy : proto.plainWhy}
                          </p>

                          <dl
                            className="space-y-1.5 pt-2.5 border-t m-0 text-xs"
                            style={{ borderColor: tokens.cardBorder }}
                          >
                            <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2.5">
                              <dt
                                className="font-mono text-[10.5px] uppercase tracking-wider font-semibold shrink-0 sm:w-24"
                                style={{ color: tokens.accentEmerald }}
                              >
                                Auto-adapted
                              </dt>
                              <dd className="m-0 leading-snug">
                                <span
                                  className="line-through opacity-60 mr-1.5"
                                  style={{ color: tokens.textSecondary }}
                                >
                                  {proto.adjustedFrom}
                                </span>
                                <span className="font-semibold">
                                  → {proto.adjustedTo}
                                </span>
                              </dd>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2.5">
                              <dt
                                className="font-mono text-[10.5px] uppercase tracking-wider font-semibold shrink-0 sm:w-24"
                                style={{ color: tokens.textSecondary }}
                              >
                                Key anchors
                              </dt>
                              <dd
                                className="m-0 leading-snug"
                                style={{ color: tokens.textSecondary }}
                              >
                                {proto.coreAnchors}
                              </dd>
                            </div>
                          </dl>

                          <div
                            className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t text-[11px] font-mono"
                            style={{ borderColor: tokens.cardBorder }}
                          >
                            <span style={{ color: tokens.textSecondary }}>
                              Est. {proto.scoreLine}
                            </span>
                            <button
                              type="button"
                              onClick={() => openModal("waitlist")}
                              className="inline-flex items-center gap-1 font-bold hover:underline cursor-pointer"
                              style={{ color: tokens.accentCyan }}
                            >
                              <span>Personalize</span>
                              <ArrowRight className="w-3 h-3" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right 6 Cols: Quick Protocol Switcher Pills + Prominent Synced Real @3x Screenshot */}
            <div className="lg:col-span-6 flex flex-col items-center">
              <div className="flex flex-wrap items-center justify-center gap-1.5 mb-3">
                {LEADING_PROTOCOLS.map((proto) => {
                  const active = proto.id === selectedProtocolId;
                  return (
                    <button
                      key={proto.id}
                      type="button"
                      onClick={() => setSelectedProtocolId(proto.id)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition-all cursor-pointer ${
                        active
                          ? "bg-sky-400 text-slate-950 border-sky-300 shadow-md"
                          : "opacity-75 hover:opacity-100"
                      }`}
                      style={
                        !active
                          ? {
                              backgroundColor: tokens.cardBg,
                              borderColor: tokens.cardBorder,
                            }
                          : undefined
                      }
                    >
                      {proto.emoji}{" "}
                      {proto.id === "combined"
                        ? "Combined"
                        : proto.title.split(" — ")[0].split(" ").slice(-1)[0]}
                    </button>
                  );
                })}
              </div>

              <RealPhoneFrame
                src={getShowcaseImage(
                  activeProtocolSpec.screenshotSlug,
                  previewTheme
                )}
                theme={previewTheme}
                aspect={activeProtocolSpec.aspect || "iphone"}
                alt={`LEVL: OutPace Aging — ${activeProtocolSpec.shortName}`}
                caption={`${activeProtocolSpec.shortName} (${activeProtocolSpec.badge})`}
              />
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 3 (#adaptive-8020):
            "Toggle Your Biology & Daily Reality"
            Interactive 80/20 Survival Shield + Synced <RealPhoneFrame />
           ==================================================================== */}
        <section
          id="adaptive-8020"
          className="py-14 lg:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-28"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div>
                <span
                  className="text-xs font-mono uppercase tracking-widest font-bold block mb-2"
                  style={{ color: tokens.duskIndigo }}
                >
                  {isScience
                    ? "TRY IT LIVE • ADAPTIVE ROUTINE GOVERNOR"
                    : "TRY IT LIVE • BUILT FOR REAL LIFE"}
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-2.5 leading-tight">
                  {isScience ? (
                    <>
                      Toggle Your Biology &amp; Daily Reality:{" "}
                      <span style={{ color: tokens.accentEmerald }}>
                        80/20 Survival Shield &amp; Poor Sleep Triage.
                      </span>
                    </>
                  ) : (
                    <>
                      Busy Day or Rough Sleep?{" "}
                      <span style={{ color: tokens.accentEmerald }}>
                        Flip the 80/20 Survival Shield.
                      </span>
                    </>
                  )}
                </h2>
                <p
                  className="text-sm sm:text-base leading-relaxed"
                  style={{ color: tokens.textSecondary }}
                >
                  {isScience
                    ? "Rigid 25-step protocols trigger all-or-nothing drop-off on travel days and low-HRV mornings. Toggle a scenario below, pick which swaps to keep, and apply them to compress today’s routine without losing your streak."
                    : "Most health apps fall apart the first time you travel or sleep five hours. Test the shield below—pick your scenario, check off the swaps you want, and hit Apply to shrink today’s routine while keeping your streak safe."}
                </p>
              </div>

              <InteractiveSurvivalShield
                theme={previewTheme}
                copyMode={copyMode}
                scenario={survivalScenario}
                onScenarioChange={handleSurvivalScenarioChange}
                selectedIds={survivalSelectedIds}
                onToggleId={handleToggleSurvivalId}
                onSelectAll={() =>
                  setSurvivalSelectedIds(
                    SURVIVAL_ADJUSTMENTS.map((a) => a.id)
                  )
                }
                onClearAll={() => setSurvivalSelectedIds([])}
                applied={survivalApplied}
                onApply={() => setSurvivalApplied(true)}
                onEditSwaps={() => setSurvivalApplied(false)}
              />
            </div>

            {/* Right 6 Cols: Synced Real @3x Screenshot Inside <RealPhoneFrame /> */}
            <div className="lg:col-span-6 flex flex-col items-center">
              <RealPhoneFrame
                src={survivalPhoneSrc}
                theme={previewTheme}
                alt={`LEVL: OutPace Aging — ${survivalPhoneCaption}`}
                caption={survivalPhoneCaption}
              />
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 4 (#modality-applets):
            "Modality-Specific Interactive Applets"
            Single-Screen Layout: Left Header + 2x4 Applet Selector Grid + Active Detail Card | Right <RealPhoneFrame />
           ==================================================================== */}
        <section
          id="modality-applets"
          className="py-14 lg:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-28"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left 6 Cols: Section Header + 2x4 Compact Selector Grid + Active Applet Clinical Spec Card */}
            <div className="lg:col-span-6 space-y-4">
              <div>
                <span
                  className="text-xs font-mono uppercase tracking-widest font-bold block mb-2"
                  style={{ color: tokens.accentEmerald }}
                >
                  MODALITY-SPECIFIC INTERACTIVE APPLETS
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                  Don’t Just Check a Box.{" "}
                  <span
                    className="bg-clip-text text-transparent"
                    style={{
                      backgroundImage: isDark
                        ? "linear-gradient(135deg, #10B981 0%, #38BDF8 60%, #A855F7 100%)"
                        : "linear-gradient(135deg, #0D9488 0%, #0284C7 60%, #4F46E5 100%)",
                    }}
                  >
                    Execute Every Modality with Built-In Clinical Applets.
                  </span>
                </h2>
              </div>

              {/* 2-Wide Compact Applet Selector Grid (Mobile & Desktop) */}
              <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
                {MODALITY_APPLETS.map((applet) => {
                  const isSelected = applet.id === activeAppletId;
                  return (
                    <button
                      key={applet.id}
                      type="button"
                      onClick={() => setActiveAppletId(applet.id)}
                      className="p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl border text-left flex items-center justify-between gap-1.5 sm:gap-2.5 transition-all cursor-pointer hover:scale-[1.01] min-w-0"
                      style={{
                        backgroundColor: isSelected
                          ? isDark
                            ? "rgba(14, 165, 233, 0.14)"
                            : "rgba(224, 242, 254, 0.80)"
                          : tokens.cardBg,
                        borderColor: isSelected
                          ? tokens.accentCyan
                          : tokens.cardBorder,
                        boxShadow: isSelected
                          ? "0 0 22px -6px rgba(14, 165, 233, 0.30)"
                          : "none",
                      }}
                    >
                      <span className="flex items-center gap-2 sm:gap-2.5 min-w-0">
                        <span className="text-base sm:text-xl leading-none shrink-0">
                          {applet.emoji}
                        </span>
                        <span className="min-w-0">
                          <span className="flex items-center gap-1 sm:gap-1.5 min-w-0">
                            <span className="sm:hidden block font-extrabold text-[11.5px] leading-tight tracking-tight truncate">
                              {applet.mobileTitle}
                            </span>
                            <span className="hidden sm:block font-extrabold text-sm tracking-tight truncate">
                              {applet.title}
                            </span>
                            {applet.hasVideo && (
                              <span
                                className={`text-[8.5px] sm:text-[9px] font-mono font-bold uppercase px-1 sm:px-1.5 py-0.5 rounded-full border shrink-0 leading-none ${
                                  isDark
                                    ? "bg-amber-400/18 text-amber-300 border-amber-400/35"
                                    : "bg-amber-100 text-amber-800 border-amber-500/35"
                                }`}
                              >
                                Live
                              </span>
                            )}
                          </span>
                          <span
                            className="block text-[9.5px] sm:text-[11px] font-mono truncate mt-0.5 sm:mt-0"
                            style={{ color: tokens.accentCyan }}
                          >
                            {applet.subtitle}
                          </span>
                        </span>
                      </span>
                      <span
                        className={`hidden sm:block w-2 h-2 rounded-full shrink-0 ${
                          isSelected ? "bg-sky-400" : "bg-white/15"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Active Applet Expanded Clinical Detail Box */}
              <div
                className="p-4 sm:p-5 rounded-3xl border backdrop-blur-xl space-y-2.5"
                style={{
                  backgroundColor: tokens.cardBg,
                  borderColor: tokens.accentCyan,
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{activeAppletSpec.emoji}</span>
                    <h3 className="text-base sm:text-lg font-extrabold">
                      {activeAppletSpec.title}
                    </h3>
                  </div>
                  <span
                    className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full border"
                    style={{
                      borderColor: tokens.cardBorder,
                      color: tokens.accentCyan,
                    }}
                  >
                    {activeAppletSpec.subtitle}
                  </span>
                </div>
                <p
                  className="text-xs sm:text-sm leading-relaxed"
                  style={{ color: tokens.textSecondary }}
                >
                  {isScience
                    ? activeAppletSpec.detailsScience
                    : activeAppletSpec.detailsPlain}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {activeAppletSpec.badges.map((b) => (
                    <span
                      key={b}
                      className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-semibold"
                    >
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right 6 Cols: Prominent Synced <RealPhoneFrame /> (+ Live 4-7-8 Zen, Synced Watch & Global Zen Toggle) */}
            <div className="lg:col-span-6 flex flex-col items-center">
              <div className="flex flex-wrap items-center justify-center gap-2 mb-3">
                {isBreathwork && (
                  <div
                    className="inline-flex items-center gap-1 p-1 rounded-full border text-[11px] font-mono font-bold"
                    style={{
                      backgroundColor: tokens.cardBg,
                      borderColor: tokens.cardBorder,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setBreathworkVariant("478")}
                      aria-pressed={breathworkVariant === "478"}
                      className={`px-3 py-1 rounded-full transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                        breathworkVariant === "478"
                          ? "bg-amber-400 text-slate-950 shadow-sm"
                          : "opacity-75 hover:opacity-100"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`w-1.5 h-1.5 rounded-full ${
                          breathworkVariant === "478"
                            ? "bg-slate-950"
                            : "bg-amber-400"
                        }`}
                      />
                      <span>4-7-8 + Watch</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setBreathworkVariant("cyclic")}
                      aria-pressed={breathworkVariant === "cyclic"}
                      className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                        breathworkVariant === "cyclic"
                          ? "bg-sky-400 text-slate-950 shadow-sm"
                          : "opacity-75 hover:opacity-100"
                      }`}
                    >
                      Cyclic Sighing
                    </button>
                  </div>
                )}

                {activeAppletHasZen ? (
                  <button
                    type="button"
                    role="switch"
                    aria-checked={appletZenMode}
                    onClick={() => setAppletZenMode((z) => !z)}
                    className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-[11px] font-mono font-bold transition-all cursor-pointer ${
                      appletZenMode
                        ? isDark
                          ? "bg-cyan-400/18 border-cyan-300/55 text-cyan-200 shadow-[0_0_18px_-4px_rgba(34,211,238,0.45)]"
                          : "bg-slate-900 border-slate-900 text-white shadow-sm"
                        : "opacity-85 hover:opacity-100"
                    }`}
                    style={
                      !appletZenMode
                        ? {
                            backgroundColor: tokens.cardBg,
                            borderColor: tokens.cardBorder,
                          }
                        : undefined
                    }
                  >
                    <Sparkles
                      className={`w-3.5 h-3.5 ${
                        appletZenMode ? "text-cyan-300" : "opacity-70"
                      }`}
                      aria-hidden="true"
                    />
                    <span>Zen Mode</span>
                    <span
                      aria-hidden="true"
                      className={`relative inline-flex h-4 w-7 items-center rounded-full transition-colors ${
                        appletZenMode
                          ? "bg-cyan-400"
                          : isDark
                            ? "bg-white/15"
                            : "bg-slate-300"
                      }`}
                    >
                      <span
                        className={`inline-block h-3 w-3 rounded-full bg-white shadow transition-transform ${
                          appletZenMode ? "translate-x-3.5" : "translate-x-0.5"
                        }`}
                      />
                    </span>
                  </button>
                ) : (
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[10.5px] font-mono"
                    style={{
                      backgroundColor: tokens.cardBg,
                      borderColor: tokens.cardBorder,
                      color: tokens.textSecondary,
                    }}
                  >
                    Dosing calculator · Full controls always visible
                  </span>
                )}
              </div>

              <div className="relative flex flex-col items-center">
                <RealPhoneFrame
                  src={activeAppletSrc}
                  videoSrc={activeAppletVideoSrc}
                  videoBg="#05070c"
                  videoRef={isBreathwork ? breathPhoneVideoRef : undefined}
                  theme={previewTheme}
                  alt={activeAppletCaption}
                  caption={activeAppletCaption}
                  overlay={
                    activeAppletHasZen ? (
                      isAppletShowingZen ? (
                        <button
                          type="button"
                          onClick={() => setAppletZenMode(false)}
                          aria-label="Exit Zen Mode"
                          title="Tap anywhere to exit Zen Mode"
                          className="absolute inset-0 z-10 w-full h-full cursor-pointer bg-transparent focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-cyan-300"
                        />
                      ) : (
                        <button
                          type="button"
                          onClick={() => setAppletZenMode(true)}
                          aria-label="Enter Zen Mode"
                          title="Tap Zen to switch to Zen Mode"
                          style={{
                            left: `${activeAppletZenLeftPct}%`,
                            top: "0.55%",
                            width: "18.5%",
                            height: "5.1%",
                          }}
                          className="absolute z-10 rounded-xl cursor-pointer bg-transparent ring-1 ring-cyan-300/35 hover:bg-cyan-300/15 hover:ring-2 hover:ring-cyan-300/85 hover:shadow-[0_0_14px_rgba(34,211,238,0.5)] focus-visible:ring-2 focus-visible:ring-cyan-300 transition-all"
                        />
                      )
                    ) : undefined
                  }
                />

                {/* Synced Companion Apple Watch breathing in lockstep with 4-7-8 Zen */}
                {isBreathwork &&
                  breathworkVariant === "478" &&
                  isAppletShowingZen && (
                    <>
                      <div className="hidden sm:flex flex-col items-center absolute -right-12 lg:-right-8 xl:-right-14 bottom-16 z-20 pointer-events-none">
                        <WatchVideoFrame
                          videoSrc={`/videos/app-showcase/watch-breathwork-478.mp4?v=${SHOWCASE_CACHE_BUST}`}
                          posterSrc={`/images/app-showcase/watch-breathwork-478-poster.png?v=${SHOWCASE_CACHE_BUST}`}
                          alt="Synced Apple Watch 4-7-8 Deep Sleep Silk Lotus"
                          theme={previewTheme}
                          glow="rgba(251, 191, 36, 0.34)"
                          syncSourceRef={breathPhoneVideoRef}
                          className="w-[132px] lg:w-[138px] xl:w-[152px]"
                        />
                        <span
                          className={`mt-1.5 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border backdrop-blur-md ${
                            isDark
                              ? "bg-slate-950/85 border-amber-400/35 text-amber-300"
                              : "bg-white/95 border-amber-600/30 text-amber-800 shadow-sm"
                          }`}
                        >
                          Synced · watchOS
                        </span>
                      </div>

                      <div className="flex sm:hidden flex-col items-center mt-5">
                        <WatchVideoFrame
                          videoSrc={`/videos/app-showcase/watch-breathwork-478.mp4?v=${SHOWCASE_CACHE_BUST}`}
                          posterSrc={`/images/app-showcase/watch-breathwork-478-poster.png?v=${SHOWCASE_CACHE_BUST}`}
                          alt="Synced Apple Watch 4-7-8 Deep Sleep Silk Lotus"
                          theme={previewTheme}
                          glow="rgba(251, 191, 36, 0.34)"
                          className="w-[156px]"
                        />
                        <span
                          className="mt-1.5 text-[10px] font-mono font-semibold"
                          style={{ color: tokens.dawnAmber }}
                        >
                          Synced Apple Watch · 4-7-8 Silk Lotus
                        </span>
                      </div>
                    </>
                  )}
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 5 (#core-intelligence):
            "Identify what actually works to slow your pace of aging"
            Single-Screen Layout: Left <RealPhoneFrame /> | Right Header + 6 Compact Intelligence Cards
           ==================================================================== */}
        <section
          id="core-intelligence"
          className="py-14 lg:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-28"
        >
          <div id="vector-score" className="scroll-mt-28" />
          <div id="clinical-evidence" className="scroll-mt-28" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left 6 Cols: Prominent Synced <RealPhoneFrame /> (+ Live 144-Emotion Map Pan Video) */}
            <div className="lg:col-span-6 flex justify-center order-2 lg:order-1">
              <RealPhoneFrame
                src={getShowcaseImage(
                  activeIntelSpec.slug,
                  activeIntelSpec.id === "emotion-checkin"
                    ? "light"
                    : previewTheme
                )}
                videoSrc={
                  activeIntelSpec.id === "emotion-checkin"
                    ? `/videos/app-showcase/emotion-map-pan.mp4?v=${SHOWCASE_CACHE_BUST}`
                    : undefined
                }
                videoBg="#f8f9f7"
                theme={previewTheme}
                alt={activeIntelSpec.caption}
                caption={activeIntelSpec.caption}
              />
            </div>

            {/* Right 6 Cols: Compact Section Header + 6 Click-to-Expand Intelligence Cards */}
            <div className="lg:col-span-6 space-y-4 order-1 lg:order-2">
              <div>
                <span
                  className="text-xs font-mono uppercase tracking-widest font-bold block mb-2"
                  style={{ color: tokens.accentCyan }}
                >
                  BIOLOGICAL INTELLIGENCE &amp; OUTCOME ATTRIBUTION ENGINE
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-2.5 leading-tight">
                  Identify what <em className="italic font-serif">actually</em>{" "}
                  works to{" "}
                  <span
                    className="bg-clip-text text-transparent"
                    style={{
                      backgroundImage:
                        "linear-gradient(135deg, #34D399 0%, #38BDF8 50%, #F472B6 100%)",
                    }}
                  >
                    slow your pace of aging
                  </span>
                </h2>
                <p
                  className="text-sm sm:text-base leading-relaxed"
                  style={{ color: tokens.textSecondary }}
                >
                  <strong style={{ color: tokens.textPrimary }}>
                    LEVL: OutPace Aging
                  </strong>{" "}
                  closes the loop—connecting your daily adherence to your 0–100
                  Longevity Score, N-of-1 Biomarker Attribution, Hallmarks of
                  Aging Radar, Functional Age Testing, and AI Coach.
                </p>
              </div>

              <div className="space-y-2">
                {CORE_INTELLIGENCE_CARDS.map((card) => {
                  const isSelected = card.id === activeIntelId;
                  const panelId = `intel-panel-${card.id}`;
                  return (
                    <div
                      key={card.id}
                      className="rounded-2xl border backdrop-blur-xl transition-all"
                      style={{
                        backgroundColor: isSelected
                          ? isDark
                            ? "rgba(16, 185, 129, 0.12)"
                            : "rgba(209, 250, 229, 0.70)"
                          : tokens.cardBg,
                        borderColor: isSelected
                          ? tokens.accentEmerald
                          : tokens.cardBorder,
                        boxShadow: isSelected
                          ? "0 0 22px -6px rgba(16, 185, 129, 0.28)"
                          : "none",
                      }}
                    >
                      <h3 className="m-0">
                        <button
                          type="button"
                          aria-expanded={isSelected}
                          aria-controls={panelId}
                          onClick={() => setActiveIntelId(card.id)}
                          className="w-full px-4 py-3 sm:px-5 sm:py-3.5 text-left flex items-center justify-between gap-3 cursor-pointer"
                        >
                          <span className="flex items-center gap-3 min-w-0">
                            <span className="text-xl leading-none shrink-0">
                              {card.emoji}
                            </span>
                            <span className="flex flex-wrap items-center gap-2 min-w-0">
                              <span className="font-extrabold text-sm sm:text-base tracking-tight">
                                {card.title}
                              </span>
                              <span
                                className="text-[11px] font-mono font-normal px-2 py-0.5 rounded-full border"
                                style={{
                                  borderColor: tokens.cardBorder,
                                  color: tokens.accentEmerald,
                                }}
                              >
                                {card.subtitle}
                              </span>
                              {card.hasVideo && (
                                <span
                                  className={`text-[9.5px] font-mono font-bold uppercase px-1.5 py-0.5 rounded-full border leading-none ${
                                    isDark
                                      ? "bg-amber-400/18 text-amber-300 border-amber-400/35"
                                      : "bg-amber-100 text-amber-800 border-amber-500/35"
                                  }`}
                                >
                                  Live
                                </span>
                              )}
                            </span>
                          </span>

                          <ChevronDown
                            className={`w-4 h-4 shrink-0 transition-transform ${
                              isSelected
                                ? "rotate-180 text-emerald-400"
                                : "opacity-60"
                            }`}
                          />
                        </button>
                      </h3>

                      {/* Expanded Details (Shown ONLY when expanded) */}
                      {isSelected && (
                        <div
                          id={panelId}
                          className="px-4 sm:px-5 pb-3.5 pt-2.5 border-t space-y-2 text-xs sm:text-sm leading-relaxed"
                          style={{
                            borderColor: tokens.cardBorder,
                            color: tokens.textSecondary,
                          }}
                        >
                          <p>
                            {isScience ? card.detailsScience : card.detailsPlain}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {card.badges.map((b) => (
                              <span
                                key={b}
                                className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-sky-500/15 text-sky-400 border border-sky-500/30 font-semibold"
                              >
                                {b}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            REAL INPUTS (NUTRITION 2.0 + BLOODWORK + WEARABLES) & CONSOLIDATION
           ==================================================================== */}
        <RealInputsSection theme={previewTheme} copyMode={copyMode} />

        {/* ====================================================================
            APPLE WATCH (watchOS) & WEAR OS COMPANION (#watch-companion)
           ==================================================================== */}
        <WatchCompanionSection theme={previewTheme} copyMode={copyMode} />

        {/* ====================================================================
            COMPRESSED 4-COLUMN CIRCADIAN SPACING STRIP (#circadian-engine)
           ==================================================================== */}
        <section
          id="circadian-engine"
          className="py-12 lg:py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-28"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6">
            <div>
              <span
                className="text-[11px] font-mono uppercase tracking-[0.16em] font-bold block mb-1.5"
                style={{ color: tokens.dawnAmber }}
              >
                BIOLOGICAL SPACING · AUTOMATIC GUARDRAILS
              </span>
              <h2 className="text-xl sm:text-3xl font-extrabold tracking-tight">
                Right Habit. Right Dose.{" "}
                <span style={{ color: tokens.dawnAmber }}>
                  Right Biological Hour.
                </span>
              </h2>
            </div>
            <p
              className="text-xs sm:text-sm max-w-md leading-relaxed"
              style={{ color: tokens.textSecondary }}
            >
              {isScience
                ? "Timing clashes are resolved automatically across all 4 circadian windows—tap any dotted term to preview the in-app glossary."
                : "Some healthy habits work better apart. LEVL automatically places your day across 4 windows so nothing works against you."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {CIRCADIAN_SPACING_RULES.map((slot, idx) => {
              const accent = isDark ? slot.darkAccent : slot.lightAccent;
              return (
                <div
                  key={slot.id}
                  className="rounded-2xl border backdrop-blur-xl overflow-hidden flex flex-col"
                  style={{
                    backgroundColor: tokens.cardBg,
                    borderColor: tokens.cardBorder,
                  }}
                >
                  <div
                    className="h-1 w-full"
                    style={{
                      background: `linear-gradient(90deg, ${accent}, ${accent}66)`,
                    }}
                  />
                  <div className="p-4 sm:p-5 flex-1 flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono font-bold">
                      <span style={{ color: accent }}>
                        0{idx + 1} · {slot.label.toUpperCase()}
                      </span>
                      <span
                        className="px-2 py-0.5 rounded-full"
                        style={{
                          backgroundColor: `${accent}1A`,
                          color: accent,
                        }}
                      >
                        {slot.window}
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-base font-extrabold tracking-tight leading-snug">
                      {slot.rule}
                    </h3>
                    <p
                      className="text-xs leading-relaxed m-0"
                      style={{ color: tokens.textSecondary }}
                    >
                      {isScience ? (
                        <>
                          {slot.sciencePrefix}
                          <GlossaryTerm
                            termKey={slot.glossaryKey}
                            label={slot.glossaryLabel}
                            theme={previewTheme}
                          />
                          {slot.scienceSuffix}
                        </>
                      ) : (
                        slot.plainNote
                      )}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ====================================================================
            INTERACTIVE SANDBOX: 3-PROTOCOL BLUEPRINT BUDGET & TIME SLICER
           ==================================================================== */}
        <section className="py-10 lg:py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <BlueprintBudgetTimeSlicer
            theme={previewTheme}
            copyMode={copyMode}
          />
        </section>

        {/* ====================================================================
            BOTTOM CONVERSION BANNER & 5-QUESTION FAQ (#faq)
           ==================================================================== */}
        <section
          id="faq"
          className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto scroll-mt-28"
        >
          {/* Bottom Dual-CTA Conversion Card */}
          <div
            className="rounded-[36px] border p-8 sm:p-12 text-center backdrop-blur-xl shadow-2xl mb-20 relative overflow-hidden"
            style={{
              backgroundColor: tokens.cardBg,
              borderColor: tokens.cardBorder,
            }}
          >
            <div
              aria-hidden="true"
              className="absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-[250px] rounded-full blur-3xl pointer-events-none opacity-40"
              style={{
                background:
                  "radial-gradient(circle, #10B981 0%, #0ea5e9 60%, transparent 100%)",
              }}
            />

            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <span
                className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-bold uppercase border"
                style={{
                  borderColor: tokens.accentEmerald,
                  color: tokens.accentEmerald,
                }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                LEVL: OutPace Aging
              </span>

              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                OutPace Aging With Your{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage: isDark
                      ? "linear-gradient(135deg, #10B981 0%, #0ea5e9 100%)"
                      : "linear-gradient(135deg, #0D9488 0%, #0284C7 100%)",
                  }}
                >
                  Daily Longevity Operating System.
                </span>
              </h2>

              <p
                className="text-base sm:text-lg"
                style={{ color: tokens.textSecondary }}
              >
                Join the Early Access cohort or enter your VIP activation code to
                launch{" "}
                <strong style={{ color: tokens.textPrimary }}>
                  LEVL: OutPace Aging
                </strong>{" "}
                immediately.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => openModal("waitlist")}
                  className="w-full sm:w-auto px-8 py-4 rounded-full font-extrabold text-sm sm:text-base bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 shadow-xl shadow-emerald-500/25 hover:scale-[1.02] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Join Early Access</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => openModal("vip")}
                  className="w-full sm:w-auto px-8 py-4 rounded-full font-bold text-sm sm:text-base border hover:scale-[1.02] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  style={{
                    backgroundColor: isDark
                      ? "rgba(255,255,255,0.05)"
                      : "rgba(15,23,42,0.05)",
                    borderColor: tokens.cardBorder,
                  }}
                >
                  <KeyRound className="w-4 h-4 text-sky-400" />
                  <span>Unlock with VIP Code</span>
                </button>
              </div>
            </div>
          </div>

          {/* 12-Question Comprehensive FAQ */}
          <div className="space-y-4">
            <div className="text-center mb-8">
              <span
                className="text-xs font-mono uppercase tracking-widest font-bold block mb-2"
                style={{ color: tokens.accentEmerald }}
              >
                FREQUENTLY ASKED QUESTIONS
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Everything You Need to Know About LEVL: OutPace Aging
              </h3>
            </div>

            {FAQ_ITEMS.map((item, idx) => (
              <details
                key={item.q}
                name="levl-app-faq"
                open={idx === 0}
                className="group rounded-2xl border backdrop-blur-xl overflow-hidden transition-all"
                style={{
                  backgroundColor: tokens.cardBg,
                  borderColor: tokens.cardBorder,
                }}
              >
                <summary className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <span>{item.q}</span>
                  <ChevronDown className="w-4 h-4 shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <div
                  className="px-6 pb-5 text-sm sm:text-base leading-relaxed border-t pt-3.5"
                  style={{
                    color: tokens.textSecondary,
                    borderColor: tokens.cardBorder,
                  }}
                >
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </section>
      </main>

      {/* Shared Website Footer with App Early Access Modal Hook */}
      <Footer onEarlyAccessClick={() => openModal("waitlist")} />

      {/* Early Access + VIP Invite Code Modal */}
      <EarlyAccessModal
        isOpen={modalOpen}
        initialTab={modalInitialTab}
        theme={previewTheme}
        webAppUrl={LEVL_WEB_APP_URL}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
