import type { DeckId, SegmentSlug } from "./types";

export type VisualWorld = "swiss" | "obsidian" | "luxury";

export interface WorldTokens {
  id: VisualWorld;
  label: string;
  isDark: boolean;
  pageBg: string;
  surfaceBg: string;
  subtleBg: string;
  inverseBg: string;
  inverseFg: string;
  hairline: string;
  hairlineStrong: string;
  fg: string;
  body: string;
  muted: string;
  accent: string;
  accentSoft: string;
  displayFontClass: string;
  primaryBtnBg: string;
  primaryBtnFg: string;
  secondaryBtnBorder: string;
  secondaryBtnFg: string;
  navbarTheme: "light" | "dark";
}

export interface EditorialPlateMedia {
  image: string;
  alt: string;
  headline: string;
  subline: string;
  badge?: string;
  objectPosition?: string;
}

export const WORLD_TOKENS: Record<VisualWorld, WorldTokens> = {
  swiss: {
    id: "swiss",
    label: "Editorial Gallery Light",
    isDark: false,
    pageBg: "#F8F9F7",
    surfaceBg: "#FFFFFF",
    subtleBg: "#F2F5F3",
    inverseBg: "#0F1513",
    inverseFg: "#F4F7F5",
    hairline: "#E2E6E2",
    hairlineStrong: "#CBD3CD",
    fg: "#121716",
    body: "#4B5753",
    muted: "#64706B",
    accent: "#047857",
    accentSoft: "rgba(4, 120, 87, 0.08)",
    displayFontClass: "font-serif font-light tracking-[-0.028em]",
    primaryBtnBg: "#121716",
    primaryBtnFg: "#FAFBFA",
    secondaryBtnBorder: "#CBD3CD",
    secondaryBtnFg: "#121716",
    navbarTheme: "light",
  },
  obsidian: {
    id: "obsidian",
    label: "Dark Microscopy",
    isDark: true,
    pageBg: "#0A0F0D",
    surfaceBg: "#101715",
    subtleBg: "#151E1B",
    inverseBg: "#FAFBFA",
    inverseFg: "#121716",
    hairline: "rgba(255, 255, 255, 0.11)",
    hairlineStrong: "rgba(255, 255, 255, 0.22)",
    fg: "#F4F7F5",
    body: "#CBD5D0",
    muted: "#8C9C95",
    accent: "#34D399",
    accentSoft: "rgba(52, 211, 153, 0.12)",
    displayFontClass: "font-serif font-light tracking-[-0.025em]",
    primaryBtnBg: "#34D399",
    primaryBtnFg: "#09120F",
    secondaryBtnBorder: "rgba(255, 255, 255, 0.22)",
    secondaryBtnFg: "#F4F7F5",
    navbarTheme: "dark",
  },
  luxury: {
    id: "luxury",
    label: "Botanical Sanctuary",
    isDark: false,
    pageBg: "#F7F5F0",
    surfaceBg: "#FFFFFF",
    subtleBg: "#EFECE4",
    inverseBg: "#111613",
    inverseFg: "#F6F3EC",
    hairline: "#E2DDD4",
    hairlineStrong: "#CCC4B7",
    fg: "#151715",
    body: "#474B45",
    muted: "#6B6E67",
    accent: "#0B6E4F",
    accentSoft: "rgba(11, 110, 79, 0.09)",
    displayFontClass: "font-serif font-light tracking-[-0.026em]",
    primaryBtnBg: "#151715",
    primaryBtnFg: "#F7F5F0",
    secondaryBtnBorder: "#CCC4B7",
    secondaryBtnFg: "#151715",
    navbarTheme: "light",
  },
};

export const SEGMENT_WORLD_MAP: Record<SegmentSlug, VisualWorld> = {
  clinics: "swiss",
  nutrition: "swiss",
  creators: "obsidian",
  gyms: "obsidian",
  coaches: "swiss",
  brands: "obsidian",
  developers: "obsidian",
  medspas: "luxury",
  recovery: "luxury",
  spas: "luxury",
};

/**
 * 100% UNIQUE Domain-Specific Editorial Photography for each vertical's
 * industry card and hero hardware stage (ZERO reuse anywhere on site).
 */
export const SEGMENT_HERO_IMAGE: Record<SegmentSlug, string> = {
  creators: "/images/business/domain-creator-studio.jpg",
  medspas: "/images/business/domain-medspa-suite.jpg",
  gyms: "/images/business/domain-gym-club.jpg",
  coaches: "/images/business/domain-coach-track.jpg",
  clinics: "/images/business/hero-luxury-clinic.jpg",
  recovery: "/images/business/hero-luxury-sauna.jpg",
  spas: "/images/business/domain-spa-resort.jpg",
  nutrition: "/images/business/hero-editorial-nutrition.jpg",
  brands: "/images/business/hero-editorial-supplement.jpg",
  developers: "/images/business/domain-developer-lab.jpg",
};

/**
 * 20 COMPLETELY UNIQUE Feature-Relevant Visual Plates (2 per vertical — ZERO reuse).
 * Real-world human/studio/facility scenes illustrate business & lifestyle features;
 * real scientific microscopy is reserved strictly for cellular, biomarker, formulation,
 * and biological intelligence features where microscopy directly belongs.
 */
export const SEGMENT_EDITORIAL_PLATES: Record<
  SegmentSlug,
  [EditorialPlateMedia, EditorialPlateMedia]
> = {
  creators: [
    {
      image: "/images/business/feature-creator-content-to-app.jpg",
      alt: "Health creator recording a podcast and video episode at a sunlit walnut studio desk with notebook and smartphone",
      headline: "Turn your videos & podcasts into a living app.",
      subline: "50+ EPISODES COMPILED INTO DAILY PROTOCOLS · ZERO MANUAL ENTRY",
      badge: "AUTO-BUILD",
    },
    {
      image: "/images/business/feature-creator-member-morning.jpg",
      alt: "Community member on a sunlit cedar deck at sunrise glancing at a smartwatch during their morning longevity routine",
      headline: "Own a recurring member asset beyond algorithms.",
      subline: "PREDICTABLE SUBSCRIPTION MRR · LIVE WATCH & PHONE APPLETS",
      badge: "80% SHARE",
      objectPosition: "object-[center_25%]",
    },
  ],
  medspas: [
    {
      image: "/images/business/micro-fibroblast-network.jpg",
      alt: "Cyan fluorescence microscopy of dermal fibroblast cellular renewal matrix",
      headline: "Pair aesthetic treatments with daily cellular routines.",
      subline: "GLP-1 MUSCLE PROTECTION · COLLAGEN & SLEEP RECOVERY",
      badge: "CELLULAR+",
    },
    {
      image: "/images/business/feature-medspa-ritual.jpg",
      alt: "Sunlit travertine medspa consultation table with frosted skincare vessels, tea service, and folded linen towels",
      headline: "Stay in clients' hands every day between appointments.",
      subline: "FOUNDATION · CELLULAR+ · EXECUTIVE MEMBERSHIP TIERS",
      badge: "REBOOK LIFT",
    },
  ],
  gyms: [
    {
      image: "/images/discover/hero_norwegian_4x4_hiit.jpg",
      alt: "Athlete sprinting on a wooden curved treadmill inside an oceanfront performance club at golden hour",
      headline: "Connect every lift and Zone 2 ride to biological age.",
      subline: "STRENGTH AGE · VO2MAX BENCHMARKS · REAL-TIME WATCH HR LOCK",
      badge: "WATCHOS",
      objectPosition: "object-[center_30%]",
    },
    {
      image: "/images/discover/hero_bone_mechanostat.jpg",
      alt: "Athlete performing trap-bar deadlift inside sunlit travertine performance club overlooking ocean cliffs",
      headline: "Give members a bigger reason to renew all year.",
      subline: "24-HOUR SLEEP, PROTEIN & RECOVERY COORDINATION OUTSIDE THE GYM",
      badge: "CHURN CUT",
      objectPosition: "object-[center_28%]",
    },
  ],
  coaches: [
    {
      image: "/images/business/feature-coach-recovery.jpg",
      alt: "Athlete performing a calm morning thoracic mobility stretch on a cork mat beside a smartwatch in a sunlit studio",
      headline: "Adapt every workout automatically to real recovery.",
      subline: "80/20 SURVIVAL SHIELD · AUTOMATIC SLEEP & HRV TRIAGE",
      badge: "1-TO-MANY",
    },
    {
      image: "/images/discover/hero_zone_2_cardio.jpg",
      alt: "Endurance athlete running along golden-hour coastal cliff trail wearing smartwatch",
      headline: "Scale past 25 1-on-1 clients without burnout.",
      subline: "HYBRID & SUBSCRIPTION COACHING · ZERO SPREADSHEET SPAGHETTI",
      badge: "AUTO-SYNC",
      objectPosition: "object-[center_26%]",
    },
  ],
  clinics: [
    {
      image: "/images/platform/zeiss-autofluorescence.jpg",
      alt: "ZEISS 7-channel cellular autofluorescence microscopy revealing biological cellular architecture",
      headline: "Turn 40-page static PDF care plans into daily action.",
      subline: "LOINC LABS · WEARABLE BIOSYNC · CONFOUNDER-MASKED N=1",
      badge: "AURELIA OS",
    },
    {
      image: "/images/business/feature-clinic-consultation.jpg",
      alt: "Sunlit quiet-luxury Scandinavian-Swiss concierge medical consultation room overlooking a private garden",
      headline: "Extend clinical care across all 8,700 hours outside visits.",
      subline: "PHYSICIAN-APPROVED PROTOCOLS · AUDITABLE ADHERENCE PROOF",
      badge: "V0–V4",
    },
  ],
  recovery: [
    {
      image: "/images/discover/hero_finnish_sauna.jpg",
      alt: "Member relaxing inside a panoramic Nordic cedar sauna overlooking snow-capped alpine mountains at sunrise",
      headline: "Link every sauna & cold plunge bay to overnight HRV.",
      subline: "NFC BAY CHECK-IN · WATCH HR CORROBORATION · HYPERTROPHY GUARD",
      badge: "V4 LIVE",
      objectPosition: "object-[center_35%]",
    },
    {
      image: "/images/discover/hero_glymphatic_clearance.jpg",
      alt: "Tranquil architectural oceanfront bedroom sanctuary supporting restorative overnight deep sleep",
      headline: "Show members how contrast therapy transforms deep sleep.",
      subline: "SØBERG 11M/57M TARGETS · DEEP SLEEP & RESTING HR DELTA",
      badge: "HRV +14%",
    },
  ],
  spas: [
    {
      image: "/images/discover/hero_fasting_etre.jpg",
      alt: "Guest enjoying a calm sunlit coastal terrace morning tea and wellness ritual",
      headline: "End retreat amnesia 72 hours after checkout.",
      subline: "PRE-ARRIVAL BASELINE · ON-PROPERTY COMPANION · 12-MO MEMBERSHIP",
      badge: "HOSPITALITY",
      objectPosition: "object-[center_25%]",
    },
    {
      image: "/images/platform/emerald-fern-spiral.jpg",
      alt: "Focus-stacked macro photograph of an unfurling emerald botanical fern frond",
      headline: "Keep your resort's rituals alive every single morning.",
      subline: "THERMAL, BREATHWORK & CIRCADIAN CONTINUITY · REPEAT BOOKINGS",
      badge: "LTV LIFT",
    },
  ],
  nutrition: [
    {
      image: "/images/discover/hero_gut_microbiome.jpg",
      alt: "Fresh fermented foods, dark berries, culinary herbs, and cold-pressed olive oil arranged on a dark stone island",
      headline: "Connect meal timing & CGM directly to daily habits.",
      subline: "DEXCOM CGM EXCURSIONS · 12-MIN POST-MEAL GLUT4 WALK TRIGGERS",
      badge: "CGM SYNC",
      objectPosition: "object-[center_45%]",
    },
    {
      image: "/images/platform/synergy-curcumin-piperine.jpg",
      alt: "High-speed macro photograph of fresh golden turmeric root and crushed black peppercorns",
      headline: "Automate nutrient synergy & bioavailability timing.",
      subline: "ZERO-CONFLICT SUPPLEMENT TIMING · 3-HR PRE-SLEEP CUTOFFS",
      badge: "SYNERGY",
    },
  ],
  brands: [
    {
      image: "/images/discover/hero_apob_vascular.jpg",
      alt: "Sunlit kitchen stone counter with crystal dish of golden softgels, olive oil bottle, and bowl of berries",
      headline: "Eliminate Month-2 cabinet-graveyard churn.",
      subline: "TIMED DOSING REMINDERS · CO-FACTOR STACKING · ADHERENCE STREAKS",
      badge: "LTV LIFT",
      objectPosition: "object-[center_48%]",
    },
    {
      image: "/images/business/micro-amino-crystals.jpg",
      alt: "Cross-polarized light microscopy of electric cobalt and golden amino acid crystals",
      headline: "Back real-world cellular efficacy across a neutral firewall.",
      subline: "OPT-IN WEARABLE & BIOMARKER PROOF · STRICT CLAIM SEPARATION",
      badge: "FIREWALLED",
    },
  ],
  developers: [
    {
      image: "/images/platform/zeiss-neurons.jpg",
      alt: "Multi-channel fluorescence microscopy of a living neural network",
      headline: "License 7 protocol engines instead of building for 18 months.",
      subline: "CANONICAL MODALITIES · TEMPORAL SPACING · BIOTRACE v0.3 JSON",
      badge: "REST & SDK",
    },
    {
      image: "/images/business/feature-developer-wearable-sdk.jpg",
      alt: "Overhead studio view of matte titanium smartwatch, smart ring, and emerald-lit optical prism on dark slate",
      headline: "Embed portable watch & phone microapps in weeks.",
      subline: "HEALTHKIT / HEALTH CONNECT NORMALIZATION · OPEN PROTOCOL",
      badge: "6-8 WKS",
    },
  ],
};

export const DECK_WORLD_MAP: Record<DeckId, VisualWorld> = {
  investor: "swiss",
  "master-business": "swiss",
  clinics: "swiss",
  creators: "obsidian",
  gyms: "obsidian",
  coaches: "swiss",
  brands: "obsidian",
  developers: "obsidian",
  medspas: "luxury",
  recovery: "luxury",
  spas: "luxury",
};

export const DECK_PLATE_MEDIA: Record<DeckId, EditorialPlateMedia> = {
  investor: {
    image: "/images/business/micro-neural-vasculature.jpg",
    alt: "Confocal multicolor fluorescence microscopy of cerebral neural and microvascular architecture",
    headline: "The distribution network that funds the evidence network.",
    subline: "B2B2C INFRASTRUCTURE · AUDITABLE BIOTRACES · NEUTRAL RLVR",
    badge: "INVESTOR DECK",
  },
  "master-business": {
    image: "/images/platform/synergy-apigenin-nad.jpg",
    alt: "Macro botanical chamomile petals covered in prismatic refractive dew droplets",
    headline: "Launch your own longevity program under your brand.",
    subline: "10+ LIVE APPLETS · 180+ MODALITIES · MULTI-TENANT WHITE-LABEL",
    badge: "B2B2C",
  },
  creators: SEGMENT_EDITORIAL_PLATES.creators[0],
  medspas: SEGMENT_EDITORIAL_PLATES.medspas[0],
  gyms: SEGMENT_EDITORIAL_PLATES.gyms[0],
  coaches: SEGMENT_EDITORIAL_PLATES.coaches[0],
  clinics: SEGMENT_EDITORIAL_PLATES.clinics[0],
  recovery: SEGMENT_EDITORIAL_PLATES.recovery[0],
  spas: SEGMENT_EDITORIAL_PLATES.spas[0],
  brands: SEGMENT_EDITORIAL_PLATES.brands[0],
  developers: SEGMENT_EDITORIAL_PLATES.developers[0],
};

export const BUSINESS_PHOTO_CREDITS = [
  "Depth-coded phalloidin-stained confocal actin cytoskeleton: Howard Vindin (Wikimedia Commons, CC BY-SA 4.0)",
  "Alpine woodland sunbeams in mist: Kuhnmi (Wikimedia Commons, CC BY-SA 4.0)",
  "Giant Sequoias canopy: Tuxyso (Wikimedia Commons, CC BY-SA 3.0)",
  "7-Channel autofluorescence microscopy (ZEISS Axio Observer / Colibri 7): Carl Zeiss Microscopy GLAM (CC BY 2.0)",
  "Polarized amino acid crystals: Anatoly Mikhaltsov (Wikimedia Commons, CC BY 4.0)",
  "Unfurling fern frond focus stack: d.j.b. (Wikimedia Commons, CC BY-SA 4.0)",
  "Colored SEM of Coscinodiscus oculus-iridis diatom: Pavel Somov (Wikimedia Commons, CC BY-SA 4.0)",
  "Dermal fibroblast microtubules, confocal cerebral vasculature, moss chloroplasts & ZEISS fluorescence neurons: Open-license CC BY / CC BY-SA scientific archives",
];

export function getSegmentWorld(slug: SegmentSlug): WorldTokens {
  return WORLD_TOKENS[SEGMENT_WORLD_MAP[slug]];
}

export function getDeckWorld(deckId: DeckId): WorldTokens {
  return WORLD_TOKENS[DECK_WORLD_MAP[deckId]];
}
