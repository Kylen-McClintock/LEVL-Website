import type { DeckId, PitchDeckSpec, SegmentConfig } from "./types";
import { BUSINESS_SEGMENTS } from "./segments";

/**
 * Helper to generate a clean, tailored 10-slide customer partnership deck for any ICP segment
 * while letting bespoke slides shine where segments have unique economic & product hooks.
 */
function buildSegmentDeck(seg: SegmentConfig): PitchDeckSpec {
  const isCreator = seg.slug === "creators";
  const isDeveloper = seg.slug === "developers";
  const isClinic = seg.slug === "clinics";
  const isRecovery = seg.slug === "recovery";

  const defaultBrandPreview =
    seg.slug === "creators"
      ? { brandName: seg.mockup.brandName, memberCount: 500, monthlyPrice: 29, revSharePct: 80 }
      : seg.slug === "medspas"
      ? { brandName: seg.mockup.brandName, memberCount: 120, monthlyPrice: 249 }
      : seg.slug === "gyms"
      ? { brandName: seg.mockup.brandName, memberCount: 150, monthlyPrice: 49 }
      : seg.slug === "coaches"
      ? { brandName: seg.mockup.brandName, memberCount: 80, monthlyPrice: 59 }
      : seg.slug === "clinics"
      ? { brandName: seg.mockup.brandName, memberCount: 250, monthlyPrice: 399 }
      : seg.slug === "recovery"
      ? { brandName: seg.mockup.brandName, memberCount: 120, monthlyPrice: 189 }
      : seg.slug === "spas"
      ? { brandName: seg.mockup.brandName, memberCount: 300, monthlyPrice: 99 }
      : seg.slug === "brands"
      ? { brandName: seg.mockup.brandName, memberCount: 800, monthlyPrice: 68 }
      : { brandName: seg.mockup.brandName, memberCount: 100, monthlyPrice: 79 };

  return {
    id: seg.slug as DeckId,
    title: `${seg.name} Partnership Deck`,
    audience: seg.name,
    badge: seg.categoryBadge,
    accentColor: seg.accentColor,
    summary: seg.heroSubheadline,
    segmentSlug: seg.slug,
    defaultBrandPreview,
    slides: [
      {
        id: "cover",
        kicker: seg.heroEyebrow,
        title: seg.heroHeadline,
        subtitle: seg.heroSubheadline,
        layout: "cover",
        callout: {
          label: "Commercial Positioning",
          text: "Launch your own branded longevity program. Personalized daily protocols, connected health tracking, and biological age insights—Powered by LEVL.",
        },
        footnote: "LEVL Health · Confidential Partnership Overview · Dec 2026",
      },
      {
        id: "problem",
        kicker: "01 · The Commercial Gap",
        title: seg.problemStatement.heading,
        subtitle: seg.problemStatement.description,
        layout: "problem-solution",
        columns: [
          {
            title: "Today's Fragmented Reality",
            badge: "Pain Points",
            items: seg.problemStatement.painPoints.map((p) => `${p.title}: ${p.detail}`),
          },
          {
            title: "The Longevity Economy Opportunity",
            badge: "Why Now",
            items: [
              "You already have customer trust, distribution, domain expertise, and brand credibility.",
              "What's missing is the scientific software, wearable BioSync, protocol coordination, and measurement engine.",
              "LEVL provides the complete infrastructure—making launching a longevity membership as turnkey as Shopify.",
            ],
          },
        ],
      },
      {
        id: "opportunity",
        kicker: "02 · The Opportunity",
        title: seg.opportunitySummary.heading,
        subtitle: seg.opportunitySummary.body,
        layout: "three-pillars",
        metrics: seg.opportunitySummary.metrics.map((m) => ({
          label: m.label,
          value: m.value,
          sublabel: m.note,
        })),
        bullets: seg.valuePropositions.slice(0, 4).map((v) => `${v.title} — ${v.description}`),
      },
      {
        id: "product-preview",
        kicker: "03 · Your Branded Experience",
        title: `What Your Branded Longevity Program Looks Like`,
        subtitle: isCreator
          ? "Turn existing videos, podcasts, newsletters, and PDFs into a daily interactive app under your brand."
          : isClinic
          ? "Quiet-luxury physician-patient continuity across the 8,700 hours between clinic appointments."
          : isRecovery
          ? "Link every studio sauna and plunge bay directly to wearable HR and next-night sleep & HRV outcomes."
          : isDeveloper
          ? "Own 100% of your custom UI while inheriting BioSync, safety spacing, LEVL Pace, and Portable Applets."
          : "Custom logo, colors, typography, onboarding, daily adaptive protocols, and interactive watch & phone microapps.",
        layout: "product-preview",
        bullets: seg.memberJourney.map((j) => `${j.step} · ${j.title}: ${j.detail}`),
        footnote: `Visual mockup uses illustrative partner configuration (${seg.mockup.illustrativeLabel}).`,
      },
      {
        id: "differentiators",
        kicker: "04 · Why LEVL Wins",
        title: "From Passive Information to Verified Daily Execution",
        subtitle:
          "White-label dashboards and generic AI chat wrappers are already commoditized. LEVL is architecturally different.",
        layout: "differentiators",
        columns: [
          {
            title: "Interactive Sensor-Connected Applets",
            badge: "Shipped Dec 2026",
            items: [
              "Live watchOS, Wear OS, iOS, Android & Web execution microapps",
              "Zone 2 HR lock, 50°F Søberg cold plunge, Finnish sauna, NOAA sunlight, breathwork & fasting",
              "Unified BioSync (HealthKit, Health Connect, Dexcom CGM) with strict HRV SDNN/RMSSD separation",
            ],
          },
          {
            title: "Scientific Intelligence & Coordination",
            badge: "Shipped + Active",
            items: [
              "7 shipped protocol engines: Pre-Flight Temporal Spacing, 80/20 Survival Shield & Infradian Cycle",
              "12-Hallmarks / 8-Pathway Longevity Graph (180+ canonical modalities, 360+ PubMed PMIDs)",
              isCreator
                ? "Content-to-Protocol Compiler turns existing videos & podcasts into structured interactive programs"
                : "Open LEVL Protocol interoperability unifies multi-provider stacks without conflicts",
            ],
          },
        ],
      },
      {
        id: "use-cases",
        kicker: "05 · Practical Workflows",
        title: `Built Specifically for ${seg.shortName}`,
        subtitle: "Concrete deployment patterns designed around your actual business model.",
        layout: "three-pillars",
        columns: seg.useCases.slice(0, 3).map((u) => ({
          title: u.title,
          badge: "Playbook",
          items: [
            `Challenge: ${u.scenario}`,
            `With LEVL: ${u.levlSolution}`,
            `Commercial Impact: ${u.outcome}`,
          ],
        })),
      },
      {
        id: "economics",
        kicker: "06 · Business Model & Unit Economics",
        title: "Recurring Membership Economics & Monetization",
        subtitle: `Recommended structure: ${seg.recommendedPlan}`,
        layout: "economics",
        columns: seg.monetizationModels.map((m) => ({
          title: m.model,
          badge: m.priceRange,
          items: [m.mechanism, m.example],
        })),
        footnote:
          "All revenue projections are hypothetical and customizable in the Prospect Customizer. Preliminary pricing hypothesis subject to partner agreement.",
      },
      {
        id: "science-trust",
        kicker: "07 · Scientific Credibility & Regulatory Guardrails",
        title: seg.scientificCredibility.heading,
        subtitle: seg.scientificCredibility.regulatoryNote,
        layout: "architecture",
        bullets: [
          ...seg.scientificCredibility.points,
          `Verification Network Value: ${seg.verificationContribution.partnerContribution} (${seg.verificationContribution.typicalVerificationLevel})`,
          `Member Benefit: ${seg.verificationContribution.memberBenefit}`,
        ],
        callout: {
          label: "Claim Discipline & Data Ethics",
          text: "LEVL never sells personal health information, never fabricates biological age from habit checklists alone, and separates general/advanced wellness from independently licensed clinical care.",
        },
      },
      {
        id: "implementation",
        kicker: "08 · Implementation & Launch Path",
        title: "Launch in Weeks—Not Years of Software Engineering",
        subtitle: "One configurable multi-tenant architecture supporting shared branded spaces, dedicated apps, or Headless LEVL.",
        layout: "roadmap",
        columns: seg.onboardingSteps.map((s) => ({
          title: s.title,
          badge: s.week,
          items: [s.detail],
        })),
        footnote:
          "Clearly distinguishes live Dec 2026 foundation capabilities from Phase 1–2 white-label/compiler engineering and prospective third-party diagnostic integrations (TruDiagnostic/Muhdo under exploration).",
      },
      {
        id: "cta",
        kicker: "09 · Founding Partner Program",
        title: "Join LEVL's Initial 10-Partner Launch Cohort",
        subtitle:
          "We are partnering directly with 10 founding leaders across creators, coaches, recovery studios, medspas, and clinics with favorable launch economics and direct product input.",
        layout: "offer-cta",
        bullets: [
          "Favorable founding partner pricing / waived setup fees during pilot validation",
          "White-glove brand theme configuration & protocol library mapping",
          "Direct engineering access to shape Applets, integrations, and member journeys",
          "Next step: 20-minute live branded prototype walkthrough built for your exact business",
        ],
        callout: {
          label: "Contact LEVL Partnerships",
          text: "Kylen McClintock · Kylen@LEVLHealth.com · levlhealth.com/business/build",
        },
      },
    ],
  };
}

export const MASTER_BUSINESS_DECK: PitchDeckSpec = {
  id: "master-business",
  title: "Master LEVL Business Platform Deck",
  audience: "Cross-Segment B2B & B2B2C Prospects",
  badge: "Master Sales Deck",
  accentColor: "#0ea5e9",
  summary:
    "The core LEVL commercialization presentation: enabling any health, wellness, fitness, aesthetic, or clinical business to launch a branded longevity membership powered by LEVL.",
  defaultBrandPreview: {
    brandName: "YOUR BRAND LONGEVITY",
    memberCount: 250,
    monthlyPrice: 99,
  },
  slides: [
    {
      id: "cover",
      kicker: "LEVL FOR BUSINESS · PLATFORM OVERVIEW",
      title: "Launch your own longevity program. Powered by LEVL.",
      subtitle:
        "Give your customers personalized daily protocols, connected health tracking, and biological age insights—all under your own brand.",
      layout: "cover",
      callout: {
        label: "Strategic Positioning",
        text: "The infrastructure powering the longevity economy—making launching a personalized, measurable longevity membership as turnkey as Shopify.",
      },
    },
    {
      id: "market-shift",
      kicker: "01 · The Market Shift",
      title: "Every health, fitness, beauty & wellness brand wants into longevity.",
      subtitle:
        "Consumers increasingly understand that daily behaviors govern how they age—yet existing businesses lack the scientific software to capture this recurring category.",
      layout: "problem-solution",
      columns: [
        {
          title: "What Partners Already Own",
          badge: "Your Unfair Advantage",
          items: [
            "Established audiences, member lists, and local foot traffic",
            "Trusted personal brands, domain expertise, and customer loyalty",
            "Physical infrastructure (gyms, saunas, plunges, medspas, clinics)",
            "Proven content libraries, coaching methodologies, and retail products",
          ],
        },
        {
          title: "What's Hard & Expensive to Build",
          badge: "Supplied by LEVL",
          items: [
            "Native Web, iOS, Android, Apple Watch & Wear OS execution software",
            "Normalized BioSync across wearables, CGMs, bloodwork & functional tests",
            "12-Hallmarks scientific knowledge graph & temporal clash/safety engines",
            "Ongoing geroscience updates, LEVL Pace calibration & measurement rigor",
          ],
        },
      ],
    },
    {
      id: "platform-offer",
      kicker: "02 · The Configurable Platform",
      title: "One White-Label Infrastructure. Four Integrated Pillars.",
      subtitle: "Select exactly how much of LEVL you want—from turnkey branded apps to Headless APIs.",
      layout: "three-pillars",
      columns: [
        {
          title: "Branded Member Experience",
          badge: "Your Identity",
          items: [
            "Custom logo, palette, typography, onboarding & member tiers",
            "Partner-specific content, philosophy & approved AI coaching",
            "Challenges, booking links & optional product commerce",
          ],
        },
        {
          title: "Interactive Daily Execution",
          badge: "Live Applets",
          items: [
            "10+ sensor-connected microapps (Zone 2, 4×4, Cold, Sauna, Sunlight, Breathwork, Fasting)",
            "Pre-Flight Temporal Spacing & 80/20 Survival Shield auto-adaptation",
            "Content-to-Protocol Compiler converts IP into interactive routines",
          ],
        },
        {
          title: "Measurement & Admin Ops",
          badge: "BioSync + Labs",
          items: [
            "HealthKit, Health Connect, Dexcom CGM & AI bloodwork PDF parsing",
            "Physiological age, LEVL Pace architecture & prospective methylation kits",
            "Protocol builder, adherence radar, retesting triggers & segmentation",
          ],
        },
      ],
    },
    {
      id: "differentiators",
      kicker: "03 · Why LEVL Is Different",
      title: "Beyond Commodity Dashboards & Static Course Apps",
      subtitle:
        "Competitors offer white-label portals, AI chat, or lab charts. LEVL owns the closed loop from recommendation to verified daily execution.",
      layout: "differentiators",
      columns: [
        {
          title: "Information → Execution & Content-to-Protocol",
          badge: "Adoption Wedge",
          items: [
            "Sensor-bridged phone & watch Applets turn advice into timed action",
            "Content-to-Protocol Compiler transforms videos, podcasts & PDFs into draft apps",
            "Cross-intervention spacing prevents biological clashes automatically",
          ],
        },
        {
          title: "Open Protocol Interoperability & Proof",
          badge: "Structural Moat",
          items: [
            "Open LEVL Protocol merges trainer, clinic, creator & brand stacks cleanly",
            "Graded V0–V4 verification separates plans from sensor/facility-verified action",
            "Auditable two-layer LEVL Score & 12-Hallmarks Knowledge Graph",
          ],
        },
      ],
    },
    {
      id: "product-preview",
      kicker: "04 · Multi-Aesthetic Proof",
      title: "One Open Protocol. Infinite Partner Aesthetics.",
      subtitle:
        "From quiet-luxury concierge clinics (Aurelia) to dark pro-athlete HUDs (Veloce) and creator membership apps—all running the same scientific core.",
      layout: "product-preview",
      bullets: [
        "Shared App · Branded Partner Space: launch in days with zero App Store maintenance",
        "Dedicated Branded Web & Mobile Apps: custom domain and app-store distribution",
        "Headless LEVL API & Portable Applet SDK: 100% custom frontend with zero vendor lock-in",
      ],
    },
    {
      id: "segments",
      kicker: "05 · Ten Commercial Verticals",
      title: "Tailored Economics Across the Longevity Economy",
      subtitle: "Prioritizing five immediate high-signal launch verticals while scaling cleanly across ten segments.",
      layout: "three-pillars",
      columns: [
        {
          title: "Priority Launch Verticals",
          badge: "First 10 Partners",
          items: [
            "Health & Longevity Creators (Content-to-Protocol + 80–85% rev share)",
            "Medspas & Aesthetics (Multi-tier recurring memberships between visits)",
            "Sauna, Cold Plunge & Recovery Studios (V3–V4 facility + wearable proof)",
            "Personal Trainers & Coaches (Scale 1-on-1 to 100+ automated members)",
            "Longevity & Concierge Clinics (8,700-hour between-visit continuity)",
          ],
        },
        {
          title: "High-Leverage Expansion Verticals",
          badge: "Phase 2 Scaling",
          items: [
            "Gyms & Health Clubs (Strength Age, VO2max Age & retention lift)",
            "Spas & Wellness Resorts (Pre-arrival → Retreat → Post-stay continuity)",
            "Nutritionists & Dietitians (CGM, fasting, Omni-Log & recurring tiers)",
            "Supplement & Wellness Brands (Bottle QR → daily ritual & retention)",
            "Developers & Startups (Headless LEVL Managed SaaS & open protocol)",
          ],
        },
      ],
    },
    {
      id: "economics",
      kicker: "06 · Flexible Commercial Models",
      title: "Aligned Pricing From Solo Creators to Enterprise Clinics",
      subtitle: "Preliminary strategic pricing hypothesis—configurable per partner structure.",
      layout: "economics",
      columns: [
        {
          title: "LEVL for Creators",
          badge: "$0 Upfront (Launch)",
          items: [
            "15–20% platform rev share on net subscriptions",
            "Creator controls pricing & keeps 80–85%",
            "Example: 500 members @ $29/mo = $139.2K/yr gross creator share",
          ],
        },
        {
          title: "LEVL for Businesses",
          badge: "$79 – $499/mo Base",
          items: [
            "Coach: $0 setup · $79/mo + $4/active member",
            "Studio: $500 setup · $249/mo + $6/active member",
            "Business: $1,500 setup · $499/mo + $8/active member",
          ],
        },
        {
          title: "Clinics & Headless Enterprise",
          badge: "Custom ($1,500+/mo)",
          items: [
            "Clinical permission controls, lab integrations & BAA roadmap",
            "Headless APIs, Portable Applet SDK & custom SLAs",
            "Optional commerce & prospective diagnostics (never selling PHI)",
          ],
        },
      ],
    },
    {
      id: "trust-governance",
      kicker: "07 · Trust, Safety & Claim Discipline",
      title: "Built for Regulatory Clarity & Scientific Integrity",
      subtitle: "Strict architectural separation across General Wellness, Advanced Wellness, and Clinical Care.",
      layout: "architecture",
      bullets: [
        "General & Advanced Wellness ready out-of-the-box with built-in risk tiers, screening flags, and contraindication spacing",
        "Clinical prescribing, diagnosis, and medical interpretation remain strictly controlled by independently licensed healthcare professionals",
        "Transparent status discipline: clearly distinguishes shipped Dec 2026 foundation vs. Phase 1–2 partner features vs. prospective methylation lab integrations",
        "We never build business models around selling personal health information; research participation is strictly opt-in and separately governed",
      ],
    },
    {
      id: "cta",
      kicker: "08 · Next Steps",
      title: "Apply for the LEVL Founding Partner Cohort",
      subtitle: "10 design partner slots open across Creators (3), Coaches (2), Recovery Studios (2), Medspas (2), and Longevity Clinics (1).",
      layout: "offer-cta",
      bullets: [
        "Build a live branded preview of your program in 2 minutes at levlhealth.com/business/build",
        "Favorable introductory economics + white-glove onboarding & protocol setup",
        "Validate member conversion, adherence, and recurring revenue quickly before heavy commitments",
      ],
      callout: {
        label: "Start Your Pilot",
        text: "Kylen McClintock · Kylen@LEVLHealth.com · levlhealth.com/business/demo",
      },
    },
  ],
};

export const INVESTOR_PITCH_DECK: PitchDeckSpec = {
  id: "investor",
  title: "Updated LEVL Investor Pitch Deck — B2B2C Verification Network",
  audience: "Venture & Strategic Longevity Investors",
  badge: "Investor Narrative · Dec 2026",
  accentColor: "#10b981",
  summary:
    "Integrates the B2B/B2B2C white-label & Headless commercialization strategy directly into LEVL Whitepaper v2.2: how the commercial distribution network funds humanity's longitudinal longevity verification network.",
  defaultBrandPreview: {
    brandName: "LEVL NETWORK",
    memberCount: 25000,
    monthlyPrice: 29,
  },
  slides: [
    {
      id: "inv-cover",
      kicker: "LONGEVITY ESCAPE VELOCITY LABS · INVESTOR UPDATE · DEC 2026",
      title: "When intelligence makes invention cheap, evaluation becomes the bottleneck.",
      subtitle:
        "LEVL is building The Longevity Verification Layer—and our B2B2C white-label platform is the commercial distribution engine that funds it.",
      layout: "cover",
      callout: {
        label: "The Core Breakthrough",
        text: "The distribution network that funds the evidence network: turning the everyday commercial operation of thousands of health, wellness, and clinical businesses into verifiable longitudinal human longevity proof.",
      },
    },
    {
      id: "inv-thesis",
      kicker: "01 · The Strategic Inversion",
      title: "Billions fund AI hypothesis generation. Almost nothing funds real-world human verification.",
      subtitle:
        "Over 110,000 people die daily from age-related chronic disease. AI is driving protocol and molecule discovery costs toward zero, while physical human validation stays trapped in 5–10 year clinical silos.",
      layout: "problem-solution",
      columns: [
        {
          title: "Upstream Abundance (Funded)",
          badge: "Hypothesis Generation",
          items: [
            "OpenAI GPT-Rosalind, Isomorphic ($2.1B), Lila ($550M), NewLimit ($435M), Retro ($1.8B pre)",
            "Frontier LLMs & personal agents generate infinite protocols and stacks for pennies",
            "Yet Phase II/III trials still cost ~$40K–$56K/day and take years",
          ],
        },
        {
          title: "Downstream Bottleneck (Missing)",
          badge: "RLVR for Human Biology",
          items: [
            "No standardized machine-readable intervention execution traces (BioTraces)",
            "Adherence blindness: chat apps & clinics don't know what humans actually did",
            "Missing longitudinal ground truth linking daily actions → functional lift → Pace of Aging",
          ],
        },
      ],
    },
    {
      id: "inv-commercial-wedge",
      kicker: "02 · The Commercial Wedge",
      title: "The Distribution Network That Funds the Evidence Network",
      subtitle:
        "Instead of burning venture capital on high-CAC consumer ads or subsidizing every research observation, LEVL powers the branded longevity programs of businesses that already own distribution.",
      layout: "three-pillars",
      columns: [
        {
          title: "Partners Bring",
          badge: "Zero-Subsidy Distribution",
          items: [
            "Established audiences, member bases, and clinical panels",
            "Trusted domain expertise and existing brand equity",
            "Physical infrastructure (saunas, plunges, gyms, medspas, clinics) producing V3–V4 verification",
          ],
        },
        {
          title: "LEVL Supplies",
          badge: "Shopify for Longevity",
          items: [
            "Turnkey white-label apps, Content-to-Protocol Compiler & Headless APIs",
            "10+ sensor-connected Applets & 7 shipped protocol-intelligence engines",
            "Unified BioSync, Lossless Outcome Ontology & pluggable LEVL Pace architecture",
          ],
        },
        {
          title: "Capital Efficiency",
          badge: "Unit Economics",
          items: [
            "Recurring SaaS & rev-share revenue finances longitudinal data capture",
            "Multi-tenant platform scales to hundreds/thousands of brands without agency services",
            "B2B2C acquisition dramatically lowers blended CAC per verified BioTrace",
          ],
        },
      ],
    },
    {
      id: "inv-three-layers",
      kicker: "03 · Three Compounding Business Layers",
      title: "Execution Funds Measurement. Measurement Compounds Verification.",
      subtitle: "Each commercial layer stands on fiat-profitable legs while de-risking the next.",
      layout: "three-pillars",
      metrics: [
        { label: "Layer 1 · Execution", value: "SaaS & Rev-Share", sublabel: "Distribution & recurring software margin" },
        { label: "Layer 2 · Measurement", value: "Diagnostics & BioSync", sublabel: "Higher-quality multi-tier longitudinal observations" },
        { label: "Layer 3 · Verification", value: "Evidence & RLVR", sublabel: "Compounding scientific & institutional moat" },
      ],
      columns: [
        {
          title: "Execution Layer",
          badge: "Now → 12 Mo",
          items: [
            "White-label B2B SaaS ($79–$1,500+/mo + per-member) & Creator rev-share (15–20%)",
            "Flagship consumer client & LIFESPAN+ vertical proving ground (DeepCell live)",
          ],
        },
        {
          title: "Measurement Layer",
          badge: "6 → 24 Mo",
          items: [
            "Wearable BioSync, AI bloodwork PDF parsing & functional assessments",
            "Prospective at-home methylation partnerships (exploring TruDiagnostic/Muhdo) + LEVL Pace GLS fusion",
          ],
        },
        {
          title: "Verification Layer",
          badge: "12 → 36+ Mo",
          items: [
            "Dual-track LEVLBench / LEVL Arena neutral AI verification & Verifiable Longevity Council",
            "Firewalled Proof of Longevity cohorts, enterprise RLVR APIs & cross-modal calibration",
          ],
        },
      ],
    },
    {
      id: "inv-flywheel",
      kicker: "04 · The Compounding Flywheel",
      title: "How Everyday Commercial Operations Compound Scientific Advantage",
      subtitle: "Every participating business expands both recurring software ARR and multi-resolution biological coverage.",
      layout: "flywheel",
      bullets: [
        "1. More businesses & creators launch branded longevity programs on LEVL",
        "2. More members adopt personalized, sensor-connected daily protocols",
        "3. LEVL generates recurring fiat software & rev-share revenue",
        "4. More interventions are executed and corroborated across V2–V4 sensors & facilities",
        "5. Consenting participants contribute confounder-masked longitudinal observations",
        "6. Multi-fidelity nested calibration & causal analytics improve LEVL Pace & protocol guidance",
        "7. Partners deliver measurably better retention and outcomes to their customers",
        "8. Superior product outcomes pull additional businesses, clinics & creators into the network",
      ],
      callout: {
        label: "Consent & Governance Firewall",
        text: "Operational software delivery is strictly separated from optional opt-in research participation. LEVL never monetizes by selling personal health information.",
      },
    },
    {
      id: "inv-evidence-network",
      kicker: "05 · Multi-Resolution Evidence Network",
      title: "Every Partner Segment Supplies an Orthogonal Slice of Biological Truth",
      subtitle: "Cross-modal nested calibration uses rich cohorts (clinics, methylation, labs) to sharpen accessible tiers (wearables, phone tests) for everyone.",
      layout: "comparison",
      columns: [
        {
          title: "Behavioral & Physical Execution Cohorts",
          badge: "High-Frequency V2–V4",
          items: [
            "Creators: large structured multi-modality intervention cohorts",
            "Trainers & Gyms: strength progression, VO2max & functional age benchmarks",
            "Sauna & Cold Plunge Studios: independently instrumented thermal & duration telemetry (V3–V4)",
            "Nutrition Coaches & Brands: dietary timing, CGM traces & lot-specific exposure histories",
          ],
        },
        {
          title: "Clinical & Biomarker Anchor Cohorts",
          badge: "High-Resolution V4",
          items: [
            "Medspas: documented recurring procedural & wellness treatment timestamps",
            "Longevity Clinics: repeated LOINC bloodwork, clinical diagnostics & longitudinal medical context",
            "Prospective Methylation Bridges: overlapping Tier 4 epigenetic draws calibrating Tier 0–3B LEVL Pace",
            "Evidence Discipline: explicit E1 (observation) → E5/E6 (controlled replication) progression",
          ],
        },
      ],
    },
    {
      id: "inv-shipped",
      kicker: "06 · Technical Proof & Claim Discipline",
      title: "Built Infrastructure vs. Sequenced Roadmap",
      subtitle: "A credible scientific platform clearly separates shipped production code from active engineering and long-term milestones.",
      layout: "architecture",
      columns: [
        {
          title: "Shipped in Production (Dec 2026)",
          badge: "Live Today",
          items: [
            "Web, iOS, Android, watchOS & Wear OS multi-surface execution client",
            "10+ sensor-bridged live LEVL Applets + unified HealthKit/Health Connect/Dexcom BioSync",
            "7 protocol-intelligence engines (Pre-Flight Spacing, 80/20 Shield, Circadian, Infradian)",
            "Auditable LEVL Score, 12-Hallmarks Graph (180+ modalities, 360+ PMIDs) & LIFESPAN+ DeepCell",
          ],
        },
        {
          title: "Phase 1–2 Active Build (0–12 Mo)",
          badge: "Commercial Unlock",
          items: [
            "Multi-tenant white-label partner theming, admin console & Content-to-Protocol Compiler",
            "Unified 9-module Non-Negative GLS LEVL Pace engine (analytical projections pending external validation)",
            "Open Protocol v0.1, SHA-256 Merkle pre-registration, Portable Applet SDK & Headless SaaS APIs",
            "Exploratory diagnostic integrations (e.g., TruDiagnostic / Muhdo — prospective, not yet signed)",
          ],
        },
      ],
    },
    {
      id: "inv-competition",
      kicker: "07 · Competitive Landscape & Structural Whitespace",
      title: "Competitors Build Dashboards or Course Wrappers. LEVL Builds the Verification Stack.",
      subtitle: "We respect established players—and target the genuine structural gap none of them bridge.",
      layout: "comparison",
      columns: [
        {
          title: "Existing Market Silos",
          badge: "Fragmented Point Tools",
          items: [
            "Clinic Overlays (Heads Up Health, Livengy, CAN): strong lab/RPM dashboards, but passive—no live watch Applets, Content Compiler, or open interoperability",
            "Creator/Coaching Apps (Playbook, Passion.io, Trainerize): static video/workout containers blind to labs, biomarkers, and circadian/supplement clashes",
            "Ops & Diagnostics (Mindbody, Zenoti, EGYM, TruDiagnostic, Muhdo): complementary scheduling, hardware, or single-point assay layers",
          ],
        },
        {
          title: "LEVL's Defensible Synthesis",
          badge: "8-Point Differentiation",
          items: [
            "Interactive sensor-connected Applets + 7 dynamic coordination engines",
            "Content-to-Protocol Compiler turns creator IP into executable software",
            "Open LEVL Protocol unifies multi-partner stacks with attribution & zero lock-in",
            "V0–V4 verification + Lossless Outcome Ontology + neutral dual-track LEVLBench",
          ],
        },
      ],
    },
    {
      id: "inv-gtm",
      kicker: "08 · Capital-Efficient Go-To-Market",
      title: "Validate Demand First: 10 Founding Design Partners",
      subtitle: "Prove partner willingness-to-pay, conversion, adherence, and BioTrace density before overbuilding heavy enterprise infrastructure.",
      layout: "roadmap",
      columns: [
        {
          title: "10-Partner Pilot Allocation",
          badge: "Immediate Wedge",
          items: [
            "3 Health / Longevity Creators (high-velocity Content-to-Protocol + rev-share)",
            "2 Online Coaches / Trainers (1-to-many scaling + 80/20 Shield)",
            "2 Sauna / Cold Plunge Recovery Studios (V3–V4 instrumented exposure)",
            "2 Wellness Medspas + 1 Longevity Clinic (high-LTV recurring tiers + bloodwork)",
          ],
        },
        {
          title: "Decisive Validation KPIs",
          badge: "Stage-Gated Discipline",
          items: [
            "Partner CAC, sales cycle length, and preferred commercial model",
            "Audience/client-to-paid conversion, 90-day retention & partner revenue generated",
            "Weekly V2–V4 BioTrace completeness & incremental value of diagnostic kits",
            "Identify the strongest breakout ICP while keeping multi-segment flexibility",
          ],
        },
      ],
    },
    {
      id: "inv-endgame",
      kicker: "09 · The Endgame",
      title: "Building the Infrastructure Through Which Humanity Discovers What Extends Healthy Life.",
      subtitle: "Near-term recurring SaaS & rev-share economics. Long-term category-defining verification infrastructure for AI and human longevity.",
      layout: "offer-cta",
      bullets: [
        "Fiat-first multi-layer business model with zero dependency on speculative token mechanics",
        "Self-funding commercial network steadily accumulates high-provenance, confounder-masked human outcomes",
        "Positions LEVL as the neutral RLVR verification & whole-human calibration layer for frontier health AI, longevity biotech, and virtual-cell simulators",
      ],
      callout: {
        label: "Investor Inquiries & Full Whitepaper v2.2",
        text: "Kylen McClintock · Founder, LEVL · Kylen@LEVLHealth.com · levlhealth.com/whitepaper",
      },
    },
  ],
};

// Build all 11 decks: Master Business + 9 distinct segment decks (Nutrition shares/tailors nicely, wait: let's build ALL 10 segment decks + Master + Investor = 12 or specifically expose the 11 prioritized + nutrition!)
// Wait: Section 12 explicitly lists 11 decks:
// 1. Master LEVL business platform deck
// 2. Creator and influencer partnership deck
// 3. Medspa partnership deck
// 4. Gym and fitness facility deck
// 5. Personal trainer and coaching deck
// 6. Longevity clinic deck
// 7. Recovery and biohacking studio deck
// 8. Spa and hospitality deck
// 9. Supplement and wellness brand deck
// 10. Developer and enterprise infrastructure deck
// 11. Updated investor pitch deck
// Let's include all 11 directly!

const SEGMENT_DECK_SLUGS = [
  "creators",
  "medspas",
  "gyms",
  "coaches",
  "clinics",
  "recovery",
  "spas",
  "brands",
  "developers",
] as const;

export const ALL_PITCH_DECKS: PitchDeckSpec[] = [
  INVESTOR_PITCH_DECK,
  MASTER_BUSINESS_DECK,
  ...SEGMENT_DECK_SLUGS.map((slug) => {
    const seg = BUSINESS_SEGMENTS.find((s) => s.slug === slug)!;
    return buildSegmentDeck(seg);
  }),
];

export function getPitchDeckById(id: string): PitchDeckSpec | undefined {
  return ALL_PITCH_DECKS.find((d) => d.id === id);
}
