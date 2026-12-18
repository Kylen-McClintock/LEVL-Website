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
  specimenPill: string;
  rightPill?: string;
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

export const SEGMENT_SPECIMEN_LABEL: Record<SegmentSlug, string> = {
  creators: "CREATOR MEDIA STUDIO · CONTENT-TO-APP",
  medspas: "AESTHETIC & LONGEVITY SUITE · CONTINUITY",
  gyms: "PERFORMANCE ATHLETIC CLUB · FUNCTIONAL AGE",
  coaches: "COASTAL ENDURANCE COACHING · 1-TO-MANY",
  clinics: "AURELIA LONGEVITY CLINIC · 8,700 HOURS",
  recovery: "NORDIC SAUNA & COLD PLUNGE · V4 VERIFIED",
  spas: "ALPINE GEOTHERMAL SANCTUARY · POST-STAY ARR",
  nutrition: "WHOLE-FOOD & CGM METABOLIC COACHING",
  brands: "APOTHECARY FORMULATION · DAILY RITUAL",
  developers: "HEADLESS LEVL · BIOTECH API & SDK",
};

/**
 * 20 COMPLETELY UNIQUE Visual Proof Plates (2 per vertical — ZERO overlap
 * with Master page or any other vertical). Pairs vibrant authentic microscopy
 * specimens with domain-relevant macro/editorial photography.
 */
export const SEGMENT_EDITORIAL_PLATES: Record<
  SegmentSlug,
  [EditorialPlateMedia, EditorialPlateMedia]
> = {
  creators: [
    {
      image: "/images/platform/zeiss-neurons.jpg",
      alt: "Multi-channel fluorescence microscopy of a living neural network at 50 micrometer scale",
      specimenPill: "PLATE 01 · FLUORESCENCE NEURAL NETWORK · 50 µM",
      rightPill: "CONTENT-TO-APP",
      headline: "Turn your videos & podcasts into a living app.",
      subline: "50+ EPISODES COMPILED INTO DAILY PROTOCOLS · ZERO HALLUCINATION",
      badge: "AUTO-BUILD",
    },
    {
      image: "/images/business/micro-liquid-crystal.jpg",
      alt: "Cross-polarized light microscopy of iridescent liquid crystal phase transitions by Karl Gaff",
      specimenPill: "PLATE 02 · POLARIZED MICROSCOPY · LIQUID CRYSTAL PHASE",
      headline: "Own a recurring member asset beyond algorithms.",
      subline: "PREDICTABLE SUBSCRIPTION MRR · LIVE WATCH & PHONE APPLETS",
      badge: "80% SHARE",
    },
  ],
  medspas: [
    {
      image: "/images/business/micro-fibroblast-network.jpg",
      alt: "Cyan fluorescence microscopy of dermal fibroblast microtubule structural network",
      specimenPill: "PLATE 01 · FLUORESCENCE · DERMAL FIBROBLAST MATRIX",
      rightPill: "CELLULAR RENEWAL",
      headline: "Pair aesthetic treatments with daily cellular routines.",
      subline: "GLP-1 MUSCLE PROTECTION · COLLAGEN & SLEEP RECOVERY",
      badge: "WHITE-LABEL",
    },
    {
      image: "/images/platform/synergy-apigenin-nad.jpg",
      alt: "Macro botanical chamomile petals covered in prismatic refractive dew droplets",
      specimenPill: "PLATE 02 · MACRO BOTANICAL · APIGENIN & CELLULAR CARE",
      headline: "Stay in clients' hands every day between appointments.",
      subline: "FOUNDATION · CELLULAR+ · EXECUTIVE MEMBERSHIP TIERS",
      badge: "REBOOK LIFT",
    },
  ],
  gyms: [
    {
      image: "/images/platform/polarized-beta-alanine.jpg",
      alt: "Cross-polarized light microscopy of iridescent cobalt and gold beta-alanine crystals",
      specimenPill: "PLATE 01 · POLARIZED LIGHT · BETA-ALANINE CRYSTALS",
      rightPill: "ERGOGENIC SCIENCE",
      headline: "Connect every lift and Zone 2 ride to biological age.",
      subline: "STRENGTH AGE · VO2MAX BENCHMARKS · REAL-TIME WATCH HR LOCK",
      badge: "WATCHOS",
    },
    {
      image: "/images/discover/hero_bone_mechanostat.jpg",
      alt: "Athlete performing trap-bar deadlift inside sunlit travertine performance club overlooking ocean cliffs",
      specimenPill: "PLATE 02 · MECHANICAL LOAD · CENTENARIAN STRENGTH",
      headline: "Give members a bigger reason to renew all year.",
      subline: "24-HOUR SLEEP, PROTEIN & RECOVERY COORDINATION OUTSIDE THE GYM",
      badge: "CHURN CUT",
      objectPosition: "object-[center_28%]",
    },
  ],
  coaches: [
    {
      image: "/images/business/micro-live-mitochondria.jpg",
      alt: "Multicolor live-cell fluorescence microscopy highlighting crimson mitochondria, emerald microtubules, and sapphire nuclei",
      specimenPill: "PLATE 01 · LIVE-CELL FLUORESCENCE · MITOCHONDRIAL NETWORK",
      rightPill: "COACH COPILOT",
      headline: "Adapt every workout automatically to real recovery.",
      subline: "80/20 SURVIVAL SHIELD · AUTOMATIC SLEEP & HRV TRIAGE",
      badge: "1-TO-MANY",
    },
    {
      image: "/images/discover/hero_zone_2_cardio.jpg",
      alt: "Endurance athlete running along golden-hour coastal cliff trail wearing smartwatch",
      specimenPill: "PLATE 02 · AEROBIC BASE · LIVE WATCH TELEMETRY",
      headline: "Scale past 25 1-on-1 clients without burnout.",
      subline: "HYBRID & SUBSCRIPTION COACHING · ZERO SPREADSHEET SPAGHETTI",
      badge: "AUTO-SYNC",
      objectPosition: "object-[center_26%]",
    },
  ],
  clinics: [
    {
      image: "/images/platform/zeiss-autofluorescence.jpg",
      alt: "ZEISS 7-channel cellular autofluorescence microscopy revealing emerald cellular architecture",
      specimenPill: "PLATE 01 · ZEISS 7-CHANNEL AUTOFLUORESCENCE",
      rightPill: "8,700 HOURS",
      headline: "Turn 40-page static PDF care plans into daily action.",
      subline: "LOINC LABS · WEARABLE BIOSYNC · CONFOUNDER-MASKED N=1",
      badge: "AURELIA OS",
    },
    {
      image: "/images/business/micro-neural-vasculature.jpg",
      alt: "Confocal multicolor fluorescence microscopy of cerebral neural and microvascular architecture",
      specimenPill: "PLATE 02 · CONFOCAL FLUORESCENCE · NEURAL VASCULATURE",
      headline: "Clear clinical vs. wellness governance built in.",
      subline: "PHYSICIAN-APPROVED PROTOCOLS · AUDITABLE ADHERENCE PROOF",
      badge: "V0–V4",
    },
  ],
  recovery: [
    {
      image: "/images/business/micro-vitc-iris.jpg",
      alt: "Cross-polarized thermal birefringence spherulite microcrystal radiating electric violet and gold",
      specimenPill: "PLATE 01 · POLARIZED MICROSCOPY · THERMAL BIREFRINGENCE",
      rightPill: "V4 STUDIO PROOF",
      headline: "Link every sauna & cold plunge bay to overnight HRV.",
      subline: "NFC BAY CHECK-IN · WATCH HR CORROBORATION · HYPERTROPHY GUARD",
      badge: "V4 LIVE",
    },
    {
      image: "/images/platform/moon-jellyfish.jpg",
      alt: "Translucent Aurelia aurita moon jellyfish suspended in calm dark ocean water",
      specimenPill: "PLATE 02 · AURELIA AURITA · PARASYMPATHETIC RECOVERY",
      headline: "Prove why contrast therapy keeps members renewing.",
      subline: "SØBERG 11M/57M TARGETS · DEEP SLEEP & RESTING HR DELTA",
      badge: "HRV +14%",
    },
  ],
  spas: [
    {
      image: "/images/platform/emerald-fern-spiral.jpg",
      alt: "21-frame focus stack photograph of unfurling emerald fern frond spiral showing botanical morphogenesis",
      specimenPill: "PLATE 01 · 21-FRAME FOCUS STACK · BOTANICAL RENEWAL",
      rightPill: "POST-STAY ARR",
      headline: "End retreat amnesia 72 hours after checkout.",
      subline: "PRE-ARRIVAL BASELINE · ON-PROPERTY COMPANION · 12-MO MEMBERSHIP",
      badge: "HOSPITALITY",
    },
    {
      image: "/images/business/micro-micrasterias.jpg",
      alt: "Differential interference microscopy of luminous emerald Micrasterias rotata unicellular green alga",
      specimenPill: "PLATE 02 · DIC MICROSCOPY · MICRASTERIAS ROTATA",
      headline: "Keep your resort's rituals alive every single morning.",
      subline: "THERMAL, BREATHWORK & CIRCADIAN CONTINUITY · REPEAT BOOKINGS",
      badge: "LTV LIFT",
    },
  ],
  nutrition: [
    {
      image: "/images/business/micro-ascorbic-crystals.jpg",
      alt: "Cross-polarized light microscopy of radial cyan, magenta, and gold Vitamin C ascorbic acid microcrystals",
      specimenPill: "PLATE 01 · POLARIZED MICROSCOPY · ASCORBIC ACID CRYSTALS",
      rightPill: "METABOLIC TIMING",
      headline: "Connect meal timing & CGM directly to daily habits.",
      subline: "DEXCOM CGM EXCURSIONS · 12-MIN POST-MEAL GLUT4 WALK TRIGGERS",
      badge: "CGM SYNC",
    },
    {
      image: "/images/platform/synergy-curcumin-piperine.jpg",
      alt: "High-speed macro photograph of fresh golden turmeric root and crushed black peppercorns",
      specimenPill: "PLATE 02 · MACRO BIOAVAILABILITY · CURCUMIN + PIPERINE",
      headline: "Automate co-factor pairing and fasting windows.",
      subline: "ZERO-CONFLICT SUPPLEMENT TIMING · 3-HR PRE-SLEEP CUTOFFS",
      badge: "SYNERGY",
    },
  ],
  brands: [
    {
      image: "/images/business/micro-amino-crystals.jpg",
      alt: "Cross-polarized light microscopy of electric cobalt and golden amino acid crystals by Anatoly Mikhaltsov",
      specimenPill: "PLATE 01 · POLARIZED LIGHT · AMINO ACID CRYSTALS",
      rightPill: "RETENTION ENGINE",
      headline: "Eliminate Month-2 cabinet-graveyard churn.",
      subline: "TIMED DOSING REMINDERS · CO-FACTOR STACKING · ADHERENCE STREAKS",
      badge: "LTV +3.2MO",
    },
    {
      image: "/images/platform/synergy-urolithin-coq10.jpg",
      alt: "Sunlit crystal glass slab holding ruby pomegranate arils and glowing amber CoQ10 droplets",
      specimenPill: "PLATE 02 · BIOACTIVE SYNERGY · POLYPHENOLS & COQ10",
      headline: "Back real-world efficacy across a neutral firewall.",
      subline: "OPT-IN WEARABLE & BIOMARKER PROOF · STRICT CLAIM SEPARATION",
      badge: "FIREWALLED",
    },
  ],
  developers: [
    {
      image: "/images/business/micro-diatoms-oamaru.jpg",
      alt: "Precision geometric arrangement of marine silica diatoms from Oamaru under optical microscopy",
      specimenPill: "PLATE 01 · OPTICAL MICROSCOPY · GEOMETRIC DIATOM ARRAY",
      rightPill: "HEADLESS LEVL",
      headline: "License 7 protocol engines instead of building for 18 months.",
      subline: "CANONICAL MODALITIES · TEMPORAL SPACING · BIOTRACE v0.3 JSON",
      badge: "REST & SDK",
    },
    {
      image: "/images/business/micro-ginkgo-stem.jpg",
      alt: "Stained brightfield cross-section microscopy of Ginkgo biloba stem showing concentric turquoise and copper vascular rings",
      specimenPill: "PLATE 02 · HISTOLOGY · GINKGO BILOBA VASCULAR RINGS",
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
    image: "/images/business/micro-amino-feathers.jpg",
    alt: "Cross-polarized light microscopy of prismatic amino acid crystalline filaments",
    specimenPill: "PLATE 01 · POLARIZED LIGHT · CRYSTALLINE FILAMENTS",
    rightPill: "VERIFIABLE LONGEVITY v2.2",
    headline: "The distribution network that funds the evidence network.",
    subline: "B2B2C INFRASTRUCTURE · AUDITABLE BIOTRACES · NEUTRAL RLVR",
    badge: "INVESTOR DECK",
  },
  "master-business": {
    image: "/images/business/micro-fern-sorus.jpg",
    alt: "Ultraviolet and golden optical microscopy of Polypodium aureum fern sporangia by Anatoly Mikhaltsov",
    specimenPill: "PLATE 01 · OPTICAL MICROSCOPY · POLYPODIUM SPORANGIA",
    rightPill: "POWERED BY LEVL",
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
  "Cross-polarized beta-alanine crystals: Janeklass (Wikimedia Commons, CC BY 4.0)",
  "Liquid Crystal Phase Transition (cross-polarized): Karl Gaff (Wikimedia Commons, CC BY 4.0)",
  "Polarized amino acid crystals, ascorbic acid microcrystals, Oamaru diatoms, Micrasterias rotata, Ginkgo biloba histology & Polypodium sporangia: Anatoly Mikhaltsov (Wikimedia Commons, CC BY / CC BY-SA 4.0)",
  "Unfurling fern frond focus stack: d.j.b. (Wikimedia Commons, CC BY-SA 4.0)",
  "Colored SEM of Coscinodiscus oculus-iridis diatom: Pavel Somov (Wikimedia Commons, CC BY-SA 4.0)",
  "Moon jellyfish (Aurelia aurita): Luc Viatour (Wikimedia Commons, CC BY-SA 3.0)",
  "Live-cell multicolor fluorescence (HeLa mitochondria/microtubules), dermal fibroblast microtubules, confocal cerebral vasculature, polarized Vitamin C spherulite, moss chloroplasts & ZEISS fluorescence neurons: Open-license CC BY / CC BY-SA scientific archives",
];

export function getSegmentWorld(slug: SegmentSlug): WorldTokens {
  return WORLD_TOKENS[SEGMENT_WORLD_MAP[slug]];
}

export function getDeckWorld(deckId: DeckId): WorldTokens {
  return WORLD_TOKENS[DECK_WORLD_MAP[deckId]];
}
