import type { CapabilityReadinessItem, CompetitorEntry } from "./types";

export const COMPETITIVE_LANDSCAPE: CompetitorEntry[] = [
  // 1. Direct Longevity Infrastructure
  {
    name: "Livengy",
    url: "https://livengy.com/",
    category: "Direct Longevity Infrastructure",
    positioning: "White-label longevity care & practice management platform with member app (Longevity+), Florence AI chart prep, and RPM for clinics.",
    coreStrengths: [
      "Dedicated clinician care-team dashboard & white-label member app",
      "Built-in clinical reporting, Longevity RPM & Florence AI assistant",
      "Published clinic tiers ($349/seat/mo Starter; $1,899/mo Growth for 6 seats + white-labeling)",
    ],
    pricingSignal: "$349/mo/seat Starter · $1,899/mo Growth (6 seats + white-label) · Enterprise custom",
    keyGapsVsLevl: [
      "Clinician/EHR-centric workflow rather than interactive, sensor-connected daily execution microapps",
      "No Content-to-Protocol Compiler to convert creator videos, podcasts, or research into executable apps",
      "Closed proprietary platform without an open interoperable protocol or cross-intervention temporal spacing engine",
      "No cryptographically pre-registered causal verification layer (V0–V4 / E1–E6) or cross-organization evidence network",
    ],
    relationshipToLevl: "Direct Overlap",
    deepDiveNote:
      "Livengy proves strong willingness-to-pay ($349–$1,899+/mo) for white-label longevity portals in clinics. LEVL differentiates by going far beyond clinic dashboards: turning everyday behaviors into sensor-verified microapps, serving creators/studios/gyms alongside clinics on one open protocol, and connecting daily execution to longitudinal verification.",
  },
  {
    name: "Heads Up Health",
    url: "https://headsuphealth.com/",
    category: "Direct Longevity Infrastructure",
    positioning: "AI-powered clinical intelligence & unified biomarker/wearable data overlay for functional, concierge, and longevity practices.",
    coreStrengths: [
      "Mature 100+ wearable, CGM, EHR & AI lab PDF ingestion layer",
      "Longitudinal biomarker visualization & AI clinical visit-prep copilot",
      "White-label, SSO, iframe embed & API options for practices",
    ],
    pricingSignal: "~$250–$299+/mo base + $1,000–$3,500 onboarding fees, scaling by active clients",
    keyGapsVsLevl: [
      "Dashboard & passive analytics focus—lacks live watch/phone execution microapps (Zone 2 HR lock, Søberg plunge timer, NOAA sunlight lux dosing)",
      "Does not dynamically coordinate multi-intervention schedules, temporal spacing (e.g., cold vs. lifting), or 80/20 adaptive daily triage",
      "No Content-to-Protocol Compiler or creator monetization infrastructure",
      "Does not unify multi-provider protocols for the consumer or run an open verification / calibration network",
    ],
    relationshipToLevl: "Direct Overlap",
    deepDiveNote:
      "Heads Up Health excels at visualizing past data (labs + wearables) for clinicians. LEVL focuses on what happens next: live daily execution, dynamic protocol adaptation, cross-intervention conflict resolution, and verifiable exposure-to-outcome causal proof.",
  },
  {
    name: "Wellstaq",
    url: "https://wellstaq.com/",
    category: "Direct Longevity Infrastructure",
    positioning: "White-label telehealth, blood-testing, and recurring health brand launch infrastructure for longevity, hormone, and weight programs.",
    coreStrengths: [
      "Fast commercial launch for white-label telehealth, lab ordering & DTC subscription lines",
      "Focuses on monetization & fulfillment mechanics for health entrepreneurs",
    ],
    pricingSignal: "B2B platform / fulfillment pricing (quote-based)",
    keyGapsVsLevl: [
      "Transaction & telehealth commerce wrapper rather than a daily behavioral execution engine",
      "No scientific knowledge graph, pre-flight interaction engine, or watch/wearable microapps",
      "No open interoperability protocol or longitudinal intervention verification",
    ],
    relationshipToLevl: "Direct Overlap",
  },
  {
    name: "CAN Longevity (CareOS)",
    url: "https://can.co/longevity/",
    category: "Direct Longevity Infrastructure",
    positioning: "Longevity and care-optimization operating system combining biomarkers, connected devices, and continuous coaching for concierge practices.",
    coreStrengths: [
      "Modern concierge-oriented UX combining diagnostics and ongoing coaching",
      "Designed for high-touch care teams managing healthspan programs",
    ],
    pricingSignal: "Custom clinic / enterprise licensing",
    keyGapsVsLevl: [
      "Narrowly focused on high-touch concierge care rather than scalable creator, gym, recovery studio, and consumer distribution",
      "No open protocol, portable microapp SDK, or Content-to-Protocol engine",
    ],
    relationshipToLevl: "Direct Overlap",
  },
  {
    name: "Rio.life",
    url: "https://rio.life/",
    category: "Direct Longevity Infrastructure",
    positioning: "High-end consumer/hybrid personalized longevity program blending diagnostics, nutrition, and active-aging retreats.",
    coreStrengths: [
      "Premium destination & personalized coaching positioning",
      "Integrated diagnostic profiling with bespoke lifestyle guidance",
    ],
    pricingSignal: "High-ticket consumer packages ($5,000+ program tiers)",
    keyGapsVsLevl: [
      "Service/program operator rather than scalable multi-tenant white-label software infrastructure",
      "Cannot power third-party creators, studios, or headless enterprise apps",
    ],
    relationshipToLevl: "Adjacent / Workflow",
  },
  {
    name: "OpenLoop Health (Cellular Longevity)",
    url: "https://openloophealth.com/cellular-longevity",
    category: "Direct Longevity Infrastructure",
    positioning: "White-label telehealth backend, 50-state clinician network, and clinical fulfillment for cellular longevity (NAD+, peptides, metabolic therapies).",
    coreStrengths: [
      "Nationwide licensed clinician network, regulatory compliance & pharmacy fulfillment",
      "Turns clinical prescribing into a plug-and-play API for digital health brands",
    ],
    pricingSignal: "B2B clinical ops & per-consult / fulfillment enterprise pricing",
    keyGapsVsLevl: [
      "Clinical prescribing & telehealth ops—does not provide daily habit execution, wearable microapps, or multi-modality lifestyle coordination",
      "Natural complement to LEVL when partners later layer licensed clinical services onto daily longevity programs",
    ],
    relationshipToLevl: "Complementary / Integration",
  },

  // 2. Creator & Coaching Infrastructure
  {
    name: "ABC Trainerize",
    url: "https://www.trainerize.com/",
    category: "Creator & Coaching Infrastructure",
    positioning: "Leading workout, nutrition, and habit-coaching SaaS with optional custom-branded app add-ons for trainers and fitness clubs.",
    coreStrengths: [
      "Huge installed base of personal trainers and gyms",
      "Strong exercise library, client messaging, billing & wearable basics",
    ],
    pricingSignal: "Tiered by active clients (starts free/low monthly, scales to studio/enterprise + custom branded app add-on fees)",
    keyGapsVsLevl: [
      "Fitness & macro-tracking oriented—lacks longevity knowledge graph, biomarker/bloodwork fusion, or biological age/Pace of Aging modeling",
      "Check-box habits instead of sensor-connected thermal, light, HRV-triage, and circadian microapps",
      "No Content-to-Protocol Compiler or scientific interaction/contraindication engine",
    ],
    relationshipToLevl: "Adjacent / Workflow",
  },
  {
    name: "Playbook",
    url: "https://www.playbookapp.io/",
    category: "Creator & Coaching Infrastructure",
    positioning: "Turnkey subscription app marketplace enabling fitness influencers and creators to monetize workout videos and programs.",
    coreStrengths: [
      "Proven creator monetization model with fast launch & low creator friction",
      "Clean video-first mobile experience built for social media conversion",
    ],
    pricingSignal: "Creator subscription / revenue-share marketplace model",
    keyGapsVsLevl: [
      "Static video playlists—every follower gets the exact same workout regardless of sleep debt, HRV, age, labs, or schedule",
      "No Content-to-Protocol AI extraction, no biomarkers/biological age, no supplement/sauna/circadian protocol logic",
    ],
    relationshipToLevl: "Adjacent / Workflow",
  },
  {
    name: "Passion.io",
    url: "https://passion.io/",
    category: "Creator & Coaching Infrastructure",
    positioning: "No-code drag-and-drop white-label app builder for coaches, course creators, and wellness educators.",
    coreStrengths: [
      "Accessible no-code builder with native iOS/Android publishing & community feeds",
      "Popular for gamified challenges and digital courses",
    ],
    pricingSignal: "Tiered monthly/annual SaaS plans (Pro to Ultimate tiers)",
    keyGapsVsLevl: [
      "Generic course/content container with zero health-data intelligence, BioSync, wearables, or biomarker engines",
      "Content stays passive—cannot adapt protocols to biology, check interactions, or verify real-world execution",
    ],
    relationshipToLevl: "Adjacent / Workflow",
  },
  {
    name: "ReverseAgeLab",
    url: "https://www.reverseagelab.net/",
    category: "Creator & Coaching Infrastructure",
    positioning: "Consumer longevity protocol planner ingesting supplements, meds, diet, exercise, and labs to check safety and schedule stacks.",
    coreStrengths: [
      "Dedicated focus on supplement/medication interaction checking and structured daily stacks",
      "Accessible consumer subscription price point ($19.99–$29.99/mo)",
    ],
    pricingSignal: "$19.99–$29.99/mo consumer subscription",
    keyGapsVsLevl: [
      "Consumer-only planner—not white-label B2B/creator infrastructure or Headless API",
      "Lacks live watch/sensor-bridged execution Applets, Content-to-Protocol, and cross-organization verification network",
    ],
    relationshipToLevl: "Adjacent / Workflow",
  },

  // 3. Fitness & Wellness Infrastructure
  {
    name: "EGYM",
    url: "https://egym.com/",
    category: "Fitness & Wellness Infrastructure",
    positioning: "Connected smart strength-training hardware and club software ecosystem automating resistance and tracking member BioAge.",
    coreStrengths: [
      "Automated smart gym equipment providing objective load/strength measurements",
      "Built-in gym-floor BioAge scoring tied directly to strength & flexibility machines",
    ],
    pricingSignal: "Enterprise B2B hardware CapEx + club software licensing",
    keyGapsVsLevl: [
      "Tied to proprietary floor hardware—blind to the other 23 hours/day (sleep, circadian light, sauna/cold, nutrition, supplements, bloodwork)",
      "Strong potential data-integration partner for gyms running LEVL as their full-day longevity layer",
    ],
    relationshipToLevl: "Complementary / Integration",
  },
  {
    name: "Technogym (Mywellness)",
    url: "https://www.technogym.com/",
    category: "Fitness & Wellness Infrastructure",
    positioning: "Global premium connected fitness hardware and Mywellness cloud ecosystem for gyms, hospitality, and athletic clubs.",
    coreStrengths: [
      "Iconic commercial equipment brand with deep hospitality & health-club distribution",
      "Integrated equipment telemetry & club coaching software",
    ],
    pricingSignal: "Enterprise hardware CapEx + Mywellness cloud subscription",
    keyGapsVsLevl: [
      "Equipment-centric training platform rather than cross-modality longevity science, biomarker fusion, or adaptive circadian scheduling",
      "LEVL extends club value beyond the cardio/strength floor into full 24-hour healthspan optimization",
    ],
    relationshipToLevl: "Complementary / Integration",
  },
  {
    name: "Mindbody",
    url: "https://www.mindbodyonline.com/",
    category: "Fitness & Wellness Infrastructure",
    positioning: "Booking, scheduling, POS, and consumer discovery marketplace for fitness studios, spas, and recovery centers.",
    coreStrengths: [
      "Dominant studio booking, membership billing, and class management backbone",
      "Large consumer discovery marketplace",
    ],
    pricingSignal: "Tiered monthly SaaS (Starter to Ultimate) + payment processing",
    keyGapsVsLevl: [
      "Operational back-office (calendars & payments), zero biological tracking, protocols, wearables, or longevity intelligence",
      "LEVL integrates alongside Mindbody—turning booked visits into verified longevity exposures and daily routines",
    ],
    relationshipToLevl: "Complementary / Integration",
  },
  {
    name: "Zenoti",
    url: "https://www.zenoti.com/",
    category: "Fitness & Wellness Infrastructure",
    positioning: "Enterprise cloud operations, CRM, POS, and booking platform for multi-location medspas, salons, and wellness resorts.",
    coreStrengths: [
      "Deep enterprise medspa/resort workflow automation, inventory, payroll & CRM",
      "Strong penetration in high-end aesthetic and hospitality chains",
    ],
    pricingSignal: "Custom enterprise SaaS + implementation fees",
    keyGapsVsLevl: [
      "Business operations software—does not deliver personalized daily healthspan protocols, wearables, or biological age tracking between visits",
      "LEVL pairs cleanly with Zenoti to add high-margin recurring longevity memberships alongside in-clinic services",
    ],
    relationshipToLevl: "Complementary / Integration",
  },

  // 4. Diagnostics & Epigenetic Labs
  {
    name: "TruDiagnostic",
    url: "https://www.trudiagnostic.com/",
    category: "Diagnostics & Epigenetic Labs",
    positioning: "CLIA-certified epigenetic laboratory offering DunedinPACE, OMICmAge, and SYMPHONYAge with B2B/white-label kit programs.",
    coreStrengths: [
      "Gold-standard DNA methylation assay portfolio (including DunedinPACE)",
      "Established B2B clinic, research, and white-label kit logistics",
    ],
    pricingSignal: "Commercial wholesale/B2B kit pricing (retail ~$499 TruAge Complete)",
    keyGapsVsLevl: [
      "Point-in-time laboratory assay—does not run daily behavior execution, wearable capture, or adaptive protocols between tests",
      "Prospective diagnostic integration partner for Tier 4 LEVL Pace calibration (exploratory; not an established agreement)",
    ],
    relationshipToLevl: "Prospective Diagnostic Partner",
  },
  {
    name: "Muhdo Health",
    url: "https://www.muhdo.com/",
    category: "Diagnostics & Epigenetic Labs",
    positioning: "Saliva-based DNA & epigenetic biological age testing with white-label mobile apps and AI health coaching (MAISIE).",
    coreStrengths: [
      "Accessible saliva-based epigenetic kits with turnkey white-label mobile integration",
      "Built for fitness, supplement, and consumer wellness brands",
    ],
    pricingSignal: "B2B wholesale kit + white-label platform licensing",
    keyGapsVsLevl: [
      "DNA/epigenetic snapshot focus without sensor-connected daily execution microapps, cross-intervention temporal spacing, or multi-modal GLS blood+wearable fusion",
      "Prospective methylation testing partner being evaluated for turnkey kit fulfillment (exploratory; not yet established)",
    ],
    relationshipToLevl: "Prospective Diagnostic Partner",
  },
  {
    name: "TruMe Labs",
    url: "https://trumelabs.com/",
    category: "Diagnostics & Epigenetic Labs",
    positioning: "Accessible saliva-based biological age testing with B2B white-label options for clinics, wellness brands, and corporate programs.",
    coreStrengths: [
      "Low-friction saliva collection and customizable B2B report branding",
      "Cost-accessible entry point for methylation testing",
    ],
    pricingSignal: "Wholesale B2B kit pricing",
    keyGapsVsLevl: [
      "Single-modality biological age assay without daily protocol execution, wearable BioSync, or longitudinal causal verification",
      "Complementary lab input layer within LEVL's pluggable Pace of Aging registry",
    ],
    relationshipToLevl: "Complementary / Integration",
  },
];

export const LEVL_EIGHT_DIFFERENTIATORS = [
  {
    id: "execution",
    number: "01",
    icon: "watch" as const,
    gradient: "emerald-cyan" as const,
    title: "Guided Daily Watch & Phone Apps",
    versus: "vs. static PDFs & passive dashboards",
    summary:
      "Don't just hand members advice—guide them through it live. Your branded app ships with interactive phone and smartwatch timers for Zone 2 heart rate, cold plunge, Finnish sauna, morning sunlight, breathwork, and fasting.",
  },
  {
    id: "content-to-protocol",
    number: "02",
    icon: "wand" as const,
    gradient: "violet-fuchsia" as const,
    title: "Turn Your Content Into an App",
    versus: "vs. months of manual setup",
    summary:
      "Import your authorized YouTube videos, podcasts, newsletters, PDFs, or client handouts. LEVL extracts your recommendations, checks scientific evidence and safety guards, and drafts an interactive program ready for your review.",
  },
  {
    id: "coordination",
    number: "03",
    icon: "schedule" as const,
    gradient: "amber-rose" as const,
    title: "Smart Schedule & Conflict Guard",
    versus: "vs. clashing routines & checklists",
    summary:
      "Automatically places every habit and supplement at the right time of day—separating cold plunges from post-lift hypertrophy, preventing supplement clashes, and scaling routines back automatically after poor sleep.",
  },
  {
    id: "interoperability",
    number: "04",
    icon: "layers" as const,
    gradient: "sky-indigo" as const,
    title: "One Unified Member Routine",
    versus: "vs. juggling 6 separate health apps",
    summary:
      "When a member follows a trainer, doctor, nutritionist, and creator simultaneously, LEVL merges all authorized routines into one clean daily schedule—preserving your brand credit while removing duplicate supplements and conflicts.",
  },
  {
    id: "scientific-intelligence",
    number: "05",
    icon: "microscope" as const,
    gradient: "teal-lime" as const,
    title: "Peer-Reviewed Science Built In",
    versus: "vs. generic AI chatbots",
    summary:
      "Grounded in LEVL's living evidence library (180+ protocols, 360+ PubMed citations) and transparent scoring that shows members which daily habits actually move the needle for their specific goals and biology.",
  },
  {
    id: "verification",
    number: "06",
    icon: "shield" as const,
    gradient: "cyan-emerald" as const,
    title: "Real Adherence Tracking",
    versus: "vs. honor-system checkboxes",
    summary:
      "See who actually completed the workout, sauna, or morning sunlight—not just who tapped a box. LEVL automatically separates self-logged habits from smartwatch-verified sessions and studio check-ins.",
  },
  {
    id: "multi-resolution",
    number: "07",
    icon: "activity" as const,
    gradient: "rose-amber" as const,
    title: "Wearables, Labs & Bio-Age Together",
    versus: "vs. disconnected health trackers",
    summary:
      "Unify Apple Watch, Oura, Garmin, WHOOP, Dexcom CGM, bloodwork PDFs, and functional fitness tests in one branded view—connecting overnight sleep and HRV trends to long-term biomarkers and Pace of Aging.",
  },
  {
    id: "evidence-network",
    number: "08",
    icon: "globe" as const,
    gradient: "deepcell-prism" as const,
    title: "Prove What Works for Members",
    versus: "vs. guessing what drives results",
    summary:
      "See which routines genuinely improve sleep, recovery, and biomarkers across your community—and let members optionally join privacy-governed research cohorts that make your program smarter every quarter.",
  },
];

export const CAPABILITY_READINESS_MATRIX: CapabilityReadinessItem[] = [
  {
    capability: "Multi-Surface Execution Client (Web, iOS, Android, watchOS, Wear OS)",
    layer: "Execution",
    status: "Shipped (Dec 2026)",
    evidenceNote: "Live consumer build at levlhealth.com/app with native phone and wrist companions.",
  },
  {
    capability: "10+ Sensor-Bridged Live LEVL Applets (Zone 2, 4×4 HIIT, Cold, Sauna, Sunlight, Breathwork, Fasting, Strength)",
    layer: "Execution",
    status: "Shipped (Dec 2026)",
    evidenceNote: "Production interactive microapps with live HR streaming, timers, and biophysical dosing.",
  },
  {
    capability: "7 Modular Protocol-Intelligence Engines (Pre-Flight Spacing, Circadian Waveform, 80/20 Survival Shield, Infradian Cycle)",
    layer: "Intelligence",
    status: "Shipped (Dec 2026)",
    evidenceNote: "Running in production inside the consumer protocol engine; ready to expose via partner config & APIs.",
  },
  {
    capability: "Unified BioSync (Apple HealthKit, Android Health Connect, Dexcom CGM) + Confounder-Masked N=1 Engine",
    layer: "Measurement",
    status: "Shipped (Dec 2026)",
    evidenceNote: "Strict HRV SDNN vs. RMSSD separation, 28-day baselines, and acute confounder masking live.",
  },
  {
    capability: "Auditable Two-Layer LEVL Score + 12-Hallmarks / 8-Pathway Longevity Graph (180+ Modalities, 360+ PMIDs)",
    layer: "Intelligence",
    status: "Shipped (Dec 2026)",
    evidenceNote: "Live in production app and LongevityReviews.org evidence backbone.",
  },
  {
    capability: "AI Bloodwork PDF Extraction & Zero-Equipment Physiological Age Tests",
    layer: "Measurement",
    status: "Shipped (Dec 2026)",
    evidenceNote: "Unfused production baseline live (49.0 Validity / 58.9 Accessibility baseline).",
  },
  {
    capability: "Unified 9-Module Non-Negative GLS LEVL Pace Fusion Engine",
    layer: "Measurement",
    status: "Active Engineering / Phase 1–2",
    evidenceNote: "Mathematical spec complete (Dec 2026); Pareto frontier curves are analytical projections pending external cohort replication.",
  },
  {
    capability: "Multi-Tenant White-Label Partner Theming, Branded Links & Partner Admin Console",
    layer: "Partner Platform",
    status: "Active Engineering / Phase 1–2",
    evidenceNote: "Prioritized for the initial 10 Founding Design Partners using shared multi-tenant core.",
  },
  {
    capability: "Universal Content-to-Protocol Compiler (YouTube, Podcasts, Newsletters, PDFs → Draft App)",
    layer: "Partner Platform",
    status: "Active Engineering / Phase 1–2",
    evidenceNote: "Core Modality/Protocol schema defined; creator ingestion & human-in-the-loop review workflow in Phase 2 buildout.",
  },
  {
    capability: "Headless LEVL Managed SaaS APIs, Portable Applet SDK & Open Protocol v0.1 Spec",
    layer: "Partner Platform",
    status: "Active Engineering / Phase 1–2",
    evidenceNote: "Core object schemas & BioTrace v0.3 contracts specified in Whitepaper v2.2; SDK & SaaS endpoints shipping in Phase 1–2.",
  },
  {
    capability: "Turnkey At-Home Methylation Testing Integration (e.g., TruDiagnostic / Muhdo)",
    layer: "Measurement",
    status: "Integration Required",
    evidenceNote: "Prospective partnerships under exploration; not established agreements or live integrations yet.",
  },
  {
    capability: "Booking, POS & Facility Hardware Integrations (Mindbody, Zenoti, Sauna/Plunge Telemetry, Gym Equipment)",
    layer: "Partner Platform",
    status: "Integration Required",
    evidenceNote: "Scoped per Founding Partner studio/gym pilot; webhook & LEVL Compatible hardware spec defined.",
  },
  {
    capability: "HIPAA BAA Clinical Workflows, Covered-Entity EHR Exchange (HL7 FHIR) & Licensed Provider Controls",
    layer: "Verification & Clinical",
    status: "Planned (Phase 3–5)",
    evidenceNote: "LEVL launches strictly as non-medical general/advanced wellness software before onboarding HIPAA-covered workflows under formal BAAs.",
  },
  {
    capability: "Dual-Track LEVLBench / LEVL Arena, Merkle Transparency Log & Firewalled Proof of Longevity Research Network",
    layer: "Verification & Clinical",
    status: "Planned (Phase 3–5)",
    evidenceNote: "Merkle pre-registration in Phase 1; public dual-track Arena, Verifiable Longevity Council, and paid research cohorts unlock in Phases 3–4.",
  },
];
