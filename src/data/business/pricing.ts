import type { BusinessPricingTier } from "./types";

/**
 * Configurable commercial model & preliminary pricing hypothesis.
 * All figures are centralized here so pricing can be updated or hidden
 * without editing UI components. Never present as final binding public commitments.
 */
export const PRICING_DISCLAIMER =
  "Preliminary strategic pricing hypothesis for partner planning and pilot scoping. Final commercial terms, volume structures, and revenue-share arrangements are configurable and finalized prior to launch.";

export const CREATOR_COMMERCIAL_MODEL = {
  name: "LEVL for Creators",
  tagline: "Launch your branded longevity membership with aligned revenue-share economics.",
  upfrontCost: "$0 upfront",
  upfrontNote: "Available for selected launch & founding creator partners",
  revSharePlatform: "15–20%",
  revShareCreator: "80–85%",
  revShareBasis: "of net subscription revenue (after payment processing / app store fees)",
  pricingControl: "Creator sets their own membership tiers & pricing",
  includedCapabilities: [
    "Custom-branded member web & mobile experience (logo, palette, typography, philosophy)",
    "Content-to-Protocol Compiler: import authorized videos, podcasts, newsletters, PDFs & courses",
    "Interactive sensor-connected LEVL Applets (Zone 2, Sunlight, Sauna, Cold Plunge, Breathwork, Fasting)",
    "Wearable BioSync (Apple HealthKit, Android Health Connect, Dexcom CGM) & bloodwork upload",
    "Member engagement, protocol adherence & cohort retention analytics",
    "Community challenges, onboarding flows & optional product / diagnostic commerce",
  ],
  hypotheticalExample: {
    followers: 100000,
    conversionPct: 0.5,
    monthlyPrice: 29,
    creatorSharePct: 80,
    payingMembers: 500,
    annualizedCreatorRevenue: 139200,
    note: "Illustrative hypothetical scenario before payment processing, app-store fees, taxes, and applicable expenses.",
  },
};

export const BUSINESS_PRICING_TIERS: BusinessPricingTier[] = [
  {
    id: "coach",
    name: "Coach",
    targetAudience: "Independent personal trainers, nutritionists & online coaches",
    setupFee: "$0",
    monthlyBase: "$79",
    perActiveMember: "$4 / active member / mo",
    deploymentModel: "Shared LEVL App (Partner-Branded Space)",
    features: [
      "Branded coaching portal & custom invitation links",
      "Protocol builder with 180+ canonical modalities & spacing guards",
      "Client adherence & 80/20 Survival Shield automation",
      "Wearable BioSync & daily functional health signals",
      "Up to 3 custom membership & program tiers",
      "Optional commerce links for your own or LEVL products",
    ],
  },
  {
    id: "studio",
    name: "Studio",
    targetAudience: "Sauna & cold plunge studios, boutique gyms & recovery lounges",
    setupFee: "$500",
    monthlyBase: "$249",
    perActiveMember: "$6 / active member / mo",
    highlighted: true,
    badge: "Most Popular for Physical Studios",
    deploymentModel: "Branded Web + Mobile Experience",
    features: [
      "Full custom brand theme, onboarding & facility check-in linkage",
      "Interactive thermal, cardio & breathwork LEVL Applets",
      "Session-to-wearable verification (V3–V4 exposure logging)",
      "Member segmentation, challenges & re-engagement triggers",
      "Booking software & POS webhook integration pathway",
      "Bloodwork PDF parsing & functional age assessment modules",
    ],
  },
  {
    id: "business",
    name: "Business",
    targetAudience: "Medspas, multi-location gyms, wellness brands & hospitality groups",
    setupFee: "$1,500",
    monthlyBase: "$499",
    perActiveMember: "$8 / active member / mo",
    deploymentModel: "Dedicated Branded Web & Mobile Distribution",
    features: [
      "Multi-location branding, staff admin roles & custom domain",
      "Branded AI Coach grounded strictly in partner-approved content",
      "Multi-tier subscription & retail commerce workflows",
      "Prospective diagnostic & biological age kit fulfillment hooks",
      "Cohort adherence, progress & retention reporting dashboards",
      "Priority onboarding & protocol library configuration",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise & Headless",
    targetAudience: "Longevity clinics, health systems, startups & global wellness chains",
    setupFee: "Custom",
    monthlyBase: "$1,500+",
    perActiveMember: "Negotiated volume",
    deploymentModel: "Dedicated Apps or Headless LEVL API / SDK",
    features: [
      "Full Headless LEVL API & Portable Applet SDK access",
      "Custom UI frontends or self-hostable LEVL Protocol nodes",
      "Clinical permissions engine & HIPAA BAA-ready roadmap pathway",
      "LOINC/RxNorm/FHIR lab & EHR integration architecture",
      "Optional governed research & firewalled Proof of Longevity cohorts",
      "Dedicated solutions engineering & SLA support",
    ],
  },
];

export const CLINIC_AND_HEADLESS_MODELS = [
  {
    id: "clinics",
    name: "LEVL for Clinics",
    subtitle: "For longevity clinics, functional medicine & concierge practices",
    pricingNote: "Custom clinical licensing based on active patient panels & integration scope",
    highlights: [
      "Clinician-controlled protocol permissions, screening gates & contraindication checks",
      "Longitudinal lab biomarker ingestion (LOINC-coded) paired with daily wearable & Applet adherence",
      "Reduces manual follow-up across the 8,700+ hours patients spend outside the clinic",
      "Designed to transition into formal HIPAA Business Associate Agreement (BAA) workflows for covered entities",
    ],
  },
  {
    id: "headless",
    name: "Enterprise & Headless LEVL",
    subtitle: "For health-tech startups, software teams & enterprise builders",
    pricingNote: "Usage- and tier-based API licensing + optional self-hosted open protocol core",
    highlights: [
      "Build your own custom frontend while inheriting BioSync, Pre-Flight Spacing, LEVL Score & Portable Applets",
      "Open self-hostable LEVL Protocol v0.1 specs (Apache 2.0 / MIT planned) prevent vendor lock-in",
      "Cut 18–24 months of wearable normalization, safety logic & knowledge graph engineering",
      "Optional LEVLBench / LEVL Arena integration to benchmark proprietary AI coaching models",
    ],
  },
];

export const DEPLOYMENT_MODELS = [
  {
    id: "shared",
    tier: "Deployment Model 01",
    name: "Shared App · Branded Partner Space",
    speed: "Launch in days",
    bestFor: "Creators, coaches, nutritionists & pilot design partners",
    description:
      "Members join via your branded link or invite code and immediately enter your custom-themed environment—inheriting LEVL's native iOS, Android, Apple Watch, Wear OS, and Web runtime with zero app-store maintenance.",
    highlights: [
      "Zero app-store review overhead",
      "Instant Apple Watch & Wear OS Applet support",
      "Cross-partner interoperability built in",
    ],
  },
  {
    id: "dedicated",
    tier: "Deployment Model 02",
    name: "Dedicated Branded Web & Mobile Apps",
    speed: "Launch in 2–4 weeks",
    bestFor: "Medspas, gyms, recovery studios, spas & established brands",
    description:
      "One configurable multi-tenant platform compiled into your own branded domain and dedicated mobile distribution—without turning LEVL into a custom software agency.",
    highlights: [
      "Custom domain, app icon, splash & color tokens",
      "Self-service protocol, content & tier management",
      "Unified upgrades as LEVL ships new Applets & sensors",
    ],
  },
  {
    id: "headless",
    tier: "Deployment Model 03",
    name: "Headless LEVL Infrastructure",
    speed: "Integrate via API / SDK",
    bestFor: "Startups, concierge clinic portals & enterprise digital teams",
    description:
      "Own 100% of your frontend UI/UX while plugging directly into LEVL's Managed SaaS backend or self-hosting the open LEVL Protocol core for BioSync, safety rules, LEVL Pace, and Portable Applets.",
    highlights: [
      "Canonical Modality & Protocol JSON APIs",
      "Embeddable Portable LEVL Applet Runtime",
      "HL7 FHIR, OMOP, LOINC & RxNorm alignment",
    ],
  },
];

export const ADDITIONAL_REVENUE_STREAMS = [
  {
    title: "Diagnostics & Biological Age Testing",
    status: "Prospective / Exploratory",
    description:
      "Integrated ordering and automatic dashboard ingestion for blood panels and at-home methylation kits (exploring partnerships with providers such as TruDiagnostic and Muhdo—not yet established agreements).",
  },
  {
    title: "Optional Supplement & Wellness Commerce",
    status: "Configurable per Partner",
    description:
      "Partners may offer their own formulations, third-party products, LEVL formulations (DeepCell live; Activate in pipeline), or zero commerce—while keeping protocol scoring strictly firewalled from commercial margins.",
  },
  {
    title: "Dedicated Apps & Enterprise Integrations",
    status: "Enterprise Add-On",
    description:
      "Custom EHR/booking integrations, dedicated app-store packaging, multi-location rollouts, and enterprise licensing.",
  },
  {
    title: "Opt-In Governed Research Infrastructure",
    status: "Roadmap (Phase 4)",
    description:
      "Firewalled Proof of Longevity studies and demand-directed research infrastructure—strictly opt-in, IRB-governed where required, and NEVER structured as selling personal health information.",
  },
];

export const INTERVENTION_PERMISSION_TIERS = [
  {
    tier: "Tier 1 · General Wellness",
    audience: "Creators, gyms, studios, spas, brands, consumers",
    oversight: "Self-guided general wellness & educational routines",
    examples: "Morning sunlight, Zone 2 cardio, sleep hygiene, strength training, breathwork, meal timing, general nutrition education",
    controls: "Educational framing, wearable sync, basic readiness adaptation, non-medical disclaimers",
  },
  {
    tier: "Tier 2 · Advanced Wellness",
    audience: "Experienced coaches, recovery studios, wellness medspas, informed members",
    oversight: "Safety screening + automated contraindication & spacing guards",
    examples: "Cold immersion (50°F), high-heat Finnish sauna, extended fasting windows, multi-compound supplement stacks, high-intensity 4×4 intervals",
    controls: "Pre-flight temporal spacing, risk tier tags, restricted population screens (e.g., pregnancy, cardiovascular flags), evidence grade disclosure",
  },
  {
    tier: "Tier 3 · Clinical Functionality",
    audience: "Independently licensed physicians & covered longevity clinics",
    oversight: "Controlled exclusively by licensed healthcare professionals",
    examples: "Diagnostic lab ordering/interpretation, prescription therapies, hormone or metabolic treatments, clinical follow-up schedules",
    controls: "Provider role permissions, jurisdiction gating, formal BAA & clinical governance pathway, explicit separation from LEVL general-wellness engine",
  },
];

export const PERMISSION_SCHEMA_FIELDS = [
  { field: "intended_use", example: "general_wellness | advanced_wellness | clinician_directed" },
  { field: "risk_tier", example: "low | moderate_screened | clinical_oversight_required" },
  { field: "screening_requirements", example: "['cardiovascular_parq', 'pregnancy_exclusion']" },
  { field: "clinical_oversight", example: "none | optional_review | licensed_md_required" },
  { field: "permitted_personalization", example: "circadian_timing | dose_bounds | clinician_only" },
  { field: "restricted_populations", example: "['uncontrolled_hypertension', 'acute_febrile_illness']" },
  { field: "evidence_grade", example: "E1_observational .. E6_independent_replication + PMIDs" },
  { field: "permitted_claims", example: "structure_function_only | educational_only" },
  { field: "jurisdiction", example: "US_general_wellness | EU_non_medical | state_clinical_license" },
];

export const FOUNDING_PARTNER_COHORT = {
  totalTargets: 10,
  headline: "The LEVL Founding Partner Program — 10 Design Partners",
  subheadline:
    "We are intentionally onboarding an initial cohort of ten design partners across five high-signal segments to validate member conversion, adherence, economics, and longitudinal data quality before scaling enterprise infrastructure.",
  allocation: [
    { segment: "Health & Longevity Creators", count: 3, slug: "creators", focus: "Content-to-Protocol conversion, audience-to-paid conversion & recurring rev-share" },
    { segment: "Online Coaching & Personal Training", count: 2, slug: "coaches", focus: "1-to-many client scaling, between-session adherence & automated triage" },
    { segment: "Sauna, Cold Plunge & Recovery Studios", count: 2, slug: "recovery", focus: "Facility-to-wearable V3–V4 verification & recovery outcome tracking" },
    { segment: "Wellness-Oriented Medspas", count: 2, slug: "medspas", focus: "Multi-tier longevity memberships, between-visit engagement & LTV expansion" },
    { segment: "Longevity / Concierge Clinic", count: 1, slug: "clinics", focus: "Clinical protocol execution across the 8,700 hours between appointments" },
  ],
  benefits: [
    "Favorable introductory economics (waived setup fees & founder-tier revenue share or base pricing)",
    "White-glove onboarding & direct protocol configuration with the LEVL founding product team",
    "Priority input into white-label capabilities, Applets, and diagnostic integrations",
    "Early access to Content-to-Protocol conversion & branded member previews",
  ],
  validationMetrics: [
    "Partner acquisition cost & sales cycle length",
    "Willingness to pay & preferred billing structure",
    "Implementation time & self-serve configuration gaps",
    "Audience/client-to-member conversion & 90-day retention",
    "Daily protocol adherence & sensor-corroborated BioTrace completeness",
    "Partner revenue generated & incremental lift from diagnostic integrations",
  ],
};
