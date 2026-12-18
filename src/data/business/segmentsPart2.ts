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
          title: "Month-3 Novelty Fade & Silent Membership Churn",
          businessImpact: "Class-pack buyers rarely upgrade",
          detail:
            "Drop-in contrast therapy feels exhilarating on week one, but when members treat sauna and cold plunge as an occasional indulgence instead of a tracked weekly protocol, visits dip and cancellations spike.",
        },
        {
          title: "Mindbody & Mariana Tek Only Book Bays—Zero Biological Proof",
          businessImpact: "Invisible overnight recovery ROI",
          detail:
            "Booking software handles billing and calendars, but never shows a member how their Tuesday 185°F sauna + 50°F plunge raised nocturnal HRV by +14% or deepened slow-wave sleep.",
        },
        {
          title: "Members Guessing Doses—or Blunting Muscle Gains",
          businessImpact: "Sub-optimal thermal timing",
          detail:
            "Without live dosing guidance, members routinely miss the evidence-backed 11-min cold / 57-min sauna weekly threshold—or plunge right after heavy leg day and blunt hypertrophy.",
        },
        {
          title: "Local Copycat Studios Competing Purely on Price",
          businessImpact: "Discounting destroys unit margins",
          detail:
            "Anyone can buy cedar saunas and commercial chillers. Owning the member's personalized, wearable-connected recovery and longevity app turns your studio into an uncopyable health brand.",
        },
      ],
    },
    opportunitySummary: {
      heading: "Your physical facility is a uniquely high-signal biological verification engine.",
      body: "Because your saunas, cold plunges, red-light panels, and compression bays operate at known temperatures and durations, pairing facility check-ins with LEVL's live thermal Applets and wearable BioSync delivers automatic V3–V4 verification—proving real recovery ROI to every member while unlocking higher-tier recurring memberships.",
      metrics: [
        { label: "Weekly Thermal Targets", value: "11m / 57m", note: "Søberg cold & Finnish sauna dosing built into live Applets" },
        { label: "Verification Fidelity", value: "V3 – V4", note: "Facility check-in + temp/duration + wearable HR & sleep shift" },
        { label: "Studio Plan Base", value: "$249/mo", note: "Preliminary LEVL Studio plan · $500 setup + $6/active member" },
      ],
    },
    valuePropositions: [
      {
        title: "Guided Sauna & 50°F Cold Plunge Watch Apps",
        icon: "flame",
        gradient: "amber-rose",
        description:
          "Live wrist and phone timers with cold-shock breathing gates, exact water/air temp logging, weekly 11-min cold & 57-min sauna rings, and real-time heart-rate guidance.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Next-Morning Sleep & HRV Recovery Proof",
        icon: "activity",
        gradient: "emerald-cyan",
        description:
          "Automatically matches each studio contrast session to that night's deep sleep, resting HR, and HRV RMSSD (masking alcohol or illness) so members see why consistency pays off.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Automatic Post-Lift Hypertrophy Guard",
        icon: "snowflake",
        gradient: "sky-indigo",
        description:
          "Syncs with members' workouts to warn against cold plunging within 4 hours of strength training while automatically recommending post-lift sauna and electrolytes.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "NFC Bay Check-In & Booking Sync",
        icon: "watch",
        gradient: "violet-fuchsia",
        description:
          "Integrate Mindbody/Mariana Tek check-ins, studio bay NFC taps, or LEVL Compatible bath/sauna sensors so verified exposures log automatically with zero typing.",
        capabilityTag: "Roadmap / Integration",
      },
      {
        title: "Daily Home Routine That Drives Studio Visits",
        icon: "sun",
        gradient: "teal-lime",
        description:
          "Stay in members' pockets on non-studio days with morning sunlight, breathwork, sleep hygiene, and weekly thermal progress reminders that prompt their next bay booking.",
        capabilityTag: "Configurable White-Label",
      },
      {
        title: "High-Margin 'Recovery+' Longevity Tiers",
        icon: "trending",
        gradient: "rose-amber",
        description:
          "Bundle unlimited studio access with your branded longevity app, quarterly functional/lab benchmarks, and studio contrast challenges for an extra $35–$75/mo in pure software margin.",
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
          title: "72-Hour Post-Checkout 'Retreat Amnesia'",
          businessImpact: "Transformation fades at home",
          detail:
            "Guests spend $5,000–$18,000 on an unforgettable 5-day wellness stay, then collapse back into red-eye flights, stress, and late dinners within 72 hours—diluting the lasting aura of your brand.",
        },
        {
          title: "$0 Off-Property Recurring Revenue Between Trips",
          businessImpact: "100% episodic occupancy dependence",
          detail:
            "Once checkout closes, your property generates zero recurring income from your most affluent, brand-loyal guests for the remaining 360 days of the year.",
        },
        {
          title: "High Repeat-Guest Acquisition & OTA Commissions",
          businessImpact: "15–25% booking channel leakage",
          detail:
            "Relying on generic seasonal email blasts and third-party OTAs to win back past guests wastes marketing dollars when you could hold a calm daily home-screen presence.",
        },
        {
          title: "Paper Spa Menus Feel Dated to Wearable-Era Travelers",
          businessImpact: "Missed luxury personalization",
          detail:
            "Today's luxury guests arrive wearing Oura Rings, Apple Watches, and WHOOPs—yet still receive printed itineraries with zero jet-lag prep or physiological continuity.",
        },
      ],
    },
    opportunitySummary: {
      heading: "Own the year-round wellness lifestyle of your most loyal guests.",
      body: "LEVL powers a serene digital sanctuary under your hospitality brand: 14-day pre-arrival circadian & jet-lag prep, effortless on-property thermal/breathwork/movement companions, and a recurring 'Retreat at Home' club that keeps rituals alive daily and invites direct seasonal return stays.",
      metrics: [
        { label: "Lifecycle Span", value: "365 Days", note: "Pre-arrival → On-property → Year-round home membership" },
        { label: "Post-Stay Club", value: "$79–$199", note: "High-margin recurring luxury wellness membership" },
        { label: "Direct Rebooking", value: "Zero OTA", note: "Quarterly vitality reviews invite seasonal return stays" },
      ],
    },
    valuePropositions: [
      {
        title: "14-Day Pre-Arrival Jet-Lag & Sleep Prep",
        icon: "compass",
        gradient: "sky-indigo",
        description:
          "Delight guests before they even board their flight with personalized light-timing, hydration, and wearable sleep baselines so they arrive ready to absorb every treatment.",
        capabilityTag: "Configurable White-Label",
      },
      {
        title: "Calm On-Property Ritual & Thermal Companion",
        icon: "sun",
        gradient: "amber-rose",
        description:
          "Pair hydrotherapy, geothermal circuits, forest walks, breathwork, and spa menus with tranquil, phone-light watch and mobile microapps that capture real recovery shifts.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "'Bring the Retreat Home' Monthly Membership",
        icon: "repeat",
        gradient: "emerald-cyan",
        description:
          "Every stay includes 30 complimentary days of your branded home app—adapting the guest's favorite sleep, breathwork, sunlight, and movement rituals to busy workweeks before converting into a $79–$199/mo club.",
        capabilityTag: "Configurable White-Label",
      },
      {
        title: "Direct Seasonal Return-Stay Invitations",
        icon: "schedule",
        gradient: "violet-fuchsia",
        description:
          "Deliver calm 90-day vitality reviews showing sleep and HRV progress since their visit, paired with 1-tap direct-booking offers for seasonal tune-up retreats.",
        capabilityTag: "Configurable White-Label",
      },
      {
        title: "Branded Apothecary Retail & At-Home Diagnostics",
        icon: "sparkles",
        gradient: "rose-amber",
        description:
          "Weave your signature botanicals, bath salts, sleep tools, or prospective at-home biological age kits naturally into the member's morning and evening routine.",
        capabilityTag: "Configurable White-Label",
      },
      {
        title: "Zero Resort Engineering Overhead",
        icon: "shield",
        gradient: "teal-lime",
        description:
          "Launch across one flagship property or a global portfolio on LEVL's multi-tenant platform—complete with custom sanctuary branding and spa team onboarding.",
        capabilityTag: "Configurable White-Label",
      },
    ],
    useCases: [
      {
        title: "The Destination Alpine / Desert Wellness Resort",
        scenario: "Hosts 2,500 affluent guests/year on 5-night stays; wants off-season recurring revenue and higher direct repeat bookings.",
        levlSolution: "Activates a branded 'Sanctuary Club' app 14 days pre-arrival, records on-property thermal & sleep gains, and transitions guests into a $129/mo post-stay membership.",
        outcome: "Creates predictable 12-month subscription revenue while lifting direct repeat-stay conversion without OTA fees.",
      },
      {
        title: "The Urban Luxury Day Spa & Thermal Bathhouse",
        scenario: "High weekend single-visit volume, but guests average only 2.4 visits per year and rarely buy retail kits.",
        levlSolution: "Pairs monthly thermal passes with a daily circadian, breathwork, and sleep app that reminds guests to book monthly restoration circuits and replenish retail botanicals.",
        outcome: "Doubles annual visit frequency and adds a high-margin digital wellness tier.",
      },
      {
        title: "The Boutique Longevity Retreat Operator",
        scenario: "Runs 6 quarterly cohorts/year of 30 guests; alumni beg for accountability between retreats.",
        levlSolution: "Turns every retreat cohort into a private year-round community inside the operator's branded LEVL app with shared challenges and pre-retreat biomarker check-ins.",
        outcome: "Retains alumni across multiple retreat cycles while compounding referral word-of-mouth.",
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
          title: "Week-2 Food-Logging Exhaustion Kills Adherence",
          businessImpact: "Rapid drop-off on calorie trackers",
          detail:
            "Asking busy adults to weigh every gram of olive oil and manually search databases drives 70%+ abandonment by week two—leaving practitioners guessing what clients actually ate.",
        },
        {
          title: "Nutrition Apps Ignore Sleep, Stress & Glucose Timing",
          businessImpact: "Broken metabolic context",
          detail:
            "One 5-hour night of sleep or a 9 PM dinner drives massive next-day glucose excursions and cravings—yet conventional food trackers never connect circadian windows, wearables, or Dexcom CGM.",
        },
        {
          title: "Trapped in Hourly Consults & 3-Session Packages",
          businessImpact: "Revenue stops when sessions end",
          detail:
            "Dietitians and functional nutritionists trade hours for sessions, losing recurring revenue the moment a client finishes their initial 60-day package.",
        },
        {
          title: "Supplement Timing & Mineral Clashes Handled on Paper",
          businessImpact: "Poor nutrient bioavailability",
          detail:
            "Separating iron from calcium/zinc, pairing fat-soluble D3/polyphenols with EVOO, and timing magnesium pre-sleep takes tedious spreadsheets that clients never follow consistently.",
        },
      ],
    },
    opportunitySummary: {
      heading: "Unify nutrition timing, frictionless capture, and whole-lifestyle accountability.",
      body: "LEVL combines Nutrition 2.0 Omni-Log (barcode, label OCR, quick voice), live Dexcom CGM + 12-minute post-meal GLUT4 walk Applets, circadian fasting windows, smart supplement spacing, and metabolic bloodwork tracking—all inside your branded recurring practice.",
      metrics: [
        { label: "Frictionless Capture", value: "2–10s", note: "Voice, label OCR, 1-tap meal anchors & live CGM sync" },
        { label: "Entry Plan", value: "$79/mo", note: "Preliminary LEVL Coach plan · $0 setup + $4/active client" },
        { label: "Metabolic Microapps", value: "Live", note: "14:10–72h Fasting, Post-Meal GLUT4 Walk & EVOO pairing" },
      ],
    },
    valuePropositions: [
      {
        title: "Circadian Meal Timing & Fasting Windows",
        icon: "utensils",
        gradient: "emerald-cyan",
        description:
          "Automate 3-hour pre-bed dinner cutoffs, personalized eating windows (14:10 / 16:8), protein-first breakfast anchors, and automatic gentle shifts during high stress or luteal phases.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Live Dexcom CGM + 12-Min Post-Meal Walk Applet",
        icon: "activity",
        gradient: "amber-rose",
        description:
          "Pair real-time CGM glucose trends with automatic watch nudges for a 12-minute brisk post-meal walk so clients watch their own glucose spike drop 20–30 mg/dL in real time.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "2-Second Multimodal Omni-Log (No Shame Streaks)",
        icon: "wand",
        gradient: "violet-fuchsia",
        description:
          "Replace tedious macro-counting with voice notes, barcode scan, and nutrition-label OCR—designed around calm, sustainable habit adherence instead of punitive calorie guilt.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Automatic Nutrient Synergy & Mineral Spacing",
        icon: "pill",
        gradient: "teal-lime",
        description:
          "Automatically pair fat-soluble vitamins and polyphenols with meals/EVOO while separating competing minerals and timing evening electrolytes away from sleep disruption.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Metabolic Bloodwork Trends in Plain Language",
        icon: "microscope",
        gradient: "sky-indigo",
        description:
          "Upload client lab PDFs to track HbA1c, fasting insulin, triglycerides/HDL, ApoB, and vitamin D longitudinally alongside meal timing and sleep consistency.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Scalable Cohorts & Ongoing Subscription Tiers",
        icon: "users",
        gradient: "rose-amber",
        description:
          "Convert 1-on-1 graduates into $49–$99/mo ongoing nutrition-longevity members and run high-margin 8-week Metabolic Reset cohorts with automated check-ins.",
        capabilityTag: "Configurable White-Label",
      },
    ],
    useCases: [
      {
        title: "The Functional Registered Dietitian Practice",
        scenario: "Specializes in insulin resistance, perimenopause, and gut health; wants recurring revenue beyond 1-on-1 visits.",
        levlSolution: "Launches a branded $69/mo 'Metabolic Rhythm Club' with Dexcom CGM walk triggers, circadian meal cutoffs, and quarterly bloodwork upload reviews.",
        outcome: "Clients stay consistent for 12+ months while the practice adds predictable recurring revenue alongside consults.",
      },
      {
        title: "The 8-Week Metabolic Reset Cohort Coach",
        scenario: "Runs quarterly 40-person cohorts via messy Facebook groups and static PDF meal guides.",
        levlSolution: "Moves every cohort into a branded LEVL app with synchronized fasting windows, daily Omni-Log anchors, and automated wearable progress recaps.",
        outcome: "Cuts weekly admin hours by 60% and turns 40%+ of cohort graduates into ongoing monthly subscribers.",
      },
      {
        title: "The Integrative Nutritionist Supporting GLP-1 Clients",
        scenario: "Clients on metabolic medications struggle to hit protein targets and avoid muscle loss or GI discomfort.",
        levlSolution: "Delivers structured protein-pacing reminders, hydration/electrolyte timers, and resistance-training Applets coordinated automatically around appetite windows.",
        outcome: "Higher client satisfaction, preserved lean mass, and strong clinician referral partnerships.",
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
          title: "The Month-2 'Cabinet Graveyard' Subscription Cliff",
          businessImpact: "Avg DTC retention stuck at 2–3 mos",
          detail:
            "Most subscribers cancel before refill #3 not because your formula failed, but because they forgot half their doses, accumulated unopened bottles, and never saw objective proof it worked.",
        },
        {
          title: "Brutal Meta & TikTok CAC Inflation",
          businessImpact: "1st-order breakeven impossible",
          detail:
            "With $55–$95+ acquisition costs, adding even 1.5–2.5 months of average subscriber lifetime value is the difference between burning cash and compounding profitable growth.",
        },
        {
          title: "Zero Visibility Into Timing, Cofactors & Real Adherence",
          businessImpact: "Blinded product efficacy",
          detail:
            "Customers take fat-soluble bioactives fasted, swallow energizing compounds at 9 PM, or stack clashing minerals—then blame the product when they feel nothing.",
        },
        {
          title: "Rising Consumer Skepticism & FTC/FDA Scrutiny",
          businessImpact: "Trust & substantiation moat",
          detail:
            "Sophisticated longevity buyers ignore hype claims and demand transparent mechanisms, honest science, and independent real-world verification separated from marketing spin.",
        },
      ],
    },
    opportunitySummary: {
      heading: "Own the daily ritual around your product—with ironclad scientific credibility.",
      body: "Print a QR code on every bottle or insert to launch your branded longevity companion: smart circadian dosing reminders, automatic interaction/cofactor pairing, synergistic daily Applets, adherence-synced refill nudges, and optional independent evaluation across a hard neutrality firewall.",
      metrics: [
        { label: "Primary P&L Lever", value: "LTV Lift", note: "Higher daily adherence directly extends refill retention" },
        { label: "Bottle → App Bridge", value: "QR / Lot", note: "Instant 30-second onboarding with auto-timed dosing" },
        { label: "Scientific Firewall", value: "Strict", note: "Brand commerce stays strictly separated from independent evaluation" },
      ],
    },
    valuePropositions: [
      {
        title: "QR Bottle Onboarding & Smart Circadian Timing",
        icon: "pill",
        gradient: "amber-rose",
        description:
          "Customers scan your bottle to place your formula into the optimal biological window (fasted AM, with healthy fats at lunch, or 45m pre-bed) with gentle watch and phone reminders.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Synergistic Habit Applets That Amplify Results",
        icon: "watch",
        gradient: "emerald-cyan",
        description:
          "Pair a sleep, cellular, cognitive, or metabolic formula with the exact 5-minute behavioral multipliers (evening breathwork, morning light, Zone 2, fasting) that help customers feel real change.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Adherence-Synced Refills & Digital Upsell Tiers",
        icon: "repeat",
        gradient: "sky-indigo",
        description:
          "Sync Shopify/Recharge subscription timing with actual doses taken—eliminating 'too many bottles' cancellations while unlocking optional $9–$29/mo longevity companion memberships.",
        capabilityTag: "Configurable White-Label",
      },
      {
        title: "Stack Conflict & Bioavailability Protection",
        icon: "schedule",
        gradient: "violet-fuchsia",
        description:
          "Ensure customers don't accidentally cancel out your formula by pairing it with competing minerals or mistimed caffeine—maximizing perceived and measured effectiveness.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Wearable N=1 Before-and-After Visibility",
        icon: "activity",
        gradient: "teal-lime",
        description:
          "Let consenting customers watch their own 28-day sleep latency, deep sleep, resting HR, and HRV trends (masked for travel/alcohol) so retention is backed by personal data.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Hard-Firewalled Independent Scientific Evaluation",
        icon: "shield",
        gradient: "deepcell-prism",
        description:
          "Opt into neutral, pre-registered human evaluation under the open LEVL Protocol—maintaining an ironclad legal and scientific wall between brand marketing and independent evidence.",
        capabilityTag: "Roadmap / Integration",
      },
    ],
    useCases: [
      {
        title: "The Cellular & Sleep Nutraceutical Brand",
        scenario: "$65 Meta CAC with 2.6-month average subscription lifetime; #1 cancellation reason in Recharge is 'I still have half a bottle left.'",
        levlSolution: "Prints a 'Start Your Evening Ritual' QR code launching a branded LEVL app with 45-min pre-bed cues, 4-7-8 breathwork Applet, and 28-day wearable deep-sleep trends.",
        outcome: "Turns forgotten capsules into an automatic nightly ritual—extending average LTV by 1.5–3+ months.",
      },
      {
        title: "The Multi-SKU Longevity Stack Brand",
        scenario: "Sells AM energy, midday metabolic, and PM recovery SKUs, but 80% of buyers only purchase a single bottle.",
        levlSolution: "Shows each customer's complete circadian timeline inside the branded companion app, organically surfacing complementary protocol gaps without pushy popups.",
        outcome: "Lifts multi-SKU bundle adoption and average order value while keeping dosing effortless.",
      },
      {
        title: "The Science-First Formulation Startup",
        scenario: "Wants credible real-world human signal without spending $1.5M upfront on an academic trial before validating responder profiles.",
        levlSolution: "Enrolls consenting customers into a firewalled, confounder-masked observational cohort with lot-tracked adherence and baseline-to-90-day wearable/lab tracking.",
        outcome: "Generates clean, transparent responder insights while preserving strict regulatory discipline.",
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
          title: "12–18 Months Burned Rebuilding Fragile Health Plumbing",
          businessImpact: "$1.5M–$3M+ sunken eng capital",
          detail:
            "Every digital health startup sinks a year of senior engineering into HealthKit/Health Connect quirks, LOINC lab parsing, watchOS HR timers, and timezone-aware schedulers before shipping anything unique.",
        },
        {
          title: "Silent Physiological Data Corruption (SDNN vs. RMSSD)",
          businessImpact: "Broken downstream AI models",
          detail:
            "Mixing Apple Watch SDNN with Oura/WHOOP RMSSD or stripping assay provenance quietly ruins personalization models, sleep analytics, and clinical trend charts.",
        },
        {
          title: "Raw LLM Wrappers Hallucinate Unsafe Stacks",
          businessImpact: "Liability & un-executable text",
          detail:
            "Unconstrained LLMs invent unverified doses, miss CYP3A4 or cold-after-lifting clashes, and output walls of chat text instead of deterministic, wearable-executable protocol objects.",
        },
        {
          title: "Walled-Garden Schemas Prevent Ecosystem Sync",
          businessImpact: "Zero cross-app interoperability",
          detail:
            "Proprietary string tables for interventions and biomarkers make it impossible for users to bring their trainer's, clinic's, and lab's data into your application cleanly.",
        },
      ],
    },
    opportunitySummary: {
      heading: "Own 100% of your UI and user relationship. Inherit LEVL's entire biological stack.",
      body: "Headless LEVL exposes our Canonical Modality & Protocol Specification, Multi-Resolution Lossless Outcome Ontology, BioSync normalization, 7 deterministic protocol-intelligence engines, Portable Applet Runtime, and LEVL Pace specifications through clean APIs/SDKs—paired with an open self-hostable protocol core.",
      metrics: [
        { label: "Engineering Saved", value: "12–24 mo", note: "Skip rebuilding BioSync, safety guards, ontology & Applets" },
        { label: "Deployment Freedom", value: "SaaS / Self", note: "Managed Headless SaaS or open self-hosted protocol nodes" },
        { label: "Clinical Standards", value: "FHIR · OMOP", note: "Clean mappings to LOINC, RxNorm, UCUM & CDISC" },
      ],
    },
    valuePropositions: [
      {
        title: "Structured Modality & Composable Protocol JSON",
        icon: "code",
        gradient: "sky-indigo",
        description:
          "Machine-readable Canonical Modality objects carrying UCUM dose/temp/HR bounds, circadian windows, 12-Hallmarks tags, synergy/clash edges, contraindications, and PubMed PMIDs.",
        capabilityTag: "Active Engineering",
      },
      {
        title: "7 Deterministic Protocol-Intelligence APIs",
        icon: "cpu",
        gradient: "violet-fuchsia",
        description:
          "Call LEVL's Pre-Flight Temporal Spacing, Circadian Waveform, 80/20 Survival Shield, Infradian Cycle, and Auditable LEVL Score endpoints—or plug in your own custom models.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Embeddable Portable Watch & Phone Applet SDK",
        icon: "watch",
        gradient: "emerald-cyan",
        description:
          "Drop sensor-connected Zone 2, thermal contrast, morning sunlight, breathwork, and fasting microapps natively into your iOS, Android, or web frontend in days.",
        capabilityTag: "Roadmap / Integration",
      },
      {
        title: "Clean BioSync & Confounder-Masked BioTraces",
        icon: "activity",
        gradient: "amber-rose",
        description:
          "Production HealthKit, Health Connect, and Dexcom CGM normalization keeping HRV SDNN vs. RMSSD strictly separated, with automated acute-illness/alcohol confounder masks.",
        capabilityTag: "Live Foundation",
      },
      {
        title: "Lossless L0→L3 Outcome Ontology (LOINC / FHIR)",
        icon: "layers",
        gradient: "teal-lime",
        description:
          "Retain raw L0 sensor and lab assay provenance permanently while rolling cleanly up to calibrated L1 z-scores, L2 biological domains, and L3 Pace of Aging vectors.",
        capabilityTag: "Roadmap / Integration",
      },
      {
        title: "Zero Vendor Lock-In + Optional LEVLBench",
        icon: "globe",
        gradient: "deepcell-prism",
        description:
          "Self-host private BioTrace vaults with full customer data sovereignty, or optionally benchmark your proprietary longevity AI agent on neutral Track A/B LEVLBench.",
        capabilityTag: "Roadmap / Integration",
      },
    ],
    useCases: [
      {
        title: "The Vertical Health Startup (Veloce // HUD Model)",
        scenario: "Seed-stage team building a bespoke pro-athlete telemetry HUD; wants to launch in 8 weeks instead of hiring a 10-engineer bioinformatics team.",
        levlSolution: "Owns 100% of the custom SwiftUI/React HUD while calling Headless LEVL APIs for BioSync, conflict spacing, and embedded Zone 2 / Cold Plunge Applets.",
        outcome: "Saves 14+ months of engineering burn while staying natively interoperable with the open LEVL Protocol.",
      },
      {
        title: "The Enterprise Wearable or Connected-Hardware Brand",
        scenario: "Ships great hardware (ring, mattress, sauna, or cold plunge) with raw telemetry charts—but users churn because numbers don't tell them what to do today.",
        levlSolution: "Embeds LEVL's deterministic protocol scheduler and safety spacing engine directly behind the hardware app's native UI.",
        outcome: "Turns passive sensor graphs into adaptive daily protocols that lift hardware subscription attach rates.",
      },
      {
        title: "The Health-AI Agent & Diagnostics Company",
        scenario: "Built an AI biomarker interpreter, but raw LLM recommendations suffer from timing conflicts, hallucinated doses, and zero execution tracking.",
        levlSolution: "Routes AI agent outputs through LEVL's Canonical Modality schema, Pre-Flight conflict checker, and BioTrace v0.3 verification loop.",
        outcome: "Ships deterministic, safety-checked, watch-executable care plans with clean longitudinal feedback.",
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
