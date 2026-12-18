import type { SegmentConfig } from "./types";

export const SEGMENTS_PART_1: SegmentConfig[] = [
  /* ==========================================================================
   * 1. CREATORS & INFLUENCERS
   * ========================================================================== */
  {
    slug: "creators",
    shortName: "Creators",
    name: "Health, Fitness & Longevity Creators",
    categoryBadge: "Priority 1 · Creators & Educators",
    priorityTier: "Priority 1",
    accentColor: "#0ea5e9",
    accentGlow: "rgba(14, 165, 233, 0.25)",
    aesthetic: "dark-luminous",
    heroEyebrow: "LEVL for Creators & Educators",
    heroHeadline: "Turn your audience into a recurring longevity membership.",
    heroSubheadline:
      "We turn your existing YouTube videos, podcasts, newsletters, and protocols into a personalized, branded longevity app your followers actually execute every day—with zero engineering overhead.",
    alternateHeadlines: [
      "Your expertise. Their daily longevity routine.",
      "Turn your content into a personalized app your audience can follow every day.",
      "We turned your last 50 videos into a personalized longevity program. Here's your preview.",
    ],
    primaryCtaLabel: "Preview Your Branded App",
    secondaryCtaLabel: "Apply as a Founding Creator",
    problemStatement: {
      heading: "Your audience watches your content—and forgets 90% of it by Monday.",
      description:
        "You have spent years building trust, intellectual property, and distribution. Yet today your business depends on volatile social algorithms, one-off sponsorships, affiliate links, or static PDFs that followers never actually turn into daily habits.",
      painPoints: [
        {
          title: "Passive Content Doesn't Change Biology—or Build Habit Equity",
          businessImpact: "90%+ drop-off within 72 hrs",
          detail:
            "A 90-minute podcast or viral reel sparks motivation, but followers don't know how to space Zone 2, lifting, sunlight, caffeine, and supplements around a 9-to-5 job and kids—so they fall off by Wednesday.",
        },
        {
          title: "Volatile CPMs, Brand-Deal Fatigue & Platform Risk",
          businessImpact: "Revenue resets to $0 every month",
          detail:
            "Ad reads cap your upside, dilute audience trust when sponsors clash with your science, and leave your entire income exposed to one YouTube or Instagram algorithm shift.",
        },
        {
          title: "Endless Repetitive DMs & One-Time PDF Churn",
          businessImpact: "Unscalable audience questions",
          detail:
            "Your inbox is flooded with 'What magnesium dose?', 'Can I plunge right after lifting?', and 'What if I only have 20 minutes?'—while static Kajabi courses and Notion PDFs lose members after month one.",
        },
        {
          title: "Generic Community Apps Can't Run Real Health Software",
          businessImpact: "$1.5M+ to build native wearables",
          detail:
            "Patreon, Circle, and Skool give you chat threads and video playlists—zero Apple Watch / Oura / Garmin sync, zero live timers, zero supplement conflict checks, and zero biomarker tracking.",
        },
      ],
    },
    opportunitySummary: {
      heading: "Own a recurring software business powered by your IP.",
      body: "With LEVL, you launch a flagship branded longevity membership under your own identity. Our Content-to-Protocol Compiler ingests your authorized back-catalog, maps recommendations to structured LEVL habits, verifies peer-reviewed evidence and safety spacing, and publishes a live watch-and-phone app tailored to every follower's schedule, budget, and biology.",
      metrics: [
        { label: "Upfront Build Cost", value: "$0", note: "For selected launch & founding creator partners" },
        { label: "Creator Revenue Share", value: "80–85%", note: "Preliminary rev-share hypothesis on net subscriptions" },
        { label: "Time to Live Preview", value: "Days", note: "Draft app compiled from your existing content library" },
      ],
    },
    valuePropositions: [
      {
        title: "Turn Your Content Library Into an App",
        icon: "wand",
        gradient: "violet-fuchsia",
        description:
          "Import authorized YouTube episodes, podcasts, newsletters, books, or PDF guides. LEVL extracts your exact routines, attaches PubMed studies, checks safety clashes, and builds a draft app for your 1-click review.",
        capabilityTag: "Roadmap / Integration",
      },
      {
        title: "Interactive Phone & Watch Microapps",
        icon: "watch",
        gradient: "emerald-cyan",
        description:
          "Give followers live guided tools for everything you teach—morning sunlight lux-minute dosing, Apple Watch Zone 2 HR lock, 50°F cold plunge timers, Finnish sauna tracking, cyclic sighing, and fasting windows.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Auto-Personalized for Busy Real Lives",
        icon: "schedule",
        gradient: "amber-rose",
        description:
          "Every subscriber's daily plan adapts automatically to their time budget, wearable HRV, and short-sleep nights (via LEVL's 80/20 Survival Shield)—delivering 1-on-1 feel to 10,000+ members without manual coaching.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "AI Companion Grounded Strictly in Your Voice",
        icon: "sparkles",
        gradient: "sky-indigo",
        description:
          "Eliminate repetitive DM questions 24/7 with a branded AI assistant trained strictly on your approved library, exact philosophy, and peer-reviewed citations—never generic internet hallucinations.",
        capabilityTag: "Configurable White-Label",
      },
      {
        title: "Verified Cohort Challenges & Community Pulse",
        icon: "users",
        gradient: "teal-lime",
        description:
          "Launch 30-day Sleep Regularity, 180-Min Zone 2, or Thermal Contrast challenges with smartwatch-verified completion boards and live engagement analytics that keep monthly churn low.",
        capabilityTag: "Configurable White-Label",
      },
      {
        title: "Own Your Recurring Revenue & Optional Commerce",
        icon: "trending",
        gradient: "rose-amber",
        description:
          "Control your monthly membership price ($19–$99/mo), keep 80–85% of net recurring revenue, and optionally connect your own products, curated third-party brands, LEVL formulations, or prospective test kits.",
        capabilityTag: "Configurable White-Label",
      },
    ],
    useCases: [
      {
        title: "The 50-Video Longevity YouTuber",
        scenario: "150K subscribers constantly ask 'What's your exact morning, Zone 2, and supplement routine—and how do I fit it into my work schedule?'",
        levlSolution: "LEVL compiles 50 authorized videos into a structured daily protocol library with personalized effort ceilings, wearable BioSync, and pre-flight clash guards.",
        outcome: "Subscribers upgrade from free viewers to $29/mo paying members following a live interactive routine every morning.",
      },
      {
        title: "The Evidence-Based Health Podcaster",
        scenario: "Publishes weekly deep-dives on sleep, thermal stress, and metabolic health, but monetizes only through sponsor reads.",
        levlSolution: "Every new episode ships with a 1-tap Protocol Card directly inside their branded LEVL membership so listeners execute the science immediately.",
        outcome: "Recurring membership revenue compounds independently of CPM fluctuations while deepening listener retention.",
      },
      {
        title: "The Mobility, Yoga & Breathwork Creator",
        scenario: "Wants to host live 1-to-many sessions and custom video routines without losing members to standalone app fatigue.",
        levlSolution: "Launches custom-themed LEVL Applets embedding coaching videos and live cohort pulse telemetry that automatically adapt when a member slept poorly.",
        outcome: "Members experience Peloton-grade interactive coaching directly tied to their HRV and recovery trends.",
      },
    ],
    memberJourney: [
      { step: "01", title: "Join via Branded Link", detail: "Followers tap your bio link or podcast CTA and enter your branded onboarding in under 2 minutes." },
      { step: "02", title: "Calibrate to Real Life", detail: "Members connect Apple Health, Oura, Garmin, or WHOOP and set their daily time, budget, and goal profile." },
      { step: "03", title: "Execute Live Microapps", detail: "Your advice comes alive as daily watch & phone Applets—automatic timing, spacing guards, and 80/20 busy-day protection." },
      { step: "04", title: "See Measurable Progress", detail: "Members track sleep, HRV, functional age tests, and optional bloodwork longitudinally—making renewal effortless." },
    ],
    monetizationModels: [
      {
        model: "Core Longevity Membership",
        priceRange: "$19–$49 / mo",
        mechanism: "Recurring branded app subscription with personalized protocols, Applets, BioSync, and community challenges.",
        example: "500 members at $29/mo = $174,000 gross annual recurring subscription volume.",
      },
      {
        model: "VIP Cohort & Live Challenge Tier",
        priceRange: "$79–$149 / mo",
        mechanism: "Adds live 1-to-many Applet classes, quarterly biomarker check-ins, and deeper Q&A access.",
        example: "100 VIP members at $99/mo adds $118,800 gross annual revenue.",
      },
      {
        model: "Integrated Commerce & Prospective Diagnostics",
        priceRange: "Variable margin / rev-share",
        mechanism: "Optional affiliate/direct links for approved supplements, gear, LEVL products, or prospective at-home test kits.",
        example: "Zero pressure to push products—protocol neutrality stays intact.",
      },
    ],
    recommendedPlan: "LEVL for Creators ($0 upfront launch cohort · 15–20% platform rev share)",
    demoKind: "content-to-protocol",
    demoTitle: "Interactive Demo: Content-to-Protocol Compiler",
    demoSubtitle:
      "Select any piece of creator content below to watch LEVL extract structured interventions, run safety & spacing checks, attach PubMed evidence, and preview the compiled branded app.",
    mockup: {
      brandName: "SOLARIS PROTOCOL",
      tagline: "Daily Circadian & Healthspan Club",
      illustrativeLabel: "Illustrative Creator Concept",
      aesthetic: "dark-luminous",
      primaryColor: "#0ea5e9",
      accentColor: "#10b981",
      memberName: "Alex",
      headlineMetricLabel: "Daily Protocol Pace",
      headlineMetricValue: "86 / 91",
      headlineMetricDelta: "+9% sleep regularity · 28d",
      secondaryMetrics: [
        { label: "Nocturnal HRV", value: "74 ms" },
        { label: "Zone 2 Weekly", value: "145 / 180m" },
      ],
      featuredApplet: {
        name: "Morning Sunlight Anchoring",
        detail: "12m outdoor · NOAA solar elevation 16° · Auto-logged",
        liveTag: "LIVE APPLET",
        screenshotSlug: "applet-sunlight",
      },
      dailyStack: [
        { time: "07:15 AM", title: "Outdoor Sunlight + 90m Caffeine Delay", meta: "Ep. #42 Compiled Protocol", verifiedTag: "V3 Sensor" },
        { time: "12:30 PM", title: "12-Min Post-Meal GLUT4 Walk", meta: "PMID 35268055 · Watch Auto", verifiedTag: "V3 Watch" },
        { time: "05:30 PM", title: "Zone 2 Aerobic Base (132–144 BPM)", meta: "45m · Live HR Lock Applet", verifiedTag: "V3 BLE HR" },
        { time: "09:15 PM", title: "Cyclic Sighing + Wind-Down Stack", meta: "5m Stanford RCT Pacer", verifiedTag: "V2 Applet" },
      ],
    },
    roiCalculator: {
      mode: "creator-revshare",
      title: "Creator Recurring Revenue Estimator",
      subtitle: "Model your potential subscription business with fully editable, hypothetical assumptions.",
      sliders: [
        { id: "followers", label: "Total Audience / Followers", min: 10000, max: 1000000, step: 5000, defaultValue: 100000, helpText: "Combined social, YouTube, podcast, or newsletter reach" },
        { id: "conversionPct", label: "Audience-to-Paid Conversion", unit: "%", min: 0.1, max: 3.0, step: 0.1, defaultValue: 0.5, helpText: "0.5% of 100,000 followers = 500 paying members" },
        { id: "monthlyPrice", label: "Monthly Membership Price", prefix: "$", min: 9, max: 99, step: 1, defaultValue: 29 },
        { id: "creatorSharePct", label: "Creator Revenue Share", unit: "%", min: 70, max: 85, step: 1, defaultValue: 80, helpText: "Preliminary LEVL for Creators model targets 80–85% creator share of net subscription revenue" },
      ],
      footnote:
        "Illustrative hypothetical calculation before payment processing fees, app-store commissions (if applicable), taxes, and operating expenses. Actual conversion and retention depend on audience engagement and offer design.",
    },
    scientificCredibility: {
      heading: "Protect your reputation with audit-grade science.",
      points: [
        "Every compiled intervention links to LEVL's 12-Hallmarks Knowledge Graph and 360+ verified PubMed PMIDs.",
        "Pre-Flight Temporal Spacing automatically prevents followers from stacking conflicting habits (like cold plunge immediately after lifting).",
        "Zero-Habits-Only Guardrail: members never receive fabricated biological age scores without objective physiological, wearable, or lab inputs.",
      ],
      regulatoryNote:
        "Operates strictly within non-medical general and advanced wellness boundaries. Creators publish educational lifestyle protocols; LEVL does not diagnose, treat, or make medical claims.",
    },
    verificationContribution: {
      partnerContribution: "Large, motivated cohorts following structured multi-modality intervention programs",
      typicalVerificationLevel: "V2–V3 (Watch, wearable BioSync & live Applet corroboration)",
      memberBenefit: "Subscribers see honest personal N-of-1 feedback—what actually improves their sleep, HRV, energy, and functional fitness.",
    },
    onboardingSteps: [
      { week: "Day 1–3", title: "Content Import & Brand Setup", detail: "Share your logo, colors, philosophy, and top 20–50 videos, podcasts, or written protocols." },
      { week: "Day 4–7", title: "Protocol Review & Safety Audit", detail: "Review LEVL's compiled Canonical Modality cards, spacing rules, and tier configuration." },
      { week: "Week 2", title: "Preview & Founding Launch", detail: "Test your live branded mobile/web experience and open founding memberships to your core audience." },
    ],
    faqs: [
      {
        q: "Do I lose ownership of my content or audience relationship?",
        a: "Never. You retain full ownership of your intellectual property, brand identity, and member relationship. LEVL powers the underlying software, wearable integrations, and scientific execution engine.",
      },
      {
        q: "Is the Content-to-Protocol Compiler available right now?",
        a: "The canonical Modality/Protocol specification and 180+ modality library are live in production today. Automated bulk video/podcast-to-protocol ingestion is actively in Phase 1–2 engineering, and our team provides white-glove content compilation for Founding Creator partners right away.",
      },
      {
        q: "Do I have to sell LEVL supplements to my audience?",
        a: "Not at all. You choose whether to recommend your own products, third-party brands, LEVL formulations, or zero products at all.",
      },
      {
        q: "How does LEVL differ from Playbook or Passion.io?",
        a: "Playbook and Passion.io host static videos and courses. LEVL turns your guidance into personalized, wearable-connected daily software that adapts to each follower's sleep, HRV, biomarkers, and schedule.",
      },
    ],
    defaultDeckId: "creators",
  },

  /* ==========================================================================
   * 2. MEDSPAS & AESTHETIC MEDICINE
   * ========================================================================== */
  {
    slug: "medspas",
    shortName: "Medspas",
    name: "Medspas & Aesthetic Medicine",
    categoryBadge: "Priority 1 · Aesthetics & Longevity",
    priorityTier: "Priority 1",
    accentColor: "#e879f9",
    accentGlow: "rgba(232, 121, 249, 0.22)",
    aesthetic: "ivory-clinical",
    heroEyebrow: "LEVL for Medspas & Aesthetic Practices",
    heroHeadline: "Help your clients look younger. And age better.",
    heroSubheadline:
      "Expand from episodic aesthetic treatments into high-margin recurring longevity memberships—without building a technology company or overhauling your clinic operations.",
    alternateHeadlines: [
      "Expand from aesthetics into longevity.",
      "Launch your own longevity membership without building a technology company.",
      "Keep clients engaged—and returning—between every appointment.",
    ],
    primaryCtaLabel: "Configure Your Medspa Program",
    secondaryCtaLabel: "Book a Medspa Walkthrough",
    problemStatement: {
      heading: "Aesthetic clients love how they look—then vanish for 4 months between visits.",
      description:
        "Competing medspas are locked in price wars over injectables, lasers, and facials. Meanwhile, your highest-LTV clients are already spending thousands elsewhere on supplements, wearables, bloodwork, GLP-1s, IV therapy, and longevity apps.",
      painPoints: [
        {
          title: "90–120 Day Dead Zones Between Appointments",
          businessImpact: "Clients drift to promo competitors",
          detail:
            "After Botox, lasers, or facials, clients vanish for 3–4 months with zero daily touchpoint from your brand—leaving them wide open to local discount promos and rival medspas.",
        },
        {
          title: "GLP-1 & Weight-Management Clients Losing Lean Muscle",
          businessImpact: "Clinical & aesthetic dissatisfaction",
          detail:
            "Medspas offering semaglutide/tirzepatide face growing client concern over muscle loss and 'gaunt' facial aging—yet lack daily resistance-training, protein-timing, and recovery apps to protect lean mass.",
        },
        {
          title: "Injectable & Laser Margin Compression",
          businessImpact: "Device commoditization squeeze",
          detail:
            "Every competing medspa within 5 miles owns the same lasers and neurotoxins. Competing on unit price destroys margin, while cellular longevity memberships command $149–$599/mo in high-margin recurring revenue.",
        },
        {
          title: "IV Drips, Red Light & Labs Siloed From Daily Habits",
          businessImpact: "Low retail & package renewal",
          detail:
            "Even medspas offering NAD+ IVs, hormone optimization, or blood panels hand clients paper printouts—losing thousands in supplement refills and repeat re-testing bookings.",
        },
      ],
    },
    opportunitySummary: {
      heading: "Capture the booming cellular longevity category with your existing clientele.",
      body: "Launch a white-labeled multi-tier longevity membership alongside your aesthetic services. Connect in-clinic treatments (GLP-1 weight management, IV therapy, red light, hormone support, bloodwork) with personalized daily sleep, protein/strength, circadian, and skincare/supplement protocols—driving predictable MRR and higher appointment re-booking.",
      metrics: [
        { label: "New MRR Stream", value: "$149–$599", note: "Typical multi-tier medspa longevity membership pricing" },
        { label: "Between-Visit Touchpoints", value: "Daily", note: "Branded app engagement instead of quarterly email reminders" },
        { label: "Staff Workload", value: "Automated", note: "Turnkey protocols, automated re-booking & retail refill cues" },
      ],
    },
    valuePropositions: [
      {
        title: "3-Tier Branded Longevity Memberships",
        icon: "sparkles",
        gradient: "rose-amber",
        description:
          "Launch Foundation ($149/mo), Cellular+ ($299/mo), and Executive ($599/mo) memberships bundling your in-clinic credits with a luxury daily longevity app styled to your exact spa identity.",
        capabilityTag: "Configurable White-Label",
      },
      {
        title: "GLP-1 Muscle & Metabolic Companion Protocols",
        icon: "dumbbell",
        gradient: "emerald-cyan",
        description:
          "Protect lean mass and metabolic rate for weight-management clients with guided Centenarian Strength watch timers, daily protein anchors, hydration cues, and sleep/recovery tracking.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Automated Quarterly Re-Booking & Retest Triggers",
        icon: "repeat",
        gradient: "violet-fuchsia",
        description:
          "Replace manual front-desk follow-up with intelligent 90-day bloodwork, DEXA/InBody, IV drip, and aesthetic check-in prompts wired directly to your Zenoti, Boulevard, or Jane booking link.",
        capabilityTag: "Configurable White-Label",
      },
      {
        title: "Bloodwork & Prospective Biological Age Dashboards",
        icon: "activity",
        gradient: "sky-indigo",
        description:
          "Turn uploaded bloodwork PDFs into clean, luxury longitudinal dashboards today—with turnkey at-home methylation kits (exploring TruDiagnostic & Muhdo) on our integration roadmap.",
        capabilityTag: "Roadmap / Integration",
      },
      {
        title: "Timed Retail Skincare & Nutraceutical Refills",
        icon: "pill",
        gradient: "amber-rose",
        description:
          "Place your curated medical-grade skincare, collagen/peptide topicals, retail supplements, or LEVL DeepCell directly into each client's morning and evening schedule so products actually get finished and reordered.",
        capabilityTag: "Configurable White-Label",
      },
      {
        title: "Clean Wellness vs. Medical Director Boundaries",
        icon: "shield",
        gradient: "teal-lime",
        description:
          "Keep general lifestyle, sleep, and nutrition routines cleanly separated from physician-directed clinical services overseen exclusively by your licensed medical director.",
        capabilityTag: "Live Foundation",
      },
    ],
    useCases: [
      {
        title: "The Aesthetics + IV + Peptide Medspa",
        scenario: "Offers Botox, microneedling, IV drips, and GLP-1 weight management, but has zero digital retention between monthly visits.",
        levlSolution: "Launches a 3-tier branded longevity membership pairing strength/protein retention protocols (critical for GLP-1 clients), wearable tracking, and monthly in-spa recovery credits.",
        outcome: "Converts episodic aesthetic clients into $249–$499/mo recurring members with higher cross-service utilization.",
      },
      {
        title: "The Luxury Beauty & Cellular Aging Studio",
        scenario: "Wants to stand apart from discount medspas by offering measurable 'inside-out' healthy aging alongside skin rejuvenation.",
        levlSolution: "Bundles quarterly physiological age testing, sleep & circadian optimization, red-light microapps, and bloodwork visualization into an elevated quiet-luxury client app.",
        outcome: "Commands premium pricing and multi-quarter client retention.",
      },
    ],
    memberJourney: [
      { step: "01", title: "In-Clinic Membership Enrollment", detail: "At checkout or consultation, clients scan your branded QR code and select their longevity tier." },
      { step: "02", title: "Baseline Vitality Assessment", detail: "Clients link wearables, upload existing bloodwork, and complete guided functional baseline tests." },
      { step: "03", title: "Daily Home Protocol + App Perks", detail: "Personalized sleep, nutrition, stress, red-light, and supplement routines keep your brand top-of-mind daily." },
      { step: "04", title: "90-Day Review & Re-Booking", detail: "Automated progress summaries prompt clients to book their next aesthetic, IV, or diagnostic appointment." },
    ],
    monetizationModels: [
      {
        model: "Tier 1 · Vitality & Glow Foundation",
        priceRange: "$99–$149 / mo",
        mechanism: "Branded daily longevity app, wearable sync, sleep & cellular habits + monthly member pricing on aesthetics.",
        example: "Low-friction recurring layer for existing aesthetic clients.",
      },
      {
        model: "Tier 2 · Cellular Optimization Membership",
        priceRange: "$249–$349 / mo",
        mechanism: "Adds quarterly lab review workflows, customized supplement timing, and 1 monthly in-clinic recovery or IV session.",
        example: "Core high-margin hybrid membership.",
      },
      {
        model: "Tier 3 · Executive Aesthetics & Longevity",
        priceRange: "$499–$699 / mo",
        mechanism: "Comprehensive bloodwork & prospective biological age testing cadence, priority provider check-ins, and curated stacks.",
        example: "Anchor VIP tier for top 10–15% of clientele.",
      },
    ],
    recommendedPlan: "LEVL Business ($1,500 setup · $499/mo base · $8/active member) — Founding Partner terms available",
    demoKind: "medspa-tiers",
    demoTitle: "Interactive Demo: Branded Medspa Membership Studio",
    demoSubtitle:
      "Toggle between three membership tiers to see how an illustrative medspa connects in-clinic aesthetic & wellness services with daily at-home longevity execution.",
    mockup: {
      brandName: "LUMIÈRE AESTHETICS & LONGEVITY",
      tagline: "Inside-Out Cellular Vitality",
      illustrativeLabel: "Illustrative Medspa Concept",
      aesthetic: "ivory-clinical",
      primaryColor: "#a855f7",
      accentColor: "#0ea5e9",
      memberName: "Sophia",
      headlineMetricLabel: "Vitality & Recovery Index",
      headlineMetricValue: "88 / 92",
      headlineMetricDelta: "+18% deep sleep · 60d",
      secondaryMetrics: [
        { label: "Next Clinic Visit", value: "In 12 days" },
        { label: "Stack Adherence", value: "91%" },
      ],
      featuredApplet: {
        name: "660nm Photobiomodulation Timer",
        detail: "12m evening facial + cellular session · Pre-sleep synced",
        liveTag: "IN-SPA + HOME",
        screenshotSlug: "applet-redlight",
      },
      dailyStack: [
        { time: "07:30 AM", title: "Circadian Morning Light + Hydration", meta: "Skin barrier & cortisol rhythm", verifiedTag: "V2 Applet" },
        { time: "01:00 PM", title: "Protein Anchor + Resistance / Tone", meta: "Lean mass preservation", verifiedTag: "V3 Watch" },
        { time: "08:45 PM", title: "Red Light 660nm + Evening Cellular Stack", meta: "Auto-spaced 45m pre-bed", verifiedTag: "V2 Applet" },
        { time: "90-DAY", title: "Quarterly Biomarker & Glow Re-Check", meta: "1-Tap Clinic Booking Ready", verifiedTag: "Scheduled" },
      ],
      membershipTiers: [
        { name: "Foundation", price: "$149/mo", highlight: "Branded app + daily protocols + 10% aesthetic perks" },
        { name: "Cellular+", price: "$299/mo", highlight: "Adds quarterly labs dashboard + 1 monthly IV / red light" },
        { name: "Executive", price: "$599/mo", highlight: "Full biomarker cadence + VIP provider check-ins" },
      ],
    },
    roiCalculator: {
      mode: "membership-tiers",
      title: "Medspa Recurring Longevity Revenue Calculator",
      subtitle: "Estimate incremental monthly and annual recurring revenue from converting active aesthetic clients into longevity members.",
      sliders: [
        { id: "activeClients", label: "Active Annual Medspa Clients", min: 100, max: 5000, step: 50, defaultValue: 800 },
        { id: "enrollPct", label: "Longevity Membership Adoption", unit: "%", min: 5, max: 40, step: 1, defaultValue: 15, helpText: "15% of 800 active clients = 120 longevity members" },
        { id: "avgTierPrice", label: "Blended Monthly Membership Price", prefix: "$", min: 79, max: 599, step: 10, defaultValue: 249 },
        { id: "extraAnnualSpend", label: "Incremental Annual In-Clinic Spend / Member", prefix: "$", min: 0, max: 2500, step: 100, defaultValue: 600, helpText: "From improved retention, rebooking & retail adherence" },
      ],
      footnote:
        "Hypothetical financial model showing gross incremental revenue minus preliminary LEVL Business software fees ($499/mo + $8/active member). Excludes clinic service delivery costs, staff time, and third-party lab costs.",
    },
    scientificCredibility: {
      heading: "Luxury aesthetic sensibility backed by real geroscience.",
      points: [
        "Translates cellular repair, sleep architecture, metabolic health, and inflammation science into calm, elegant member experiences.",
        "Tracks verifiable adherence and longitudinal biomarker shifts—never empty anti-aging hype or unproven age-reversal guarantees.",
        "Integrates smoothly alongside existing medspa software (such as Zenoti or Mindbody) via booking links and planned webhook integrations.",
      ],
      regulatoryNote:
        "General and advanced wellness features run out-of-the-box. Any medical diagnosis, prescription therapy, or clinical lab interpretation remains strictly under your independently licensed healthcare providers.",
    },
    verificationContribution: {
      partnerContribution: "Documented recurring wellness & procedural visits paired with daily home protocols",
      typicalVerificationLevel: "V3–V4 (Clinic visit timestamps + wearable BioSync & lab records)",
      memberBenefit: "Clients clearly see how consistent home habits amplify and sustain their in-clinic investments.",
    },
    onboardingSteps: [
      { week: "Week 1", title: "Brand Theme & Tier Design", detail: "Configure your luxury visual theme, 2–3 membership tiers, and booking links." },
      { week: "Week 2", title: "Protocol & Staff Playbook", detail: "Select curated wellness protocols aligned with your treatments and train front-desk/consult staff." },
      { week: "Week 3–4", title: "Founding Client Launch", detail: "Invite your top 50–100 loyal aesthetic clients to join your founding longevity membership." },
    ],
    faqs: [
      {
        q: "Does LEVL replace Zenoti or Mindbody?",
        a: "No—LEVL complements your existing booking and POS system. Zenoti and Mindbody run your front desk; LEVL powers the branded daily longevity membership experience your clients use every day between visits.",
      },
      {
        q: "Can we include at-home biological age testing in our VIP tier?",
        a: "Clients can upload bloodwork PDFs immediately for longitudinal tracking, and we are actively exploring integrated methylation testing partnerships (such as TruDiagnostic and Muhdo) to enable seamless in-app kit ordering and dashboard sync.",
      },
      {
        q: "Are we making medical claims if we launch a longevity membership?",
        a: "No, when configured within LEVL's General and Advanced Wellness permission tiers. Any clinical treatments you already offer (hormones, GLP-1s, prescription therapies) stay controlled by your licensed medical staff.",
      },
    ],
    defaultDeckId: "medspas",
  },

  /* ==========================================================================
   * 3. GYMS, HEALTH CLUBS & FITNESS FACILITIES
   * ========================================================================== */
  {
    slug: "gyms",
    shortName: "Gyms & Clubs",
    name: "Gyms, Health Clubs & Fitness Facilities",
    categoryBadge: "Priority 1 · Fitness & Health Clubs",
    priorityTier: "Priority 1",
    accentColor: "#10b981",
    accentGlow: "rgba(16, 185, 129, 0.24)",
    aesthetic: "pro-hud",
    heroEyebrow: "LEVL for Gyms & Health Clubs",
    heroHeadline: "Give your members a bigger reason to train.",
    heroSubheadline:
      "Turn your gym into a longevity destination. Connect strength, VO2max, mobility, recovery, and sleep into a branded member program that drives premium tiers and dramatically improves retention.",
    alternateHeadlines: [
      "Turn your gym into a longevity destination.",
      "Help members build a body that lasts.",
      "Move members from short-term weight loss to lifelong healthspan.",
    ],
    primaryCtaLabel: "Explore Gym Longevity Demo",
    secondaryCtaLabel: "Launch a Pilot Club Program",
    problemStatement: {
      heading: "Aesthetic motivation fades in 60 days—causing predictable gym churn.",
      description:
        "Conventional gyms compete on square footage and monthly price while losing 30–50% of members annually. Members who only chase scale weight quit when results plateau—because they never see how strength and cardio are extending their functional healthspan.",
      painPoints: [
        {
          title: "Predictable Month-3 to Month-6 Member Churn",
          businessImpact: "30–50% annual club attrition",
          detail:
            "Members who join only to chase scale weight or mirror aesthetics cancel the moment weight plateaus—because nobody showed them how VO2max, grip force, and HRV are actively reversing functional aging.",
        },
        {
          title: "Blind to the 164 Hours Outside Your Gym Walls",
          businessImpact: "Sabotaged member outcomes",
          detail:
            "Even $200K+ of connected machines only sees 4 hours of training per week—missing the poor sleep, late-night eating, stress, and cold-plunge timing mistakes that stall member progress.",
        },
        {
          title: "Commoditized Equipment Arms Race & Flat ARPU",
          businessImpact: "Squeezed membership margins",
          detail:
            "Rival clubs buy the exact same racks and treadmills. Without a science-backed 'Longevity Club' membership tier (+$40–$95/mo), clubs stay trapped competing on monthly dues.",
        },
        {
          title: "Under-Monetized 40–65 Demographic",
          businessImpact: "Highest-LTV untapped cohort",
          detail:
            "Affluent adults over 40 care deeply about bone density, VO2max, joint durability, and staying independent at 85—yet most gym marketing and apps still look built for 22-year-old bodybuilders.",
        },
      ],
    },
    opportunitySummary: {
      heading: "Elevate your facility from 'workout room' to 'healthspan headquarters.'",
      body: "LEVL gives health clubs a turnkey branded longevity layer: Strength Age, Cardiovascular VO2max Fitness Age, quarterly functional assessments, live Zone 2 and Norwegian 4×4 watch microapps, 24-hour recovery/sleep guidance, and club-wide longevity challenges.",
      metrics: [
        { label: "Core Healthspan Drivers", value: "VO2 + Grip", note: "Cardiorespiratory fitness & strength are top longevity predictors" },
        { label: "24-Hour Member Reach", value: "In & Out", note: "Unifies gym sessions with sleep, sauna, nutrition & recovery" },
        { label: "Retention Anchor", value: "Quarterly", note: "Repeatable Functional Age benchmarks keep members renewing" },
      ],
    },
    valuePropositions: [
      {
        title: "Strength Age & VO2max Functional Benchmarks",
        icon: "dumbbell",
        gradient: "amber-rose",
        description:
          "Run standardized quarterly assessments—grip force, dead-hang, single-leg balance, VO2max/Zone 2 efficiency, and body comp—giving every member a motivating 'Functional Age' score to beat.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Real-Time Smartwatch Cardio & Lifting Applets",
        icon: "watch",
        gradient: "emerald-cyan",
        description:
          "Members launch your club's branded Zone 2 Mitochondrial Base, Norwegian 4×4 HIIT, Centenarian Strength, and Sauna/Plunge Applets directly on Apple Watch or Wear OS.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "24-Hour Out-of-Gym Recovery & Sleep Coaching",
        icon: "heart",
        gradient: "violet-fuchsia",
        description:
          "Keep your club top-of-mind on rest days with adaptive sleep triage (80/20 Shield), morning sunlight anchoring, protein timing, and automatic post-lift sauna vs. cold spacing.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "High-Margin 'Longevity+' Membership Tiers",
        icon: "trending",
        gradient: "sky-indigo",
        description:
          "Package branded app access, quarterly functional benchmarks, bloodwork dashboards, and optional recovery studio perks into a $45–$120/mo premium upgrade tier.",
        capabilityTag: "Configurable White-Label",
      },
      {
        title: "Club-Wide Verified Longevity Challenges",
        icon: "users",
        gradient: "teal-lime",
        description:
          "Boost community stickiness with seasonal 180-Min/Week Zone 2, Grip Strength, and Sleep Consistency challenges backed by wearable-verified progress leaderboards.",
        capabilityTag: "Configurable White-Label",
      },
      {
        title: "Wearables Today + Club Hardware Roadmap",
        icon: "cpu",
        gradient: "deepcell-prism",
        description:
          "Syncs Apple Health, Android Health Connect, Oura, Garmin, and WHOOP today, with integration pathways for connected club hardware (EGYM, Technogym) and club management software.",
        capabilityTag: "Roadmap / Integration",
      },
    ],
    useCases: [
      {
        title: "The Boutique Performance & Strength Club",
        scenario: "350 members paying $185/mo; wants to add a $265/mo 'Longevity Performance' tier without hiring software engineers.",
        levlSolution: "Deploys branded LEVL app featuring quarterly Functional Age benchmarks (VO2max, grip, balance), Apple Watch Zone 2 & 4×4 Applets, and post-lift sauna spacing.",
        outcome: "Creates a defensible premium tier while giving trainers objective readiness data before every session.",
      },
      {
        title: "The Multi-Location Health & Racquet Club",
        scenario: "Wants to engage members aged 35–65 who care more about active longevity, joint health, and energy than bodybuilding.",
        levlSolution: "Launches club-wide 'Build a Body That Lasts' onboarding with zero-equipment physiological age tests, sleep/HRV sync, and quarterly progress reports.",
        outcome: "Reduces silent churn by making healthspan progress visible every 90 days.",
      },
    ],
    memberJourney: [
      { step: "01", title: "Longevity Baseline Kickoff", detail: "New or upgrading members complete a 15-minute Functional Age & VO2/strength baseline at the club." },
      { step: "02", title: "Personalized Weekly Blueprint", detail: "LEVL builds a balanced week of Zone 2, strength, mobility, sleep, and recovery tailored to their wearable data." },
      { step: "03", title: "Live Floor & Watch Execution", detail: "Members run live HR-locked Zone 2, 4×4 HIIT, and strength rest timers directly on their watch." },
      { step: "04", title: "90-Day Re-Assessment", detail: "Members see measurable gains in Functional Age, VO2max, grip, and HRV—reinforcing annual membership renewal." },
    ],
    monetizationModels: [
      {
        model: "Longevity Upgrade Add-On",
        priceRange: "+$29–$79 / mo",
        mechanism: "Optional digital + quarterly assessment upgrade layered onto standard club dues.",
        example: "High gross margin with minimal floor footprint.",
      },
      {
        model: "All-Inclusive Longevity Membership",
        priceRange: "$199–$399 / mo",
        mechanism: "Bundles full club access, recovery amenities, quarterly functional benchmarks, and branded LEVL app.",
        example: "Positions club in the luxury healthspan tier.",
      },
      {
        model: "Retention Lift Across Base Dues",
        priceRange: "Reduced monthly churn",
        mechanism: "Even a 1–2% monthly churn improvement compounds massively across a 500–2,000 member base.",
        example: "Every retained $120/mo member saves $1,440/year in lost dues + replacement CAC.",
      },
    ],
    recommendedPlan: "LEVL Studio ($249/mo + $6/member) or Business ($499/mo + $8/member)",
    demoKind: "gym-functional-age",
    demoTitle: "Interactive Demo: Gym Functional Age & Longevity HUD",
    demoSubtitle:
      "Explore how your members track Strength Age, Cardiovascular VO2max Age, and live Apple Watch Zone 2 sessions inside your branded club app.",
    mockup: {
      brandName: "APEX HEALTHSPAN CLUB",
      tagline: "Strength · VO2max · Recovery",
      illustrativeLabel: "Illustrative Health Club Concept",
      aesthetic: "pro-hud",
      primaryColor: "#10b981",
      accentColor: "#0ea5e9",
      memberName: "Devon",
      headlineMetricLabel: "Functional Fitness Age",
      headlineMetricValue: "31 yrs",
      headlineMetricDelta: "Chronological 38 · -7 yrs est.",
      secondaryMetrics: [
        { label: "VO2max Est.", value: "51.4 · Top 5%" },
        { label: "Grip Strength", value: "54 kg · Elite" },
      ],
      featuredApplet: {
        name: "Zone 2 Mitochondrial Lock",
        detail: "136–148 BPM · 45m live Watch telemetry · FatMax",
        liveTag: "WATCH HR LIVE",
        screenshotSlug: "applet-zone2",
      },
      dailyStack: [
        { time: "06:45 AM", title: "Centenarian Strength + Grip Check", meta: "45m · Auto-rest wrist timer", verifiedTag: "V3 Watch" },
        { time: "07:40 AM", title: "Post-Lift Finnish Sauna (180°F)", meta: "20m · Cold plunge blocked 4h", verifiedTag: "V3 Studio" },
        { time: "12:00 PM", title: "Protein + Creatine 5g Anchor", meta: "1-tap log · mTOR window", verifiedTag: "V2 Log" },
        { time: "09:30 PM", title: "Sleep Recovery Readiness Sync", meta: "HRV RMSSD 78ms baseline", verifiedTag: "V3 BioSync" },
      ],
    },
    roiCalculator: {
      mode: "retention-lift",
      title: "Gym Longevity Tier & Retention ROI Calculator",
      subtitle: "Model combined upside from premium longevity tier upgrades and improved member retention.",
      sliders: [
        { id: "totalMembers", label: "Total Active Gym Members", min: 100, max: 5000, step: 50, defaultValue: 600 },
        { id: "upgradePct", label: "Members Upgrading to Longevity Tier", unit: "%", min: 5, max: 50, step: 1, defaultValue: 20 },
        { id: "upgradeFee", label: "Monthly Longevity Add-On Price", prefix: "$", min: 15, max: 149, step: 5, defaultValue: 49 },
        { id: "retainedMembers", label: "Additional Members Retained / Year", min: 0, max: 300, step: 5, defaultValue: 35, helpText: "Members saved from churning due to measurable healthspan progress" },
        { id: "baseDues", label: "Average Base Monthly Dues", prefix: "$", min: 39, max: 350, step: 10, defaultValue: 120 },
      ],
      footnote:
        "Illustrative hypothetical model showing annual incremental revenue from upgrades + retained base dues (6-month average retention credit per saved member) net of preliminary LEVL Studio/Business pricing.",
    },
    scientificCredibility: {
      heading: "Built on the strongest longevity predictors in human medicine.",
      points: [
        "Cardiorespiratory fitness (VO2max) and muscular strength (grip, lower-body power) are among the strongest published predictors of all-cause mortality.",
        "Pre-Flight Temporal Spacing ensures members don't accidentally blunt hypertrophy by jumping into an ice bath immediately after lifting.",
        "Strict HRV SDNN (Apple Watch) vs. RMSSD (Oura/WHOOP/BLE) separation ensures accurate readiness coaching.",
      ],
      regulatoryNote:
        "Functional fitness age and physiological assessments are presented as educational wellness benchmarks with explicit confidence intervals—never medical diagnoses.",
    },
    verificationContribution: {
      partnerContribution: "Structured strength progression, exercise HR telemetry, and repeated functional assessments",
      typicalVerificationLevel: "V3–V4 (Watch/BLE telemetry & facility functional benchmarks)",
      memberBenefit: "Members prove to themselves that their training is slowing functional decline across strength, cardio, and recovery.",
    },
    onboardingSteps: [
      { week: "Week 1", title: "Club Branding & Assessment Kit", detail: "Configure your branded club portal and standardized 15-minute functional benchmark protocol." },
      { week: "Week 2", title: "Trainer Enablement", detail: "Equip coaches to onboard members, review readiness scores, and run Zone 2 / strength Applets." },
      { week: "Week 3–4", title: "90-Day Club Longevity Challenge", detail: "Kick off your first branded club-wide longevity cohort to drive immediate tier upgrades." },
    ],
    faqs: [
      {
        q: "Do we need expensive smart gym equipment to launch this?",
        a: "No. LEVL's functional assessments work with standard gym gear plus low-cost grip dynamometers, member smartphones, and existing wearables—while remaining open to integrating connected equipment (such as EGYM or Technogym) over time.",
      },
      {
        q: "How does LEVL work with our personal trainers?",
        a: "Trainers get visibility into each participating member's readiness, sleep debt, and out-of-gym adherence—making their in-person sessions smarter while creating natural personal training upsells.",
      },
      {
        q: "Can members use LEVL even if they don't wear a smartwatch?",
        a: "Yes. LEVL supports Tier 0 phone-only guided functional tests and 1-tap logging, while progressively unlocking deeper telemetry for members with Apple Watch, Garmin, WHOOP, Oura, or Wear OS.",
      },
    ],
    defaultDeckId: "gyms",
  },

  /* ==========================================================================
   * 4. PERSONAL TRAINERS & ONLINE COACHING
   * ========================================================================== */
  {
    slug: "coaches",
    shortName: "Coaches",
    name: "Personal Trainers & Online Coaches",
    categoryBadge: "Priority 1 · Trainers & Coaching",
    priorityTier: "Priority 1",
    accentColor: "#f59e0b",
    accentGlow: "rgba(245, 158, 11, 0.24)",
    aesthetic: "warm-copper",
    heroEyebrow: "LEVL for Personal Trainers & Online Coaches",
    heroHeadline: "Become your clients' longevity coach.",
    heroSubheadline:
      "Scale your expertise beyond the 1-hour training session. Deliver personalized exercise, sleep, recovery, nutrition, and supplement protocols under your own brand—without burning out on manual follow-ups.",
    alternateHeadlines: [
      "Scale your expertise beyond the training session.",
      "Turn 1-on-1 training clients into lifelong longevity subscribers.",
      "Manage 100+ clients with daily biometric intelligence and your personal philosophy.",
    ],
    primaryCtaLabel: "Try the Coach Scaling Console",
    secondaryCtaLabel: "Apply for Founding Coach Access",
    problemStatement: {
      heading: "Trading hours for dollars caps your income—and leaves clients unsupported 165 hours a week.",
      description:
        "Even the best trainers hit a hard ceiling at 25–35 active 1-on-1 clients. Meanwhile, workout-only apps like Trainerize track sets and macros, but leave you scrambling across spreadsheets, PDFs, and text threads when clients ask about sleep, supplements, sauna, HRV, or bloodwork.",
      painPoints: [
        {
          title: "Hard Income Ceiling at 25–30 1-on-1 Clients",
          businessImpact: "Sunday-night check-in burnout",
          detail:
            "Every additional client adds hours of manual program edits, Loom reviews, and text threads—capping your income unless you compromise coaching quality.",
        },
        {
          title: "Tool Spaghetti Across 5 Disconnected Apps",
          businessImpact: "Friction kills client follow-through",
          detail:
            "TrueCoach/Trainerize for workouts, MyFitnessPal for macros, WhatsApp for texts, Google Sheets for supplements, and Oura screenshots via email—none of them talk to each other.",
        },
        {
          title: "One Bad Sleep Week Derails Rigid Plans",
          businessImpact: "90-day client drop-off spiral",
          detail:
            "When an executive client travels across time zones or sleeps 4.5 hours, static workout plans trigger missed sessions, guilt, and quiet cancellation emails.",
        },
        {
          title: "Graduating Clients Take $0 Recurring Value With Them",
          businessImpact: "Constant lead-gen treadmill",
          detail:
            "When a 1-on-1 client hits their goal or moves cities, your revenue drops to zero instead of stepping down smoothly into a $49–$99/mo branded longevity membership.",
        },
      ],
    },
    opportunitySummary: {
      heading: "Deliver concierge-level longevity coaching at 5× the client capacity.",
      body: "Encode your coaching philosophy into reusable LEVL protocol templates. LEVL automatically handles daily circadian timing, wearable readiness adaptation (80/20 Survival Shield), interactive watch execution, and adherence radar—so you invest your human energy into high-leverage coaching moments.",
      metrics: [
        { label: "Starting Base", value: "$79/mo", note: "Preliminary LEVL Coach plan · $0 setup + $4/active client" },
        { label: "Auto-Adaptation", value: "80/20 Shield", note: "Automatically swaps heavy lifts on <6h sleep or -12% HRV" },
        { label: "Client Capacity", value: "3–5×", note: "Scale hybrid & digital coaching tiers alongside 1-on-1" },
      ],
    },
    valuePropositions: [
      {
        title: "Automatic Busy-Day & Bad-Sleep Adjustments",
        icon: "shield",
        gradient: "emerald-cyan",
        description:
          "When a client logs <6h sleep or a -12% HRV dip, LEVL's 80/20 Survival Shield automatically swaps heavy deadlifts for 15-min mobility + 10g creatine—protecting consistency without 6 AM emergency texts.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "One App for Training, Sleep, Recovery & Supplements",
        icon: "layers",
        gradient: "sky-indigo",
        description:
          "Replace 5 fragmented coaching apps with one branded daily timeline spanning strength, Zone 2 cardio, morning sunlight, sauna/cold, breathwork, nutrition timing, and supplement schedules.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Morning Roster Radar & Exception Triage",
        icon: "activity",
        gradient: "amber-rose",
        description:
          "Spend 10 minutes each morning seeing exactly which clients are green, who hit a recovery dip, and who missed 3 sessions—letting one coach calmly serve 150+ members.",
        capabilityTag: "Configurable White-Label",
      },
      {
        title: "Embed Your Coaching Videos & Signature Brand",
        icon: "wand",
        gradient: "violet-fuchsia",
        description:
          "Your colors, your logo, your exercise cues, and your coaching philosophy—embedded natively inside interactive phone and Apple Watch microapps.",
        capabilityTag: "Configurable White-Label",
      },
      {
        title: "Turn Past Clients Into Recurring Members",
        icon: "repeat",
        gradient: "teal-lime",
        description:
          "Step graduating 1-on-1 clients, waitlist prospects, and online followers into a $49–$99/mo self-guided longevity tier while reserving $350–$800+/mo slots for high-touch hybrid coaching.",
        capabilityTag: "Configurable White-Label",
      },
      {
        title: "Objective Healthspan Proof That Earns Renewals",
        icon: "trending",
        gradient: "rose-amber",
        description:
          "Show clients unmistakable multi-month gains across resting HR, HRV, deep sleep, VO2max, grip strength, and uploaded bloodwork—turning 90-day trainees into multi-year members.",
        capabilityTag: "Live Foundation",
      },
    ],
    useCases: [
      {
        title: "The Independent Strength & Longevity Trainer",
        scenario: "Trains 20 clients in person and loses them whenever they move away or reduce session frequency.",
        levlSolution: "Enrolls every active and graduating client into a $79/mo branded longevity membership powered by LEVL with automated travel/sleep adjustments.",
        outcome: "Turns past clients into durable recurring revenue while delivering better results for current clients.",
      },
      {
        title: "The Online Hybrid Coach (150+ Clients)",
        scenario: "Spends 15 hours/week manually checking spreadsheets and tweaking schedules for clients across time zones.",
        levlSolution: "Deploys modular protocol templates with automated Pre-Flight Spacing, watch Applets, and exception-based roster alerts.",
        outcome: "Cuts routine admin hours dramatically while raising client weekly adherence.",
      },
    ],
    memberJourney: [
      { step: "01", title: "Branded Client Invite", detail: "Send one branded link; clients onboard in 90 seconds and sync Apple Watch, Oura, Garmin, or WHOOP." },
      { step: "02", title: "Assign Your Signature Protocol", detail: "Pick from your saved strength, cardio, sleep, and recovery templates—auto-calibrated to each client's constraints." },
      { step: "03", title: "Autonomous Daily Execution", detail: "Clients run guided watch & phone Applets while the 80/20 Shield adapts on stressful or low-sleep days." },
      { step: "04", title: "High-Leverage Coach Check-Ins", detail: "Review concise weekly biometric and adherence summaries so every coaching touchpoint feels deeply personal." },
    ],
    monetizationModels: [
      {
        model: "Digital Longevity Subscription",
        priceRange: "$39–$99 / mo",
        mechanism: "Scalable 1-to-many branded protocol app for online audiences and alumni clients.",
        example: "100 digital members at $59/mo = $5,900/mo gross recurring revenue.",
      },
      {
        model: "Hybrid Longevity Coaching",
        priceRange: "$249–$499 / mo",
        mechanism: "Pairs your branded LEVL daily system with bi-weekly video check-ins and custom protocol adjustments.",
        example: "30 hybrid clients at $299/mo = $8,970/mo gross recurring revenue.",
      },
      {
        model: "In-Person + Between-Session Add-On",
        priceRange: "+$49–$99 / mo",
        mechanism: "Included or upsold alongside in-person training packages to guarantee results outside the gym.",
        example: "Elevates perceived value and client retention.",
      },
    ],
    recommendedPlan: "LEVL Coach ($0 setup · $79/mo base · $4/active client/mo)",
    demoKind: "coach-scaling",
    demoTitle: "Interactive Demo: Coach Roster & Adaptive Triage Console",
    demoSubtitle:
      "Click through simulated client profiles to see how LEVL's 80/20 Survival Shield and biometric triage let one coach support dozens or hundreds of clients with precision.",
    mockup: {
      brandName: "COACH MARCUS // LONGEVITY LAB",
      tagline: "Strength · Mobility · Recovery",
      illustrativeLabel: "Illustrative Coach Concept",
      aesthetic: "warm-copper",
      primaryColor: "#f59e0b",
      accentColor: "#10b981",
      memberName: "Jordan",
      headlineMetricLabel: "Today's Readiness Mode",
      headlineMetricValue: "80/20 Shield",
      headlineMetricDelta: "Sleep 5h 42m · HRV -14% auto-adapted",
      secondaryMetrics: [
        { label: "Weekly Adherence", value: "93%" },
        { label: "Active Streak", value: "Protected ✓" },
      ],
      featuredApplet: {
        name: "Adaptive Mobility & Joint Reset",
        detail: "Heavy squats auto-pivoted → 12m Coach Marcus flow",
        liveTag: "COACH VIDEO APPLET",
        screenshotSlug: "adaptive-8020-shield",
      },
      dailyStack: [
        { time: "07:00 AM", title: "10g Creatine Brain-Fog Rescue", meta: "Auto-boosted for 5h 42m sleep", verifiedTag: "V2 Swapped" },
        { time: "08:00 AM", title: "12m Joint Decompression Video Flow", meta: "Coach Marcus Copper Studio", verifiedTag: "V3 Watch" },
        { time: "04:00 PM", title: "25m Zone 2 Recovery Walk", meta: "Replaces Norwegian 4×4 today", verifiedTag: "V3 HR Lock" },
        { time: "09:15 PM", title: "4-7-8 Downshift + Early Bedtime", meta: "Target +11ms HRV rebound", verifiedTag: "V2 Applet" },
      ],
    },
    roiCalculator: {
      mode: "coach-scale",
      title: "Coaching Business Scaling Calculator",
      subtitle: "Compare your recurring revenue potential across scalable digital members and high-touch hybrid coaching clients.",
      sliders: [
        { id: "digitalClients", label: "Scalable Digital Longevity Members", min: 0, max: 500, step: 10, defaultValue: 80 },
        { id: "digitalPrice", label: "Digital Tier Monthly Price", prefix: "$", min: 19, max: 149, step: 5, defaultValue: 49 },
        { id: "hybridClients", label: "High-Touch Hybrid Coaching Clients", min: 0, max: 100, step: 2, defaultValue: 20 },
        { id: "hybridPrice", label: "Hybrid Coaching Monthly Price", prefix: "$", min: 149, max: 699, step: 25, defaultValue: 299 },
      ],
      footnote:
        "Hypothetical gross recurring revenue net of preliminary LEVL Coach software pricing ($79/mo + $4/active member). Excludes payment processing fees, marketing spend, and taxes.",
    },
    scientificCredibility: {
      heading: "Upgrade from 'gym bro advice' to peer-reviewed longevity coaching.",
      points: [
        "Every spacing guard and sleep-debt adjustment surfaces plain-English explanations plus optional PubMed citations.",
        "Built-in Infradian & Menstrual-Cycle Engine prevents female clients' normal luteal temperature and HRV shifts from being misflagged as overtraining.",
        "Interoperable with client physicians and nutritionists through the open LEVL Protocol.",
      ],
      regulatoryNote:
        "Empowers trainers to coach lifestyle, exercise, sleep, and general wellness habits safely while keeping medical diagnoses and prescriptions strictly outside coach scope.",
    },
    verificationContribution: {
      partnerContribution: "Consistent exercise adherence, progressive strength loads, and real-world readiness adaptations",
      typicalVerificationLevel: "V2–V3 (Watch workout telemetry, BLE HR & coach-guided Applet sessions)",
      memberBenefit: "Clients stay consistent through stressful weeks instead of falling off the wagon.",
    },
    onboardingSteps: [
      { week: "Day 1", title: "Brand & Protocol Setup", detail: "Add your logo, copper/dark/light palette, and customize 2–3 core client templates." },
      { week: "Day 2–5", title: "Migrate Existing Clients", detail: "Invite your active roster with zero setup fees so they experience daily adaptive guidance." },
      { week: "Week 2+", title: "Launch Your Scalable Tier", detail: "Open your digital longevity membership to alumni, waitlist leads, and social followers." },
    ],
    faqs: [
      {
        q: "How is LEVL different from ABC Trainerize or TrueCoach?",
        a: "Trainerize and TrueCoach focus on sets, reps, and macro logging. LEVL covers the entire 24-hour longevity operating system—circadian light, sleep triage, HRV-adaptive swaps, thermal protocols, supplement spacing, bloodwork tracking, and live smartwatch Applets.",
      },
      {
        q: "Can I still prescribe my own training philosophy and exercises?",
        a: "Yes. You control the protocol templates, coaching cues, and optional embedded videos while LEVL automates scheduling, wearable BioSync, safety spacing, and adherence tracking.",
      },
      {
        q: "What does it cost to get started?",
        a: "Under our preliminary LEVL Coach model, setup is $0 with a $79/mo base and $4/active member/mo—and our 2 Founding Coach design partners receive preferred launch economics.",
      },
    ],
    defaultDeckId: "coaches",
  },

  /* ==========================================================================
   * 5. LONGEVITY CLINICS, FUNCTIONAL & CONCIERGE MEDICINE
   * ========================================================================== */
  {
    slug: "clinics",
    shortName: "Clinics",
    name: "Longevity Clinics & Concierge Medicine",
    categoryBadge: "Enterprise · Clinical & Concierge",
    priorityTier: "Priority 1",
    accentColor: "#14b8a6",
    accentGlow: "rgba(20, 184, 166, 0.22)",
    aesthetic: "ivory-clinical",
    heroEyebrow: "LEVL for Longevity, Functional & Concierge Clinics",
    heroHeadline: "Your patients spend a few hours a year with you. Help them live your recommendations during the other 8,700 hours.",
    heroSubheadline:
      "Extend precision longevity care beyond the exam room. Unify clinical lab panels, wearable physiology, and structured daily execution inside a calm, quiet-luxury patient experience—built on the open LEVL Protocol.",
    alternateHeadlines: [
      "Extend your care beyond the clinic.",
      "Turn 40-page clinical care plans into daily verified patient execution.",
      "Bridge quarterly lab draws with real-time wearable and adherence telemetry.",
    ],
    primaryCtaLabel: "Explore Aurelia Clinic Demo",
    secondaryCtaLabel: "Request a Clinical Architecture Briefing",
    problemStatement: {
      heading: "Even brilliant clinical care plans break down the week after a patient leaves your office.",
      description:
        "Longevity and functional physicians invest hours interpreting 100+ biomarkers and crafting sophisticated protocols—only to hand patients a static PDF, scattered supplement links, and a follow-up appointment six months later.",
      painPoints: [
        {
          title: "The 8,700-Hour Blind Spot Between Appointments",
          businessImpact: "Biology vs. adherence mystery",
          detail:
            "When a patient's ApoB, fasting insulin, or hs-CRP hasn't improved at their 90-day retest, physicians rarely know whether the protocol lacked biological efficacy—or was abandoned on day 12.",
        },
        {
          title: "40-Page Static PDF Care Plans Patients Abandon",
          businessImpact: "Low follow-through on complex stacks",
          detail:
            "Clinicians spend hours crafting nuanced lifestyle, timing, and supplement regimens, only to deliver an overwhelming PDF alongside separate Quest portals and Fullscript links.",
        },
        {
          title: "Care-Team Burnout From Uncontextualized Portal Noise",
          businessImpact: "Hours lost per physician/week",
          detail:
            "Nurses and health coaches drown in emailed Oura screenshots, raw Apple Health exports mixing SDNN with RMSSD, and panicked patient messages caused by normal alcohol or travel HRV dips.",
        },
        {
          title: "Justifying $4,000–$15,000/yr Concierge Renewals",
          businessImpact: "Annual membership retention pressure",
          detail:
            "High-net-worth patients expect a calm, private-banking-grade digital companion—not clunky legacy EHR portals—plus clear multi-quarter proof that their investment is working.",
        },
      ],
    },
    opportunitySummary: {
      heading: "A quiet-luxury patient operating system built for scientific rigor.",
      body: "Modeled after the Aurelia Longevity Clinic architecture in the LEVL Whitepaper, LEVL turns complex multi-modality care plans into a serene daily patient ritual—pairing LOINC-coded lab trends, strict HRV SDNN/RMSSD separation, confounder-masked BioTraces, and explicit clinician permission tiers.",
      metrics: [
        { label: "Between-Visit Coverage", value: "8,700 hrs", note: "Continuous structured execution outside the clinic" },
        { label: "Data Interoperability", value: "LOINC / FHIR", note: "Standards-aligned ontology & lossless L0 raw provenance" },
        { label: "Verification Grading", value: "V0 → V4", note: "Separates intention-to-treat plans from verified execution" },
      ],
    },
    valuePropositions: [
      {
        title: "Quiet-Luxury Branded Patient Companion",
        icon: "stethoscope",
        gradient: "emerald-cyan",
        description:
          "Deliver a serene, physician-grade mobile and web experience styled to your clinic's exact aesthetic (like our illustrative Aurelia Longevity Clinic concept)—never noisy gamification.",
        capabilityTag: "Configurable White-Label",
      },
      {
        title: "Complex Stack Spacing & Interaction Guardrails",
        icon: "schedule",
        gradient: "amber-rose",
        description:
          "Automatically space circadian timing, mineral/medication absorption windows (CYP3A4 & timing flags), exercise/thermal order, and structured adverse-event check-ins.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Unified LOINC Labs, Wearables & CGM",
        icon: "microscope",
        gradient: "sky-indigo",
        description:
          "Ingest Quest/Labcorp PDFs into LOINC-structured longitudinal charts alongside HealthKit, Health Connect, Dexcom CGM, and functional tests—keeping SDNN/RMSSD strictly separated.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Adherence vs. Biological Response Clarity",
        icon: "shield",
        gradient: "teal-lime",
        description:
          "Walk into every 90-day consult knowing what was recommended (V0–V1), self-logged (V2), and sensor/clinic-verified (V3–V4)—automatically masked for acute illness, alcohol, or jet lag.",
        capabilityTag: "Active Engineering",
      },
      {
        title: "Explicit Wellness vs. Licensed Clinical Permissions",
        icon: "file",
        gradient: "violet-fuchsia",
        description:
          "Built-in permission tiers cleanly separate daily lifestyle execution from licensed medical prescribing and diagnostic interpretation—with formal HIPAA BAA clinical workflows on our Phase 3–5 roadmap.",
        capabilityTag: "Roadmap / Integration",
      },
      {
        title: "Optional IRB-Governed Outcomes & Research",
        icon: "globe",
        gradient: "deepcell-prism",
        description:
          "Clinics wanting to benchmark real-world protocol effectiveness can opt into strictly governed, consented longitudinal evaluation networks as they launch.",
        capabilityTag: "Roadmap / Integration",
      },
    ],
    useCases: [
      {
        title: "The Concierge Longevity Practice (Aurelia Model)",
        scenario: "Manages 250 executive members at $4,000–$12,000/yr; physicians spend too much time chasing wearable screenshots and supplement adherence.",
        levlSolution: "Deploys a calm ivory-and-sage branded patient app showing physician notes, LOINC lab markers (ApoB, hs-CRP, HbA1c), embedded Morning Sunlight & Zone 2 Applets, and 28-day adherence summaries.",
        outcome: "Physicians walk into every visit with structured, confounder-masked context while patients feel supported daily.",
      },
      {
        title: "The Functional & Metabolic Medicine Clinic",
        scenario: "Prescribes multi-month lifestyle, glycemic, sleep, and micronutrient protocols that patients struggle to organize.",
        levlSolution: "Pairs live Dexcom CGM triggers (e.g., 12-min postprandial walk Applet) with timed supplement schedules and automatic 90-day re-test workflows.",
        outcome: "Higher protocol completion and stronger annual concierge membership renewal rates.",
      },
    ],
    memberJourney: [
      { step: "01", title: "Comprehensive Baseline & Lab Sync", detail: "Clinical lab panels, wearables, and functional baselines populate the patient's private branded vault." },
      { step: "02", title: "Structured Care Plan Translation", detail: "Your clinical protocol compiles into timed daily rituals with automated spacing and contraindication checks." },
      { step: "03", title: "Calm Daily Execution", detail: "Patients run embedded LEVL Applets (sunlight, Zone 2, breathwork, glycemic walks) without app fatigue." },
      { step: "04", title: "Evidence-Rich Follow-Up Visits", detail: "Clinicians review longitudinal biomarker shifts alongside verified V2–V4 adherence and confounder flags." },
    ],
    monetizationModels: [
      {
        model: "Concierge Membership Value Anchor",
        priceRange: "$250–$1,000+ / mo",
        mechanism: "Included inside annual concierge retainers to justify premium fees and protect 90%+ renewal rates.",
        example: "Elevates perceived daily value between quarterly physician visits.",
      },
      {
        model: "Digital Continuity & Alumni Tier",
        priceRange: "$99–$199 / mo",
        mechanism: "Offer structured digital longevity support to patients between annual executive physicals.",
        example: "Expands panel capacity without linear physician hour load.",
      },
      {
        model: "Structured Retesting & Diagnostic Cadence",
        priceRange: "Quarterly / semi-annual",
        mechanism: "Automated biomarker & prospective methylation testing reminders drive consistent lab follow-through.",
        example: "Ensures patients complete scheduled re-draws on time.",
      },
    ],
    recommendedPlan: "LEVL for Clinics (Custom clinical licensing · 1 Founding Clinic Pilot Seat)",
    demoKind: "clinic-aurelia",
    demoTitle: "Interactive Demo: Aurelia Longevity Clinic Experience",
    demoSubtitle:
      "Inspect the quiet-luxury physician-patient interface from LEVL Whitepaper v2.2—switching between the Patient Daily Ritual view, Clinician Adherence Brief, and Regulatory Permissions Matrix.",
    mockup: {
      brandName: "AURELIA LONGEVITY CLINIC",
      tagline: "Physician-Guided Healthspan",
      illustrativeLabel: "Illustrative Clinic Concept (Whitepaper Plate 4)",
      aesthetic: "ivory-clinical",
      primaryColor: "#0f766e",
      accentColor: "#10b981",
      memberName: "Claire",
      headlineMetricLabel: "LEVL Pace (Tier 3B Est.)",
      headlineMetricValue: "0.84×",
      headlineMetricDelta: "-0.07× / 90d · ±2.1y CI",
      secondaryMetrics: [
        { label: "ApoB (LOINC)", value: "62 mg/dL" },
        { label: "hs-CRP", value: "0.4 mg/L" },
      ],
      featuredApplet: {
        name: "Morning Sunlight Anchoring",
        detail: "Clear sky · 14° solar elevation · Target 100k lux-min",
        liveTag: "EMBEDDED APPLET",
        screenshotSlug: "applet-sunlight",
      },
      dailyStack: [
        { time: "07:10 AM", title: "Morning Sunlight Anchoring (10m)", meta: "Auto-sync NOAA Lux · Clinician Care Plan", verifiedTag: "V3 Applet" },
        { time: "08:30 AM", title: "Omega-3 EPA/DHA 2,000mg w/ Meal", meta: "LOINC Lipid Care Plan · Verified", verifiedTag: "V2 Verified" },
        { time: "12:30 PM", title: "Zone 2 Brisk Walk (35m · 124–136 BPM)", meta: "Watch HR Lock · Confounder-Clean", verifiedTag: "V3 Watch" },
        { time: "09:30 PM", title: "Evening Cellular & Sleep Protocol", meta: "45m pre-sleep · Re-draw ApoB in 28d", verifiedTag: "V2 Scheduled" },
      ],
    },
    roiCalculator: {
      mode: "clinic-care",
      title: "Longevity Clinic Retention & Care Capacity Estimator",
      subtitle: "Model incremental recurring revenue from membership retention improvements and digital continuity tiers.",
      sliders: [
        { id: "activePatients", label: "Active Concierge / Longevity Patients", min: 50, max: 2000, step: 25, defaultValue: 250 },
        { id: "annualFee", label: "Average Annual Concierge Fee", prefix: "$", min: 1200, max: 15000, step: 300, defaultValue: 4800 },
        { id: "retentionLiftPct", label: "Annual Renewal Lift", unit: "%", min: 1, max: 15, step: 1, defaultValue: 6, helpText: "Retaining 6% more patients on a 250-patient panel = 15 saved memberships/yr" },
        { id: "continuityMembers", label: "Digital Continuity / Alumni Tier Members", min: 0, max: 1000, step: 25, defaultValue: 100 },
        { id: "continuityPrice", label: "Continuity Tier Monthly Fee", prefix: "$", min: 49, max: 299, step: 10, defaultValue: 129 },
      ],
      footnote:
        "Illustrative hypothetical clinic impact estimate before custom clinical licensing fees and staff costs. Actual retention depends on clinical model and patient demographics.",
    },
    scientificCredibility: {
      heading: "Engineered with explicit regulatory & scientific claim discipline.",
      points: [
        "Built on LOINC, RxNorm, UCUM, and planned HL7 FHIR / OHDSI OMOP mappings so clinical data stays lossless and portable.",
        "Multi-Resolution Outcome Ontology stores raw L0 assay provenance (fasting hours, draw time, LC-MS/MS vs. immunoassay) without ever overwriting source data.",
        "Explicitly distinguishes shipped production capabilities from Phase 1–2 unified GLS LEVL Pace engineering and Phase 3+ regulated clinical modules.",
      ],
      regulatoryNote:
        "Important Compliance Boundary: LEVL initially launches as non-medical, general-health and educational wellness infrastructure and does NOT represent itself as HIPAA-compliant or FDA-cleared software today. Covered-entity clinical workflows are designed to deploy only under formal Business Associate Agreements (BAAs) with licensed clinicians retaining full medical authority.",
    },
    verificationContribution: {
      partnerContribution: "Repeated clinical blood panels, longitudinal medical context, and structured follow-ups",
      typicalVerificationLevel: "V3–V4 (Direct clinical assay provenance + continuous wearable execution)",
      memberBenefit: "Patients experience continuous physician-aligned guidance with measurable longitudinal progress.",
    },
    onboardingSteps: [
      { week: "Phase 1", title: "Non-Medical Wellness Pilot Scope", detail: "Deploy branded daily lifestyle, wearable, and educational protocol continuity alongside existing EHR workflows." },
      { week: "Phase 2", title: "Lab & Care-Plan Configuration", detail: "Configure clinic-approved intervention libraries, screening flags, and automated retesting cadences." },
      { week: "Phase 3", title: "Clinical Governance & BAA Pathway", detail: "Expand into formal HIPAA BAA-backed covered-entity workflows and EHR/FHIR integration as clinical milestones activate." },
    ],
    faqs: [
      {
        q: "Is LEVL HIPAA-compliant today?",
        a: "We are intentionally transparent: LEVL begins strictly as non-medical general and advanced wellness infrastructure so we can iterate rapidly without overclaiming. Formal HIPAA Business Associate Agreements (BAAs) and covered-entity clinical infrastructure are explicitly scoped on our clinical roadmap before processing regulated PHI on behalf of covered entities.",
      },
      {
        q: "How does LEVL compare to Livengy or Heads Up Health?",
        a: "Heads Up Health is a strong biomarker/wearable data overlay and Livengy focuses on clinic portal/RPM workflows. LEVL complements or extends clinical care by turning care plans into interactive, sensor-connected daily microapps with automated temporal spacing, open cross-provider interoperability, and graded V0–V4 execution verification.",
      },
      {
        q: "Can our physicians control which protocols and supplements appear?",
        a: "Yes. Every clinic configures its own approved intervention library, branding, educational content, and permission guardrails—maintaining full medical independence.",
      },
    ],
    defaultDeckId: "clinics",
  },
];
