export type SegmentSlug =
  | "creators"
  | "medspas"
  | "gyms"
  | "coaches"
  | "clinics"
  | "recovery"
  | "spas"
  | "nutrition"
  | "brands"
  | "developers";

export type DemoKind =
  | "content-to-protocol"
  | "medspa-tiers"
  | "gym-functional-age"
  | "coach-scaling"
  | "clinic-aurelia"
  | "recovery-verification"
  | "spa-continuity"
  | "nutrition-cgm"
  | "brand-companion"
  | "headless-sandbox";

export type AestheticPreset = "dark-luminous" | "ivory-clinical" | "warm-copper" | "pro-hud";

export interface RoiSliderSpec {
  id: string;
  label: string;
  unit?: string;
  prefix?: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  helpText?: string;
}

export interface RoiCalculatorConfig {
  mode:
    | "creator-revshare"
    | "membership-tiers"
    | "retention-lift"
    | "coach-scale"
    | "clinic-care"
    | "studio-upgrade"
    | "hospitality-poststay"
    | "nutrition-recurring"
    | "brand-ltv"
    | "headless-build-savings";
  title: string;
  subtitle: string;
  sliders: RoiSliderSpec[];
  footnote: string;
}

export interface BrandMockupConfig {
  brandName: string;
  tagline: string;
  illustrativeLabel: string;
  aesthetic: AestheticPreset;
  primaryColor: string;
  accentColor: string;
  memberName: string;
  headlineMetricLabel: string;
  headlineMetricValue: string;
  headlineMetricDelta: string;
  secondaryMetrics: { label: string; value: string }[];
  featuredApplet: {
    name: string;
    detail: string;
    liveTag: string;
    screenshotSlug: string;
  };
  dailyStack: {
    time: string;
    title: string;
    meta: string;
    verifiedTag: string;
  }[];
  membershipTiers?: {
    name: string;
    price: string;
    highlight: string;
  }[];
}

export interface SegmentConfig {
  slug: SegmentSlug;
  shortName: string;
  name: string;
  categoryBadge: string;
  priorityTier: "Priority 1" | "Priority 2" | "Enterprise";
  accentColor: string;
  accentGlow: string;
  aesthetic: AestheticPreset;
  heroEyebrow: string;
  heroHeadline: string;
  heroSubheadline: string;
  alternateHeadlines: string[];
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  problemStatement: {
    heading: string;
    description: string;
    painPoints: {
      title: string;
      detail: string;
      businessImpact?: string;
    }[];
  };
  opportunitySummary: {
    heading: string;
    body: string;
    metrics: { label: string; value: string; note: string }[];
  };
  valuePropositions: {
    title: string;
    description: string;
    capabilityTag:
      | "Live Foundation"
      | "Configurable White-Label"
      | "Active Engineering"
      | "Roadmap / Integration";
    icon?: string;
    gradient?: string;
  }[];
  useCases: {
    title: string;
    scenario: string;
    levlSolution: string;
    outcome: string;
  }[];
  memberJourney: {
    step: string;
    title: string;
    detail: string;
  }[];
  monetizationModels: {
    model: string;
    priceRange: string;
    mechanism: string;
    example: string;
  }[];
  recommendedPlan: string;
  demoKind: DemoKind;
  demoTitle: string;
  demoSubtitle: string;
  mockup: BrandMockupConfig;
  roiCalculator: RoiCalculatorConfig;
  scientificCredibility: {
    heading: string;
    points: string[];
    regulatoryNote: string;
  };
  verificationContribution: {
    partnerContribution: string;
    typicalVerificationLevel: string;
    memberBenefit: string;
  };
  onboardingSteps: {
    week: string;
    title: string;
    detail: string;
  }[];
  faqs: {
    q: string;
    a: string;
  }[];
  defaultDeckId: string;
}

export interface BusinessPricingTier {
  id: string;
  name: string;
  targetAudience: string;
  setupFee: string;
  monthlyBase: string;
  perActiveMember: string;
  highlighted?: boolean;
  badge?: string;
  features: string[];
  deploymentModel: string;
}

export interface CompetitorEntry {
  name: string;
  url: string;
  category:
    | "Direct Longevity Infrastructure"
    | "Creator & Coaching Infrastructure"
    | "Fitness & Wellness Infrastructure"
    | "Diagnostics & Epigenetic Labs";
  positioning: string;
  coreStrengths: string[];
  pricingSignal: string;
  keyGapsVsLevl: string[];
  relationshipToLevl: "Direct Overlap" | "Adjacent / Workflow" | "Complementary / Integration" | "Prospective Diagnostic Partner";
  deepDiveNote?: string;
}

export interface CapabilityReadinessItem {
  capability: string;
  layer: "Execution" | "Measurement" | "Intelligence" | "Partner Platform" | "Verification & Clinical";
  status: "Shipped (Dec 2026)" | "Active Engineering / Phase 1–2" | "Integration Required" | "Planned (Phase 3–5)";
  evidenceNote: string;
}

export type DeckId =
  | "master-business"
  | "creators"
  | "medspas"
  | "gyms"
  | "coaches"
  | "clinics"
  | "recovery"
  | "spas"
  | "brands"
  | "developers"
  | "investor";

export interface SlideMetric {
  label: string;
  value: string;
  sublabel?: string;
}

export interface DeckSlide {
  id: string;
  kicker: string;
  title: string;
  subtitle?: string;
  layout:
    | "cover"
    | "problem-solution"
    | "three-pillars"
    | "product-preview"
    | "differentiators"
    | "economics"
    | "flywheel"
    | "comparison"
    | "architecture"
    | "roadmap"
    | "offer-cta";
  bullets?: string[];
  metrics?: SlideMetric[];
  columns?: { title: string; badge?: string; items: string[] }[];
  callout?: { label: string; text: string };
  footnote?: string;
}

export interface PitchDeckSpec {
  id: DeckId;
  title: string;
  audience: string;
  badge: string;
  accentColor: string;
  summary: string;
  segmentSlug?: SegmentSlug;
  defaultBrandPreview?: {
    brandName: string;
    memberCount: number;
    monthlyPrice: number;
    revSharePct?: number;
  };
  slides: DeckSlide[];
}
