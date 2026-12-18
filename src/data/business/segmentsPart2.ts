import type { SegmentConfig } from "./types";

export const SEGMENTS_PART_2: SegmentConfig[] = [
  /* ==========================================================================
   * 6. SAUNA, COLD PLUNGE, RECOVERY & BIOHACKING STUDIOS
   * ========================================================================== */
  {
    slug: "recovery",
    shortName: "Recovery Studios",
    name: "Sauna, Cold Plunge & Biohacking Studios",
    categoryBadge: "Priority 1 · Recovery & Contrast",
    priorityTier: "Priority 1",
    accentColor: "#38bdf8",
    accentGlow: "rgba(56, 189, 248, 0.25)",
    aesthetic: "dark-luminous",
    heroEyebrow: "LEVL for Sauna, Cold Plunge & Recovery Studios",
    heroHeadline: "Turn individual sessions into a personalized longevity program.",
    heroSubheadline:
      "Make every contrast session part of a measurable health journey. Connect your physical saunas and cold plunges to live wearable microapps, sleep and HRV recovery insights, and high-retention recurring memberships.",
    alternateHeadlines: [
      "Make every session part of a bigger health journey.",
      "Prove to every member what contrast therapy actually does to their sleep and HRV.",
      "From drop-in plunge passes to daily branded longevity memberships.",
    ],
    primaryCtaLabel: "See Session-to-Outcome Verification",
    secondaryCtaLabel: "Apply as a Founding Studio",
    problemStatement: {
      heading: "Drop-in contrast sessions feel amazing—then get treated like an occasional luxury.",
      description:
        "Contrast therapy and biohacking studios are exploding, which means local competition is intensifying fast. When members view sauna and cold plunge purely as an occasional treat rather than a quantified weekly longevity protocol, membership utilization drops and cancellations rise.",
      painPoints: [
        {
          title: "Unmeasured Biological Payoff",
          detail:
            "Members feel great walking out, but rarely see objective proof of how 11 min/week of cold + 57 min/week of sauna improves their nocturnal HRV, resting HR, and deep sleep.",
        },
        {
          title: "Zero Relationship Outside Studio Walls",
          detail:
            "Between 2–3 weekly studio visits, members get zero guidance on hydration, electrolytes, timing around strength training, or home recovery habits.",
        },
        {
          title: "Commoditized Local Studio Pricing",
          detail:
            "Competing studios copy your tubs and saunas—leaving price discounts as the only differentiator unless you own the member's personalized longevity program.",
        },
      ],
    },
    opportunitySummary: {
      heading: "Your physical facility is a uniquely high-signal biological verification engine.",
      body: "Because your saunas, plunges, red-light bays, and recovery tools operate at known temperatures and durations, combining facility check-ins with LEVL's live thermal Applets and wearable BioSync creates independent V3–V4 verification—proving real recovery ROI to every member while positioning your studio as a serious longevity hub.",
      metrics: [
        { label: "Weekly Thermal Targets", value: "11m / 57m", note: "Søberg cold & Finnish sauna dosing built into live Applets" },
        { label: "Verification Fidelity", value: "V3 – V4", note: "Facility check-in + temp/duration + wearable HR & sleep shift" },
        { label: "Studio Plan Base", value: "$249/mo", note: "Preliminary LEVL Studio plan · $500 setup + $6/active member" },
      ],
    },
    valuePropositions: [
      {
        title: "Live Sauna & 50°F Søberg Cold Immersion Applets",
        description:
          "Interactive session timers with acute cold-shock breathing gates, water/air temperature logging, weekly 11-min cold & Finnish sauna targets, and live Apple Watch HR tracking.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Session → Sleep & HRV Outcome Loop",
        description:
          "Automatically pairs tonight's deep sleep, resting HR, and HRV RMSSD (with confounder masking for alcohol or illness) against each studio contrast session.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Smart Timing & Hypertrophy Guards",
        description:
          "Prevents members from blunting muscle growth by automatically spacing 50°F cold immersion 4+ hours away from heavy lifting—while recommending post-lift sauna.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Facility Check-In & Hardware Telemetry Pathways",
        description:
          "Connect Mindbody/booking check-ins, NFC studio bay taps, or LEVL Compatible temperature sensors to verify sessions with near-zero member friction.",
        capabilityTag: "Roadmap / Integration",
      },
      {
        title: "Daily Home Longevity Companion",
        description:
          "Extend your brand beyond the studio with morning sunlight, sleep, breathwork, Zone 2, and hydration routines that reinforce consistent weekly studio visits.",
        capabilityTag: "Configurable White-Label",
      },
      {
        title: "Premium Recovery+ Membership Tiers",
        description:
          "Bundle unlimited sessions with your branded longevity app, quarterly functional/biomarker benchmarks, and studio recovery challenges.",
        capabilityTag: "Configurable White-Label",
      },
    ],
    useCases: [
      {
        title: "The Contrast Therapy Studio (Sauna + Cold Plunge)",
        scenario: "220 active members; drop-in pack buyers rarely convert to unlimited memberships because they don't build a weekly dosing cadence.",
        levlSolution: "Launches branded 'Søberg 11/57 Protocol' app with NFC bay check-in, live wrist timers, and morning sleep/HRV recovery cards showing personal session response.",
        outcome: "Converts drop-in visitors into $189–$249/mo recurring longevity members who protect their weekly streak.",
      },
      {
        title: "The Multi-Modality Biohacking Lounge",
        scenario: "Offers infrared/dry sauna, plunge, red light, compression, and hyperbaric—clients feel overwhelmed deciding what to stack and when.",
        levlSolution: "LEVL sequences each member's modalities based on live wearable readiness, training load, and circadian slot—with 1-tap booking reminders.",
        outcome: "Increases multi-modality utilization and upgrades single-service members into all-access tiers.",
      },
    ],
    memberJourney: [
      { step: "01", title: "Tap In at the Studio Bay", detail: "Member taps an NFC tag or starts your branded Sauna/Cold Plunge Applet on their watch or phone." },
      { step: "02", title: "Live Physiological Execution", detail: "Real-time 50°F shock-gate pacing, heart-rate tracking, and exact duration/temp verification (V3–V4)." },
      { step: "03", title: "Next-Morning Recovery Proof", detail: "BioSync correlates the session with T+1 nocturnal HRV RMSSD, deep sleep, and resting heart rate." },
      { step: "04", title: "Compounding Weekly Cadence", detail: "Members see longitudinal recovery patterns and return consistently every week to hit their thermal dose." },
    ],
    monetizationModels: [
      {
        model: "Longevity-Enabled Unlimited Tier",
        priceRange: "$179–$279 / mo",
        mechanism: "Upgrade standard contrast memberships (+$30–$60/mo) with your branded app, daily routines, and recovery analytics.",
        example: "Higher ARPU + materially lower seasonal cancellation.",
      },
      {
        model: "30-Day Contrast Transformation Challenge",
        priceRange: "$149–$249 one-time → recurring",
        mechanism: "Structured 4-week guided onboarding challenge built inside your branded LEVL app to convert new leads.",
        example: "Turns curious first-timers into habitual monthly subscribers.",
      },
      {
        model: "Digital At-Home Recovery Membership",
        priceRange: "$29–$49 / mo",
        mechanism: "Keep traveling or pausing studio members subscribed to your branded breathwork, sleep, and cold-shower routines.",
        example: "Turns membership freezes into retained digital revenue.",
      },
    ],
    recommendedPlan: "LEVL Studio ($500 setup · $249/mo base · $6/active member) — 2 Founding Studio Pilot Seats",
    demoKind: "recovery-verification",
    demoTitle: "Interactive Demo: Facility → Wearable → Sleep & HRV Verification Loop",
    demoSubtitle:
      "Step through a real-time studio contrast session to see how LEVL links facility temperature/duration, watch HR telemetry, and next-night sleep & HRV outcomes.",
    mockup: {
      brandName: "NORDIC CONTRAST COLLECTIVE",
      tagline: "Thermal Stress · Measurable Recovery",
      illustrativeLabel: "Illustrative Recovery Studio Concept",
      aesthetic: "dark-luminous",
      primaryColor: "#38bdf8",
      accentColor: "#f97316",
      memberName: "Liam",
      headlineMetricLabel: "Weekly Thermal Dose",
      headlineMetricValue: "11m / 58m",
      headlineMetricDelta: "Cold + Sauna targets met · V4",
      secondaryMetrics: [
        { label: "Post-Sauna Deep Sleep", value: "+19% avg" },
        { label: "Next-Day HRV RMSSD", value: "+9 ms" },
      ],
      featuredApplet: {
        name: "Cold Immersion (50°F Søberg)",
        detail: "Tub #2 Verified 50.2°F · Shock gate cleared · 3:00 target",
        liveTag: "V4 STUDIO + WATCH",
        screenshotSlug: "applet-thermal",
      },
      dailyStack: [
        { time: "07:30 AM", title: "Studio Cold Plunge · Tub #2 (50.2°F)", meta: "3m 00s · NFC + Watch HR verified", verifiedTag: "V4 Facility" },
        { time: "07:40 AM", title: "Finnish Dry Sauna · Suite A (185°F)", meta: "20m · Peak HR 138 BPM · End on cold", verifiedTag: "V4 Facility" },
        { time: "08:15 AM", title: "Electrolytes + Rehydration Anchor", meta: "1,000mg Na · Auto-prompted post-sauna", verifiedTag: "V2 Applet" },
        { time: "TONIGHT", title: "T+1 Sleep & HRV Outcome Sync", meta: "Confounder-masked nocturnal response", verifiedTag: "V3 BioSync" },
      ],
    },
    roiCalculator: {
      mode: "studio-upgrade",
      title: "Recovery Studio Membership & Retention Calculator",
      subtitle: "Estimate annual upside from upgrading studio members to a Longevity+ tier and retaining paused members digitally.",
      sliders: [
        { id: "studioMembers", label: "Active Studio Members", min: 50, max: 1500, step: 25, defaultValue: 250 },
        { id: "upgradePct", label: "Members Upgrading to Longevity+ Tier", unit: "%", min: 10, max: 75, step: 5, defaultValue: 35 },
        { id: "tierLift", label: "Monthly Tier Price Uplift", prefix: "$", min: 15, max: 120, step: 5, defaultValue: 40 },
        { id: "savedChurnMembers", label: "Members Retained / Year", min: 0, max: 150, step: 5, defaultValue: 25 },
        { id: "avgStudioDues", label: "Average Monthly Studio Membership", prefix: "$", min: 79, max: 350, step: 10, defaultValue: 189 },
      ],
      footnote:
        "Illustrative hypothetical model net of preliminary LEVL Studio pricing ($249/mo + $6/active member). Excludes studio overhead and payment processing.",
    },
    scientificCredibility: {
      heading: "Grounded in thermal physiology—not generic wellness buzzwords.",
      points: [
        "Built directly on Søberg cold-immersion dosing (11 min/week) and Finnish sauna cardiovascular/HSP-70 literature (with PubMed PMIDs).",
        "Explicitly respects measurement caveats: elevated heart rate alone doesn't prove sauna exposure—combining facility check-in/temp with wearable telemetry achieves V3–V4 fidelity.",
        "Confounder-masked N-of-1 analytics strip out alcohol, fever spikes, and <4h sleep nights so members see true thermal recovery trends.",
      ],
      regulatoryNote:
        "Includes built-in Advanced Wellness safety screening prompts for high heat and cold immersion (e.g., cardiovascular contraindications and pregnancy restrictions).",
    },
    verificationContribution: {
      partnerContribution: "Independently recorded water/air temperatures, exposure durations, and thermal sessions",
      typicalVerificationLevel: "V3–V4 (Direct facility records / connected sensors + wearable response)",
      memberBenefit: "Members finally see exact personal proof of how sauna and plunge impact their sleep, stress, and autonomic recovery.",
    },
    onboardingSteps: [
      { week: "Week 1", title: "Studio Branding & Modality Config", detail: "Configure your exact sauna temps, plunge specs, red-light units, and branded member theme." },
      { week: "Week 2", title: "NFC Bay Tags & Booking Links", detail: "Place tap-to-start QR/NFC tags at every sauna and plunge bay and wire in Mindbody/booking links." },
      { week: "Week 3", title: "Founding Thermal Cohort", detail: "Launch a 30-day verified contrast & sleep challenge to convert drop-ins and upgrade members." },
    ],
    faqs: [
      {
        q: "Can LEVL connect to our existing Mindbody or Mariana Tek booking system?",
        a: "Your branded app links straight to your booking flows from day one, and booking webhook / check-in integrations are scoped directly with our Founding Studio design partners.",
      },
      {
        q: "Do our saunas and cold plunges need smart IoT sensors already installed?",
        a: "No. Studios start immediately with bay-level QR/NFC check-ins + known bay temperature profiles + member watch HR, and can optionally layer connected temperature telemetry via our LEVL Compatible hardware spec.",
      },
      {
        q: "Why are recovery studios a top priority for LEVL?",
        a: "Recovery studios deliver one of the highest-signal, objectively measurable longevity interventions in the world—and giving members proof of sleep and HRV recovery drives massive membership loyalty.",
      },
    ],
    defaultDeckId: "recovery",
  },

  /* ==========================================================================
   * 7. SPAS, WELLNESS RESORTS & HOSPITALITY
   * ========================================================================== */
  {
    slug: "spas",
    shortName: "Spas & Resorts",
    name: "Spas, Wellness Resorts & Hospitality",
    categoryBadge: "Priority 2 · Hospitality & Retreats",
    priorityTier: "Priority 2",
    accentColor: "#c084fc",
    accentGlow: "rgba(192, 132, 252, 0.22)",
    aesthetic: "ivory-clinical",
    heroEyebrow: "LEVL for Spas, Wellness Resorts & Hospitality",
    heroHeadline: "Turn a week of wellness into a lifetime relationship.",
    heroSubheadline:
      "Bring the retreat home. Extend your sanctuary beyond checkout with personalized pre-arrival preparation, immersive on-property guidance, and recurring post-stay longevity memberships.",
    alternateHeadlines: [
      "Bring the retreat home.",
      "Convert 5-day wellness guests into 365-day recurring members.",
      "Keep your resort's rituals alive long after checkout.",
    ],
    primaryCtaLabel: "Explore Guest Continuity Journey",
    secondaryCtaLabel: "Request a Hospitality Demo",
    problemStatement: {
      heading: "Guests leave your resort transformed—and lose every routine within 14 days at home.",
      description:
        "Destination spas and wellness resorts spend heavily to acquire affluent, health-conscious guests for 3–7 day stays. The moment they board the flight home, the relationship goes silent until next year's promotional email.",
      painPoints: [
        {
          title: "Zero Post-Stay Recurring Revenue",
          detail:
            "Once a guest checks out, a $5,000–$15,000 stay generates $0/month until they happen to rebook.",
        },
        {
          title: "The 'Retreat Hangover'",
          detail:
            "Without adaptive daily routines at home, guests slip back into late nights, stress, and missed movement—weakening the lasting impact of your brand.",
        },
        {
          title: "Unconnected Pre-Arrival & On-Property Experience",
          detail:
            "Static welcome packets and printed spa menus feel dated compared to modern wearable-connected luxury wellness.",
        },
      ],
    },
    opportunitySummary: {
      heading: "Own the year-round wellness lifestyle of your most loyal guests.",
      body: "LEVL powers a bespoke digital companion under your hospitality brand: 14-day pre-arrival circadian & sleep prep, live on-property thermal/breathwork/movement Applets, and a seamless 'Retreat at Home' subscription with direct repeat-stay invitations and branded retail.",
      metrics: [
        { label: "Lifecycle Span", value: "365 Days", note: "Pre-arrival → On-property → Year-round home membership" },
        { label: "Post-Stay Subscription", value: "$79–$199", note: "High-margin recurring luxury wellness membership" },
        { label: "Repeat Booking Lift", value: "Direct CTA", note: "Quarterly progress summaries invite seasonal return stays" },
      ],
    },
    valuePropositions: [
      {
        title: "Pre-Arrival Circadian & Jet-Lag Calibration",
        description:
          "Delight guests 14 days before arrival with light-timing, hydration, and sleep prep tailored to their travel itinerary and wearable baseline.",
        capabilityTag: "Configurable White-Label",
      },
      {
        title: "Immersive On-Property Ritual Companion",
        description:
          "Pair resort hydrotherapy, thermal circuits, forest walks, breathwork, and spa treatments with calm, phone-light interactive Applets.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "'Retreat at Home' Recurring Membership",
        description:
          "At checkout, guests keep the exact sleep, breathwork, sunlight, movement, and nutrition rituals they loved—adapted to real-world schedules via the 80/20 Shield.",
        capabilityTag: "Configurable White-Label",
      },
      {
        title: "Curated Resort Retail & Diagnostics",
        description:
          "Integrate your branded botanicals, spa products, sleep tools, or prospective at-home biological age kits directly into the member dashboard.",
        capabilityTag: "Configurable White-Label",
      },
    ],
    useCases: [
      {
        title: "The Destination Wellness Resort",
        scenario: "Hosts 2,500 wellness guests/year on 5-night retreats; wants to convert guests into a recurring $129/mo club that drives annual return visits.",
        levlSolution: "Includes 30 days of branded LEVL continuity with every stay, seamlessly transitioning into a year-round 'Sanctuary Club' membership.",
        outcome: "Creates predictable off-season SaaS revenue while keeping return bookings top-of-mind.",
      },
    ],
    memberJourney: [
      { step: "01", title: "14 Days Pre-Arrival", detail: "Guest activates your branded app, syncs wearable baseline, and follows light/sleep arrival prep." },
      { step: "02", title: "On-Property Immersion", detail: "Thermal circuits, breathwork, movement, and spa treatments log seamlessly into their personal vitality profile." },
      { step: "03", title: "Checkout → Retreat at Home", detail: "Guest receives their personalized 90-day home continuity blueprint—compressed cleanly for busy workdays." },
      { step: "04", title: "Seasonal Return Invitation", detail: "Progress milestones trigger personalized invites to return for seasonal longevity retreats." },
    ],
    monetizationModels: [
      {
        model: "Sanctuary at Home Membership",
        priceRange: "$79–$199 / mo",
        mechanism: "Post-stay recurring digital membership preserving retreat rituals, live classes, and quarterly check-ins.",
        example: "400 alumni guests at $99/mo = $475,200/yr recurring revenue.",
      },
      {
        model: "Longevity Retreat Package Premium",
        priceRange: "+$300–$1,000 / stay",
        mechanism: "Bundle pre-arrival prep, on-site functional assessments, and 6 months of branded digital continuity into signature packages.",
        example: "Raises ADR while seeding recurring subscribers.",
      },
    ],
    recommendedPlan: "LEVL Business ($499/mo + $8/member) or Enterprise Multi-Property",
    demoKind: "spa-continuity",
    demoTitle: "Interactive Demo: 3-Phase Guest Continuity Journey",
    demoSubtitle:
      "Toggle across Pre-Arrival, On-Property Retreat, and Post-Stay Home Continuity to experience how your hospitality brand stays with every guest year-round.",
    mockup: {
      brandName: "SOLSTICE SANCTUARY & SPA",
      tagline: "Retreat Rituals · Everyday Longevity",
      illustrativeLabel: "Illustrative Wellness Resort Concept",
      aesthetic: "ivory-clinical",
      primaryColor: "#9333ea",
      accentColor: "#14b8a6",
      memberName: "Elena",
      headlineMetricLabel: "Post-Stay Continuity",
      headlineMetricValue: "Day 48",
      headlineMetricDelta: "Sleep latency -14m since retreat",
      secondaryMetrics: [
        { label: "Breathwork Calm", value: "22 sessions" },
        { label: "Next Retreat", value: "Autumn Reset" },
      ],
      featuredApplet: {
        name: "Evening 4-7-8 Sanctuary Breath",
        detail: "5m parasympathic downshift · Resort soundscape",
        liveTag: "RETREAT AT HOME",
        screenshotSlug: "applet-breathwork",
      },
      dailyStack: [
        { time: "07:00 AM", title: "Dawn Light & Stillness (10m)", meta: "Solstice Morning Ritual", verifiedTag: "V2 Applet" },
        { time: "12:45 PM", title: "Mediterranean Polyphenol Meal + Walk", meta: "Chef-curated post-meal protocol", verifiedTag: "V3 Watch" },
        { time: "06:00 PM", title: "Contrast Shower / Thermal Wind-Down", meta: "Home adaptation of Hydro Circuit", verifiedTag: "V2 Applet" },
        { time: "09:30 PM", title: "4-7-8 Breathwork + 65°F Sleep Room", meta: "Sustaining +21% deep sleep gain", verifiedTag: "V3 BioSync" },
      ],
    },
    roiCalculator: {
      mode: "hospitality-poststay",
      title: "Hospitality Post-Stay Continuity Revenue Calculator",
      subtitle: "Estimate recurring revenue and repeat-stay value from converting wellness guests into annual members.",
      sliders: [
        { id: "annualGuests", label: "Annual Wellness Guests", min: 200, max: 10000, step: 100, defaultValue: 2000 },
        { id: "postStayPct", label: "Post-Stay Membership Conversion", unit: "%", min: 5, max: 40, step: 1, defaultValue: 18 },
        { id: "monthlyFee", label: "Monthly 'Retreat at Home' Price", prefix: "$", min: 29, max: 249, step: 10, defaultValue: 99 },
        { id: "repeatBookings", label: "Incremental Repeat Stays / Year", min: 0, max: 200, step: 5, defaultValue: 30 },
        { id: "avgStayValue", label: "Average Repeat Stay Revenue", prefix: "$", min: 1000, max: 12000, step: 500, defaultValue: 3500 },
      ],
      footnote:
        "Illustrative hypothetical estimate net of preliminary LEVL Business licensing ($499/mo + $8/active member). Excludes hospitality operating expenses.",
    },
    scientificCredibility: {
      heading: "Hospitality warmth meets authentic longevity science.",
      points: [
        "Quiet-luxury, low-friction design respects serene spa aesthetics—never noisy fitness gamification.",
        "Grounded in real circadian biology, autonomic breathwork RCTs, thermal physiology, and sleep architecture science.",
      ],
      regulatoryNote:
        "Operates cleanly within general and advanced wellness boundaries suitable for luxury hospitality and spa environments worldwide.",
    },
    verificationContribution: {
      partnerContribution: "Intensive immersion baselines paired with long-term post-retreat home sustainment",
      typicalVerificationLevel: "V2–V3 (Wearable BioSync & daily Applet continuity)",
      memberBenefit: "Guests sustain the calm, sleep, and vitality they felt on property for months after returning home.",
    },
    onboardingSteps: [
      { week: "Week 1–2", title: "Sanctuary Theme & Ritual Mapping", detail: "Translate your signature spa treatments and retreat philosophy into branded digital protocols." },
      { week: "Week 3", title: "Pre-Arrival & Checkout Integration", detail: "Embed branded invitations into reservation confirmations and concierge checkout." },
      { week: "Week 4+", title: "Alumni Membership Launch", detail: "Invite past guests to reactivate their retreat habits through your new continuity club." },
    ],
    faqs: [
      {
        q: "Can we preserve our resort's exact luxury visual identity?",
        a: "Yes. Choose quiet-luxury ivory, warm botanical, or dark-luminous aesthetics tailored with your typography, logo, colors, and photography.",
      },
      {
        q: "Will this feel too clinical or technical for spa guests?",
        a: "Never. LEVL supports Plain-English & calm editorial copy modes so the scientific engine stays invisible beneath an effortless guest experience.",
      },
    ],
    defaultDeckId: "spas",
  },

  /* ==========================================================================
   * 8. NUTRITIONISTS, WELLNESS COACHES & DIETITIANS
   * ========================================================================== */
  {
    slug: "nutrition",
    shortName: "Nutritionists",
    name: "Nutritionists, Dietitians & Wellness Coaches",
    categoryBadge: "Priority 2 · Nutrition & Metabolic Health",
    priorityTier: "Priority 2",
    accentColor: "#22c55e",
    accentGlow: "rgba(34, 197, 94, 0.22)",
    aesthetic: "ivory-clinical",
    heroEyebrow: "LEVL for Nutritionists, Dietitians & Wellness Coaches",
    heroHeadline: "Turn your recommendations into daily routines that last.",
    heroSubheadline:
      "Move beyond static meal-plan PDFs and macro spreadsheets. Give clients an interactive branded app coordinating meal timing, fasting windows, glycemic walks, supplementation, sleep, and biomarkers.",
    alternateHeadlines: [
      "Meal timing, metabolic health, and lifestyle execution—in one branded app.",
      "Scale your nutrition practice into predictable recurring memberships.",
    ],
    primaryCtaLabel: "Explore Nutrition & CGM Demo",
    secondaryCtaLabel: "Start as a Pilot Practice",
    problemStatement: {
      heading: "Clients agree with your nutrition plan in session—then lose track at 3 PM on Tuesday.",
      description:
        "Nutrition outcomes depend on timing, context, sleep, stress, and consistency—not just calorie spreadsheets. Static PDFs and generic food trackers create logging fatigue and leave practitioners stuck in hourly billing.",
      painPoints: [
        {
          title: "Logging Fatigue Kills Adherence",
          detail:
            "Manual gram-by-gram food tracking drives rapid drop-off after week 2.",
        },
        {
          title: "Nutrition Doesn't Happen in Isolation",
          detail:
            "Poor sleep, late dinners, stress, and missed movement spike glucose and cravings—yet nutrition apps ignore circadian and wearable context.",
        },
        {
          title: "Hourly Consult Ceiling",
          detail:
            "Without a branded membership experience, revenue stops the moment a client finishes a 3-session package.",
        },
      ],
    },
    opportunitySummary: {
      heading: "Unify nutrition timing, multimodal capture, and whole-lifestyle accountability.",
      body: "LEVL combines Nutrition 2.0 Omni-Log (barcode, label OCR, voice), live Dexcom CGM and postprandial walk Applets, fasting window coordination, supplement spacing, and bloodwork visualization—all inside your branded subscription practice.",
      metrics: [
        { label: "Friction-Ordered Capture", value: "2–10s", note: "Voice, label OCR, 1-tap meal anchors & live CGM sync" },
        { label: "Entry Plan", value: "$79/mo", note: "Preliminary LEVL Coach plan · $0 setup + $4/active client" },
        { label: "Metabolic Microapps", value: "Live", note: "16:8–72h Fasting, Postprandial GLUT4 Walk & EVOO pairing" },
      ],
    },
    valuePropositions: [
      {
        title: "Circadian Meal Timing & Fasting Coordination",
        description:
          "Align eating windows, 3-hour pre-bed dinner cutoffs, protein anchors, and fat-soluble nutrient pairings (like EVOO with polyphenols/D3) automatically.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Live CGM & Postprandial Glucose Walk Applet",
        description:
          "Pair Dexcom CGM trends with timed 12-minute watch-tracked post-meal walks so clients see immediate glycemic stabilization.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Multimodal Nutrition 2.0 Omni-Log",
        description:
          "Reduce logging friction with barcode scan, label OCR, and quick voice notes—paired with honest adherence design instead of shame-inducing streaks.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Biomarker Trends & Supplement Spacing",
        description:
          "Track HbA1c, fasting insulin, ApoB, and micronutrients over time while automatically separating mineral absorption clashes.",
        capabilityTag: "Live Foundation",
      },
    ],
    useCases: [
      {
        title: "The Functional Dietitian Practice",
        scenario: "Works with clients on metabolic resilience and gut/inflammation support; wants to turn 1-on-1 clients into a $69/mo ongoing community.",
        levlSolution: "Deploys branded meal-timing, fasting, postprandial walk, and supplement protocols with automated check-ins and lab PDF tracking.",
        outcome: "Higher long-term glycemic consistency and recurring subscription income between consults.",
      },
    ],
    memberJourney: [
      { step: "01", title: "Baseline & Goal Calibration", detail: "Client enters dietary preferences, wearable/CGM connections, and optional metabolic lab PDFs." },
      { step: "02", title: "Daily Metabolic Cadence", detail: "Branded app guides eating windows, nutrient pairings, hydration, and post-meal movement." },
      { step: "03", title: "Frictionless Capture", detail: "Voice, photo/label OCR, and passive CGM/wearable sync capture high-signal adherence." },
      { step: "04", title: "Measurable Metabolic Shifts", detail: "Clients track energy, glucose stability, sleep quality, and follow-up lab panels over 90 days." },
    ],
    monetizationModels: [
      {
        model: "Ongoing Metabolic Membership",
        priceRange: "$49–$129 / mo",
        mechanism: "Recurring post-consult membership keeping clients accountable with branded protocols and group Q&As.",
        example: "75 members at $79/mo = $71,100/yr recurring revenue.",
      },
      {
        model: "12-Week Guided Nutrition Cohort",
        priceRange: "$299–$599 cohort",
        mechanism: "Structured group cohort powered by your branded LEVL app, converting graduates into monthly subscribers.",
        example: "Scalable 1-to-many alternative to hourly sessions.",
      },
    ],
    recommendedPlan: "LEVL Coach ($0 setup · $79/mo base · $4/active member)",
    demoKind: "nutrition-cgm",
    demoTitle: "Interactive Demo: Post-Meal Glycemic & Circadian Nutrition Lab",
    demoSubtitle:
      "See how LEVL connects live Dexcom CGM spikes, 12-minute postprandial walk Applets, meal-timing guards, and bloodwork biomarkers inside a nutritionist's branded experience.",
    mockup: {
      brandName: "VERDANT METABOLIC PRACTICE",
      tagline: "Circadian Nutrition & Glycemic Balance",
      illustrativeLabel: "Illustrative Nutrition Practice Concept",
      aesthetic: "ivory-clinical",
      primaryColor: "#16a34a",
      accentColor: "#0ea5e9",
      memberName: "Maya",
      headlineMetricLabel: "Live Post-Meal Glucose",
      headlineMetricValue: "118 mg/dL",
      headlineMetricDelta: "-24 mg/dL peak w/ 12m walk",
      secondaryMetrics: [
        { label: "HbA1c (LOINC)", value: "5.2%" },
        { label: "Eating Window", value: "10h · On Track" },
      ],
      featuredApplet: {
        name: "12-Min Postprandial GLUT4 Walk",
        detail: "Triggered 15m post-lunch · Watch auto-tracked · PMID 35268055",
        liveTag: "CGM + WATCH",
        screenshotSlug: "applet-fasting",
      },
      dailyStack: [
        { time: "08:30 AM", title: "First Meal: 35g Protein + Fiber Anchor", meta: "14h overnight fast completed", verifiedTag: "V2 Omni-Log" },
        { time: "01:15 PM", title: "12m Postprandial Glucose Walk", meta: "Blunted peak -24 mg/dL via CGM", verifiedTag: "V3 CGM+Watch" },
        { time: "01:30 PM", title: "EVOO + Omega-3 + D3/K2 Pairing", meta: "Oleic lipid absorption boost", verifiedTag: "V2 Verified" },
        { time: "06:30 PM", title: "Dinner Cutoff (3h Pre-Bed)", meta: "Protects nocturnal HRV & deep sleep", verifiedTag: "V3 BioSync" },
      ],
    },
    roiCalculator: {
      mode: "nutrition-recurring",
      title: "Nutrition Practice Recurring Membership Calculator",
      subtitle: "Estimate recurring revenue from turning 1-on-1 consult clients and group cohorts into branded monthly subscribers.",
      sliders: [
        { id: "members", label: "Active Monthly Nutrition Subscribers", min: 15, max: 400, step: 5, defaultValue: 75 },
        { id: "monthlyPrice", label: "Monthly Membership Fee", prefix: "$", min: 29, max: 199, step: 10, defaultValue: 79 },
        { id: "cohortSeats", label: "Annual Group Cohort Enrollments", min: 0, max: 300, step: 10, defaultValue: 60 },
        { id: "cohortFee", label: "Cohort Enrollment Price", prefix: "$", min: 149, max: 799, step: 50, defaultValue: 349 },
      ],
      footnote:
        "Illustrative hypothetical gross revenue net of preliminary LEVL Coach licensing ($79/mo + $4/active member). Excludes payment processing and taxes.",
    },
    scientificCredibility: {
      heading: "Evidence-grounded nutrition & circadian science.",
      points: [
        "Every metabolic habit—from post-meal walking (Buffey et al., Sports Med 2022) to sleep-regularity glucose interactions—links directly to peer-reviewed literature.",
        "Automatic mineral and supplement spacing prevents common absorption clashes.",
      ],
      regulatoryNote:
        "Supports general nutrition education and wellness coaching. Medical nutrition therapy (MNT) remains strictly under the credentials and scope of licensed dietitians or clinicians.",
    },
    verificationContribution: {
      partnerContribution: "Structured dietary timing, fasting windows, and glycemic response trajectories",
      typicalVerificationLevel: "V2–V3 (Omni-Log + Dexcom CGM & wearable corroboration)",
      memberBenefit: "Clients see real cause-and-effect between meal timing, movement, sleep, and daily energy.",
    },
    onboardingSteps: [
      { week: "Day 1–3", title: "Configure Core Nutrition Protocols", detail: "Customize your meal-timing, fasting, micronutrient, and educational libraries." },
      { week: "Week 1", title: "Onboard Active Clients", detail: "Invite clients via branded link to connect wearables/CGM and start daily execution." },
      { week: "Week 2+", title: "Launch Recurring Alumni Tier", detail: "Transition package graduates into predictable monthly subscriptions." },
    ],
    faqs: [
      {
        q: "Does LEVL support Dexcom CGM data?",
        a: "Yes—Dexcom CGM ingestion is already part of LEVL's BioSync layer alongside Apple HealthKit and Android Health Connect.",
      },
      {
        q: "Can I embed my own recipes, guides, and nutrition philosophy?",
        a: "Yes. Your branded portal features your content, educational modules, and approved dietary frameworks.",
      },
    ],
    defaultDeckId: "coaches",
  },

  /* ==========================================================================
   * 9. SUPPLEMENT & WELLNESS BRANDS
   * ========================================================================== */
  {
    slug: "brands",
    shortName: "Wellness Brands",
    name: "Supplement & Wellness Brands",
    categoryBadge: "Priority 2 · CPG & Longevity Brands",
    priorityTier: "Priority 2",
    accentColor: "#f43f5e",
    accentGlow: "rgba(244, 63, 94, 0.22)",
    aesthetic: "dark-luminous",
    heroEyebrow: "LEVL for Supplement & Wellness Brands",
    heroHeadline: "Turn your products into a complete longevity experience.",
    heroSubheadline:
      "Stop losing customers at month two. Wrap your formulations in a branded daily longevity app that drives adherence, integrates synergistic lifestyle habits, and unlocks ethically governed real-world outcome insights.",
    alternateHeadlines: [
      "From one-off supplement bottles to high-LTV daily longevity relationships.",
      "Boost refill retention by helping customers actually remember—and feel—your product.",
    ],
    primaryCtaLabel: "Explore Brand Companion Demo",
    secondaryCtaLabel: "Schedule a Brand Partnership Call",
    problemStatement: {
      heading: "Great formulations fail when half-full bottles sit forgotten in the kitchen cabinet.",
      description:
        "Rising DTC acquisition costs make 1-order buyers unprofitable. Most supplement churn happens simply because customers forget doses, take ingredients at the wrong circadian window, or have no structured way to notice subtle sleep, energy, or biomarker shifts.",
      painPoints: [
        {
          title: "Month-2 Subscription Cliff",
          detail:
            "Customers cancel subscriptions not because a product lacks value, but because inconsistent dosing leaves them unsure if it worked.",
        },
        {
          title: "Transactional Email-Only Relationship",
          detail:
            "Brands only show up in a customer's life to announce a shipment or discount—not as a trusted daily health partner.",
        },
        {
          title: "The Supplement Trust Deficit",
          detail:
            "Skeptical consumers demand transparent science and real-world human evidence—not vague marketing claims.",
        },
      ],
    },
    opportunitySummary: {
      heading: "Own the daily ritual around your product—with ironclad scientific credibility.",
      body: "Scan a QR code on your bottle to launch a branded longevity companion: smart circadian dosing reminders, interaction/spacing checks, synergistic lifestyle protocols, refill orchestration, and optional firewalled real-world outcome evaluation governed by independent LEVL standards.",
      metrics: [
        { label: "Primary Lever", value: "Retention", note: "Higher daily adherence extends average subscription lifetime" },
        { label: "Bottle → App Bridge", value: "QR / Lot", note: "Instant onboarding with automated circadian timing" },
        { label: "Scientific Firewall", value: "Strict", note: "Brand commerce stays strictly separated from independent evaluation" },
      ],
    },
    valuePropositions: [
      {
        title: "Automated Circadian Supplement Scheduling",
        description:
          "Place your product in the optimal biological window (fasted AM, fat-soluble midday, or pre-sleep evening) while respecting interactions with the customer's broader stack.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Synergistic Lifestyle Protocols",
        description:
          "Pair a sleep, cellular, cognitive, or metabolic formulation with the exact behavioral anchors (light, breathwork, Zone 2, fasting) that amplify real-world results.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Complementary Subscription & Refill Sync",
        description:
          "Tie adherence counts to smart refill notifications and optional premium digital longevity tiers—expanding LTV beyond pure commodity bottles.",
        capabilityTag: "Configurable White-Label",
      },
      {
        title: "Scientifically Responsible Outcome Tracking",
        description:
          "With explicit customer opt-in, measure confounder-masked 24–72h functional responses and longitudinal trends—while maintaining a hard firewall between brand marketing and independent scientific evaluation.",
        capabilityTag: "Roadmap / Integration",
      },
    ],
    useCases: [
      {
        title: "The Cellular & Sleep Nutraceutical Brand",
        scenario: "High CAC ($65) with average subscriber retention of 2.6 months; customers frequently forget evening doses.",
        levlSolution: "Prints a 'Launch Your Daily Ritual' QR code on every bottle launching a branded LEVL app with 45-min pre-bed reminders, 4-7-8 breathwork Applet, and wearable deep-sleep trend cards.",
        outcome: "Extending average retention by even 1.5–2 months transforms unit economics.",
      },
    ],
    memberJourney: [
      { step: "01", title: "Scan Bottle QR Code", detail: "Customer scans the insert or bottle to unlock their branded companion and auto-schedule exact dosing." },
      { step: "02", title: "Synergistic Daily Stack", detail: "Your product integrates cleanly alongside their existing habits—with automatic timing and clash checks." },
      { step: "03", title: "Track Personal Response", detail: "Wearable BioSync + 10-second micro-checks show honest within-person sleep, energy, or recovery patterns." },
      { step: "04", title: "Confident Refill & Upgrade", detail: "Customers who adhere consistently and see personal signal stay subscribed far longer." },
    ],
    monetizationModels: [
      {
        model: "Retention-Driven LTV Expansion",
        priceRange: "+1 to +3 retained months",
        mechanism: "Included free with product subscriptions to cut churn and raise average orders per customer.",
        example: "Adding 1.5 months of retention on 2,000 subscribers at $68/mo = $204,000 incremental revenue.",
      },
      {
        model: "Branded Longevity Club Upsell",
        priceRange: "+$15–$29 / mo",
        mechanism: "Offer deeper personalized protocol coaching, challenges, and diagnostics as a recurring digital tier.",
        example: "Adds software-grade margins to a physical CPG brand.",
      },
    ],
    recommendedPlan: "LEVL Business ($499/mo + $8/active member) or Enterprise Brand Licensing",
    demoKind: "brand-companion",
    demoTitle: "Interactive Demo: Bottle-to-Protocol Companion & Neutrality Firewall",
    demoSubtitle:
      "See how a supplement brand turns a physical bottle into a daily circadian protocol while preserving strict separation between marketing and independent scientific verification.",
    mockup: {
      brandName: "VERA CELLULAR LABS",
      tagline: "Evening Autophagy & Recovery Ritual",
      illustrativeLabel: "Illustrative Supplement Brand Concept",
      aesthetic: "dark-luminous",
      primaryColor: "#f43f5e",
      accentColor: "#0ea5e9",
      memberName: "Hannah",
      headlineMetricLabel: "28-Day Stack Consistency",
      headlineMetricValue: "92%",
      headlineMetricDelta: "Confounder-masked sleep +14%",
      secondaryMetrics: [
        { label: "Doses Remaining", value: "7 days · Refill" },
        { label: "Evidence Status", value: "E2 Personal N=1" },
      ],
      featuredApplet: {
        name: "Evening Wind-Down & Dose Anchor",
        detail: "45m pre-bed · Auto-spaced from evening meals & caffeine",
        liveTag: "QR VERIFIED LOT",
        screenshotSlug: "intel-outcome-roi",
      },
      dailyStack: [
        { time: "07:15 AM", title: "Morning Sunlight (Sets Evening Melatonin)", meta: "Synergistic behavioral anchor", verifiedTag: "V2 Applet" },
        { time: "06:30 PM", title: "Final Meal Cutoff (3h Pre-Sleep)", meta: "Improves nocturnal cellular repair", verifiedTag: "V2 Logged" },
        { time: "09:15 PM", title: "Vera Evening Complex · 2 Capsules", meta: "Lot #VC-2611 · 1-Tap Wrist Confirm", verifiedTag: "V2 Timestamp" },
        { time: "09:20 PM", title: "5m Cyclic Sighing Downshift", meta: "Pairs formulation with autonomic calm", verifiedTag: "V3 Watch" },
      ],
    },
    roiCalculator: {
      mode: "brand-ltv",
      title: "Supplement Brand Retention & LTV Calculator",
      subtitle: "Estimate incremental revenue from improving subscriber adherence and extending average subscription lifetime.",
      sliders: [
        { id: "activeSubscribers", label: "Active Product Subscribers", min: 200, max: 20000, step: 200, defaultValue: 2000 },
        { id: "aov", label: "Monthly Subscription Bottle Price", prefix: "$", min: 29, max: 149, step: 5, defaultValue: 68 },
        { id: "monthsAdded", label: "Extra Months Retained per Subscriber", unit: " mo", min: 0.5, max: 6, step: 0.5, defaultValue: 1.5 },
        { id: "appAdoptionPct", label: "Subscribers Activating Companion App", unit: "%", min: 15, max: 80, step: 5, defaultValue: 40 },
      ],
      footnote:
        "Illustrative hypothetical retention sensitivity model. Does not guarantee retention lift; results depend on product quality, onboarding placement, and customer fit.",
    },
    scientificCredibility: {
      heading: "Hard neutrality firewall protects brand credibility—and ours.",
      points: [
        "Commercial sponsorships or white-label partnerships NEVER influence LEVL's scientific knowledge graph rankings or LEVLBench scoring.",
        "Every observation preserves strict causal evidence boundaries (E1 individual observation vs. E5 prospective controlled study) and applies confounder checks.",
        "Supports FDA structure/function framing—never unsubstantiated disease claims.",
      ],
      regulatoryNote:
        "Dietary supplements cannot claim to diagnose, treat, cure, or prevent disease. LEVL enforces clear separation between branded member experience and any future firewalled independent Proof of Longevity studies.",
    },
    verificationContribution: {
      partnerContribution: "Formulation-specific lot/barcode exposure timing paired with lifestyle context",
      typicalVerificationLevel: "V2–V3 (Timestamped adherence + lot/barcode & wearable corroboration)",
      memberBenefit: "Customers stop guessing whether their stack helps—tracking honest within-person responses over time.",
    },
    onboardingSteps: [
      { week: "Week 1", title: "Formulation & Synergy Mapping", detail: "Map your SKUs to canonical ingredients, circadian timing windows, and synergistic habits." },
      { week: "Week 2", title: "QR Onboarding & Brand Theme", detail: "Generate bottle/insert QR flows and configure your branded member dashboard." },
      { week: "Week 3–4", title: "Cohort Launch & Retention Tracking", detail: "Roll out to new subscribers and track adherence vs. non-app baseline cohorts." },
    ],
    faqs: [
      {
        q: "Does LEVL also make its own supplements (LIFESPAN+ DeepCell)? Is that a conflict?",
        a: "We address this head-on with a hard neutrality firewall (Whitepaper §14). LIFESPAN+ is our vertical proving ground and follows the exact same rules as every external brand. Your branded app showcases YOUR brand and approved catalog—never competing promotions.",
      },
      {
        q: "Can we run a formal Proof of Longevity study on our formulation?",
        a: "Firewalled, pre-registered Proof of Longevity cohorts are scheduled for Phase 4 of our roadmap. Sponsors pay strictly for independent study infrastructure—never guaranteed positive badges—and null or unfavorable findings follow transparent publication rules.",
      },
    ],
    defaultDeckId: "brands",
  },

  /* ==========================================================================
   * 10. DEVELOPERS, STARTUPS & ENTERPRISE PARTNERS (HEADLESS LEVL)
   * ========================================================================== */
  {
    slug: "developers",
    shortName: "Headless & API",
    name: "Developers, Startups & Enterprise",
    categoryBadge: "Enterprise · Headless LEVL & Open Protocol",
    priorityTier: "Enterprise",
    accentColor: "#6366f1",
    accentGlow: "rgba(99, 102, 241, 0.25)",
    aesthetic: "pro-hud",
    heroEyebrow: "Headless LEVL · Open Protocol, APIs & Portable Applet SDK",
    heroHeadline: "The infrastructure powering the longevity economy.",
    heroSubheadline:
      "Don't spend two years rebuilding wearable normalization, safety spacing, lab ontologies, and live watch microapps. Build your own differentiated frontend on Headless LEVL—or self-host the open LEVL Protocol with zero vendor lock-in.",
    alternateHeadlines: [
      "Ship a science-grade longevity application in weeks instead of years.",
      "OpenAPI for Longevity: Canonical Modalities, BioSync, Safety Guards & Portable Applets.",
    ],
    primaryCtaLabel: "Inspect Protocol & API Sandbox",
    secondaryCtaLabel: "Request Sandbox API Access",
    problemStatement: {
      heading: "Every longevity startup wastes 18 months rebuilding the exact same fragile plumbing.",
      description:
        "Before you can ship a differentiated UI, AI coach, or clinic product, your engineering team gets buried in HealthKit/Health Connect quirks, HRV SDNN vs. RMSSD contamination, LOINC lab parsing, supplement interaction logic, watchOS timers, and circadian scheduling.",
      painPoints: [
        {
          title: "Brittle Multi-Wearable & Lab Pipelines",
          detail:
            "Silently mixing Apple Watch SDNN with Oura RMSSD or dropping assay provenance corrupts downstream AI and personalization models.",
        },
        {
          title: "Dangerous Unstructured LLM Stacks",
          detail:
            "Raw LLMs hallucinate doses, miss CYP3A4 or cold-after-lifting clashes, and emit un-executable free text.",
        },
        {
          title: "Zero Interoperability Across Apps",
          detail:
            "Every digital health app invents proprietary strings for interventions and outcomes—making cross-app sync and validation impossible.",
        },
      ],
    },
    opportunitySummary: {
      heading: "Own 100% of your UI and user relationship. Inherit LEVL's entire biological stack.",
      body: "Headless LEVL exposes our Canonical Modality & Protocol Specification, Multi-Resolution Lossless Outcome Ontology, BioSync normalization, 7 deterministic protocol-intelligence engines, Portable Applet Runtime, and LEVL Pace specifications through clean APIs/SDKs—paired with an open self-hostable protocol core (Apache 2.0 / MIT planned).",
      metrics: [
        { label: "Engineering Saved", value: "12–24 mo", note: "Skip rebuilding BioSync, safety guards, ontology & Applets" },
        { label: "Deployment Freedom", value: "SaaS / Self", note: "Managed Headless SaaS or open self-hosted protocol nodes" },
        { label: "Clinical Standards", value: "FHIR · OMOP", note: "Clean mappings to LOINC, RxNorm, UCUM & CDISC" },
      ],
    },
    valuePropositions: [
      {
        title: "Canonical Modality & Composable Protocol Spec",
        description:
          "Machine-readable JSON objects carrying canonical IDs, UCUM dose/temp/HR bounds, circadian slots, 12-Hallmarks tags, synergy/clash edges, contraindications, and PMIDs.",
        capabilityTag: "Active Engineering",
      },
      {
        title: "7 Composable Protocol-Intelligence APIs",
        description:
          "Call LEVL's Pre-Flight Temporal Spacing, Circadian Waveform, 80/20 Survival Shield, Infradian Cycle, and Auditable LEVL Score APIs—or swap in your own algorithms.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Portable LEVL Applet SDK",
        description:
          "Embed sensor-connected Zone 2, thermal, sunlight, breathwork, and video-coaching microapps directly into your own iOS, Android, or web frontend.",
        capabilityTag: "Roadmap / Integration",
      },
      {
        title: "Multi-Resolution Lossless Outcome Ontology",
        description:
          "Store raw L0 sensor/assay provenance permanently while rolling cleanly up to calibrated L1 z-scores, L2 biological domains, and L3 Pace of Aging vectors.",
        capabilityTag: "Roadmap / Integration",
      },
      {
        title: "BioSync & Confounder-Masked BioTraces",
        description:
          "Strict HRV SDNN/RMSSD separation, automated acute-illness/alcohol/sleep confounder masks, and V0–V4 verification grading on every record.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Zero Vendor Lock-In + Optional LEVLBench",
        description:
          "Self-host local BioTrace vaults with 100% private data, or optionally benchmark your proprietary AI protocol agent on neutral Track A/B LEVLBench.",
        capabilityTag: "Roadmap / Integration",
      },
    ],
    useCases: [
      {
        title: "The Vertical Health Startup (Veloce // HUD Model)",
        scenario: "Building a dark pro-athlete telemetry app; wants to launch in 90 days without a 10-engineer bioinformatics team.",
        levlSolution: "Owns 100% of the custom HUD frontend while calling Headless LEVL APIs for BioSync, spacing guards, and embedded Zone 2 / Cold Plunge Applets.",
        outcome: "Ships in a fraction of the time and capital while staying interoperable with the broader LEVL Protocol ecosystem.",
      },
      {
        title: "The Enterprise Wellness or Hardware Platform",
        scenario: "Smart sauna, wearable, or corporate wellness platform looking to add personalized longevity protocols and verified exposure logging.",
        levlSolution: "Certifies hardware as LEVL Compatible and integrates the Headless Protocol & Applet SDK into its companion app.",
        outcome: "Turns raw device telemetry into actionable daily healthspan outcomes.",
      },
    ],
    memberJourney: [
      { step: "01", title: "Adopt Canonical Schemas", detail: "Map your app's interventions and endpoints onto LEVL Protocol v0.1 objects (or connect Managed SaaS)." },
      { step: "02", title: "Wire BioSync & Safety APIs", detail: "Ingest normalized wearable/lab signals and run real-time pre-flight spacing & contraindication checks." },
      { step: "03", title: "Embed Portable Applets", detail: "Render themed live timers, watch HR locks, and coaching views seamlessly inside your own UI." },
      { step: "04", title: "Emit Standardized BioTraces", detail: "Keep vaults 100% local/private or opt into shared calibration, LEVLBench, and research interoperability." },
    ],
    monetizationModels: [
      {
        model: "Open Self-Hosted Protocol Core",
        priceRange: "$0 (Open Specs)",
        mechanism: "Permissive open-source specifications (Apache 2.0 / MIT planned upon v0.1 release) with zero forced data sharing.",
        example: "Ideal for academic labs, privacy-first builders, and open agent stacks.",
      },
      {
        model: "Headless LEVL Managed SaaS",
        priceRange: "$1,500+/mo + usage tiers",
        mechanism: "Hosted BioSync, LOINC parsing, 7 intelligence engines, LEVL Pace calibration, and Portable Applet Runtime.",
        example: "Saves $500K–$1.5M+ in initial engineering payroll.",
      },
      {
        model: "Enterprise & Custom Integration Licensing",
        priceRange: "Custom annual contract",
        mechanism: "Dedicated SLAs, custom EHR/hardware connectors, private LEVLBench evaluation harnesses, and enterprise security.",
        example: "Tailored to scale-stage digital health and enterprise partners.",
      },
    ],
    recommendedPlan: "Enterprise & Headless LEVL (Custom usage & API tiering · Early Sandbox Access)",
    demoKind: "headless-sandbox",
    demoTitle: "Interactive Sandbox: Headless LEVL Protocol & API Explorer",
    demoSubtitle:
      "Inspect live JSON/TypeScript contracts from Whitepaper v2.2 across Canonical Modalities, Composable Protocol Graphs, BioTrace v0.3 → PoL Records, and Pre-Flight Safety APIs.",
    mockup: {
      brandName: "VELOCE // TELEMETRY HUD",
      tagline: "Built on Headless LEVL · Custom UI",
      illustrativeLabel: "Illustrative 3rd-Party Frontend (Whitepaper Plate 4)",
      aesthetic: "pro-hud",
      primaryColor: "#6366f1",
      accentColor: "#10b981",
      memberName: "Kai",
      headlineMetricLabel: "API Readiness & Pace",
      headlineMetricValue: "0.76×",
      headlineMetricDelta: "HRV RMSSD 86ms · VO2 58.4",
      secondaryMetrics: [
        { label: "Spacing Check", value: "0 Clashes" },
        { label: "BioTrace Provenance", value: "MEASURED · V3" },
      ],
      featuredApplet: {
        name: "Embedded Zone 2 HR Lock SDK",
        detail: "levl.applet.zone2_cardio@2.1 · Custom dark HUD theme",
        liveTag: "PORTABLE SDK",
        screenshotSlug: "applet-zone2",
      },
      dailyStack: [
        { time: "API /state", title: "PersonState Hash & 28d Wearable Baseline", meta: "HRV RMSSD segregated · 0 confounders", verifiedTag: "200 OK" },
        { time: "API /space", title: "Pre-Flight Temporal Spacing Audit", meta: "Auto-delayed Cold Plunge +4h post-lift", verifiedTag: "Guard Pass" },
        { time: "SDK /applet", title: "Zone 2 Mitochondrial Lock (45m)", meta: "Live BLE HR + FatMax 0.84 g/min", verifiedTag: "V3 Emitted" },
        { time: "API /trace", title: "BioTrace v0.3 → LOINC/OMOP Roll-Up", meta: "Merkle SHA-256 pre-registered", verifiedTag: "Verified" },
      ],
    },
    roiCalculator: {
      mode: "headless-build-savings",
      title: "Build vs. Headless LEVL Engineering Savings Estimator",
      subtitle: "Compare the cost and time of building longevity infrastructure in-house versus licensing Headless LEVL.",
      sliders: [
        { id: "engineers", label: "Dedicated Engineers Required In-House", min: 2, max: 12, step: 1, defaultValue: 5, helpText: "Mobile/watch, wearable sync, lab ontology, safety/ML & backend" },
        { id: "fullyLoadedSalary", label: "Fully-Loaded Cost / Engineer / Year", prefix: "$", min: 140000, max: 320000, step: 10000, defaultValue: 210000 },
        { id: "buildMonths", label: "Months to Build & Stabilize In-House", unit: " mo", min: 6, max: 30, step: 3, defaultValue: 18 },
        { id: "headlessAnnual", label: "Estimated Annual Headless LEVL License", prefix: "$", min: 18000, max: 180000, step: 6000, defaultValue: 48000, helpText: "Configurable preliminary enterprise estimate" },
      ],
      footnote:
        "Hypothetical build-vs-buy comparison illustrating direct engineering payroll savings and time-to-market acceleration. Does not include ongoing maintenance, security audits, or wearable SDK break-fixes.",
    },
    scientificCredibility: {
      heading: "Open standards first. Earned infrastructure stewardship.",
      points: [
        "Canonical Modality/Protocol specs, Lossless Outcome Ontology, BioTrace schemas, and Portable Applet SDK are designed for open interoperability—mapping cleanly into HL7 FHIR, OHDSI OMOP, CDISC, LOINC, RxNorm, and UCUM.",
        "Explicit Record Provenance tags (MEASURED | IMPUTED | SYNTHETIC) keep simulated/sandbox data strictly isolated from empirical human ground truth.",
        "Zero forced data sharing: self-hosted nodes keep 100% of their raw user vaults private.",
      ],
      regulatoryNote:
        "Headless LEVL provides developer wellness/data infrastructure. Partners remain responsible for regulatory compliance, medical oversight, and privacy disclosures applicable to their specific end-user application and jurisdiction.",
    },
    verificationContribution: {
      partnerContribution: "Diverse third-party UIs and consumer contexts emitting standardized BioTraces",
      typicalVerificationLevel: "V2–V4 (Cross-UI Portable Applets & hardware-certified exposures)",
      memberBenefit: "End users choose any UI aesthetic they love while maintaining one portable healthspan vault.",
    },
    onboardingSteps: [
      { week: "Week 1", title: "Architecture & Schema Review", detail: "Review LEVL Protocol v0.1 core objects, BioTrace JSON contracts, and sandbox endpoints." },
      { week: "Week 2–4", title: "API & Applet SDK Integration", detail: "Connect BioSync, Pre-Flight Spacing, and your first themed Portable Applet." },
      { week: "Month 2+", title: "Production Launch & Scaling", detail: "Go live on Managed SaaS or hybrid self-hosted infrastructure with SLA support." },
    ],
    faqs: [
      {
        q: "Are the Headless LEVL APIs and Portable Applet SDK publicly self-serve today?",
        a: "Our core schemas, 7 protocol-intelligence engines, BioSync pipelines, and 10+ Applets are shipped inside LEVL's production client today. External Managed SaaS APIs, Portable Applet SDK packaging, and Open Protocol v0.1 specs are shipping in Phase 1–2—with early design-partner sandbox access opening now.",
      },
      {
        q: "Do we have to share our users' health data with LEVL if we use the protocol?",
        a: "No. Deployment freedom is separated from network participation. Self-hosted deployments keep 100% of raw user data private, and any future research/benchmark participation requires explicit, granular opt-in consent.",
      },
    ],
    defaultDeckId: "developers",
  },
];
