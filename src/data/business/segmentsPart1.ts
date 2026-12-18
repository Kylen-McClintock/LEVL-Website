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
          title: "Passive Content Doesn't Change Biology",
          detail:
            "A 90-minute podcast or viral reel inspires viewers, but without timing coordination, reminders, or wearable guidance, almost no one executes consistently.",
        },
        {
          title: "Sponsorship & Algorithm Volatility",
          detail:
            "Relying on ad reads and platform reach means your income resets every month, even when your intellectual property delivers lifelong value.",
        },
        {
          title: "Building Real Health Software Costs Millions",
          detail:
            "Generic course apps can't sync Apple Watch or Oura, run live Zone 2/sauna microapps, check supplement clashes, or track biological progress.",
        },
      ],
    },
    opportunitySummary: {
      heading: "Own a recurring software business powered by your IP.",
      body: "With LEVL, you launch a flagship branded longevity membership under your own identity. Our Content-to-Protocol Compiler ingests your authorized content library, maps recommendations to structured LEVL modalities, verifies scientific evidence and safety guards, and publishes an interactive app personalized to every follower's goals, budget, and biology.",
      metrics: [
        { label: "Upfront Build Cost", value: "$0", note: "For selected launch & founding creator partners" },
        { label: "Creator Revenue Share", value: "80–85%", note: "Preliminary rev-share hypothesis on net subscriptions" },
        { label: "Time to Preview", value: "Days", note: "Draft app generated from your existing content library" },
      ],
    },
    valuePropositions: [
      {
        title: "Content-to-Protocol Compiler",
        description:
          "Import authorized YouTube videos, podcasts, newsletters, books, or courses. LEVL extracts interventions into structured protocol cards, flags safety clashes, and generates a draft app for your review.",
        capabilityTag: "Roadmap / Integration",
      },
      {
        title: "Sensor-Connected Execution Microapps",
        description:
          "Give followers live interactive experiences for your recommendations—morning sunlight lux-minute dosing, real-time Zone 2 watch HR lock, 50°F cold plunge timers, sauna sessions, and breathwork.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Personalized Beyond 1-on-1 Coaching",
        description:
          "Every subscriber's version of your program adapts automatically to their sleep debt (80/20 Survival Shield), wearable HRV, schedule, and budget—without you manually messaging thousands of people.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Branded AI Coach Grounded in Your Content",
        description:
          "Answer member questions 24/7 with an AI companion grounded in your approved philosophy, protocol library, and peer-reviewed PubMed citations.",
        capabilityTag: "Configurable White-Label",
      },
      {
        title: "Community Challenges & Cohort Engagement",
        description:
          "Run 30-day sleep regularity, Zone 2 base, or thermal contrast challenges with verified completion tracking and cohort progress dashboards.",
        capabilityTag: "Configurable White-Label",
      },
      {
        title: "Flexible Commerce & Testing Optionality",
        description:
          "Recommend your own products, curated third-party brands, LEVL formulations (DeepCell live), or prospective at-home diagnostics—or run a 100% product-neutral subscription.",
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
          title: "Episodic Revenue & Long Gaps Between Visits",
          detail:
            "Without a structured daily relationship, clients drift between quarterly appointments and shop competitors on Groupon-style promos.",
        },
        {
          title: "Fragmented Wellness Add-Ons",
          detail:
            "Many medspas offer IV drips, hormone optimization, red light, or weight management—but lack a cohesive digital membership connecting in-clinic treatments to daily home routines.",
        },
        {
          title: "Commodity Differentiation Trap",
          detail:
            "Every medspa on the block has the same devices. A branded, science-backed cellular longevity program immediately elevates your positioning.",
        },
      ],
    },
    opportunitySummary: {
      heading: "Capture the booming cellular longevity category with your existing clientele.",
      body: "Launch a white-labeled multi-tier longevity membership alongside your aesthetic services. Connect in-clinic treatments (IV therapy, red light, weight management, bloodwork, recovery) with personalized at-home sleep, nutrition, circadian, and supplementation protocols—driving predictable monthly recurring revenue and higher re-booking frequency.",
      metrics: [
        { label: "New MRR Stream", value: "$149–$599", note: "Typical multi-tier medspa longevity membership pricing" },
        { label: "Between-Visit Touchpoints", value: "Daily", note: "Branded app engagement instead of quarterly reminders" },
        { label: "Operational Overhead", value: "Minimal", note: "Turnkey protocols, automated re-engagement & booking CTAs" },
      ],
    },
    valuePropositions: [
      {
        title: "Multi-Tier Branded Membership Architecture",
        description:
          "Launch Foundation, Cellular Optimization, and Executive Longevity tiers combining in-clinic perks with daily personalized app protocols under your own brand.",
        capabilityTag: "Configurable White-Label",
      },
      {
        title: "Connect In-Clinic Treatments to At-Home Routines",
        description:
          "Pair in-spa red light, IV hydration, weight management, or aesthetic procedures with pre- and post-visit hydration, sleep, collagen/cellular nutrition, and recovery protocols.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Automated Retesting & Re-Booking Prompts",
        description:
          "Drive recurring clinic visits with intelligent quarterly bloodwork, body-composition, and treatment check-in reminders wired directly into your booking link.",
        capabilityTag: "Configurable White-Label",
      },
      {
        title: "Bloodwork & Prospective Epigenetic Testing",
        description:
          "Ingest client bloodwork PDFs today for clean longitudinal dashboards—with turnkey at-home methylation testing (exploring TruDiagnostic / Muhdo) on the integration roadmap.",
        capabilityTag: "Roadmap / Integration",
      },
      {
        title: "Branded Commerce Without Operational Friction",
        description:
          "Integrate your curated retail skincare, nutraceuticals, or LEVL LIFESPAN+ formulations directly into each client's timed daily schedule to boost refill adherence.",
        capabilityTag: "Configurable White-Label",
      },
      {
        title: "Clear Wellness vs. Clinical Permissions",
        description:
          "Keep general wellness routines cleanly separated from clinician-directed medical services overseen by your licensed medical director.",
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
          title: "High Churn After Month 2–3",
          detail:
            "Without measurable internal progress (VO2max, grip strength, HRV, functional age), members lose momentum and cancel.",
        },
        {
          title: "Blind to the Other 23 Hours",
          detail:
            "Even connected gym hardware only captures 45 minutes on the floor—missing the sleep, circadian light, nutrition, and recovery that drive results.",
        },
        {
          title: "Flat Membership ARPU",
          detail:
            "Clubs need compelling, science-backed reasons for members to upgrade into $50–$150+/mo premium longevity tiers.",
        },
      ],
    },
    opportunitySummary: {
      heading: "Elevate your facility from 'workout room' to 'healthspan headquarters.'",
      body: "LEVL gives health clubs a turnkey branded longevity layer: Strength Age, Cardiovascular VO2max Fitness Age, functional baseline assessments, live Zone 2 and 4×4 HIIT watch microapps, recovery/sleep tracking, and club-wide longevity challenges.",
      metrics: [
        { label: "Core Healthspan Drivers", value: "VO2 + Grip", note: "Cardiorespiratory fitness & strength are top longevity predictors" },
        { label: "24-Hour Member Reach", value: "In & Out", note: "Unifies gym sessions with sleep, sauna, nutrition & recovery" },
        { label: "Retention Lever", value: "Quarterly", note: "Repeatable functional age benchmarks keep members anchored" },
      ],
    },
    valuePropositions: [
      {
        title: "Strength Age, Cardio Age & Functional Benchmarks",
        description:
          "Deliver structured grip strength, balance, dead-hang, VO2max/Zone 2, and body-composition assessments that give every member a tangible functional baseline.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Real-Time Smartwatch Execution Applets",
        description:
          "Members launch your branded Zone 2 Mitochondrial Base, Norwegian 4×4 VO2max HIIT, Centenarian Strength, and Sauna/Cold Applets right on Apple Watch or Wear OS.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Daily Out-of-Gym Longevity Programs",
        description:
          "Keep members connected to your club every day with adaptive recovery triage, morning sunlight, protein/meal timing, and sleep regularity guidance.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Club-Wide Longevity Challenges",
        description:
          "Run seasonal VO2max, 180-min/week Zone 2, or Sleep Consistency challenges with live cohort adherence dashboards.",
        capabilityTag: "Configurable White-Label",
      },
      {
        title: "Wearable & Equipment Ecosystem Integration",
        description:
          "Syncs Apple Health, Android Health Connect, and major wearables today, with structured integration pathways for connected club hardware (EGYM, Technogym) and booking systems.",
        capabilityTag: "Roadmap / Integration",
      },
      {
        title: "Premium Membership Tier Monetization",
        description:
          "Package LEVL-powered assessments, personalized protocols, and optional bloodwork/biological age tracking into high-margin Longevity Club tiers.",
        capabilityTag: "Configurable White-Label",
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
          title: "Hard Ceiling on 1-on-1 Hours",
          detail:
            "Every new client requires manual programming tweaks, check-in texts, and custom adjustments when they travel or sleep poorly.",
        },
        {
          title: "Workout Apps Stop at the Gym Door",
          detail:
            "Clients want holistic longevity guidance—sleep, Zone 2, stress, recovery, supplements—but generic fitness apps weren't built for whole-body protocols.",
        },
        {
          title: "Life Derails Clients—and They Quit",
          detail:
            "One stressful work week or bad night of sleep breaks rigid workout plans, triggering guilt and subscription cancellations.",
        },
      ],
    },
    opportunitySummary: {
      heading: "Deliver concierge-level longevity coaching at 5× the client capacity.",
      body: "Encode your coaching philosophy into reusable LEVL protocol templates. LEVL automatically handles daily circadian timing, wearable readiness adaptation (80/20 Survival Shield), interactive watch execution, and adherence tracking—so you spend your human time on high-impact coaching moments.",
      metrics: [
        { label: "Starting Base", value: "$79/mo", note: "Preliminary LEVL Coach plan · $0 setup + $4/active client" },
        { label: "Auto-Adaptation", value: "80/20 Shield", note: "Automatically swaps heavy lifts on <6h sleep or -12% HRV" },
        { label: "Client Capacity", value: "3–5×", note: "Scale hybrid & digital coaching tiers alongside 1-on-1" },
      ],
    },
    valuePropositions: [
      {
        title: "Automated Readiness & 80/20 Survival Shield",
        description:
          "When a client sleeps 5 hours or travels, LEVL proposes smart, science-backed swaps (e.g., heavy squats → 15m mobility flow + 10g creatine) automatically—protecting adherence without manual texts.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Whole-Human Longevity Beyond Workouts",
        description:
          "Layer sleep optimization, Zone 2 cardio, morning sunlight, breathwork, sauna/cold, meal timing, and supplement schedules seamlessly into your client programs.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Keep Your Signature Coaching Voice & Brand",
        description:
          "Preserve your unique branding, copper/dark/light studio aesthetic, and custom coaching video cues inside portable LEVL Applets.",
        capabilityTag: "Configurable White-Label",
      },
      {
        title: "Roster Triage & Adherence Radar",
        description:
          "See at a glance which clients are thriving, who hit a sleep/HRV dip, and who needs a quick 30-second voice note—scaling to 100+ clients calmly.",
        capabilityTag: "Configurable White-Label",
      },
      {
        title: "Multi-Tier Coaching Monetization",
        description:
          "Offer $49/mo scalable digital longevity subscriptions to former 1-on-1 clients, waitlist leads, and online followers while charging $300–$800+/mo for high-touch hybrid coaching.",
        capabilityTag: "Configurable White-Label",
      },
      {
        title: "Measurable Client Progress & Proof",
        description:
          "Show clients real gains across resting HR, HRV, sleep consistency, functional strength, and optional bloodwork—turning 3-month trainees into multi-year subscribers.",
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
          title: "The 8,700-Hour Adherence Blind Spot",
          detail:
            "When a patient's ApoB or HbA1c hasn't moved at 90 days, clinicians rarely know whether the protocol failed biologically or was simply never executed.",
        },
        {
          title: "Fragmented Communication & Manual Follow-Up",
          detail:
            "Care coordinators drown in portal messages, screenshots of Oura rings, and spreadsheet supplement schedules.",
        },
        {
          title: "Dashboards Don't Drive Daily Behavior",
          detail:
            "Existing clinic overlays visualize past labs and wearable charts, but don't help patients execute timed sunlight, Zone 2, thermal, or supplement routines in everyday life.",
        },
      ],
    },
    opportunitySummary: {
      heading: "A quiet-luxury patient operating system built for scientific rigor.",
      body: "Modeled after the Aurelia Longevity Clinic architecture in the LEVL Whitepaper, LEVL translates complex multi-modality care plans into an effortless daily patient interface—pairing LOINC-coded lab trends, strict HRV SDNN/RMSSD separation, confounder-masked BioTraces, and explicit clinician permission tiers.",
      metrics: [
        { label: "Between-Visit Coverage", value: "8,700 hrs", note: "Continuous structured execution outside the clinic" },
        { label: "Data Interoperability", value: "LOINC / FHIR", note: "Standards-aligned ontology & lossless L0 raw provenance" },
        { label: "Verification Grading", value: "V0 → V4", note: "Separates intention-to-treat plans from verified execution" },
      ],
    },
    valuePropositions: [
      {
        title: "Quiet-Luxury Branded Patient App",
        description:
          "Deliver a serene, physician-grade mobile and web experience styled to your clinic's exact aesthetic (like our illustrative Aurelia Longevity Clinic concept)—never cluttered gamification.",
        capabilityTag: "Configurable White-Label",
      },
      {
        title: "Complex Protocol Coordination & Safety Guards",
        description:
          "Coordinate circadian timing, supplement-medication spacing (CYP3A4 & mineral absorption flags), exercise/thermal sequencing, and CTCAE-lite adverse-event triage.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Lossless Lab + Wearable + Functional Integration",
        description:
          "Ingest bloodwork PDFs with LOINC/UCUM structure alongside HealthKit, Health Connect, Dexcom CGM, and functional tests—preserving exact assay provenance and measurement uncertainty.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Intention-to-Treat vs. Per-Protocol Visibility",
        description:
          "At every 90-day visit, see clearly what was prescribed (V0–V1), what was self-logged (V2), and what was sensor- or clinic-verified (V3–V4)—masked for acute illness or travel.",
        capabilityTag: "Active Engineering",
      },
      {
        title: "Clinician-Controlled Permissions Architecture",
        description:
          "Explicit separation between general/advanced wellness routines and clinical interventions governed solely by independently licensed clinicians.",
        capabilityTag: "Roadmap / Integration",
      },
      {
        title: "Optional Governed Research & Longitudinal Outcomes",
        description:
          "Clinics interested in measuring real-world cohort effectiveness can opt into strictly governed, IRB-reviewed longitudinal evaluation frameworks as they mature.",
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
