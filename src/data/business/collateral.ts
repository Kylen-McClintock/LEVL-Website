import type { SegmentSlug } from "./types";

export interface OnePagerSpec {
  segmentSlug: SegmentSlug;
  title: string;
  headline: string;
  subheadline: string;
  idealCustomer: string;
  corePain: string[];
  levlSolution: string[];
  keyProofPoints: string[];
  preliminaryPricing: string;
  callToAction: string;
}

export interface DemoScriptSpec {
  id: string;
  segment: string;
  duration: string;
  goal: string;
  steps: { time: string; action: string; talkTrack: string }[];
}

export interface OutboundSequenceSpec {
  segmentSlug: SegmentSlug;
  segmentName: string;
  channel: string;
  subjectLine: string;
  openingHook: string;
  body: string;
  followUp: string;
}

export const ONE_PAGE_SALES_SHEETS: OnePagerSpec[] = [
  {
    segmentSlug: "creators",
    title: "LEVL for Health & Longevity Creators",
    headline: "Turn Your Content Library Into a Branded Recurring Longevity App",
    subheadline: "Stop relying on sponsorships and algorithms. Give your audience an interactive daily protocol powered by your IP.",
    idealCustomer: "YouTubers, podcasters, newsletter authors, and social educators with 25K–1M+ followers in health, fitness, nutrition, or longevity.",
    corePain: [
      "Followers consume content passively and rarely execute protocols consistently.",
      "Sponsor & ad revenue resets to $0 every month regardless of lifetime IP value.",
      "Generic course apps (Passion.io, Playbook) lack wearable sync, safety spacing, or live biometric microapps.",
    ],
    levlSolution: [
      "Content-to-Protocol Compiler drafts an interactive app directly from your authorized videos, podcasts, or guides.",
      "Sensor-connected watch & phone Applets (Zone 2, Sunlight, Sauna, Cold Plunge, Breathwork, Fasting).",
      "Branded AI Coach grounded strictly in your approved philosophy and peer-reviewed PubMed science.",
    ],
    keyProofPoints: [
      "Hypothetical economics: 100K followers × 0.5% conv. = 500 members × $29/mo × 80% share = $139.2K/yr gross creator share.",
      "Zero upfront engineering build cost for selected launch & founding creator partners.",
      "Zero pressure to sell LEVL supplements—100% configurable product neutrality.",
    ],
    preliminaryPricing: "$0 upfront (launch cohort) · 15–20% platform rev share on net subscriptions · Creator controls pricing",
    callToAction: "Send us 5–10 of your top videos or protocols—we'll show you a live preview of your branded app.",
  },
  {
    segmentSlug: "medspas",
    title: "LEVL for Medspas & Aesthetic Practices",
    headline: "Help Your Clients Look Younger—And Age Better Every Day Between Visits",
    subheadline: "Launch a high-margin multi-tier longevity membership without building software or disrupting front-desk operations.",
    idealCustomer: "Medspas offering aesthetics plus IV therapy, weight management/GLP-1, hormones, bloodwork, red light, or wellness.",
    corePain: [
      "Episodic aesthetic revenue with 3–4 month gaps where clients drift to competing promos.",
      "High-value clients spend heavily elsewhere on wearables, supplements, and bloodwork.",
      "Zenoti and Mindbody manage scheduling—not daily member health engagement.",
    ],
    levlSolution: [
      "Quiet-luxury branded mobile/web app connecting in-clinic treatments to daily sleep, cellular, and nutrition routines.",
      "Multi-tier memberships ($149 / $299 / $599/mo) with automated 90-day rebooking & retest prompts.",
      "Bloodwork PDF dashboards live today; turnkey at-home methylation kits under active partner exploration.",
    ],
    keyProofPoints: [
      "Hypothetical model: 120 longevity members @ $249/mo blended = $358.5K/yr gross recurring membership volume.",
      "Clear wellness vs. clinical permission boundaries—licensed medical directors retain full clinical control.",
    ],
    preliminaryPricing: "Preliminary Business tier: $1,500 setup · $499/mo base · $8/active member (Founding Medspa pilot discounts available)",
    callToAction: "Book a 20-minute walkthrough customized with your medspa's branding and membership tiers.",
  },
  {
    segmentSlug: "recovery",
    title: "LEVL for Sauna, Cold Plunge & Recovery Studios",
    headline: "Turn Drop-In Contrast Sessions Into a Measurable Daily Longevity Membership",
    subheadline: "Connect every sauna and plunge session to wearable heart rate, next-night deep sleep, and HRV recovery proof.",
    idealCustomer: "Contrast therapy studios, Nordic bathhouses, biohacking lounges, and recovery centers with 100–1,000+ members.",
    corePain: [
      "Members treat sessions as an occasional luxury instead of a quantified weekly health protocol.",
      "Local studio competition commoditizes tubs and saunas without a differentiated software layer.",
      "Zero visibility into sleep/HRV payoff or at-home recovery between studio visits.",
    ],
    levlSolution: [
      "Live 50°F Søberg Cold Plunge & Finnish Sauna watch/phone Applets tracking 11m/57m weekly targets.",
      "Facility check-in + wearable BioSync correlates contrast sessions directly with T+1 nocturnal HRV & sleep.",
      "Pre-Flight Spacing automatically keeps members from plunging immediately after heavy lifting.",
    ],
    keyProofPoints: [
      "Elevates drop-in buyers into $179–$279/mo Longevity+ tiers and retains traveling members via digital home recovery.",
      "Independent V3–V4 verification makes your studio a credible, science-backed longevity hub.",
    ],
    preliminaryPricing: "Preliminary Studio tier: $500 setup · $249/mo base · $6/active member (2 Founding Studio pilot slots open)",
    callToAction: "Test our interactive Session-to-HRV Verification demo and configure a 30-day pilot cohort.",
  },
  {
    segmentSlug: "gyms",
    title: "LEVL for Gyms & Health Clubs",
    headline: "Turn Your Gym Into a Longevity Destination That Members Never Outgrow",
    subheadline: "Connect strength, VO2max, mobility, sleep, and recovery into quarterly Functional Age benchmarks and premium tiers.",
    idealCustomer: "Boutique strength/performance clubs, luxury health clubs, and multi-location fitness facilities.",
    corePain: [
      "Scale-weight motivation fades in 60–90 days, driving predictable annual churn.",
      "Floor hardware is blind to the 23 hours/day members spend sleeping, eating, and recovering.",
      "Hard to justify +$49–$100/mo premium tiers without tangible healthspan tracking.",
    ],
    levlSolution: [
      "Strength Age, Cardiovascular VO2max Age, and repeatable 15-min functional baseline benchmarks.",
      "Native Apple Watch & Wear OS Zone 2 HR Lock, Norwegian 4×4 HIIT, and Centenarian Strength Applets.",
      "24-hour out-of-gym longevity guidance + club-wide challenges that keep members anchored all year.",
    ],
    keyProofPoints: [
      "Combines premium add-on ARPU (+$29–$79/mo) with measurable retention protection on base club dues.",
      "Works with zero proprietary hardware required today—open to EGYM/Technogym integration pathways.",
    ],
    preliminaryPricing: "Preliminary Studio ($249/mo + $6/member) or Business ($499/mo + $8/member) tiers",
    callToAction: "Preview your club's branded Functional Age HUD and launch a 90-day founding member cohort.",
  },
  {
    segmentSlug: "coaches",
    title: "LEVL for Personal Trainers & Online Coaches",
    headline: "Scale From 1-on-1 Hours to 100+ Personalized Longevity Members",
    subheadline: "Automate daily sleep triage, wearable adaptation, and whole-body routines while keeping your personal coaching brand.",
    idealCustomer: "Independent personal trainers, hybrid coaches, and online fitness/longevity coaching businesses.",
    corePain: [
      "Income caps out around 25–35 active 1-on-1 clients due to manual programming overhead.",
      "Workout-only apps miss sleep, recovery, stress, supplements, and bloodwork.",
      "Travel or poor sleep breaks rigid plans and triggers client drop-off.",
    ],
    levlSolution: [
      "80/20 Survival Shield automatically adapts heavy workouts when a client's sleep or HRV dips.",
      "Reusable longevity protocol templates spanning strength, Zone 2, sleep, thermal, nutrition & supplements.",
      "Launch a $39–$99/mo scalable digital tier for alumni and social leads alongside $250–$500/mo hybrid coaching.",
    ],
    keyProofPoints: [
      "Zero setup fee on preliminary Coach tier ($79/mo + $4/active member).",
      "Built-in Infradian Cycle Engine properly contextualizes female physiology without false low-readiness flags.",
    ],
    preliminaryPricing: "Preliminary Coach tier: $0 setup · $79/mo base · $4/active client/mo (2 Founding Coach slots open)",
    callToAction: "Launch your branded coaching workspace with 10–20 pilot clients in under a week.",
  },
  {
    segmentSlug: "clinics",
    title: "LEVL for Longevity & Concierge Clinics",
    headline: "Extend Precision Care Across the 8,700 Hours Between Appointments",
    subheadline: "A quiet-luxury branded patient companion unifying LOINC bloodwork, wearable physiology, and verified daily execution.",
    idealCustomer: "Longevity clinics, functional medicine practices, and executive concierge physicians.",
    corePain: [
      "Static 40-page care plans break down days after patients leave the clinic.",
      "Clinicians can't tell at 90-day re-draws whether a protocol failed biologically or wasn't followed.",
      "Portal messages and raw wearable screenshots overwhelm care coordinators.",
    ],
    levlSolution: [
      "Calm, Aurelia-style branded patient interface with timed daily rituals and embedded live Applets.",
      "Lossless lab + wearable + functional integration preserving L0 raw assay provenance and confounder masks.",
      "Clear intention-to-treat (V0–V1) vs. verified execution (V2–V4) summaries before every follow-up visit.",
    ],
    keyProofPoints: [
      "Explicitly non-medical wellness launch scope today; formal HIPAA BAA & HL7 FHIR clinical pathway sequenced cleanly.",
      "Zero hype: explicit uncertainty intervals, zero-habits-only BioAge guardrail, and PubMed-grounded safety checks.",
    ],
    preliminaryPricing: "Custom clinical licensing · 1 Founding Longevity Clinic design partner slot open",
    callToAction: "Schedule a clinical architecture briefing and inspect the interactive Aurelia Longevity Clinic prototype.",
  },
];

export const PRODUCT_DEMO_SCRIPTS: DemoScriptSpec[] = [
  {
    id: "creator-demo",
    segment: "Health & Longevity Creators (3-Min Live Demo)",
    duration: "3 minutes",
    goal: "Trigger the 'Whoa—that's my actual app' reaction in under 180 seconds.",
    steps: [
      {
        time: "0:00 – 0:45",
        action: "Open /business/creators → Content-to-Protocol Compiler Demo",
        talkTrack:
          "\"Before this call, we looked at how creators teach amazing protocols on YouTube and podcasts—and how 90% of listeners never actually schedule or execute them. Watch what happens when we run a creator's video or guide through LEVL's Content-to-Protocol architecture: it extracts structured modalities, attaches PubMed PMIDs, catches clashes like cold plunge right after lifting, and turns passive advice into a live daily plan.\"",
      },
      {
        time: "0:45 – 1:45",
        action: "Open /business/build pre-filled with the prospect's name, colors & protocols",
        talkTrack:
          "\"Here is what YOUR branded longevity app looks like—your name, your palette, your daily protocols. Notice this isn't a generic video folder like Playbook or Passion.io. When your follower taps Zone 2 or Morning Sunlight or Sauna, a live sensor-connected microapp launches on their phone and Apple Watch, syncs their HRV and sleep, and adapts automatically via our 80/20 Shield when they have a brutal travel week.\"",
      },
      {
        time: "1:45 – 2:30",
        action: "Walk through the Editable Creator Revenue Calculator",
        talkTrack:
          "\"Let's plug in your real audience size and stay super conservative—say 0.5% conversion at $29/mo. Under our preliminary launch creator model, there's $0 upfront build cost and you keep 80–85% of net recurring subscription revenue. That's a durable software business you own—independent of sponsor reads or algorithm dips.\"",
      },
      {
        time: "2:30 – 3:00",
        action: "Close on the 3 Founding Creator Design Partner slots",
        talkTrack:
          "\"We're onboarding just three founding creators right now to build their pilot programs hands-on. If you send us your top 10–20 videos or protocols, we'll compile a real clickable prototype for you to test personally next week.\"",
      },
    ],
  },
  {
    id: "medspa-recovery-demo",
    segment: "Medspas & Recovery Studios (3-Min Live Demo)",
    duration: "3 minutes",
    goal: "Show how LEVL adds predictable recurring revenue and proves ROI between physical visits.",
    steps: [
      {
        time: "0:00 – 0:50",
        action: "Open /business/medspas (Tier Switcher) or /business/recovery (Session-to-HRV Loop)",
        talkTrack:
          "\"Your clients already trust you when they're in your chairs, saunas, or plunge bays. The gap is the other 165 hours a week. Zenoti and Mindbody run your calendar, but they don't give clients a branded daily longevity program that proves their visits are improving sleep, HRV, and long-term vitality.\"",
      },
      {
        time: "0:50 – 1:50",
        action: "Show branded app mockup + live Applet + between-visit rebooking prompts",
        talkTrack:
          "\"With LEVL, every visit connects directly into your branded app. For recovery studios, a sauna or 50°F cold plunge session links straight to watch heart rate and tonight's deep sleep and HRV rebound. For medspas, multi-tier memberships pair in-clinic services with personalized home routines, bloodwork dashboards, and automatic 90-day rebooking prompts.\"",
      },
      {
        time: "1:50 – 2:40",
        action: "Customize the ROI Calculator with their active client/member count",
        talkTrack:
          "\"Even if only 15–25% of your active clients adopt a Longevity+ tier—plus retaining a handful of members who'd otherwise cancel—the software pays for itself in the first week and compounds every month.\"",
      },
      {
        time: "2:40 – 3:00",
        action: "Offer Founding Partner Pilot (2 Medspa / 2 Studio slots)",
        talkTrack:
          "\"We're launching with two founding studios and two medspas with waived setup fees and direct onboarding support. Let's scope a 30-day founding member cohort with your top 50 clients.\"",
      },
    ],
  },
  {
    id: "clinic-demo",
    segment: "Longevity Clinics & Concierge Physicians (4-Min Live Demo)",
    duration: "4 minutes",
    goal: "Establish immediate scientific & regulatory trust while showcasing the Aurelia quiet-luxury experience.",
    steps: [
      {
        time: "0:00 – 1:00",
        action: "Open /business/clinics → Aurelia Longevity Clinic interactive experience",
        talkTrack:
          "\"We built the Aurelia Longevity Clinic concept around a problem every longevity physician describes: patients spend 3 hours a year with you and 8,700 hours trying to remember your PDF care plan. Notice the aesthetic—calm, quiet-luxury, zero gamified clutter.\"",
      },
      {
        time: "1:00 – 2:15",
        action: "Toggle Patient Ritual View vs. Clinician V0–V4 Adherence Brief",
        talkTrack:
          "\"Unlike passive lab overlays, LEVL turns your lifestyle and supplement recommendations into timed daily Applets with pre-flight spacing guards, strict HRV SDNN vs. RMSSD separation, and confounder masking. At the 90-day follow-up, you immediately distinguish what was prescribed (V0–V1) from what was actually executed and corroborated (V2–V4).\"",
      },
      {
        time: "2:15 – 3:15",
        action: "Walk through Regulatory & Permissions Architecture transparently",
        talkTrack:
          "\"We're brutally honest on compliance: LEVL launches today as non-medical general and advanced wellness infrastructure—we don't claim HIPAA clearance or FDA SaMD approval yet. We pilot on non-medical lifestyle continuity alongside your EHR while building formal BAA-backed clinical workflows with our single Founding Clinic partner.\"",
      },
      {
        time: "3:15 – 4:00",
        action: "Invite as the 1 Founding Longevity Clinic Design Partner",
        talkTrack:
          "\"We are selecting exactly one longevity clinic to co-design our clinical workflows and permissions engine from the ground up. Let's review your patient panel and pilot scope.\"",
      },
    ],
  },
];

export const DISCOVERY_CALL_GUIDE = {
  openingFrame:
    "Goal: Diagnose where the prospect currently leaks customer retention, monetization, or execution adherence—and verify whether they fit one of our 10 Founding Partner design slots.",
  sections: [
    {
      stage: "1. Business & Audience Reality (5 min)",
      questions: [
        "How many active clients, members, or engaged audience followers do you serve today?",
        "How do you currently monetize between appointments, classes, or content drops?",
        "What tools do you use today (Mindbody, Zenoti, Trainerize, Playbook, Heads Up, Kajabi, EHR, PDFs)—and where do clients drop off?",
      ],
    },
    {
      stage: "2. The Longevity & Execution Gap (7 min)",
      questions: [
        "What longevity or daily health questions are your customers already asking you about (sleep, wearables, Zone 2, sauna/cold, supplements, bloodwork, biological age)?",
        "When you give a client a routine today, how do you know whether they actually followed it—and whether it moved their sleep, HRV, strength, or biomarkers?",
        "If you could launch a branded daily longevity membership tomorrow without hiring engineers, what would you put in Tier 1 vs. VIP?",
      ],
    },
    {
      stage: "3. Economics, Implementation & Fit (5 min)",
      questions: [
        "What monthly price point feels natural for your core customers ($29 creator tier, $79–$199 studio/coach tier, or $250+ medspa/clinic tier)?",
        "Would you want to feature your own products/services, keep it 100% product-neutral, or include optional diagnostics/supplements?",
        "Are you interested in launching a fast 30-day pilot with your top 25–100 customers as one of our 10 Founding Partners?",
      ],
    },
  ],
  qualificationSignals: [
    "Strong Fit: Existing audience/member base (>50 active clients or >25K engaged followers), clear recurring revenue motivation, and appetite to launch a pilot within 30–60 days.",
    "Watch-Outs: Expecting fully custom bespoke agency software from scratch, requiring immediate HIPAA BAA/EHR medical billing on Day 1, or wanting unsubstantiated disease/age-reversal claims.",
  ],
};

export const PARTNERSHIP_PROPOSAL_TEMPLATE = {
  title: "LEVL Founding Design Partner Proposal Template",
  sections: [
    {
      heading: "1. Executive Summary & Joint Objective",
      template:
        "Launch [Partner Brand Name]'s branded longevity membership powered by LEVL within [14–30 days], targeting an initial founding cohort of [25–250] members to validate conversion, daily protocol adherence, member satisfaction, and recurring revenue.",
    },
    {
      heading: "2. Included Pilot Scope (Clearly Scoped to Real Capabilities)",
      template:
        "• Branded Partner Experience: Custom logo, color palette, typography, onboarding flow, and invitation links on LEVL's multi-surface runtime (Web, iOS, Android, Apple Watch, Wear OS).\n• Curated Protocol Library: [10–25] partner-selected modalities (including live LEVL Applets, BioSync wearable integration, Pre-Flight Spacing, and 80/20 Survival Shield).\n• White-Glove Content Mapping: Hands-on compilation of [Partner]'s core guides/protocols into structured LEVL Protocol cards.\n• Member Analytics & Weekly Reviews: Bi-weekly check-ins tracking activation, 28-day adherence, and member feedback.",
    },
    {
      heading: "3. Explicitly Out-of-Scope / Sequenced for Later Phases",
      template:
        "• Medical diagnosis, clinical prescribing, or HIPAA covered-entity PHI hosting (pilot operates strictly under non-medical General & Advanced Wellness guidelines).\n• Custom native agency app forks outside LEVL's multi-tenant theming configuration.\n• Live third-party methylation lab fulfillment (subject to completion of prospective partner integrations).",
    },
    {
      heading: "4. Preliminary Founding Partner Economics (Configurable)",
      template:
        "• Option A (Creators): $0 upfront setup · [15%] founder platform revenue share on net subscriptions for 12 months (standard target 15–20%).\n• Option B (Coaches / Studios / Medspas): Setup fee waived ($0 vs. standard $500–$1,500) · [50% introductory discount] on monthly base for 90-day pilot · standard per-active-member fee ($4–$8) after first [25] pilot members.",
    },
    {
      heading: "5. 90-Day Pilot Success Criteria",
      template:
        "1) Launch live branded preview within 14 days. 2) Enroll target founding cohort with >60% wearable/Applet activation. 3) Achieve strong 60-day member retention & positive net partner ROI. 4) Co-prioritize Phase 2 integrations (booking webhooks, diagnostic kits, dedicated app packaging) based on real member pull.",
    },
  ],
};

export const OUTBOUND_SEQUENCES: OutboundSequenceSpec[] = [
  {
    segmentSlug: "creators",
    segmentName: "Health & Longevity Creators",
    channel: "Email / Warm DM",
    subjectLine: "Turned your last 20 videos into a preview longevity app",
    openingHook: "Love your recent breakdown on [specific video/podcast topic]—especially how clearly you framed [specific protocol].",
    body:
      "Most followers save videos like that and never execute them past Monday. At LEVL, we built a multi-surface longevity platform (iPhone, Apple Watch, wearables, bloodwork, and live interactive microapps for Zone 2, sauna, cold plunge, sunlight, and supplements) that lets creators launch their own branded recurring longevity membership—without building software or relying on sponsors.\n\nWe're onboarding 3 founding creators with $0 upfront cost and ~80–85% creator revenue share. I mocked up what a branded [Creator Brand] longevity app looks like with your exact protocols compiled into daily watch & phone Applets. Want me to send over the 90-second preview link?",
    followUp:
      "Quick follow-up—if you have 500 followers join at $29/mo, that's ~$139K/yr in recurring software revenue you actually own, plus way better results for your audience. Happy to share the interactive preview whenever you have 2 minutes.",
  },
  {
    segmentSlug: "medspas",
    segmentName: "Medspas & Aesthetic Clinics",
    channel: "Email / LinkedIn",
    subjectLine: "Recurring longevity memberships for [Medspa Name] between visits",
    openingHook: "Noticed [Medspa Name] already pairs aesthetics with [IV therapy / weight management / wellness]—you're way ahead of most practices.",
    body:
      "The biggest leak we see in top medspas is the 3–4 months between aesthetic visits—while clients are spending hundreds elsewhere on supplements, wearables, and longevity apps.\n\nAt LEVL, we provide turnkey white-label longevity infrastructure so medspas can launch their own branded longevity membership (daily personalized sleep, cellular, nutrition, and red-light/recovery routines + wearable sync + bloodwork dashboards + automated 90-day rebooking prompts) without hiring developers or replacing Zenoti/Mindbody.\n\nWe're opening 2 Founding Medspa pilot seats with waived setup fees. Can I send a quick interactive mockup styled in [Medspa Name]'s brand?",
    followUp:
      "Just circling back—even converting 15% of active clients into a $249/mo inside-out longevity tier adds substantial recurring revenue between appointments. Happy to walk through a 10-minute customized preview next week.",
  },
  {
    segmentSlug: "recovery",
    segmentName: "Sauna & Cold Plunge Studios",
    channel: "Email / Instagram DM",
    subjectLine: "Proving to [Studio Name] members what contrast does to their sleep & HRV",
    openingHook: "Huge fan of what you've built at [Studio Name]—especially your [sauna/cold plunge setup].",
    body:
      "One thing almost every contrast studio deals with: members feel incredible walking out, but have no objective proof of how hitting 11 min/week cold + 57 min/week sauna actually improves their deep sleep, resting HR, and HRV—which makes it easy to pause memberships in slower months.\n\nLEVL lets recovery studios launch their own branded longevity app with live 50°F Søberg cold plunge & Finnish sauna watch timers that connect studio sessions directly to wearable sleep/HRV recovery proof and daily at-home routines.\n\nWe're selecting 2 founding recovery studios for a low-lift pilot. Worth a 15-minute peek at a branded prototype for [Studio Name]?",
    followUp:
      "Quick note—our thermal Applets also auto-block cold plunges right after heavy lifting and track weekly 11m/57m targets right on Apple Watch. Let me know if you'd like to see the interactive demo.",
  },
  {
    segmentSlug: "coaches",
    segmentName: "Personal Trainers & Online Coaches",
    channel: "Email / DM",
    subjectLine: "Beyond Trainerize: scaling [Brand] into a branded longevity membership",
    openingHook: "Really respect how you combine strength coaching with real recovery & longevity principles.",
    body:
      "Most workout apps stop at sets, reps, and macros—leaving coaches to juggle spreadsheets and texts whenever clients ask about sleep, HRV, supplements, sauna, or travel weeks.\n\nAt LEVL, we built a white-label longevity platform where coaches launch their own branded daily app with automated wearable readiness (our 80/20 Survival Shield auto-swaps heavy lifts on 5h sleep so clients don't quit) and scale past 1-on-1 hours into $49–$299/mo memberships. Preliminary Coach tier starts at $0 setup / $79/mo.\n\nWe have 2 Founding Coach pilot slots open—want to see a 2-minute interactive walkthrough?",
    followUp:
      "Circling back—happy to set up a sandbox space with your logo and 2 core templates so you can test it on your own watch this week.",
  },
  {
    segmentSlug: "clinics",
    segmentName: "Longevity & Concierge Clinics",
    channel: "Direct Physician Outreach",
    subjectLine: "The 8,700 hours between visits at [Clinic Name]",
    openingHook: "Following [Clinic Name]'s approach to preventative and longevity medicine—particularly your focus on [biomarkers / healthspan].",
    body:
      "Every longevity physician we speak with hits the same friction: you craft a rigorous clinical protocol, and patients still struggle to execute circadian timing, Zone 2, thermal therapy, and supplement spacing across the 8,700 hours between appointments—leaving you blind at the 90-day re-draw to whether non-response was biological or adherence.\n\nWe built LEVL on an open, LOINC-aligned protocol with quiet-luxury branded patient UX, live watch/phone execution microapps, strict HRV SDNN/RMSSD separation, and confounder-masked adherence grading (V0–V4). We're intentionally honest on sequencing: starting as non-medical lifestyle continuity alongside your EHR while co-designing our formal BAA clinical architecture with exactly one Founding Longevity Clinic.\n\nWould you be open to a 20-minute architecture review of our Aurelia clinic prototype?",
    followUp:
      "Sharing our interactive Aurelia clinic preview here—zero pressure, would simply love a physician's candid critique on how we separate wellness continuity from clinician-controlled protocols.",
  },
];

export const IMPLEMENTATION_ROADMAP_PHASES = [
  {
    phase: "Foundation · Live Today (Dec 2026)",
    status: "Shipped",
    focus: "Core Consumer Execution Client & Scientific Intelligence",
    deliverables: [
      "Multi-surface execution apps (Web, iOS, Android, watchOS, Wear OS)",
      "10+ sensor-bridged live LEVL Applets (Zone 2, 4×4, Cold Plunge, Sauna, Sunlight, Breathwork, Fasting, Strength, Red Light)",
      "7 protocol-intelligence engines (Pre-Flight Temporal Spacing, Circadian Waveform, 80/20 Survival Shield, Infradian Cycle, Pareto Budget, Biophysical Dosing, Friction-Buster)",
      "Unified BioSync (HealthKit, Health Connect, Dexcom CGM), Confounder-Masked N=1, Auditable LEVL Score & 12-Hallmarks Longevity Graph",
      "B2B Commercialization Website, Interactive Program Builder, 11-Deck Pitch Studio & Sales Enablement Kit (shipped in this release)",
    ],
  },
  {
    phase: "Phase 1 · Months 0–3 (Design Partner MVP)",
    status: "Next Up · High Priority",
    focus: "Multi-Tenant White-Label Core & First 10 Founding Design Partners",
    deliverables: [
      "Partner tenant configuration schema (logo, colors, typography, custom onboarding, approved modality whitelist, booking/commerce CTAs)",
      "Branded invite links & shared-app partner spaces (launch partners in days without App Store bottlenecks)",
      "Partner Admin Console v1: member roster, adherence radar, protocol template assignment, and Stripe subscription/rev-share billing",
      "White-glove Content-to-Protocol pipeline supporting first 3 Founding Creators + unified 9-module GLS LEVL Pace engineering",
      "SHA-256 Merkle Transparency Log pre-registration & Open LEVL Protocol v0.1 JSON schema publication",
    ],
  },
  {
    phase: "Phase 2 · Months 3–9 (Self-Serve Scale & Integrations)",
    status: "Planned",
    focus: "Automated Content-to-Protocol, Headless APIs & Diagnostic Partnerships",
    deliverables: [
      "Self-serve Content-to-Protocol Compiler UI (YouTube URL / podcast RSS / PDF upload → human-in-the-loop review → instant draft app)",
      "Headless LEVL Managed SaaS APIs & Portable LEVL Applet SDK (including live 1-to-many video/class hooks)",
      "Booking & facility connectors (Mindbody/Zenoti webhooks, NFC studio bay check-ins, LEVL Compatible hardware spec)",
      "Commercial diagnostic integrations: evaluate and finalize turnkey at-home methylation & bloodwork partnerships (e.g., TruDiagnostic / Muhdo)",
      "Dedicated branded iOS/Android automated build pipeline for Business & Enterprise tiers",
    ],
  },
  {
    phase: "Phase 3–4 · Months 9–24 (Clinical & Verification Network)",
    status: "Long-Term Strategic Expansion",
    focus: "HIPAA BAA Clinical Infrastructure, Dual-Track LEVLBench & Evidence Network",
    deliverables: [
      "Formal HIPAA Business Associate Agreements (BAAs), covered-entity PHI isolation, RBAC clinician permissions & HL7 FHIR exchange",
      "External cohort replication of LEVL Pace GLS fusion & multi-fidelity nested calibration across overlapping partner cohorts",
      "Dual-Track LEVLBench & LEVL Arena (Track A blinded holdouts + Track B live prospective) governed with independent Verifiable Longevity Council",
      "Opt-in, IRB-governed Firewalled Proof of Longevity research infrastructure & enterprise RLVR verification APIs",
    ],
  },
];
