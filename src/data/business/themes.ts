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
 * Curated real scientific microscopy, botanical nature & architectural studio
 * imagery for each vertical's hero stage and card thumbnail.
 */
export const SEGMENT_HERO_IMAGE: Record<SegmentSlug, string> = {
  clinics: "/images/platform/zeiss-autofluorescence.jpg",
  nutrition: "/images/platform/moss-chloroplasts.jpg",
  creators: "/images/platform/polarized-beta-alanine.jpg",
  gyms: "/images/platform/confocal-cytoskeleton.jpg",
  coaches: "/images/platform/alpine-sunbeams.jpg",
  brands: "/images/platform/synergy-glynac-crystals.jpg",
  developers: "/images/platform/zeiss-neurons.jpg",
  medspas: "/images/platform/emerald-fern-spiral.jpg",
  recovery: "/images/business/hero-luxury-sauna.jpg",
  spas: "/images/platform/sequoia-canopy.jpg",
};

export const SEGMENT_SPECIMEN_LABEL: Record<SegmentSlug, string> = {
  clinics: "PLATE 01 · ZEISS 7-CHANNEL AUTOFLUORESCENCE",
  nutrition: "PLATE 02 · MOSS LEAF CHLOROPLASTS · BRIGHTFIELD",
  creators: "PLATE 03 · POLARIZED LIGHT · BETA-ALANINE",
  gyms: "PLATE 04 · DEPTH-CODED CONFOCAL CYTOSKELETON",
  coaches: "PLATE 05 · ALPINE SUNBEAMS · CIRCADIAN LIGHT",
  brands: "PLATE 06 · POLARIZED MICROSCOPY · GLYNAC CRYSTALS",
  developers: "PLATE 07 · FLUORESCENCE NEURAL NETWORK · 50 µM",
  medspas: "PLATE 08 · 21-FRAME FOCUS STACK · MORPHOGENESIS",
  recovery: "PLATE 09 · NORDIC THERMAL & COLD CONTRAST",
  spas: "PLATE 10 · SEQUOIADENDRON GIGANTEUM · 3,000+ YR",
};

/**
 * Two curated visual proof plates per segment — pairing engaging nature /
 * sanctuary photography with authentic microscopy plates and frosted glass docks.
 */
export const SEGMENT_EDITORIAL_PLATES: Record<
  SegmentSlug,
  [EditorialPlateMedia, EditorialPlateMedia]
> = {
  creators: [
    {
      image: "/images/platform/zeiss-neurons.jpg",
      alt: "Multi-channel fluorescence microscopy of a neural signaling network",
      specimenPill: "PLATE 01 · FLUORESCENCE NEURAL NETWORK · 50 µM",
      rightPill: "CONTENT-TO-PROTOCOL",
      headline: "Your library, compiled into living neural protocols.",
      subline: "50+ VIDEOS & PODCASTS → CANONICAL MODALITIES · ZERO HALLUCINATION",
      badge: "LIVE COMPILER",
    },
    {
      image: "/images/platform/sequoia-canopy.jpg",
      alt: "Giant Sequoias canopy reaching upward into daylight sky",
      specimenPill: "PLATE 02 · MACRO NATURE · SEQUOIA CANOPY",
      headline: "Build an enduring subscription asset beyond algorithms.",
      subline: "RECURRING MEMBER EQUITY · INTERACTIVE DAILY APPLETS",
      badge: "80% SHARE",
      objectPosition: "object-[center_35%]",
    },
  ],
  medspas: [
    {
      image: "/images/business/hero-luxury-clinic.jpg",
      alt: "Sunlit fluted travertine architectural longevity clinic interior",
      specimenPill: "PLATE 01 · AESTHETIC & LONGEVITY SANCTUARY",
      rightPill: "CLIENT CONTINUITY",
      headline: "Connect every in-clinic visit to daily cellular care.",
      subline: "FOUNDATION · CELLULAR+ · EXECUTIVE MEMBERSHIP TIERS",
      badge: "WHITE-LABEL",
    },
    {
      image: "/images/platform/synergy-apigenin-nad.jpg",
      alt: "Macro botanical chamomile petals with prismatic refractive dew droplets",
      specimenPill: "PLATE 02 · MACRO BOTANICAL · APIGENIN & NAD+",
      headline: "Visible radiance paired with measurable biology.",
      subline: "BIOMARKER TRACKING · PROSPECTIVE METHYLATION HOOKS",
      badge: "V3 PROOF",
    },
  ],
  gyms: [
    {
      image: "/images/platform/confocal-cytoskeleton.jpg",
      alt: "Depth-coded confocal fluorescence microscopy of actin cytoskeleton filaments",
      specimenPill: "PLATE 01 · CONFOCAL ACTIN CYTOSKELETON",
      rightPill: "FUNCTIONAL AGE",
      headline: "Strength & VO2max translated into biological resilience.",
      subline: "GRIP FORCE · ZONE 2 HR LOCK · CENTENARIAN DECATHLON",
      badge: "WATCHOS",
    },
    {
      image: "/images/platform/sequoia-canopy.jpg",
      alt: "Giant Sequoias towering canopy in clear daylight",
      specimenPill: "PLATE 02 · STRUCTURAL LONGEVITY · 3,000+ YR",
      headline: "Give members a bigger reason to renew every month.",
      subline: "BEYOND BODY WEIGHT · 24-HOUR RECOVERY & SLEEP GUIDANCE",
      badge: "RETENTION",
      objectPosition: "object-[center_38%]",
    },
  ],
  coaches: [
    {
      image: "/images/platform/alpine-sunbeams.jpg",
      alt: "Golden morning sunlight filtering through misty alpine woods",
      specimenPill: "PLATE 01 · CIRCADIAN & AEROBIC EXECUTION",
      rightPill: "COACH COPILOT",
      headline: "Scale your coaching philosophy to hundreds of clients.",
      subline: "AUTOMATED SLEEP TRIAGE · 80/20 SURVIVAL SHIELD",
      badge: "1-TO-MANY",
    },
    {
      image: "/images/platform/moss-chloroplasts.jpg",
      alt: "Brightfield microscopy of luminous emerald moss leaf chloroplasts",
      specimenPill: "PLATE 02 · BRIGHTFIELD · CELLULAR CHLOROPLASTS",
      headline: "Every habit scored against real wearable recovery.",
      subline: "HRV · RESTING HR · AUTOMATIC ADHERENCE VERIFICATION",
      badge: "V2–V3",
    },
  ],
  clinics: [
    {
      image: "/images/platform/zeiss-autofluorescence.jpg",
      alt: "ZEISS 7-channel autofluorescence microscopy of cellular structure",
      specimenPill: "PLATE 01 · ZEISS 7-CHANNEL AUTOFLUORESCENCE",
      rightPill: "8,700 HOURS",
      headline: "Extend clinical protocols across all 8,700 hours outside visits.",
      subline: "LOINC LABS · WEARABLE BIOSYNC · CONFOUNDER-MASKED N=1",
      badge: "AURELIA OS",
    },
    {
      image: "/images/platform/diatom-sem.jpg",
      alt: "Colored scanning electron micrograph of nanoporous diatom frustule",
      specimenPill: "PLATE 02 · SCANNING ELECTRON MICROSCOPY · DIATOM",
      headline: "Precision permission tiers separating wellness from care.",
      subline: "PHYSICIAN-GOVERNED PROTOCOLS · AUDITABLE BIOTRACES",
      badge: "V0–V4",
    },
  ],
  recovery: [
    {
      image: "/images/business/hero-luxury-sauna.jpg",
      alt: "Nordic cedar sauna and dark stone cold plunge sanctuary",
      specimenPill: "PLATE 01 · INSTRUMENTED THERMAL FACILITY",
      rightPill: "V4 EXPOSURE",
      headline: "Turn every sauna & plunge session into verified proof.",
      subline: "NFC BAY CHECK-IN · WATCH HR CORROBORATION · T+1 HRV",
      badge: "V4 LIVE",
    },
    {
      image: "/images/platform/moon-jellyfish.jpg",
      alt: "Translucent Aurelia aurita moon jellyfish suspended in calm dark water",
      specimenPill: "PLATE 02 · AURELIA AURITA · PARASYMPATHETIC STILLNESS",
      headline: "Show members exactly how contrast therapy shifts sleep.",
      subline: "DEEP SLEEP DELTA · NOCTURNAL HRV · SØBERG WEEKLY TARGETS",
      badge: "HRV +14%",
    },
  ],
  spas: [
    {
      image: "/images/platform/alpine-sunbeams.jpg",
      alt: "Morning sunbeams pouring through misty alpine sanctuary trees",
      specimenPill: "PLATE 01 · SANCTUARY TO DAILY RITUAL",
      rightPill: "POST-STAY ARR",
      headline: "Bring the stillness of the retreat home every morning.",
      subline: "PRE-ARRIVAL BASELINE · ON-PROPERTY SYNC · 12-MONTH MEMBERSHIP",
      badge: "HOSPITALITY",
    },
    {
      image: "/images/platform/emerald-fern-spiral.jpg",
      alt: "21-frame focus stack of unfurling emerald fern frond spiral",
      specimenPill: "PLATE 02 · 21-FRAME FOCUS STACK · BOTANICAL RENEWAL",
      headline: "Turn a five-day stay into a year-round relationship.",
      subline: "REPEAT BOOKING TRIGGERS · BRANDED WELLNESS COMMERCE",
      badge: "LTV LIFT",
    },
  ],
  nutrition: [
    {
      image: "/images/platform/moss-chloroplasts.jpg",
      alt: "Brightfield micrograph of moss cells packed with chlorophyll-rich chloroplasts",
      specimenPill: "PLATE 01 · BRIGHTFIELD MICROSCOPY · CHLOROPLASTS",
      rightPill: "METABOLIC TIMING",
      headline: "Turn nutrition plans into effortless circadian rhythms.",
      subline: "MEAL TIMING WINDOWS · DEXCOM CGM · POST-MEAL GLUT4 WALKS",
      badge: "CGM SYNC",
    },
    {
      image: "/images/platform/synergy-curcumin-piperine.jpg",
      alt: "High-speed macro photography of fresh turmeric root and black peppercorns",
      specimenPill: "PLATE 02 · MACRO BIOAVAILABILITY · CURCUMIN + PIPERINE",
      headline: "Nutrient synergy & timing coordinated automatically.",
      subline: "BIOAVAILABILITY PAIRING · ZERO-CONFLICT SUPPLEMENT WINDOWS",
      badge: "SYNERGY",
    },
  ],
  brands: [
    {
      image: "/images/platform/synergy-glynac-crystals.jpg",
      alt: "Cross-polarized microscopy of emerald and gold GlyNAC amino-acid synergy crystals",
      specimenPill: "PLATE 01 · POLARIZED MICROSCOPY · GLYNAC CRYSTALS",
      rightPill: "HARD FIREWALL",
      headline: "Turn standalone bottles into a daily longevity ritual.",
      subline: "TIMED ADHERENCE · CO-FACTOR PAIRING · NEUTRAL LEVL PROTOCOL",
      badge: "RLVR",
    },
    {
      image: "/images/business/hero-editorial-supplement.jpg",
      alt: "Obsidian apothecary glass supplement vessels in architectural lighting",
      specimenPill: "PLATE 02 · FORMULATION TO MEASURED OUTCOME",
      headline: "Prove retention & real-world adherence with neutrality.",
      subline: "OPT-IN N=1 TELEMETRY · SEPARATED FROM MARKETING CLAIMS",
      badge: "PO-L READY",
    },
  ],
  developers: [
    {
      image: "/images/platform/zeiss-neurons.jpg",
      alt: "Multi-channel fluorescence microscopy of living neural network",
      specimenPill: "PLATE 01 · FLUORESCENCE NEURAL ARCHITECTURE · 50 µM",
      rightPill: "HEADLESS LEVL",
      headline: "Ship 7 protocol-intelligence engines via clean JSON APIs.",
      subline: "CANONICAL MODALITIES · TEMPORAL SPACING · BIOTRACE v0.3",
      badge: "REST & SDK",
    },
    {
      image: "/images/platform/diatom-sem.jpg",
      alt: "Colored SEM micrograph of symmetric nanoporous diatom shell",
      specimenPill: "PLATE 02 · SEM MICROSCOPY · MODULAR GEOMETRY",
      headline: "Portable microapps & open interoperability out of the box.",
      subline: "EMBEDDABLE APPLETS · BIOSYNC PIPELINE · ZERO RE-ENGINEERING",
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
    image: "/images/platform/confocal-cytoskeleton.jpg",
    alt: "Depth-coded confocal fluorescence microscopy of actin cytoskeleton",
    specimenPill: "PLATE 01 · DEPTH-CODED CONFOCAL CYTOSKELETON",
    rightPill: "VERIFIABLE LONGEVITY v2.2",
    headline: "The distribution network that funds the evidence network.",
    subline: "B2B2C INFRASTRUCTURE · AUDITABLE BIOTRACES · NEUTRAL RLVR",
    badge: "SERIES SEED",
  },
  "master-business": {
    image: "/images/platform/alpine-sunbeams.jpg",
    alt: "Golden morning sunbeams piercing alpine forest mist",
    specimenPill: "PLATE 01 · INFRASTRUCTURE FOR THE LONGEVITY ECONOMY",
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
  "Unfurling fern frond focus stack: d.j.b. (Wikimedia Commons, CC BY-SA 4.0)",
  "Colored SEM of Coscinodiscus oculus-iridis diatom: Pavel Somov (Wikimedia Commons, CC BY-SA 4.0)",
  "Moon jellyfish (Aurelia aurita): Luc Viatour (Wikimedia Commons, CC BY-SA 3.0)",
  "Moss leaf chloroplasts brightfield microscopy, ZEISS fluorescence neurons & LEVL synergy macro/polarized crystal plates",
];

export function getSegmentWorld(slug: SegmentSlug): WorldTokens {
  return WORLD_TOKENS[SEGMENT_WORLD_MAP[slug]];
}

export function getDeckWorld(deckId: DeckId): WorldTokens {
  return WORLD_TOKENS[DECK_WORLD_MAP[deckId]];
}
