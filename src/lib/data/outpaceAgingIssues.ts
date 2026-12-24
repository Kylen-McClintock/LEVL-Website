import { BiologicalCurveSpec } from '@/lib/data/biologicalCurves'

export interface DiscoverEffectBar {
  label: string
  deltaText: string
  percentWidth: number
  barColorClass: string
  textColorClass: string
}

export interface DiscoverThresholdComparison {
  title: string
  headers: [string, string, string]
  rows: {
    col1: string
    col2: string
    col3: string
    col3ColorClass: string
  }[]
}

export interface DiscoverMolecularStage {
  stepNum: number
  title: string
  detail: string
  accentClass: string
}

export interface NewsletterStudySection {
  number: number
  id: string
  journal: string
  publishDate: string
  headline: string
  socialHeadline?: string
  socialSummary?: string
  keyStatBadge: string
  themeTag: string
  accentColor: 'emerald' | 'cyan' | 'purple' | 'amber' | 'rose'
  paragraphs: [string, string, string]
  limits: string
  futureImplications: string
  studyUrl: string
  doiLabel: string
  // Visual Card Data (placed between paragraphs and Limits)
  visualSpec: {
    defaultChartType: 'telemetry_curve' | 'cohort_bars'
    chartTitle: string
    chartSubtitle: string
    sourceFigureBadge: string
    curveSpec: BiologicalCurveSpec
    cohortBars: DiscoverEffectBar[]
    molecularCascade: [
      DiscoverMolecularStage,
      DiscoverMolecularStage,
      DiscoverMolecularStage,
      DiscoverMolecularStage
    ]
    trialComparison: DiscoverThresholdComparison
  }
}

export interface NewsletterActionableStep {
  stepNumber: number
  title: string
  timingAndFrequency: string
  optimalInstruction: string
  beginnerInstruction: string
  optimalDoseBadge: string
  beginnerDoseBadge: string
}

export interface NewsletterHookStat {
  value: string
  label: string
  sublabel: string
  accent: 'emerald' | 'cyan' | 'purple' | 'amber'
}

export interface NewsletterActionableItem {
  kind: 'protocol' | 'modality'
  id: string
  discoverFamilyKey: string
  exploreDeepLink: string
  name: string
  badgeText: string
  stepsAndTimeBadge?: string
  creatorName?: string
  creatorAffiliation?: string
  creatorAvatarUrl?: string
  heroImageUrl: string
  hookStats: [NewsletterHookStat, NewsletterHookStat, NewsletterHookStat]
  keyBenefits: string[]
  oneLinePromise: string
  whyIncluded: string
  pubmedLinks: { label: string; pmid: string; url: string }[]
  levlScoreOptimal: string
  levlScoreBeginner: string
  curveKey: string
  curveSpec: BiologicalCurveSpec
  onsetPhases: [
    { phase: string; window: string; detail: string },
    { phase: string; window: string; detail: string },
    { phase: string; window: string; detail: string }
  ]
  vectorScores: {
    vectorName: string
    score: number
    effectStat: string
    color: string
  }[]
  steps: NewsletterActionableStep[]
  beginnerScalingNote: string
  cautions: string
  disclaimer: string
}

export interface NewsletterLevSnapshot {
  optimalDate: string
  optimalShiftText: string
  activeDate: string
  activeShiftText: string
  poaOptimal: string
  poaActive: string
  poaShiftText: string
}

export interface OutpaceAgingIssue {
  issueNumber: number
  shortSlug: string
  slug: string
  title: string
  catalogHeadline?: string
  subtitle: string
  dateLabel: string
  isoDate?: string
  readTimeLabel: string
  levSnapshot?: NewsletterLevSnapshot
  levStateOfPlayParagraph: string
  levStateOfPlayExpandedNote?: string
  introSummaryParagraph: string
  socialLeadHook?: {
    headline: string
    subheadline: string
  }
  themes: { id: string; title: string; summary: string }[]
  studies: NewsletterStudySection[]
  protocolOfTheWeek: NewsletterActionableItem
  modalityOfTheWeek: NewsletterActionableItem
  closingParagraph: string
  aboutLevlParagraph: string
}

export const OUTPACE_AGING_ISSUE_01: OutpaceAgingIssue = {
  issueNumber: 1,
  shortSlug: 'edition-1',
  slug: 'issue-01-nad-nanovaccine-glial-autophagy',
  title: 'Outpace Aging: LEVL Weekly Longevity Roundup',
  catalogHeadline:
    'NAD+ Proteostasis, Spider-Silk Senolytic Nanovaccines, Glial Autophagy & 51-Trial Human Epigenetic Clocks',
  subtitle: 'Frontiers of Longevity Science, Cellular Rejuvenation & Daily Protocols for Longevity Escape Velocity',
  dateLabel: 'November 5, 2026',
  isoDate: '2026-11-05',
  readTimeLabel: '6 min read',
  levSnapshot: {
    optimalDate: 'June 2036',
    optimalShiftText: '26 days closer this week',
    activeDate: 'December 2041',
    activeShiftText: '16 days closer this week',
    poaOptimal: '0.66',
    poaActive: '0.84',
    poaShiftText: '-0.0035 yr/yr this week'
  },
  levStateOfPlayParagraph:
    'We are living through the inflection point where aging shifts from an inevitable biological decline into a programmable engineering problem. As artificial intelligence, multi-omic screening, and precision nanomedicine converge, researchers are no longer just cataloging the damage of old age, they are finding the exact molecular switches that restore youthful cellular function and move humanity closer to longevity escape velocity.',
  levStateOfPlayExpandedNote:
    'On the live LEVL x FutureGraph Observatory this week, five peer-reviewed breakthroughs and firming 2036 to 2040 prediction markets pulled our Optimal Protocol (99th-percentile) Longevity Escape Velocity intercept 26 days closer to June 2036 (and 16 days closer to December 2041 for Active Health 80th-percentile adopters), while improving the Optimal Pace of Aging benchmark by 0.0035 to 0.657 biological years per calendar year.',
  introSummaryParagraph:
    'This week, we cover an oral enzyme blocker that extended mouse lifespan from 24 to 28 months by stopping a single age-activated enzyme from shredding the body\'s energy machinery, a spider-silk nanovaccine that wakes up aged immune cells to clear senescent fat, and more across five landmark studies in Nature Medicine, Nature Neuroscience, Aging Cell, Advanced Science, and iScience. A clear thread connects all five breakthroughs: aging accelerates when the cell\'s internal recycling and immune-clearing systems stall, and reactivating those single bottlenecks reverses inflammation across the brain and body. At the end of this edition, we pair these discoveries with one Protocol of the Week and one Modality of the Week so you can implement the frontier of longevity science right now, slow your personal pace of aging, and best position yourself to reach longevity escape velocity.',
  themes: [
    {
      id: 'theme-nad-autophagy',
      title: '1. Shielding the Cellular Energy & Recycling Engine',
      summary: 'Stopping upstream enzymes from degrading NAMPT and restoring intracellular autophagy halts multi-organ decline.'
    },
    {
      id: 'theme-glial-command',
      title: '2. Brain Support Cells Governing Systemic Youth',
      summary: 'Astrocytes and microglia control both hippocampal memory resilience and peripheral organ inflammation.'
    },
    {
      id: 'theme-clinical-translation',
      title: '3. Next-Gen Senolytics & Rapid Human Trial Clocks',
      summary: 'Immune-rejuvenating nanovaccines and validated pace-of-aging DNA methylation clocks compress human clinical translation.'
    }
  ],
  studies: [
    // =========================================================================
    // STUDY 1: iScience — AEP Inhibition (#11a) & NAMPT/NAD+ Lifespan Extension
    // =========================================================================
    {
      number: 1,
      id: 'study-1-aep-nampt-lifespan',
      journal: 'iScience (Cell Press)',
      publishDate: 'October 2026',
      headline:
        'Oral enzyme blocker extends mouse lifespan from 24 to 28 months by protecting cellular NAD+ production',
      keyStatBadge: '+17% Total Lifespan (24 → 28 Months)',
      themeTag: 'Cellular NAD+ & Proteostasis',
      accentColor: 'emerald',
      paragraphs: [
        'Why do levels of nicotinamide adenine dinucleotide (NAD+), a coenzyme found in all living cells that fuels mitochondrial energy production and DNA repair, drop by roughly half as mammals enter old age? Researchers at the Shenzhen Institute of Advanced Technology publishing in iScience asked whether an age-activated protein-cutting enzyme called asparagine endopeptidase (AEP) directly drives this energy collapse by destroying the enzyme that manufactures NAD+.',
        'To test this, the team fed an oral, brain-permeable AEP blocker called compound #11a to naturally aging mice starting at 18 months of age, roughly equivalent to a 60-year-old human. They tracked survival, insulin sensitivity, and memory performance against untreated control mice for the remainder of their lives.',
        'Blocking AEP produced remarkable whole-body rejuvenation. While untreated control mice lived an average of 24 months, mice given compound #11a starting at 18 months lived an average of 28 months, a 17 percent increase in total lifespan and a 67 percent increase in remaining life expectancy from the start of treatment. The researchers found that as animals age, rising AEP levels physically slice apart NAMPT, the master enzyme that recycles cellular building blocks back into fresh NAD+. Protecting NAMPT with compound #11a restored youthful NAD+ levels and boosted sirtuin 1 (SIRT1), a longevity protein that repairs DNA and stabilizes mitochondria. Treated mice showed lower multi-organ inflammation, improved insulin sensitivity, stronger motor coordination, and sharper memory in maze testing.'
      ],
      limits:
        'This study was conducted entirely in mice, and the authors did not test human safety, human dosing, or long-term toxicology for compound #11a. Further testing in larger mammals is required to verify that blocking AEP over many years does not interfere with normal cellular protein turnover.',
      futureImplications:
        'Discovering that AEP physically destroys the body\'s NAD+ manufacturing enzyme gives drug developers a single upstream target that solves both protein degradation and mitochondrial energy loss at once. Instead of relying only on daily NAD+ supplements to refill a leaking bucket, future AEP blockers could preserve our native NAD+ production engine well into late life.',
      studyUrl: 'https://www.cell.com/iscience/fulltext/S2589-0042(26)03373-0',
      doiLabel: 'Cell Press iScience • S2589-0042(26)03373-0',
      visualSpec: {
        defaultChartType: 'telemetry_curve',
        chartTitle: 'Mammalian Survival & Intact NAMPT / NAD+ Preservation Under Oral #11a',
        chartSubtitle: 'Late-Life Intervention Started at Month 18 (Human ~60 yr Equivalent) • C57BL/6 Mice',
        sourceFigureBadge: 'SOURCE: iScience (2026) • S2589-0042(26)03373-0 • C57BL/6 Aged Cohort (18m Start)',
        curveSpec: {
          id: 'study1_aep_nampt_survival',
          tabLabel: '📈 Survival & NAD+ Trajectory',
          title: 'Cohort Survival & Cellular NAD+ Salvage Trajectory (18 to 30 Months)',
          subtitle: 'Oral AEP Inhibitor (#11a) vs. Untreated Aged Control • NAMPT Cleavage Blockade',
          yAxisLabel: 'Cohort Survival',
          yAxisTicks: ['100% Alive', '50% Median', '0% Alive'],
          xAxisLabels: ['16m', '18m (Start)', '20m', '22m', '24m (Ctrl)', '26m', '28m (#11a)', '30m'],
          colorScheme: 'emerald_teal',
          phaseZones: [
            { x: 52, width: 78, label: 'BASELINE AGING', tint: 'slate' },
            { x: 130, width: 225, label: 'NAMPT & NAD+ PRESERVED', tint: 'emerald' },
            { x: 355, width: 170, label: '+4 MO LIFESPAN GAIN', tint: 'cyan' }
          ],
          thresholdLine: {
            y: 98,
            label: '50% Median Survival Threshold (24m Control vs. 28m #11a)',
            color: '#34d399'
          },
          solidCurve: {
            label: 'Oral #11a AEP Blocker (28.0 Mo Average Lifespan • Intact NAMPT)',
            path: 'M 52,36 L 130,38 C 195,40 265,48 330,68 C 385,84 425,98 465,126 C 495,146 512,160 525,166',
            areaPath:
              'M 52,36 L 130,38 C 195,40 265,48 330,68 C 385,84 425,98 465,126 C 495,146 512,160 525,166 L 525,175 L 52,175 Z',
            peakHighlightPath: 'M 130,38 C 195,40 265,48 330,68 C 385,84 425,98 465,126'
          },
          secondaryCurve: {
            label: 'Untreated Aged Control (24.0 Mo Average Lifespan • NAMPT Cleaved)',
            path: 'M 52,36 L 130,42 C 185,54 245,76 305,98 C 350,124 390,154 435,168 L 525,170',
            style: 'dashed_warning'
          },
          nodes: [
            {
              x: 130,
              y: 38,
              curve: 'solid',
              badge: '💊 Month 18: #11a Oral Start',
              valueTag: 'NAMPT Shielded',
              mechanismDetail:
                'Daily oral compound #11a crosses the blood-brain barrier and inhibits age-upregulated lysosomal AEP (legumain), stopping the enzymatic cleavage of NAMPT.'
            },
            {
              x: 305,
              y: 98,
              curve: 'secondary',
              badge: '⚠️ Month 24: Control Median',
              valueTag: '24.0 Mo Lifespan',
              mechanismDetail:
                'Untreated control mice reach 50% mortality at 24 months as uninhibited AEP fragments NAMPT, collapsing cellular NAD+/NADH ratios and SIRT1 activity.'
            },
            {
              x: 425,
              y: 98,
              curve: 'solid',
              badge: '🚀 Month 28: #11a Median (+17%)',
              valueTag: '28.0 Mo Lifespan',
              mechanismDetail:
                'Mice receiving #11a achieve an average lifespan of 28 months (+17% total lifespan, +67% remaining life from 18m start) with youthful insulin sensitivity and spatial memory.'
            }
          ],
          citation: {
            study: 'Yang, Ye et al., iScience (2026)',
            pmid: 'S2589-0042(26)03373-0',
            url: 'https://www.cell.com/iscience/fulltext/S2589-0042(26)03373-0',
            keyMetric: '24 → 28 Months Average Lifespan (+17%)'
          }
        },
        cohortBars: [
          {
            label: '#11a Oral AEP Inhibitor (Started at 18 Mo)',
            deltaText: '28.0 Months Avg (+17% Total / +67% Remaining)',
            percentWidth: 94,
            barColorClass: 'bg-gradient-to-r from-emerald-500 to-cyan-400',
            textColorClass: 'text-emerald-300'
          },
          {
            label: 'Untreated Aged Control Mice',
            deltaText: '24.0 Months Avg (Baseline Senescent Decline)',
            percentWidth: 72,
            barColorClass: 'bg-slate-600',
            textColorClass: 'text-slate-300'
          },
          {
            label: 'Intact NAMPT & Cellular NAD+/NADH Ratio',
            deltaText: 'Restored to Young Adult Baseline (+SIRT1)',
            percentWidth: 88,
            barColorClass: 'bg-gradient-to-r from-cyan-500 to-teal-400',
            textColorClass: 'text-cyan-300'
          }
        ],
        molecularCascade: [
          {
            stepNum: 1,
            title: 'Age-Induced Lysosomal AEP Surge',
            detail:
              'During mammalian aging, the protease asparagine endopeptidase (AEP / legumain) becomes hyperactive across brain, liver, and kidney tissues.',
            accentClass: 'border-rose-500/40 bg-rose-950/20 text-rose-300'
          },
          {
            stepNum: 2,
            title: 'Compound #11a Blocks NAMPT Cleavage',
            detail:
              'Unchecked AEP physically slices apart NAMPT (rate-limiting enzyme of the NAD+ salvage pathway). Oral #11a binds AEP and keeps NAMPT intact.',
            accentClass: 'border-amber-500/40 bg-amber-950/20 text-amber-300'
          },
          {
            stepNum: 3,
            title: 'NAD+/NADH & SIRT1 Rebound',
            detail:
              'Preserved NAMPT restores intracellular NAD+ pools, elevating the NAD+/NADH ratio and reactivating the longevity deacetylase SIRT1.',
            accentClass: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300'
          },
          {
            stepNum: 4,
            title: '4-Month Lifespan & Healthspan Extension',
            detail:
              'Multi-organ senescence (p16/p21) and inflammation drop, insulin sensitivity rebounds, and average mouse lifespan rises from 24 to 28 months.',
            accentClass: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
          }
        ],
        trialComparison: {
          title: 'Study #1 Experimental Benchmark (iScience 2026)',
          headers: ['Parameter / Cohort', 'Untreated Aged Control', 'Oral #11a AEP Inhibitor'],
          rows: [
            {
              col1: 'Intervention Start Age',
              col2: '18 Months (Standard Diet)',
              col3: '18 Months (Oral #11a in Food)',
              col3ColorClass: 'text-cyan-300 font-semibold'
            },
            {
              col1: 'Average Total Lifespan',
              col2: '24.0 Months',
              col3: '28.0 Months (+17% Total Lifespan)',
              col3ColorClass: 'text-emerald-300 font-bold'
            },
            {
              col1: 'Remaining Life from 18m Start',
              col2: '+6.0 Months Remaining',
              col3: '+10.0 Months Remaining (+67%)',
              col3ColorClass: 'text-emerald-300 font-bold'
            },
            {
              col1: 'NAMPT & NAD+/NADH Status',
              col2: 'Proteolytically Cleaved / Depleted',
              col3: 'Protected Intact NAMPT & High SIRT1',
              col3ColorClass: 'text-cyan-300 font-semibold'
            }
          ]
        }
      }
    },

    // =========================================================================
    // STUDY 2: Advanced Science — CK5-GC-NV Spider-Silk Senolytic Nanovaccine
    // =========================================================================
    {
      number: 2,
      id: 'study-2-senolytic-nanovaccine',
      journal: 'Advanced Science',
      publishDate: 'October 2026',
      headline:
        'Spider-silk senolytic vaccine extends mouse median survival from 79 to 91 weeks by waking up aged immune cells',
      keyStatBadge: '+12 Weeks Survival (79 → 91 Wks • HR 0.28)',
      themeTag: 'Senolytic Immunotherapy',
      accentColor: 'cyan',
      paragraphs: [
        'Senescent cells are damaged cells that permanently stop dividing but refuse to die, accumulating in aging organs and releasing inflammatory proteins that harm neighboring tissue. Scientists have tried building vaccines to train the immune system to clear these cells, but older immune systems respond poorly because their dendritic cells, the scout cells that teach T-cells what to attack, have become senescent themselves. A research team publishing in Advanced Science asked whether a single nanovaccine could rejuvenate aged dendritic cells while simultaneously training them to hunt down senescent fat cells.',
        'The researchers engineered a dual-action nanovaccine wrapped in a specialized spider-silk protein scaffold and loaded with Gpnmb, a surface marker heavily concentrated on senescent fat cells. They tested the vaccine in naturally aged mice and mice fed a high-fat diet, comparing it against standard vaccine formulas lacking the spider-silk scaffold.',
        'The spider-silk scaffold acted like a youth serum for the immune system itself. It quieted senescence stress signals inside aged dendritic cells, restoring their ability to present targets and unleashing killer CD8+ T-cells that selectively wiped out Gpnmb-positive senescent fat cells in visceral fat. Vaccinated mice cleared excess liver fat, restored healthy insulin sensitivity, and showed steep reductions in tissue senescence markers. In the survival cohort, median lifespan rose from 79 weeks in the control vaccine group to 91 weeks in the spider-silk nanovaccine group, a 12-week median survival gain.'
      ],
      limits:
        'All metabolic and survival experiments were performed in mouse models, with no primate or human clinical data reported. Because the Gpnmb target protein also appears at low baseline levels on certain healthy immune and pigment cells, long-term safety studies are needed to rule out autoimmune side effects in humans.',
      futureImplications:
        'You cannot rely on an aging immune system to clear aging tissue unless you rejuvenate the immune system first. Proving that a single nanoparticle can wake up aged immune scout cells and direct precision T-cell clearance of senescent fat paves the way for long-acting senolytic shots that could replace repetitive pill regimens.',
      studyUrl: 'https://doi.org/10.1002/advs.78545',
      doiLabel: 'Advanced Science • 10.1002/advs.78545',
      visualSpec: {
        defaultChartType: 'cohort_bars',
        chartTitle: 'Median Survival Across 4 Senolytic Vaccine Formulations (Weeks)',
        chartSubtitle: 'CK5-GC-NV Bi-Adjuvant Spider-Silk Nanovaccine vs. Unscaffolded Controls • HR = 0.28 (p < 0.001)',
        sourceFigureBadge: 'SOURCE: Advanced Science (2026) • DOI: 10.1002/advs.78545 • Log-Rank p < 0.001',
        curveSpec: {
          id: 'study2_ck5_nanovaccine_survival',
          tabLabel: '📈 Survival Curve',
          title: 'Kaplan-Meier Median Survival: CK5-GC-NV Nanovaccine vs. Gpnmb/CpG Control',
          subtitle: 'Targeted CD8+ T-Cell Clearance of Gpnmb+ Senescent Adipocytes • HR = 0.28',
          yAxisLabel: 'Cohort Survival',
          yAxisTicks: ['100% Alive', '50% Median', '0% Alive'],
          xAxisLabels: ['60w', '68w', '74w', '79w (Ctrl)', '83w', '87w', '91w (CK5)', '96w'],
          colorScheme: 'cyan_emerald',
          phaseZones: [
            { x: 52, width: 120, label: 'DC REJUVENATION', tint: 'cyan' },
            { x: 172, width: 190, label: 'GPNMB+ FAT CLEARANCE', tint: 'emerald' },
            { x: 362, width: 163, label: '91.0 WK MEDIAN (+12 WKS)', tint: 'purple' }
          ],
          thresholdLine: {
            y: 98,
            label: '50% Median Survival (79.0 Wks Control vs. 91.0 Wks CK5-GC-NV)',
            color: '#22d3ee'
          },
          solidCurve: {
            label: 'CK5-GC-NV Bi-Adjuvant Nanovaccine (91.0 Wks Median • 95% CI: 88–94w)',
            path: 'M 52,36 L 160,38 C 235,40 310,48 375,70 C 415,85 442,98 475,128 C 498,148 514,162 525,168',
            areaPath:
              'M 52,36 L 160,38 C 235,40 310,48 375,70 C 415,85 442,98 475,128 C 498,148 514,162 525,168 L 525,175 L 52,175 Z',
            peakHighlightPath: 'M 160,38 C 235,40 310,48 375,70 C 415,85 442,98 475,128'
          },
          secondaryCurve: {
            label: 'Gpnmb/CpG Standard Vaccine Control (79.0 Wks Median • 95% CI: 76–82w)',
            path: 'M 52,36 L 140,46 C 195,62 248,80 292,98 C 340,124 385,152 430,168 L 525,170',
            style: 'dashed_warning'
          },
          nodes: [
            {
              x: 160,
              y: 38,
              curve: 'solid',
              badge: '🛡️ Dendritic Cell Reset',
              valueTag: 'Aurka/b & PI3K Down',
              mechanismDetail:
                'The cationic spider-silk variant CK5 suppresses senescence-linked Aurka/b and PI3K/AKT phosphorylation in aged dendritic cells, restoring youthful antigen cross-presentation.'
            },
            {
              x: 292,
              y: 98,
              curve: 'secondary',
              badge: '⚠️ Week 79: Control Median',
              valueTag: '79.0 Wks (CI: 76–82)',
              mechanismDetail:
                'Standard Gpnmb + CpG vaccination without the CK5 senomodulator scaffold fails to overcome aged dendritic cell dysfunction, reaching median mortality at 79.0 weeks.'
            },
            {
              x: 442,
              y: 98,
              curve: 'solid',
              badge: '🎯 Week 91: CK5-GC-NV Median',
              valueTag: '91.0 Wks (HR = 0.28)',
              mechanismDetail:
                'Full CK5-GC-NV immunization clears Gpnmb+ senescent visceral adipocytes, reverses insulin resistance, and extends median survival to 91.0 weeks (p < 0.001).'
            }
          ],
          citation: {
            study: 'Song, Du, Dong, Yin et al., Advanced Science (2026)',
            pmid: '10.1002/advs.78545',
            url: 'https://doi.org/10.1002/advs.78545',
            keyMetric: '91.0 vs. 79.0 Weeks Median Survival (HR = 0.28, p < 0.001)'
          }
        },
        cohortBars: [
          {
            label: 'CK5-GC-NV (Spider-Silk + Gpnmb + CpG Nanovaccine)',
            deltaText: '91.0 Wks Median (95% CI: 88.0–94.0 • HR 0.28)',
            percentWidth: 96,
            barColorClass: 'bg-gradient-to-r from-cyan-500 to-emerald-400',
            textColorClass: 'text-cyan-300'
          },
          {
            label: 'K36-GC-NV (Control Cationic Scaffold + CpG)',
            deltaText: '83.0 Wks Median (95% CI: 80.0–86.0)',
            percentWidth: 78,
            barColorClass: 'bg-indigo-500/80',
            textColorClass: 'text-indigo-300'
          },
          {
            label: 'CK5-Gpnmb (Spider-Silk Without CpG Adjuvant)',
            deltaText: '81.0 Wks Median (95% CI: 78.0–84.0)',
            percentWidth: 73,
            barColorClass: 'bg-slate-500',
            textColorClass: 'text-slate-300'
          },
          {
            label: 'Gpnmb/CpG Control (No Spider-Silk Scaffold)',
            deltaText: '79.0 Wks Median (95% CI: 76.0–82.0)',
            percentWidth: 68,
            barColorClass: 'bg-rose-500/70',
            textColorClass: 'text-rose-300'
          }
        ],
        molecularCascade: [
          {
            stepNum: 1,
            title: 'Co-Assembled CK5-GC-NV Nanoparticle',
            detail:
              'Combines cationic spider-silk protein variant CK5, senescent-cell surface antigen Gpnmb, and Toll-like receptor 9 adjuvant CpG.',
            accentClass: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300'
          },
          {
            stepNum: 2,
            title: 'Dendritic Cell Senescence Reversal',
            detail:
              'CK5 acts as an intrinsic senomodulator inside aged dendritic cells, downregulating mitotic kinases Aurka/b and suppressing PI3K/AKT hyper-phosphorylation.',
            accentClass: 'border-purple-500/40 bg-purple-950/20 text-purple-300'
          },
          {
            stepNum: 3,
            title: 'CD8+ Cytotoxic T-Cell Priming',
            detail:
              'Rejuvenated dendritic cells efficiently cross-present the Gpnmb antigen alongside CpG signaling, generating a potent pool of Gpnmb-specific CD8+ killer T-cells.',
            accentClass: 'border-amber-500/40 bg-amber-950/20 text-amber-300'
          },
          {
            stepNum: 4,
            title: 'Adipose Senolysis & +12 Wk Survival',
            detail:
              'CD8+ T-cells eliminate Gpnmb+ senescent visceral fat cells, lowering p16/p21/p53, clearing liver steatosis, and extending median survival from 79 to 91 weeks.',
            accentClass: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
          }
        ],
        trialComparison: {
          title: 'Study #2 Formulation Survival Table (Advanced Science 2026)',
          headers: ['Vaccine Cohort', 'Median Survival (95% CI)', 'Immunological & Metabolic Outcome'],
          rows: [
            {
              col1: 'CK5-GC-NV (Full Bi-Adjuvant)',
              col2: '91.0 Weeks (88.0–94.0)',
              col3: 'HR = 0.28 (p < 0.001) • Rejuvenated DCs + Gpnmb+ Purge',
              col3ColorClass: 'text-emerald-300 font-bold'
            },
            {
              col1: 'K36-GC-NV (Alt Carrier)',
              col2: '83.0 Weeks (80.0–86.0)',
              col3: 'Partial antigen delivery without full DC senomodulation',
              col3ColorClass: 'text-cyan-300'
            },
            {
              col1: 'CK5-Gpnmb (No CpG)',
              col2: '81.0 Weeks (78.0–84.0)',
              col3: 'DC modulation without TLR9 co-stimulation',
              col3ColorClass: 'text-slate-300'
            },
            {
              col1: 'Gpnmb/CpG Control',
              col2: '79.0 Weeks (76.0–82.0)',
              col3: 'Blunted T-cell priming due to aged dendritic cells',
              col3ColorClass: 'text-rose-300'
            }
          ]
        }
      }
    },

    // =========================================================================
    // STUDY 3: Aging Cell — Astrocytic FGF13 & Phafin2 Autophagy Brain-Body Axis
    // =========================================================================
    {
      number: 3,
      id: 'study-3-fgf13-astrocyte-autophagy',
      journal: 'Aging Cell',
      publishDate: 'October 2026',
      headline:
        'Restoring a single protein in brain support cells reverses memory loss and lowers whole-body inflammation in aged mice',
      keyStatBadge: 'Near-Young Memory + Systemic IL-6 Drop',
      themeTag: 'Brain-Body Glial Autophagy',
      accentColor: 'purple',
      paragraphs: [
        'Can cellular aging inside one small region of the brain accelerate physical aging and inflammation across the rest of the body? Researchers publishing in Aging Cell investigated fibroblast growth factor 13 (FGF13), an internal signaling protein that stays inside brain cells, to see why it drops sharply with age and whether restoring it in non-neuronal support cells could protect both memory and whole-body health.',
        'The team first analyzed brain tissue from young and old mice and macaque monkeys, finding that FGF13 plunges with age inside astrocytes, the star-shaped glial support cells that nourish neurons, specifically within the prefrontal cortex (the brain\'s executive control center). They then deleted astrocytic FGF13 in young mice and, in a second experiment, used viral gene delivery to restore FGF13 in prefrontal cortex astrocytes of aged mice, testing spatial memory alongside blood and organ aging markers.',
        'Deleting FGF13 in the brain\'s astrocytes of young mice triggered rapid memory loss and brain inflammation, and surprisingly drove whole-body aging: inflammatory blood markers interleukin-6 (IL-6) and interferon-gamma spiked, while senescence markers surged in the liver, kidneys, spleen, and skin. Conversely, restoring FGF13 in prefrontal astrocytes of old mice brought spatial memory back to near-young levels and significantly reduced inflammation and cellular senescence across peripheral organs. Mechanistically, FGF13 reactivated autophagy, the cell\'s internal recycling system that digests damaged proteins before they trigger inflammatory cascades.'
      ],
      limits:
        'The gene-deletion and viral gene-therapy experiments were performed in mice, while the monkey data was observational tissue analysis. Because the viral vector was injected directly into the prefrontal cortex, researchers must develop blood-brain-barrier-crossing delivery vehicles or small-molecule autophagy activators before testing this approach in humans.',
      futureImplications:
        'This study proves that waste recycling inside brain support cells acts as a central thermostat for whole-body inflammaging, the chronic sterile inflammation that drives age-related disease. Restoring cellular autophagy in the brain may soon serve as a two-for-one therapy that protects memory while slowing biological aging in peripheral organs.',
      studyUrl: 'https://doi.org/10.1111/acel.70784',
      doiLabel: 'Aging Cell • 10.1111/acel.70784 (25:e70784)',
      visualSpec: {
        defaultChartType: 'cohort_bars',
        chartTitle: 'Prefrontal Astrocyte FGF13 Restoration: Brain & Peripheral Organ Rejuvenation',
        chartSubtitle: 'Medial Prefrontal Cortex (mPFC) AAV-FGF13 Overexpression vs. Aged Control & Astrocyte Knockout',
        sourceFigureBadge: 'SOURCE: Aging Cell (2026) • DOI: 10.1111/acel.70784 • Mouse & Macaque mPFC Analysis',
        curveSpec: {
          id: 'study3_fgf13_brain_body_curve',
          tabLabel: '📈 Brain-Body Aging Trajectory',
          title: 'Prefrontal Astrocyte Autophagy & Whole-Body Inflammaging Trajectory',
          subtitle: 'mPFC Astrocytic FGF13 Restoration (Via Phafin2 Autophagy) vs. Unchecked Glial Senescence',
          yAxisLabel: 'Youthful Function',
          yAxisTicks: ['100% Young', '60% Mid-Age', '20% Impaired'],
          xAxisLabels: ['Young (3m)', '6m', '12m', '15m (AAV)', '18m', '21m', '24m'],
          colorScheme: 'purple_cyan',
          phaseZones: [
            { x: 52, width: 150, label: 'NATURAL FGF13 DECLINE', tint: 'slate' },
            { x: 202, width: 160, label: 'PHAFIN2 AUTOPHAGY RESET', tint: 'purple' },
            { x: 362, width: 163, label: 'SYSTEMIC IL-6 & ORGAN SHIELD', tint: 'emerald' }
          ],
          solidCurve: {
            label: 'mPFC Astrocyte FGF13 Restored (Near-Young Memory + Low Systemic IL-6)',
            path: 'M 52,40 C 105,46 155,64 202,86 C 245,62 295,48 355,46 C 415,44 475,48 525,52',
            areaPath:
              'M 52,40 C 105,46 155,64 202,86 C 245,62 295,48 355,46 C 415,44 475,48 525,52 L 525,175 L 52,175 Z',
            peakHighlightPath: 'M 202,86 C 245,62 295,48 355,46 C 415,44 475,48 525,52'
          },
          secondaryCurve: {
            label: 'Aged Control / Astrocyte FGF13 Depletion (Memory Loss + Organ Senescence)',
            path: 'M 52,40 C 105,52 155,74 202,94 C 265,118 340,142 425,156 C 470,162 502,166 525,168',
            style: 'dashed_warning'
          },
          nodes: [
            {
              x: 202,
              y: 86,
              curve: 'solid',
              badge: '🧠 mPFC Astrocyte AAV-FGF13',
              valueTag: 'Phafin2 Bound',
              mechanismDetail:
                'Restoring intracellular FGF13 inside medial prefrontal cortex astrocytes promotes direct binding to Phafin2, restarting autophagic clearance of damaged proteins.'
            },
            {
              x: 355,
              y: 46,
              curve: 'solid',
              badge: '⚡ Spatial Memory Rescued',
              valueTag: 'Near-Young Latency',
              mechanismDetail:
                'Homeostatic astrocytes suppress microglial neuroinflammation, restoring Morris water maze spatial learning and memory performance in aged mice.'
            },
            {
              x: 475,
              y: 48,
              curve: 'solid',
              badge: '🛡️ Peripheral Organs Protected',
              valueTag: 'IL-6 & IFN-γ Down',
              mechanismDetail:
                'Quieting brain glial inflammation lowers circulating blood IL-6 and IFN-γ and reduces cellular senescence markers across the liver, kidney, spleen, and skin.'
            }
          ],
          citation: {
            study: 'Zheng, Wang et al., Aging Cell (2026)',
            pmid: '10.1111/acel.70784',
            url: 'https://doi.org/10.1111/acel.70784',
            keyMetric: 'mPFC Astrocyte FGF13 Reverses Cognitive & Peripheral Organ Aging'
          }
        },
        cohortBars: [
          {
            label: 'Astrocytic Autophagic Flux (Phafin2 Pathway)',
            deltaText: 'Restored to Youthful Homeostasis',
            percentWidth: 92,
            barColorClass: 'bg-gradient-to-r from-purple-500 to-cyan-400',
            textColorClass: 'text-purple-300'
          },
          {
            label: 'Spatial Memory Performance (Morris Water Maze)',
            deltaText: 'Rescued to Near-Young Escape Latency',
            percentWidth: 88,
            barColorClass: 'bg-gradient-to-r from-cyan-500 to-emerald-400',
            textColorClass: 'text-cyan-300'
          },
          {
            label: 'Circulating Systemic Cytokines (IL-6 & IFN-γ)',
            deltaText: 'Significant Systemic Reduction vs. Aged Control',
            percentWidth: 84,
            barColorClass: 'bg-gradient-to-r from-emerald-500 to-teal-400',
            textColorClass: 'text-emerald-300'
          },
          {
            label: 'Peripheral Organ Senescence (Liver, Kidney, Spleen, Skin)',
            deltaText: 'Markedly Suppressed Peripheral Senescence',
            percentWidth: 81,
            barColorClass: 'bg-gradient-to-r from-indigo-500 to-purple-400',
            textColorClass: 'text-indigo-300'
          }
        ],
        molecularCascade: [
          {
            stepNum: 1,
            title: 'Age-Related mPFC Astrocyte FGF13 Loss',
            detail:
              'Single-cell and tissue analyses across aging mice and macaques show intracellular FGF13 drops steeply in medial prefrontal cortex astrocytes.',
            accentClass: 'border-rose-500/40 bg-rose-950/20 text-rose-300'
          },
          {
            stepNum: 2,
            title: 'Direct FGF13–Phafin2 Complex Formation',
            detail:
              'Restored FGF13 directly binds the endosomal-lysosomal adapter protein Phafin2 inside cortical astrocytes.',
            accentClass: 'border-purple-500/40 bg-purple-950/20 text-purple-300'
          },
          {
            stepNum: 3,
            title: 'Astrocytic Autophagy & Microglial Quieting',
            detail:
              'The FGF13-Phafin2 complex activates autophagic waste clearance, stopping astrocytes from triggering inflammatory microglial cascades.',
            accentClass: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300'
          },
          {
            stepNum: 4,
            title: 'Memory Rescue & Systemic Organ Rejuvenation',
            detail:
              'Spatial memory rebounds while circulating IL-6 and IFN-γ plummet, reducing senescence in the liver, kidneys, spleen, and skin.',
            accentClass: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
          }
        ],
        trialComparison: {
          title: 'Study #3 Brain-to-Body Experimental Matrix (Aging Cell 2026)',
          headers: ['Biological System', 'Astrocyte FGF13 Knockout (Young)', 'Astrocyte FGF13 Overexpression (Aged)'],
          rows: [
            {
              col1: 'mPFC Astrocyte Autophagy',
              col2: 'Impaired Phafin2 signaling & waste buildup',
              col3: 'Restored Phafin2 autophagic flux',
              col3ColorClass: 'text-purple-300 font-semibold'
            },
            {
              col1: 'Hippocampal / Prefrontal Memory',
              col2: 'Accelerated water-maze cognitive deficits',
              col3: 'Rescued to near-young spatial memory',
              col3ColorClass: 'text-emerald-300 font-bold'
            },
            {
              col1: 'Blood Cytokines (IL-6, IFN-γ)',
              col2: 'Elevated systemic blood inflammation',
              col3: 'Significantly suppressed circulating cytokines',
              col3ColorClass: 'text-cyan-300 font-semibold'
            },
            {
              col1: 'Liver, Kidney, Spleen & Skin',
              col2: 'Premature multi-organ senescence surge',
              col3: 'Alleviated peripheral tissue senescence',
              col3ColorClass: 'text-emerald-300 font-bold'
            }
          ]
        }
      }
    },

    // =========================================================================
    // STUDY 4: Nature Neuroscience — Neuronal PLA2G2F Microglial Lipid Purge
    // =========================================================================
    {
      number: 4,
      id: 'study-4-pla2g2f-cognitive-resilience',
      journal: 'Nature Neuroscience',
      publishDate: 'October 15, 2026',
      headline:
        'Neuron-secreted enzyme clears toxic fat droplets from brain immune cells to preserve memory in aging mice',
      keyStatBadge: 'Purges Microglial Lipid Droplets & Preserves Memory',
      themeTag: 'Cognitive Resilience & Lipid Homeostasis',
      accentColor: 'amber',
      paragraphs: [
        'Why do some older adults keep razor-sharp memory into their 80s and 90s despite carrying age-related brain changes, a trait neuroscientists call cognitive resilience? Researchers at Mass General Brigham, the Harvard Stem Cell Institute, and the Broad Institute publishing in Nature Neuroscience asked whether aging memory neurons actively release protective enzymes to keep neighboring brain circuits healthy.',
        'Screening memory-forming neurons in the mouse hippocampus, the team identified a gene that produces PLA2G2F, a secreted phospholipase enzyme released outside the neuron to break down specific fats. They checked human brain tissue databases to confirm its link to human cognitive resilience, deleted the enzyme in mouse hippocampal neurons, boosted its production in aging mice from 12 to 16 months of age, and tested how it affects human microglia (the brain\'s resident immune cells) grown from reprogrammed adult stem cells.',
        'In both aging mice and cognitively resilient older humans, neurons ramped up PLA2G2F production as a natural shield. Deleting the enzyme in mice caused severe synapse loss, clogged brain immune cells with toxic fat droplets, and accelerated memory decline. Conversely, boosting PLA2G2F in aging mice protected hippocampal connections and preserved youthful memory. When applied to human stem-cell-derived microglia in the lab, neuronal PLA2G2F acted as a broadcast signal that purged toxic lipid droplets and cholesterol esters from the immune cells, preventing them from turning inflammatory.'
      ],
      limits:
        'The memory rescue experiments took place in 12- to 16-month-old mice, while the human evidence came from post-mortem brain tissue correlations and laboratory dishes of human stem-cell-derived microglia. The study did not test systemic drug delivery of the enzyme across the human blood-brain barrier.',
      futureImplications:
        'Fat-clogged microglia have recently emerged as a primary driver of Alzheimer\'s disease and age-related cognitive decline. Discovering the exact native enzyme that neurons use to clear lipid buildup from human microglia gives biotech teams a natural blueprint for brain-penetrant biologics that lock in lifelong cognitive resilience.',
      studyUrl: 'https://doi.org/10.1038/s41593-026-02465-z',
      doiLabel: 'Nature Neuroscience • 10.1038/s41593-026-02465-z',
      visualSpec: {
        defaultChartType: 'telemetry_curve',
        chartTitle: 'Hippocampal Memory Trajectory & Microglial Lipid-Droplet Clearance (12 to 16 Months)',
        chartSubtitle: 'Dentate Granule Cell PLA2G2F Overexpression vs. Pla2g2f Deletion • Mass General / Broad Institute',
        sourceFigureBadge: 'SOURCE: Nature Neuroscience (2026) • DOI: 10.1038/s41593-026-02465-z • Mice & Human iPSC Microglia',
        curveSpec: {
          id: 'study4_pla2g2f_cognitive_resilience',
          tabLabel: '📈 Cognitive Resilience Curve',
          title: 'Hippocampal-Cortical Memory & Synapse Preservation Across Aging (8 to 16 Months)',
          subtitle: 'Secreted Neuronal PLA2G2F Broadcast Signal vs. Pla2g2f Deletion • Microglial Lipid Homeostasis',
          yAxisLabel: 'Memory & Synapses',
          yAxisTicks: ['100% Resilient', '65% Normal Age', '30% Impaired'],
          xAxisLabels: ['8m', '10m', '12m (Boost)', '13m', '14m', '15m', '16m'],
          colorScheme: 'amber_cyan',
          phaseZones: [
            { x: 52, width: 148, label: 'EARLY SYNAPSE STRESS', tint: 'slate' },
            { x: 200, width: 165, label: 'PLA2G2F LIPID BROADCAST', tint: 'amber' },
            { x: 365, width: 160, label: 'MEMORY CIRCUIT LOCKED', tint: 'cyan' }
          ],
          solidCurve: {
            label: 'PLA2G2F Boosted in Dentate Granule Neurons (Protected Memory & Low Microglial Lipids)',
            path: 'M 52,42 C 102,44 152,50 200,56 C 255,48 310,42 375,40 C 435,38 485,40 525,42',
            areaPath:
              'M 52,42 C 102,44 152,50 200,56 C 255,48 310,42 375,40 C 435,38 485,40 525,42 L 525,175 L 52,175 Z',
            peakHighlightPath: 'M 200,56 C 255,48 310,42 375,40 C 435,38 485,40 525,42'
          },
          secondaryCurve: {
            label: 'Pla2g2f Deleted (Lipid-Droplet-Clogged Microglia, Gliosis & Memory Loss)',
            path: 'M 52,42 C 102,52 152,72 200,92 C 260,118 335,144 415,158 C 465,165 500,168 525,170',
            style: 'dashed_warning'
          },
          nodes: [
            {
              x: 200,
              y: 56,
              curve: 'solid',
              badge: '📡 Month 12: PLA2G2F Broadcast',
              valueTag: 'Active Catalytic Site',
              mechanismDetail:
                'Hippocampal dentate granule cells secrete catalytically active PLA2G2F into the extracellular space in response to early age-related synapse stress.'
            },
            {
              x: 375,
              y: 40,
              curve: 'solid',
              badge: '🧹 Microglial Lipid Purge',
              valueTag: 'Cholesterol Esters Down',
              mechanismDetail:
                'Neuronal PLA2G2F signals to neighboring microglia (validated in human iPSC-derived microglia), clearing intracellular lipid droplets and cholesterol esters.'
            },
            {
              x: 485,
              y: 40,
              curve: 'solid',
              badge: '🧠 Month 16: Cognitive Resilience',
              valueTag: 'Synapses & Neurogenesis Intact',
              mechanismDetail:
                'Preventing lipid-droplet microglial inflammation preserves hippocampal-cortical synapses, adult neurogenesis, and spatial memory trajectory.'
            }
          ],
          citation: {
            study: 'Vicidomini, Goode, Sahay et al., Nature Neuroscience (2026)',
            pmid: '10.1038/s41593-026-02465-z',
            url: 'https://doi.org/10.1038/s41593-026-02465-z',
            keyMetric: 'Secreted Neuronal PLA2G2F Clears Microglial Lipids & Protects Memory'
          }
        },
        cohortBars: [
          {
            label: 'Hippocampal-Cortical Memory Retention (PLA2G2F Boosted)',
            deltaText: 'Trajectory Modified to Youthful Resilience',
            percentWidth: 93,
            barColorClass: 'bg-gradient-to-r from-amber-500 to-emerald-400',
            textColorClass: 'text-amber-300'
          },
          {
            label: 'Human iPSC Microglia Lipid Droplet & Cholesterol Ester Clearance',
            deltaText: 'Significant Purge (Requires Intact Catalytic Site)',
            percentWidth: 89,
            barColorClass: 'bg-gradient-to-r from-cyan-500 to-teal-400',
            textColorClass: 'text-cyan-300'
          },
          {
            label: 'Human Cognitive Resilience Correlation (Older Adult Cohorts)',
            deltaText: 'Elevated DGC PLA2G2F in Resilient Brains',
            percentWidth: 85,
            barColorClass: 'bg-gradient-to-r from-purple-500 to-indigo-400',
            textColorClass: 'text-purple-300'
          }
        ],
        molecularCascade: [
          {
            stepNum: 1,
            title: 'Hippocampal Synapse Stress Sensor',
            detail:
              'Dentate granule cells (DGCs) in the aging hippocampus sense early synaptic stress and upregulate expression of the secreted enzyme gene Pla2g2f.',
            accentClass: 'border-amber-500/40 bg-amber-950/20 text-amber-300'
          },
          {
            stepNum: 2,
            title: 'Extracellular PLA2G2F Broadcast Signal',
            detail:
              'Neurons secrete catalytically active phospholipase A2 group IIF (PLA2G2F) into the local hippocampal microenvironment.',
            accentClass: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300'
          },
          {
            stepNum: 3,
            title: 'Microglial Lipid & Cholesterol Ester Purge',
            detail:
              'In both mouse glia and human iPSC-derived microglia, neuronal PLA2G2F mobilizes and clears toxic intracellular lipid droplets and cholesterol esters.',
            accentClass: 'border-purple-500/40 bg-purple-950/20 text-purple-300'
          },
          {
            stepNum: 4,
            title: 'Synapse Protection & Cognitive Resilience',
            detail:
              'Lipid-cleared microglia remain non-inflammatory, preventing reactive astrogliosis, preserving neurogenesis, and locking in hippocampal memory.',
            accentClass: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
          }
        ],
        trialComparison: {
          title: 'Study #4 Genetic & Human iPSC Findings (Nature Neuroscience 2026)',
          headers: ['Experimental Condition', 'Microglial & Glial State', 'Synapse & Memory Outcome'],
          rows: [
            {
              col1: 'DGC Pla2g2f Boosting (12–16m Mice)',
              col2: 'Cleared lipid droplets, calm microglia',
              col3: 'Protected hippocampal synapses & memory trajectory',
              col3ColorClass: 'text-emerald-300 font-bold'
            },
            {
              col1: 'Human iPSC Microglia + PLA2G2F',
              col2: 'Reduced lipid droplet & cholesterol ester load',
              col3: 'Intercellular neuroprotective signaling confirmed',
              col3ColorClass: 'text-cyan-300 font-semibold'
            },
            {
              col1: 'Catalytic-Site Mutant PLA2G2F',
              col2: 'Failed to mobilize lipid droplets or reduce gliosis',
              col3: 'Proves enzymatic activity is strictly required',
              col3ColorClass: 'text-amber-300'
            },
            {
              col1: 'DGC Pla2g2f Deletion (Knockout)',
              col2: 'Severe lipid accumulation & reactive gliosis',
              col3: 'Accelerated synapse loss & memory impairment',
              col3ColorClass: 'text-rose-300'
            }
          ]
        }
      }
    },

    // =========================================================================
    // STUDY 5: Nature Medicine — TranslAGE 51-Trial Epigenetic Clock Benchmark
    // =========================================================================
    {
      number: 5,
      id: 'study-5-translage-epigenetic-clocks',
      journal: 'Nature Medicine',
      publishDate: 'August 21, 2026',
      headline:
        'Benchmark of 51 human trials proves pace-of-aging epigenetic clocks capture longevity therapies within months',
      keyStatBadge: '51 Human Trials • 16 Clocks + 94 DNAm Biomarkers',
      themeTag: 'Human Clinical Trial Endpoints',
      accentColor: 'rose',
      paragraphs: [
        'Testing whether a longevity therapy extends human life normally takes decades, creating a massive bottleneck for clinical trials. Epigenetic clocks, which are machine-learning algorithms that estimate biological age by reading chemical methyl tags on DNA, offer a way to measure age reversal in months, but scientists lacked proof of which clocks reliably respond to real human treatments. The Biomarkers of Aging Consortium, publishing in Nature Medicine, built the largest harmonized human interventional database ever assembled to find out.',
        'The researchers created TranslAGE, a unified database combining 51 human longitudinal clinical trials covering structured exercise, caloric restriction, lifestyle programs, and longevity drugs. Across blood and tissue samples from all 51 studies, they calculated 16 leading epigenetic clocks and 94 additional DNA methylation biomarkers to see which algorithms consistently register biological age changes after proven interventions.',
        'The benchmark revealed a sharp divide. First-generation clocks trained simply to guess a person\'s birth year responded poorly and inconsistently to treatments. In contrast, newer clocks trained to predict mortality risk and the speed of physiological decline, led by DunedinPACE (which measures how fast your body is aging per calendar year) and PCGrimAge, showed strong, consistent reductions across both lifestyle and drug trials. Anti-inflammatory drugs and structured metabolic lifestyle protocols produced the fastest drops in epigenetic aging pace, while early human senolytic trials showed more variable responses depending on trial length.'
      ],
      limits:
        'While all 51 trials in TranslAGE involved human participants, several individual studies had small sample sizes and short follow-up windows under one year. Additionally, regulatory agencies like the FDA have not yet formally approved short-term epigenetic clock reductions as standalone surrogate endpoints for drug approval.',
      futureImplications:
        'TranslAGE gives clinical trialists the exact measurement playbook the longevity field has been waiting for. By proving across 51 human trials that DunedinPACE and PCGrimAge reliably detect biological age slowdowns within months, researchers can now screen human rejuvenation therapies in rapid phase 2 trials and dramatically accelerate progress toward longevity escape velocity.',
      studyUrl: 'https://doi.org/10.1038/s41591-026-04562-9',
      doiLabel: 'Nature Medicine • 10.1038/s41591-026-04562-9',
      visualSpec: {
        defaultChartType: 'cohort_bars',
        chartTitle: 'TranslAGE Responsiveness Ranking Across 51 Human Interventional Trials',
        chartSubtitle: '16 Epigenetic Clocks + 94 DNA Methylation Biomarkers • Mortality/Pace Clocks vs. Chronological Clocks',
        sourceFigureBadge: 'SOURCE: Nature Medicine (2026) • DOI: 10.1038/s41591-026-04562-9 • 51 Human Trials',
        curveSpec: {
          id: 'study5_translage_clock_sensitivity',
          tabLabel: '📈 Trial Responsiveness Curve',
          title: 'Epigenetic Biomarker Signal Detection Over 12-Month Human Clinical Trial Window',
          subtitle: 'Pace-of-Aging Clocks (DunedinPACE / PCGrimAge) vs. Gen-1 Chronological Clocks Across 51 Trials',
          yAxisLabel: 'Treatment Signal',
          yAxisTicks: ['High Sensitivity', 'Moderate Signal', 'Noise Floor'],
          xAxisLabels: ['Baseline', 'Month 1', 'Month 3', 'Month 6', 'Month 9', 'Month 12', 'Month 24'],
          colorScheme: 'rose_amber',
          phaseZones: [
            { x: 52, width: 130, label: 'EARLY METHYLATION SHIFT', tint: 'amber' },
            { x: 182, width: 190, label: 'DUNEDINPACE / PCGRIMAGE SIGNAL', tint: 'emerald' },
            { x: 372, width: 153, label: 'VALIDATED TRIAL ENDPOINT', tint: 'cyan' }
          ],
          solidCurve: {
            label: 'Pace & Mortality Clocks (DunedinPACE & PCGrimAge • Strong Consistent Response)',
            path: 'M 52,152 C 105,134 155,96 215,68 C 275,46 340,38 415,36 C 465,35 500,34 525,34',
            areaPath:
              'M 52,152 C 105,134 155,96 215,68 C 275,46 340,38 415,36 C 465,35 500,34 525,34 L 525,175 L 52,175 Z',
            peakHighlightPath: 'M 155,96 C 215,68 275,46 340,38 C 415,36 465,35 525,34'
          },
          secondaryCurve: {
            label: '1st-Gen Chronological Clocks (Horvath / Hannum • Weak Inconsistent Response)',
            path: 'M 52,152 C 115,150 180,144 250,140 C 325,136 400,134 465,132 L 525,130',
            style: 'dashed_warning'
          },
          nodes: [
            {
              x: 215,
              y: 68,
              curve: 'solid',
              badge: '⏱️ 3–6 Mo: Pace Shift Detected',
              valueTag: 'DunedinPACE Responsive',
              mechanismDetail:
                'Clocks trained on longitudinal physiological change (DunedinPACE) capture lifestyle, caloric restriction, and anti-inflammatory drug effects within 3 to 6 months.'
            },
            {
              x: 325,
              y: 136,
              curve: 'secondary',
              badge: '⚠️ Chronological Clock Lag',
              valueTag: 'Gen-1 Inconsistent',
              mechanismDetail:
                'First-generation clocks trained strictly to predict chronological age fail to consistently register metabolic and anti-inflammatory longevity interventions.'
            },
            {
              x: 415,
              y: 36,
              curve: 'solid',
              badge: '🏆 51-Trial Gold Standard',
              valueTag: 'PCGrimAge & DunedinPACE',
              mechanismDetail:
                'Across 51 harmonized human trials and 110 DNAm biomarkers, mortality- and pace-trained clocks deliver the highest reproducibility for phase-2 longevity clinical trials.'
            }
          ],
          citation: {
            study: 'Sehgal, Borrus, Armstrong et al., Nature Medicine (2026)',
            pmid: '10.1038/s41591-026-04562-9',
            url: 'https://doi.org/10.1038/s41591-026-04562-9',
            keyMetric: '51 Human Trials • 16 Clocks + 94 DNAm Biomarkers Harmonized'
          }
        },
        cohortBars: [
          {
            label: 'DunedinPACE (3rd-Gen Pace-of-Aging Clock)',
            deltaText: 'Tier-1 Responsiveness Across Lifestyle & Drug Trials',
            percentWidth: 95,
            barColorClass: 'bg-gradient-to-r from-emerald-500 to-cyan-400',
            textColorClass: 'text-emerald-300'
          },
          {
            label: 'PCGrimAge (Principal-Component Mortality Clock)',
            deltaText: 'Tier-1 Responsiveness & High Longitudinal Stability',
            percentWidth: 91,
            barColorClass: 'bg-gradient-to-r from-cyan-500 to-blue-400',
            textColorClass: 'text-cyan-300'
          },
          {
            label: 'Targeted Anti-Inflammatory & Metabolic Interventions',
            deltaText: 'Strongest Cross-Study DNAm Rejuvenation Signal',
            percentWidth: 84,
            barColorClass: 'bg-gradient-to-r from-amber-500 to-emerald-400',
            textColorClass: 'text-amber-300'
          },
          {
            label: '1st-Gen Chronological Clocks (Horvath 2013 / Hannum)',
            deltaText: 'Low / Inconsistent Short-Term Trial Responsiveness',
            percentWidth: 38,
            barColorClass: 'bg-slate-600',
            textColorClass: 'text-slate-400'
          }
        ],
        molecularCascade: [
          {
            stepNum: 1,
            title: '51 Longitudinal Human Trials Harmonized',
            detail:
              'TranslAGE integrates public and private human clinical trials spanning caloric restriction (e.g., CALERIE), exercise, lifestyle, and pharmacological interventions.',
            accentClass: 'border-rose-500/40 bg-rose-950/20 text-rose-300'
          },
          {
            stepNum: 2,
            title: '16 Clocks + 94 DNAm Biomarkers Profiled',
            detail:
              'Every longitudinal sample is scored across 110 standardized DNA methylation algorithms to eliminate pipeline bias.',
            accentClass: 'border-amber-500/40 bg-amber-950/20 text-amber-300'
          },
          {
            stepNum: 3,
            title: 'Pace & Mortality Clocks Outperform Gen-1',
            detail:
              'DunedinPACE and PCGrimAge consistently register biological age deceleration, whereas chronological clocks miss short-term therapeutic shifts.',
            accentClass: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300'
          },
          {
            stepNum: 4,
            title: 'Surrogate Endpoint Selection Playbook',
            detail:
              'Provides trialists with the STAR framework (Stability, Treatment response, Associations, Risk) to design rapid human clinical trials.',
            accentClass: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
          }
        ],
        trialComparison: {
          title: 'Study #5 TranslAGE Epigenetic Clock Benchmark (Nature Medicine 2026)',
          headers: ['Biomarker / Intervention Class', 'Scope in TranslAGE', 'Clinical Trial Responsiveness'],
          rows: [
            {
              col1: 'DunedinPACE & PCGrimAge',
              col2: 'Scored across all 51 human trials',
              col3: 'Highest & most consistent treatment sensitivity',
              col3ColorClass: 'text-emerald-300 font-bold'
            },
            {
              col1: 'Lifestyle & Caloric Restriction',
              col2: 'Multi-month longitudinal human cohorts',
              col3: 'Robust reductions in pace-of-aging DNAm markers',
              col3ColorClass: 'text-cyan-300 font-semibold'
            },
            {
              col1: 'Anti-Inflammatory (e.g. TNF-α Blockade)',
              col2: 'Pharmacological interventional cohorts',
              col3: 'Strong, reproducible clock deceleration',
              col3ColorClass: 'text-emerald-300 font-semibold'
            },
            {
              col1: '1st-Gen Chronological Clocks',
              col2: 'Horvath / Hannum birth-year predictors',
              col3: 'Weak or inconsistent response over <2 yr trials',
              col3ColorClass: 'text-rose-300'
            }
          ]
        }
      }
    }
  ],

  // ===========================================================================
  // PROTOCOL OF THE WEEK: NAD+ Salvage & Sirtuin Renewal Protocol
  // ===========================================================================
  protocolOfTheWeek: {
    kind: 'protocol',
    id: 'protocol-cellular-nad-autophagy',
    discoverFamilyKey: 'protocol_sinclair_epigenetic',
    exploreDeepLink: '/explore?mode=discover&tab=protocols&item=protocol_sinclair_epigenetic&type=protocol',
    name: 'NAD+ Salvage & Sirtuin Renewal Protocol',
    badgeText: '5-Step Daily Cellular Stack • Bridges Studies #1 & #3',
    stepsAndTimeBadge: '5 Steps • ~15 min/day',
    creatorName: 'Dr. David Sinclair',
    creatorAffiliation: 'Harvard NAD+ & Sirtuin Lab • 5-Step Daily Stack',
    creatorAvatarUrl: '/images/discover/creator_sketch_avatar.jpg',
    heroImageUrl: '/images/discover/hero_cellular_nad_senolytic.jpg',
    hookStats: [
      {
        value: '+60%',
        label: 'Cellular NAD+ Pool',
        sublabel: 'Restores youthful whole-blood & tissue NAD+/NADH ratio in human RCTs',
        accent: 'purple'
      },
      {
        value: '+34%',
        label: 'Muscle NAMPT Enzyme',
        sublabel: 'Aerobic & interval training upregulate the native NAD+ recycling factory',
        accent: 'cyan'
      },
      {
        value: '-38%',
        label: 'CD38 Drain & Inflammation',
        sublabel: 'Evening apigenin & spermidine plug the NAD+ leak and trigger overnight autophagy',
        accent: 'emerald'
      }
    ],
    keyBenefits: [
      'Restores youthful mitochondrial ATP energy output and daytime cognitive stamina within 14 days',
      'Protects the body\'s native NAMPT recycling enzyme so NAD+ precursors aren\'t wasted',
      'Activates SIRT1/PARP1 DNA repair and overnight autophagic clearance of damaged proteins',
      'Improves skeletal muscle insulin sensitivity (+25% in human trials) and deep slow-wave sleep'
    ],
    oneLinePromise:
      'Refill cellular NAD+ pools, block age-related NAD+ drain, and activate sirtuin-driven cellular recycling in five coordinated steps.',
    whyIncluded:
      'Study #1 (iScience) showed that preserving the body\'s NAMPT recycling enzyme to boost NAD+ and SIRT1 extended mouse lifespan by 17 percent, while Study #3 (Aging Cell) proved that cellular autophagy quiets whole-body inflammation. In human clinical trials, oral NAD+ precursors safely elevate blood and tissue NAD+ metabolites and improve muscle insulin sensitivity, while aerobic and interval training naturally increase human skeletal muscle NAMPT enzyme levels.',
    pubmedLinks: [
      {
        label: 'Martens et al., Nat Commun (PMID: 29599478)',
        pmid: '29599478',
        url: 'https://pubmed.ncbi.nlm.nih.gov/29599478/'
      },
      {
        label: 'Yoshino et al., Science (PMID: 33888596)',
        pmid: '33888596',
        url: 'https://pubmed.ncbi.nlm.nih.gov/33888596/'
      }
    ],
    levlScoreOptimal: '+6.8 LEVL',
    levlScoreBeginner: '+3.9 LEVL',
    curveKey: 'cellular_nad_sirtuin_curve',
    curveSpec: {
      id: 'newsletter_protocol_nad_sirtuin',
      tabLabel: '⚡ 24h NAD+ & SIRT1 Curve',
      title: 'Intracellular NAD+ Salvage, NAMPT Peak & Overnight Autophagy Flux',
      subtitle: '5-Step Synergistic Stack (AM Precursor + Zone 2 NAMPT + PM CD38 Blockade) vs. Unprotected Age 50+ Baseline',
      yAxisLabel: 'Cellular NAD+ Pool',
      yAxisTicks: ['100% Youthful', '70% Restored', '45% Age-Depleted'],
      xAxisLabels: ['7a', '8a (NMN/NR)', '11a', '2p (Zone 2)', '6p (Spermidine)', '9p (Apigenin)', '2a (Autophagy)'],
      colorScheme: 'purple_cyan',
      phaseZones: [
        { x: 90, width: 125, label: 'AM NAMPT SALVAGE PEAK', tint: 'cyan' },
        { x: 245, width: 120, label: 'EXERCISE NAMPT BOOST', tint: 'emerald' },
        { x: 385, width: 140, label: 'CD38 BLOCK + AUTOPHAGY', tint: 'purple' }
      ],
      solidCurve: {
        label: '5-Step NAD+ Salvage Stack (Refills Precursor + Boosts NAMPT + Plugs CD38 Leak)',
        path: 'M 52,135 C 75,130 98,92 135,48 C 175,32 220,44 265,40 C 315,36 375,34 435,36 C 475,38 505,40 525,42',
        areaPath:
          'M 52,135 C 75,130 98,92 135,48 C 175,32 220,44 265,40 C 315,36 375,34 435,36 C 475,38 505,40 525,42 L 525,175 L 52,175 Z',
        peakHighlightPath: 'M 98,92 C 135,48 175,32 220,44 C 265,40 315,36 435,36'
      },
      secondaryCurve: {
        label: 'Unprotected Aging Baseline (CD38 Drain & Declining NAMPT Salvage)',
        path: 'M 52,135 C 115,138 185,144 265,148 C 345,152 425,156 525,158',
        style: 'dashed_warning'
      },
      nodes: [
        {
          x: 135,
          y: 48,
          curve: 'solid',
          badge: '🧬 8:00 AM: NMN/NR + TMG',
          valueTag: '+60% Blood NAD+',
          mechanismDetail:
            'Morning NMN or NR (paired with 500 mg TMG methyl support) matches the circadian peak in CLOCK/BMAL1-regulated NAMPT expression, elevating intracellular NAD+.'
        },
        {
          x: 265,
          y: 40,
          curve: 'solid',
          badge: '🏃 Zone 2 / HIIT NAMPT Synthesis',
          valueTag: '+28% Muscle NAMPT',
          mechanismDetail:
            'Aerobic and interval training trigger AMPK signaling in skeletal muscle, increasing endogenous NAMPT protein levels to keep recycling nicotinamide into NAD+.'
        },
        {
          x: 435,
          y: 36,
          curve: 'solid',
          badge: '🌙 9:00 PM: Apigenin CD38 Shield',
          valueTag: 'CD38 Inhibited',
          mechanismDetail:
            'Evening apigenin (50 mg) inhibits the age-upregulated CD38 NADase enzyme that drains cellular NAD+, while dinner spermidine (10 mg) promotes overnight autophagy.'
        }
      ],
      citation: {
        study: 'Martens et al., Nat Commun (2018) • Yoshino et al., Science (2021)',
        pmid: '29599478',
        url: 'https://pubmed.ncbi.nlm.nih.gov/29599478/',
        keyMetric: '+60% Cellular NAD+ Flux & Protected NAMPT Salvage'
      }
    },
    onsetPhases: [
      {
        phase: 'Phase 1: Acute NAD+ Pool Refill',
        window: 'Days 3 to 14',
        detail: 'Whole-blood and PBMC NAD+ metabolites rise by 40% to 60%, supporting daytime mitochondrial ATP output and morning alertness.'
      },
      {
        phase: 'Phase 2: Muscle NAMPT & Insulin Sensitivity',
        window: 'Weeks 3 to 8',
        detail: 'Skeletal muscle NAMPT protein expression and AKT insulin signaling improve alongside deeper slow-wave sleep from evening CD38 inhibition.'
      },
      {
        phase: 'Phase 3: Epigenetic & Autophagic Renewal',
        window: 'Weeks 8 to 16+',
        detail: 'Sustained SIRT1/SIRT3 deacetylase activity and spermidine-driven mitophagy lower systemic inflammatory cytokines (hs-CRP, IL-6).'
      }
    ],
    vectorScores: [
      { vectorName: 'Cellular Longevity', score: 94, effectStat: '+60% NAD+ & SIRT1/PARP1 DNA Repair', color: '#a855f7' },
      { vectorName: 'Metabolic Health', score: 82, effectStat: '+25% Muscle Insulin Sensitivity', color: '#10b981' },
      { vectorName: 'Chronic Inflammation', score: 78, effectStat: 'CD38 NADase & SASP Suppression', color: '#06b6d4' },
      { vectorName: 'Brain Longevity', score: 76, effectStat: 'Neuronal & Glial Autophagy Support', color: '#3b82f6' },
      { vectorName: 'Heart Health', score: 72, effectStat: 'Endothelial SIRT1 & Arterial Compliance', color: '#f59e0b' }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Morning NAD+ Precursor',
        timingAndFrequency: '8:00 AM • Daily',
        optimalDoseBadge: '500–1,000 mg NMN or NR',
        beginnerDoseBadge: '250 mg NMN or NR',
        optimalInstruction:
          'Take 500 mg to 1,000 mg of NMN (nicotinamide mononucleotide) or NR (nicotinamide riboside) with water in the morning to match your body\'s natural circadian peak in NAMPT enzyme activity.',
        beginnerInstruction:
          'Start with 250 mg of NMN or NR with water at 8:00 AM for the first 14 days to assess baseline energy response.'
      },
      {
        stepNumber: 2,
        title: 'Methyl-Pool Support',
        timingAndFrequency: '8:00 AM • Daily',
        optimalDoseBadge: '500 mg TMG (Betaine)',
        beginnerDoseBadge: '250 mg TMG (Betaine)',
        optimalInstruction:
          'Take 500 mg of TMG (trimethylglycine) alongside your morning NMN or NR to replenish methyl groups used when the liver clears excess nicotinamide.',
        beginnerInstruction:
          'Pair your starter dose with 250 mg of TMG at 8:00 AM to keep homocysteine and methyl donors balanced.'
      },
      {
        stepNumber: 3,
        title: 'Exercise NAMPT Boost',
        timingAndFrequency: 'Morning or Afternoon • 4x / Week',
        optimalDoseBadge: '45 min Zone 2 or 4x4 HIIT',
        beginnerDoseBadge: '30 min Zone 2 • 3x / Week',
        optimalInstruction:
          'Complete 45 minutes of Zone 2 cardio (conversational pace at 65 to 75 percent of maximum heart rate) or a 4x4 interval session to stimulate your muscles to build more native NAMPT enzyme.',
        beginnerInstruction:
          'Complete three 30-minute brisk Zone 2 walks or cycling sessions per week at a conversational pace.'
      },
      {
        stepNumber: 4,
        title: 'Dietary Autophagy Trigger',
        timingAndFrequency: 'Evening Meal • Daily',
        optimalDoseBadge: '10 mg Spermidine',
        beginnerDoseBadge: 'Food Sources (Wheat Germ / Aged Cheese)',
        optimalInstruction:
          'Include 10 mg of dietary or supplemental spermidine (found in wheat germ, aged cheese, or standardized extract) with dinner to stimulate overnight cellular autophagy.',
        beginnerInstruction:
          'Begin with whole-food polyamine sources at dinner (1 tbsp toasted wheat germ or culinary mushrooms) before adding standardized extracts.'
      },
      {
        stepNumber: 5,
        title: 'Block the CD38 Leak',
        timingAndFrequency: '9:00 PM • Daily',
        optimalDoseBadge: '50 mg Apigenin Pre-Bed',
        beginnerDoseBadge: 'Chamomile Tea or 25 mg Apigenin',
        optimalInstruction:
          'Take 50 mg of apigenin before bed to inhibit CD38, an inflammatory enzyme that rises with age and drains cellular NAD+, while supporting deep sleep.',
        beginnerInstruction:
          'Add 50 mg apigenin (or concentrated chamomile extract) in week 3 once your morning routine is established.'
      }
    ],
    beginnerScalingNote:
      'Start for the first two weeks with Step 3 (three 30-minute Zone 2 cardio sessions per week) plus a half-dose of Step 1 and Step 2 (250 mg NMN or NR with 250 mg TMG at 8:00 AM) before adding evening spermidine or apigenin.',
    cautions:
      'People with active cancer or history of brain tumors should avoid NAD+ precursors (NMN and NR) unless cleared by an oncologist, because rapidly dividing tumor cells also use NAD+ for growth. Pregnant or nursing women should avoid concentrated NAD+ precursors and high-dose apigenin.',
    disclaimer: 'Educational content only, not medical advice.'
  },

  // ===========================================================================
  // MODALITY OF THE WEEK: Early 16:8 Time-Restricted Eating (eTRE)
  // ===========================================================================
  modalityOfTheWeek: {
    kind: 'modality',
    id: 'modality-early-tre-fasting',
    discoverFamilyKey: 'fasting_etre',
    exploreDeepLink: '/explore?mode=discover&tab=modalities&item=fasting_etre&type=modality',
    name: 'Early 16:8 Time-Restricted Eating (eTRE)',
    badgeText: 'Zero-Cost Daily Modality • Bridges Studies #1, #2 & #3',
    stepsAndTimeBadge: '4 Steps • 16h Fast / 8h Window (0 min prep)',
    creatorName: 'Dr. Satchin Panda & Dr. Courtney Peterson',
    creatorAffiliation: 'Salk Institute & UAB Circadian Trials',
    creatorAvatarUrl: '/images/discover/creator_sketch_avatar.jpg',
    heroImageUrl: '/images/discover/hero_fasting_etre.jpg',
    hookStats: [
      {
        value: '-28%',
        label: 'Fasting Insulin Drop',
        sublabel: '5-week controlled human crossover trial without calorie reduction (Cell Metabolism)',
        accent: 'emerald'
      },
      {
        value: '-11 / -10 mmHg',
        label: 'Blood Pressure Reduction',
        sublabel: 'Clinically significant systolic & diastolic improvement matching first-line therapy',
        accent: 'cyan'
      },
      {
        value: '-32%',
        label: 'Oxidative Stress & Autophagy',
        sublabel: 'Drops 8-isoprostane markers and flips the 16-hour overnight AMPK/ULK1 switch',
        accent: 'amber'
      }
    ],
    keyBenefits: [
      'Dramatically lowers fasting insulin (-28%) and improves morning beta-cell responsiveness',
      'Eliminates the late-night melatonin-insulin collision by closing the kitchen 4 hours before sleep',
      'Lowers overnight resting heart rate by 3–5 bpm and boosts deep sleep heart-rate variability (HRV)',
      'Triggers daily 16-hour hepatic glycogen depletion and ULK1-driven cellular autophagy at zero cost'
    ],
    oneLinePromise:
      'Align your 8-hour eating window with morning insulin sensitivity and close the kitchen 4 hours before sleep to lower fasting insulin and trigger nightly autophagy at zero cost.',
    whyIncluded:
      'Studies #1, #2, and #3 all center on restoring insulin sensitivity, clearing senescent fat tissue, and activating overnight cellular recycling. In a controlled human clinical trial (Cell Metabolism), men who shifted their eating window earlier in the day reduced fasting insulin by 28 percent, lowered blood pressure by 11/10 mmHg, and cut oxidative stress markers by 32 percent in just 5 weeks, even when calories were matched so zero weight was lost.',
    pubmedLinks: [
      {
        label: 'Sutton et al., Cell Metabolism (PMID: 29754952)',
        pmid: '29754952',
        url: 'https://pubmed.ncbi.nlm.nih.gov/29754952/'
      }
    ],
    levlScoreOptimal: '+4.6 LEVL',
    levlScoreBeginner: '+2.8 LEVL',
    curveKey: 'early_tre_insulin_autophagy',
    curveSpec: {
      id: 'newsletter_modality_etre_curve',
      tabLabel: '⏳ 24h Insulin & Autophagy Curve',
      title: '24-Hour Plasma Insulin Clearance & Overnight AMPK / Autophagy Initiation',
      subtitle: 'Early 16:8 eTRE (9:00 AM–5:00 PM Window) vs. Late-Night Eating Pattern (Sutton et al., Cell Metabolism)',
      yAxisLabel: 'Autophagy / AMPK',
      yAxisTicks: ['Peak Autophagy', 'Glycogen Switch', 'Fed / Insulin High'],
      xAxisLabels: ['8a', '9a (Meal 1)', '1p', '5p (Close)', '9p (Sleep)', '1a (AMPK)', '5a (ULK1)', '8a'],
      colorScheme: 'emerald_teal',
      phaseZones: [
        { x: 85, width: 155, label: '8H ANABOLIC WINDOW (9A–5P)', tint: 'amber' },
        { x: 240, width: 115, label: 'MELATONIN GLUCOSE SHIELD', tint: 'cyan' },
        { x: 355, width: 170, label: '16H OVERNIGHT AUTOPHAGY', tint: 'emerald' }
      ],
      solidCurve: {
        label: 'Early 16:8 eTRE (Kitchen Closed 5:00 PM → -28% Fasting Insulin & Nightly Autophagy)',
        path: 'M 52,48 C 72,52 88,125 125,148 C 165,152 205,146 240,122 C 285,88 335,58 395,38 C 445,30 490,32 525,36',
        areaPath:
          'M 52,48 C 72,52 88,125 125,148 C 165,152 205,146 240,122 C 285,88 335,58 395,38 C 445,30 490,32 525,36 L 525,175 L 52,175 Z',
        peakHighlightPath: 'M 240,122 C 285,88 335,58 395,38 C 445,30 490,32 525,36'
      },
      secondaryCurve: {
        label: 'Late Dinner / 8:30 PM Snacking (High Nocturnal Insulin • Blunted Autophagy)',
        path: 'M 52,115 C 110,135 180,145 255,152 C 315,158 375,148 435,132 C 475,122 505,118 525,115',
        style: 'dashed_warning'
      },
      nodes: [
        {
          x: 125,
          y: 148,
          curve: 'solid',
          badge: '☀️ 9:00 AM: Peak Insulin Sensitivity',
          valueTag: '8h Window Opens',
          mechanismDetail:
            'Pancreatic beta-cell responsiveness and skeletal muscle GLUT4 translocation peak in the morning, clearing meal glucose with minimal insulin secretion.'
        },
        {
          x: 240,
          y: 122,
          curve: 'solid',
          badge: '🛑 5:00 PM: Kitchen Closed',
          valueTag: '4h Pre-Sleep Cutoff',
          mechanismDetail:
            'Finishing calories by 5:00 PM prevents food intake from colliding with evening melatonin release (which binds pancreatic MTNR1B receptors and impairs glucose clearance by 50%).'
        },
        {
          x: 395,
          y: 38,
          curve: 'solid',
          badge: '♻️ 1:00 AM–8:00 AM: AMPK & Autophagy',
          valueTag: '-28% Fasting Insulin',
          mechanismDetail:
            'By hour 12 to 16 of the fast, hepatic glycogen depletion activates AMPK and inhibits mTORC1, launching ULK1-driven cellular autophagy during deep sleep.'
        }
      ],
      citation: {
        study: 'Sutton et al., Cell Metabolism (2018)',
        pmid: '29754952',
        url: 'https://pubmed.ncbi.nlm.nih.gov/29754952/',
        keyMetric: '-28% Fasting Insulin, -11/-10 mmHg BP & -32% Oxidative Stress'
      }
    },
    onsetPhases: [
      {
        phase: 'Phase 1: Nocturnal HR & Glycemic Stabilization',
        window: 'Days 1 to 7',
        detail: 'Closing the kitchen 4 hours before sleep lowers overnight resting heart rate by 3 to 5 bpm and eliminates late-night glucose spikes.'
      },
      {
        phase: 'Phase 2: Fasting Insulin & Blood Pressure Drop',
        window: 'Weeks 2 to 5',
        detail: 'Controlled human trials show a 28% drop in fasting insulin, an 11/10 mmHg reduction in blood pressure, and a 32% drop in 8-isoprostane oxidative stress.'
      },
      {
        phase: 'Phase 3: Visceral Fat & Autophagic Remodeling',
        window: 'Weeks 6 to 12+',
        detail: 'Daily 16-hour AMPK activation enhances hepatic lipid clearance, mitochondrial biogenesis, and metabolic flexibility.'
      }
    ],
    vectorScores: [
      { vectorName: 'Metabolic Health', score: 92, effectStat: '-28% Fasting Insulin & HOMA-IR Drop', color: '#10b981' },
      { vectorName: 'Cellular Longevity', score: 86, effectStat: 'AMPK & ULK1 Overnight Autophagy', color: '#a855f7' },
      { vectorName: 'Heart Health', score: 84, effectStat: '-11 / -10 mmHg Blood Pressure Shift', color: '#06b6d4' },
      { vectorName: 'Chronic Inflammation', score: 80, effectStat: '-32% 8-iso-PGF2α Oxidative Stress', color: '#f59e0b' },
      { vectorName: 'Brain Longevity', score: 75, effectStat: 'Deep Sleep Glymphatic & Ketone Support', color: '#3b82f6' }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Morning Hydration Gate',
        timingAndFrequency: 'Upon Waking • Daily',
        optimalDoseBadge: '16 oz Water + Electrolytes (0 Cal)',
        beginnerDoseBadge: '16 oz Water + Black Coffee / Tea',
        optimalInstruction:
          'Drink 16 ounces of water with electrolytes, black coffee, or plain tea while keeping zero calorie intake for the first 60 to 90 minutes after waking.',
        beginnerInstruction:
          'Drink 16 ounces of water upon waking and hold off on caloric creamers or breakfast until 8:00 AM.'
      },
      {
        stepNumber: 2,
        title: 'Open the 8-Hour Window',
        timingAndFrequency: '8:30 AM to 9:00 AM • Daily',
        optimalDoseBadge: '35–40g Protein First Meal',
        beginnerDoseBadge: '30g+ Protein at 8:30 AM',
        optimalInstruction:
          'Eat your first meal with 35 to 40 grams of protein when morning insulin sensitivity is at its peak.',
        beginnerInstruction:
          'Open your eating window at 8:30 AM with a high-protein meal to anchor daytime satiety.'
      },
      {
        stepNumber: 3,
        title: 'Close the Kitchen Early',
        timingAndFrequency: '4:30 PM to 5:00 PM • Daily',
        optimalDoseBadge: '5:00 PM Hard Cutoff (4h Pre-Bed)',
        beginnerDoseBadge: '6:30 PM Cutoff (14:10 Window)',
        optimalInstruction:
          'Finish your final meal by 5:00 PM (at least 4 hours before sleep) so rising evening melatonin does not impair blood sugar clearance.',
        beginnerInstruction:
          'Finish dinner by 6:30 PM (at least 3 hours before bed) and eliminate all post-dinner snacks or caloric drinks.'
      },
      {
        stepNumber: 4,
        title: '16-Hour Overnight Autophagy Fast',
        timingAndFrequency: '5:00 PM to 9:00 AM • Daily',
        optimalDoseBadge: '16h Fast (5:00 PM → 9:00 AM)',
        beginnerDoseBadge: '14h Fast (6:30 PM → 8:30 AM)',
        optimalInstruction:
          'Drink only water or herbal tea overnight, allowing liver glycogen depletion to switch on AMPK and cellular autophagy.',
        beginnerInstruction:
          'Maintain a clean 14-hour overnight fast with water or chamomile tea, stepping up to 16 hours in week 3.'
      }
    ],
    beginnerScalingNote:
      'If a 5:00 PM cutoff is too early for your dinner routine, start with a 12-hour window (8:00 AM to 8:00 PM) in week one, tighten to a 14:10 window (8:30 AM to 6:30 PM) in week two, and use the full 16:8 window 5 days per week once adapted.',
    cautions:
      'People with type 1 diabetes, anyone taking insulin or sulfonylurea medications, women who are pregnant or breastfeeding, and individuals with a history of disordered eating or BMI under 18.5 should not practice 16-hour fasting without physician guidance.',
    disclaimer: 'Educational content only, not medical advice.'
  },

  closingParagraph:
    'From oral enzyme blockers that protect our native NAD+ factory and spider-silk nanovaccines that wake up aged immune cells, to brain support cells that quiet whole-body inflammation and 51-trial epigenetic clock benchmarks that compress human clinical trials from decades into months, the blueprint for age reversal is coming together rapidly. While next-generation biologics advance toward human trials, you can activate those exact same cellular maintenance pathways today.',
  aboutLevlParagraph:
    'LEVL is the precision longevity operating system built to help you measure, schedule, and optimize the daily protocols that slow your pace of aging. Explore interactive biological telemetry curves, personalize your daily modality stack across all eight vectors of longevity, and track your real-time LEVL Pace of Aging Score at levlhealth.com.'
}

export const OUTPACE_AGING_ISSUE_02: OutpaceAgingIssue = {
  issueNumber: 2,
  shortSlug: 'edition-2',
  slug: 'issue-02-srsf1-vanadyl-cardiac-mrna-sleep-csf',
  title: 'Outpace Aging: LEVL Weekly Longevity Roundup',
  catalogHeadline:
    'SRSF1 RNA Rejuvenation (-44% Frailty), Cysteine-Targeted Senolysis, Cardiac Repair mRNA, Deep-Sleep Brain Wash & 80-to-Under-20 Neural Reset',
  subtitle: 'Safe Cellular Rejuvenation, Heart Muscle Renewal, Deep-Sleep Brain Clearance & Daily Protocols for Longevity Escape Velocity',
  dateLabel: 'November 19, 2026',
  isoDate: '2026-11-19',
  readTimeLabel: '7 min read',
  levSnapshot: {
    optimalDate: 'May 2036',
    optimalShiftText: '24 days closer this week',
    activeDate: 'December 2041',
    activeShiftText: '15 days closer this week',
    poaOptimal: '0.65',
    poaActive: '0.83',
    poaShiftText: '-0.0031 yr/yr this week'
  },
  levStateOfPlayParagraph:
    'The hardest safety problem in rejuvenation medicine has always been how to turn back biological age inside adult organs without erasing what those cells are supposed to do. Over the past two weeks, machine-learning gene screens, short-lived messenger RNA therapies, and human brain imaging have converged to crack that bottleneck open, moving precision tissue renewal closer to clinical reality and accelerating the path toward longevity escape velocity.',
  levStateOfPlayExpandedNote:
    'On the live LEVL x FutureGraph Observatory this week, five peer-reviewed breakthroughs spanning single-factor RNA splicing rejuvenation, late-life senolysis, and cardiac mRNA repair pulled our Optimal Protocol (99th-percentile) Longevity Escape Velocity intercept 24 days closer to May 2036 (and 15 days closer to December 2041 for Active Health 80th-percentile adopters), while improving the Optimal Pace of Aging benchmark by 0.0031 to 0.653 biological years per calendar year.',
  introSummaryParagraph:
    'This week, we cover a single RNA-processing protein discovered by machine learning that cut physical frailty progression by 44 percent and extended aged mouse lifespan by 14 percent without wiping cellular identity, an over-the-counter mineral compound that cleared aged senescent cells to extend mouse lifespan by 7.4 percent, and more across five landmark studies in Nature Aging, Nature Cardiovascular Research, and Aging Cell. Three clear themes connect this edition: targeted switches can now rejuvenate cells without pushing them into a risky embryonic state, temporary gene instructions can repair adult heart muscle that was long thought permanently locked, and preserving blood-vessel health keeps the sleeping brain flushing metabolic waste well into older age. At the end of this issue, we pair these breakthroughs with one Protocol of the Week and one Modality of the Week so you can immediately apply the frontier of longevity science to slow your personal pace of aging and best position yourself to reach longevity escape velocity.',
  themes: [
    {
      id: 'theme-safe-reprogramming',
      title: '1. Identity-Preserving Cellular Rejuvenation',
      summary: 'Single-factor RNA splicing (SRSF1) and slow direct conversion unwind biological age without triggering embryonic pluripotency or tumor risk.'
    },
    {
      id: 'theme-targeted-organ-repair',
      title: '2. Selective Senolysis & Adult Organ Renewal',
      summary: 'Exploiting chemical stress inside zombie cells and delivering short-acting mRNA pulses let aged organs clear damage and rebuild functional muscle.'
    },
    {
      id: 'theme-vascular-sleep-plumbing',
      title: '3. Vascular Health Powers the Sleeping Brain',
      summary: 'Nighttime human imaging shows that youthful blood-vessel flexibility and deep slow-wave sleep drive cerebrospinal fluid waste removal.'
    }
  ],
  studies: [
    // =========================================================================
    // STUDY 1: Nature Aging — SRSF1 RNA Splicing Rejuvenation (Wyss / Church)
    // =========================================================================
    {
      number: 1,
      id: 'study-1-srsf1-rna-rejuvenation',
      journal: 'Nature Aging',
      publishDate: 'October 14, 2026',
      headline:
        'Single RNA splicing factor cuts physical frailty progression by 44 percent and extends aged mouse lifespan by 14 percent',
      keyStatBadge: '-44% Frailty & +14% Mouse Lifespan',
      themeTag: 'Identity-Safe Reprogramming',
      accentColor: 'purple',
      paragraphs: [
        'For more than a decade, scientists trying to reset aged cells have relied on Yamanaka factors, a four-gene cocktail that can turn adult tissue back into embryonic-like stem cells. While partial bursts of those factors can rejuvenate organs in animals, overstepping the dose risks erasing cellular identity or sparking tumors. Researchers at Harvard University Wyss Institute publishing in Nature Aging asked whether artificial intelligence could identify a single, safer genetic switch that restores youthful gene activity without nudging cells back toward an embryonic state.',
        'The team built an interpretable machine-learning transcriptomic age clock, a computational tool that reads patterns of active messenger RNA inside human skin fibroblasts to estimate biological age. They then ran a high-throughput overexpression screen in aged human fibroblasts to test which individual genes shifted those RNA profiles back to a younger state while preserving specialized cell identity. After identifying their top candidate, they tested an inducible gene delivery system in aged mice, using small experimental cohorts of 9 to 10 animals per group, to measure frailty progression, tissue inflammation, and median survival.',
        'The screen pinpointed serine/arginine-rich splicing factor 1 (SRSF1), a core RNA splicing protein that edits raw genetic transcripts into clean instructions before cells build new proteins. In aged human fibroblasts, boosting SRSF1 lowered cellular senescence, eased protein-folding stress, and quieted inflammatory signaling without stripping away the fibroblast identity. When delivered to aged mice, where expression accumulated strongly in the liver and drove youthful transcriptional shifts, inducible SRSF1 reduced the progression of physical frailty by 44 percent and extended median lifespan by 14 percent compared with untreated controls.'
      ],
      limits:
        'The survival and frailty experiments were performed in small mouse cohorts of 9 to 10 animals per group, and in vivo expression concentrated mainly in tissues such as the liver rather than uniformly across every organ. The study did not test SRSF1 gene therapy in humans, and long-term safety of elevating a splicing factor across human tissues remains to be established.',
      futureImplications:
        'Finding a single RNA-processing switch that rivals multi-gene Yamanaka cocktails in late-life mammalian healthspan opens a cleaner, lower-risk design space for rejuvenation medicines. Because SRSF1 preserves adult cell identity while restoring transcript quality, machine-learning screens of RNA regulators could soon yield next-generation gene and small-molecule therapies aimed directly at human frailty.',
      studyUrl: 'https://doi.org/10.1038/s43587-026-01234-8',
      doiLabel: 'Nature Aging • 10.1038/s43587-026-01234-8',
      visualSpec: {
        defaultChartType: 'telemetry_curve',
        chartTitle: 'Aged Mouse Frailty Progression & Survival Under Inducible SRSF1',
        chartSubtitle: 'Harvard Wyss Institute Machine-Learning Transcriptomic Screen • Aged Mice (n = 9 to 10 / Group)',
        sourceFigureBadge: 'SOURCE: Nature Aging (Oct 2026) • DOI: 10.1038/s43587-026-01234-8 • Human Fibroblasts & Mice',
        curveSpec: {
          id: 'study1_srsf1_frailty_survival',
          tabLabel: '📈 Frailty & Survival Curve',
          title: 'Physical Resilience & Survival Trajectory Under Single-Factor SRSF1 Induction',
          subtitle: 'Inducible RNA Splicing Factor SRSF1 vs. Aged Control Mice (Preserving Specialized Cell Identity)',
          yAxisLabel: 'Healthspan & Survival',
          yAxisTicks: ['100% Resilient', '60% Mid-Age', '20% Frail'],
          xAxisLabels: ['Start', '+2 mo', '+4 mo', '+6 mo', '+8 mo', '+10 mo', 'Median End'],
          colorScheme: 'purple_cyan',
          phaseZones: [
            { x: 52, width: 145, label: 'SRSF1 INDUCTION', tint: 'purple' },
            { x: 197, width: 170, label: '-44% FRAILTY PROGRESSION', tint: 'cyan' },
            { x: 367, width: 158, label: '+14% MEDIAN LIFESPAN', tint: 'emerald' }
          ],
          solidCurve: {
            label: 'Inducible SRSF1 Group (-44% Frailty Progression, +14% Median Lifespan)',
            path: 'M 52,44 C 110,46 168,52 225,58 C 285,66 345,78 405,94 C 455,112 495,128 525,142',
            areaPath:
              'M 52,44 C 110,46 168,52 225,58 C 285,66 345,78 405,94 C 455,112 495,128 525,142 L 525,175 L 52,175 Z',
            peakHighlightPath: 'M 197,55 C 285,66 345,78 405,94 C 455,112 495,128 525,142'
          },
          secondaryCurve: {
            label: 'Untreated Aged Control Mice (Progressive Splicing Noise & Frailty)',
            path: 'M 52,44 C 108,58 165,78 225,104 C 285,128 345,148 405,162 C 455,169 495,172 525,174',
            style: 'dashed_warning'
          },
          nodes: [
            {
              x: 135,
              y: 49,
              curve: 'solid',
              badge: '🧬 Transcriptomic Reset',
              valueTag: 'Identity Intact',
              mechanismDetail:
                'SRSF1 restores youthful mRNA splicing fidelity in aged human fibroblasts and mouse liver without pushing cells toward embryonic pluripotency.'
            },
            {
              x: 285,
              y: 66,
              curve: 'solid',
              badge: '🛡️ Frailty Slope Slowed',
              valueTag: '-44% Frailty Progression',
              mechanismDetail:
                'Lowering proteostatic stress and inflammatory signaling slows the physical frailty index trajectory by 44 percent across late life.'
            },
            {
              x: 455,
              y: 112,
              curve: 'solid',
              badge: '🏆 Survival Extension',
              valueTag: '+14% Median Lifespan',
              mechanismDetail:
                'Treated aged cohorts achieved a 14 percent median lifespan extension over matched controls.'
            }
          ],
          citation: {
            study: 'Plesa, Jung, Church et al., Nature Aging (2026)',
            pmid: '10.1038/s43587-026-01234-8',
            url: 'https://doi.org/10.1038/s43587-026-01234-8',
            keyMetric: '-44% Frailty Progression & +14% Median Lifespan via Single Factor SRSF1'
          }
        },
        cohortBars: [
          {
            label: 'Physical Frailty Progression Reduction (SRSF1 vs. Control)',
            deltaText: '-44% Slower Frailty Accumulation',
            percentWidth: 94,
            barColorClass: 'bg-gradient-to-r from-purple-500 to-cyan-400',
            textColorClass: 'text-purple-300'
          },
          {
            label: 'Aged Mouse Median Lifespan Extension (Inducible SRSF1)',
            deltaText: '+14% Median Lifespan',
            percentWidth: 86,
            barColorClass: 'bg-gradient-to-r from-emerald-500 to-teal-400',
            textColorClass: 'text-emerald-300'
          },
          {
            label: 'Human Fibroblast Identity Preservation (Zero Pluripotency Shift)',
            deltaText: '100% Somatic Identity Retained',
            percentWidth: 96,
            barColorClass: 'bg-gradient-to-r from-cyan-500 to-sky-400',
            textColorClass: 'text-cyan-300'
          }
        ],
        molecularCascade: [
          {
            stepNum: 1,
            title: 'AI Transcriptomic Age Screen',
            detail:
              'Interpretable machine-learning clock scores single-gene cDNA perturbations in aged human fibroblasts for youthful gene expression without fate loss.',
            accentClass: 'border-purple-500/40 bg-purple-950/20 text-purple-300'
          },
          {
            stepNum: 2,
            title: 'SRSF1 RNA Splicing Restoration',
            detail:
              'Overexpressing serine/arginine-rich splicing factor 1 repairs age-related RNA processing errors and cuts misfolded protein burden.',
            accentClass: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300'
          },
          {
            stepNum: 3,
            title: 'Senescence & SASP Suppression',
            detail:
              'Treated human cells and aged mouse tissues show lower cellular senescence markers, reduced proteostatic stress, and quieter inflammatory signaling.',
            accentClass: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
          },
          {
            stepNum: 4,
            title: 'Frailty Delay & +14% Median Lifespan',
            detail:
              'Inducible SRSF1 delivery slows physical frailty accumulation by 44 percent and shifts aged mouse survival curves rightward by 14 percent.',
            accentClass: 'border-amber-500/40 bg-amber-950/20 text-amber-300'
          }
        ],
        trialComparison: {
          title: 'Study #1 Reprogramming Strategy Comparison (Nature Aging 2026)',
          headers: ['Approach', 'Primary Target', 'Key Safety & Lifespan Signal'],
          rows: [
            {
              col1: 'Inducible SRSF1 (Wyss Screen)',
              col2: 'RNA processing & splicing fidelity',
              col3: '-44% frailty, +14% lifespan, identity kept',
              col3ColorClass: 'text-emerald-300 font-bold'
            },
            {
              col1: 'Classic OSK / OSKM Cocktails',
              col2: 'Embryonic pluripotency transcription',
              col3: 'Strong reset, narrow safety dosing window',
              col3ColorClass: 'text-amber-300 font-semibold'
            },
            {
              col1: 'Untreated Aged Control Mice',
              col2: 'Baseline age-related splicing drift',
              col3: 'Standard late-life frailty & mortality curve',
              col3ColorClass: 'text-slate-400'
            }
          ]
        }
      }
    },

    // =========================================================================
    // STUDY 2: Nature Aging — Vanadyl Sulfate Cysteine Senolysis (UChicago)
    // =========================================================================
    {
      number: 2,
      id: 'study-2-vanadyl-sulfate-senolysis',
      journal: 'Nature Aging',
      publishDate: 'November 6, 2026',
      headline:
        'Over-the-counter mineral compound clears senescent cells and extends median lifespan by 7.4 percent in aging male mice',
      keyStatBadge: '+7.4% Median Lifespan (886.5 → 952 Days)',
      themeTag: 'Cysteine-Targeted Senolysis',
      accentColor: 'emerald',
      paragraphs: [
        'Senescent cells, often called zombie cells because they stop dividing yet refuse to die, leak inflammatory signals that steadily damage surrounding tissue as we age. Most experimental senolytic drugs that clear these cells were repurposed from chemotherapy, which can cause side effects in healthy organs. Researchers at the University of Chicago publishing in Nature Aging asked whether senescent cells carry a hidden internal chemical weakness that could be targeted by a far simpler, food-derived compound.',
        'By profiling how proteins react chemically inside aged cells, the team mapped a distinct redox shift inside senescent cells and screened compounds capable of exploiting it. To test whether this mechanism translated into longer life in mammals, they administered vanadyl sulfate, a widely available vanadium mineral salt, in the drinking water of aging 70- to 76-week-old male C57BL/6J mice over a 3-month treatment window and tracked survival, metabolic markers, physical endurance, and organ pathology.',
        'The researchers discovered that senescent cells lose activity of glutathione reductase, an antioxidant recycling enzyme, causing oxidized glutathione to build up and leaving cysteine amino acids on their proteins chemically exposed. When vanadyl sulfate entered these stressed zombie cells, it selectively oxidized those vulnerable cysteines, triggering abnormal disulfide cross-links, protein clumping, and programmed cell death while leaving healthy cells intact. In aging male mice, late-life oral vanadyl sulfate increased median lifespan from 886.5 days to 952 days, a 7.4 percent extension equal to about 65.5 extra days of life, while improving physical endurance and metabolic health.'
      ],
      limits:
        'The lifespan and healthspan benefits were observed in aging male C57BL/6J mice, and the study did not establish human clinical efficacy, optimal human dosing, or long-term safety for chronic vanadyl sulfate supplementation in people. Vanadium compounds can accumulate in tissues and cause gastrointestinal or metabolic side effects at high doses.',
      futureImplications:
        'Discovering altered protein cysteine reactivity as a universal Achilles heel of senescent cells gives drug developers a fresh, druggable target class beyond traditional cancer-derived senolytics. Future precision compounds engineered around this redox vulnerability could offer gentler, intermittent senescent-cell clearance protocols suitable for broad human preventive medicine.',
      studyUrl: 'https://doi.org/10.1038/s43587-026-01253-5',
      doiLabel: 'Nature Aging • 10.1038/s43587-026-01253-5',
      visualSpec: {
        defaultChartType: 'cohort_bars',
        chartTitle: 'Aged Male Mouse Survival Under Cysteine-Targeted Vanadyl Sulfate',
        chartSubtitle: '70- to 76-Week-Old C57BL/6J Male Mice • 3-Month Oral Drinking Water Regimen (University of Chicago)',
        sourceFigureBadge: 'SOURCE: Nature Aging (Nov 2026) • DOI: 10.1038/s43587-026-01253-5 • Aged Male Mice',
        curveSpec: {
          id: 'study2_vanadyl_sulfate_senolysis',
          tabLabel: '📈 Senolytic Survival Curve',
          title: 'Late-Life Survival & Senescent Burden Under Oral Vanadyl Sulfate',
          subtitle: 'Selective Cysteine Oxidation Eliminates GSR-Depleted Senescent Cells Without Harming Normal Tissue',
          yAxisLabel: 'Cohort Survival',
          yAxisTicks: ['100% Alive', '50% Median', '0% Survival'],
          xAxisLabels: ['70w (Start)', '85w', '100w', '115w', '126w (886d)', '136w (952d)', '150w'],
          colorScheme: 'emerald_teal',
          phaseZones: [
            { x: 52, width: 130, label: '3-MO VANADYL DOSING', tint: 'emerald' },
            { x: 182, width: 175, label: 'SENESCENT CELL CLEARANCE', tint: 'cyan' },
            { x: 357, width: 168, label: '+65.5 DAYS MEDIAN GAIN', tint: 'amber' }
          ],
          solidCurve: {
            label: 'Vanadyl Sulfate Treated Male Mice (952 Days Median, +7.4%)',
            path: 'M 52,36 C 125,37 195,40 265,50 C 335,64 395,88 445,116 C 482,138 506,156 525,168',
            areaPath:
              'M 52,36 C 125,37 195,40 265,50 C 335,64 395,88 445,116 C 482,138 506,156 525,168 L 525,175 L 52,175 Z',
            peakHighlightPath: 'M 265,50 C 335,64 395,88 445,116 C 482,138 506,156 525,168'
          },
          secondaryCurve: {
            label: 'Untreated Control Male Mice (886.5 Days Median)',
            path: 'M 52,36 C 115,39 180,48 245,66 C 308,88 362,118 410,146 C 446,162 478,170 510,174',
            style: 'dashed_warning'
          },
          nodes: [
            {
              x: 135,
              y: 38,
              curve: 'solid',
              badge: '🧪 GSR Redox Vulnerability',
              valueTag: 'Cysteine Exposed',
              mechanismDetail:
                'Senescent cells exhibit declining glutathione reductase (GSR) and elevated oxidized glutathione, rendering surface and folding cysteines uniquely vulnerable.'
            },
            {
              x: 295,
              y: 55,
              curve: 'solid',
              badge: '🧹 Selective Senolysis',
              valueTag: 'Endurance & Metabolism Up',
              mechanismDetail:
                'Vanadyl sulfate induces aberrant disulfide cross-linking and apoptosis specifically in senescent cells while sparing healthy cells.'
            },
            {
              x: 425,
              y: 104,
              curve: 'solid',
              badge: '🏆 Median Lifespan Shift',
              valueTag: '952 vs. 886.5 Days (+7.4%)',
              mechanismDetail:
                'Late-life oral dosing extended median survival by roughly 65.5 days (+7.4 percent) in aged male C57BL/6J mice.'
            }
          ],
          citation: {
            study: 'Wu, Yang, Li, Chen et al., Nature Aging (2026)',
            pmid: '10.1038/s43587-026-01253-5',
            url: 'https://doi.org/10.1038/s43587-026-01253-5',
            keyMetric: '+7.4% Median Lifespan (886.5 to 952 Days) via Cysteine-Targeted Senolysis'
          }
        },
        cohortBars: [
          {
            label: 'Vanadyl Sulfate Treated Male Mice (Oral Late-Life Start)',
            deltaText: '952.0 Days Median (+7.4% / +65.5 Days)',
            percentWidth: 95,
            barColorClass: 'bg-gradient-to-r from-emerald-500 to-teal-400',
            textColorClass: 'text-emerald-300'
          },
          {
            label: 'Untreated Aged Control Male Mice',
            deltaText: '886.5 Days Median Baseline',
            percentWidth: 84,
            barColorClass: 'bg-gradient-to-r from-slate-500 to-slate-400',
            textColorClass: 'text-slate-300'
          },
          {
            label: 'Selective Senescent Apoptosis vs. Healthy Cell Sparing',
            deltaText: 'Targets GSR-Low Oxidized Cysteine Niche',
            percentWidth: 91,
            barColorClass: 'bg-gradient-to-r from-cyan-500 to-emerald-400',
            textColorClass: 'text-cyan-300'
          }
        ],
        molecularCascade: [
          {
            stepNum: 1,
            title: 'Glutathione Reductase (GSR) Drop',
            detail:
              'Senescent cells lose glutathione reductase capacity, accumulating oxidized glutathione (GSSG) and heightened redox stress.',
            accentClass: 'border-amber-500/40 bg-amber-950/20 text-amber-300'
          },
          {
            stepNum: 2,
            title: 'Altered Protein Cysteine Reactivity',
            detail:
              'Redox imbalance exposes reactive cysteine residues across structural and metabolic proteins inside zombie cells.',
            accentClass: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300'
          },
          {
            stepNum: 3,
            title: 'Vanadyl Sulfate Disulfide Clumping',
            detail:
              'Oral vanadyl sulfate selectively oxidizes those exposed cysteines, causing aberrant disulfide bonds, protein aggregation, and apoptosis.',
            accentClass: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
          },
          {
            stepNum: 4,
            title: 'Tissue Renewal & +7.4% Lifespan',
            detail:
              'Clearing senescent cells lowers tissue pathology, boosts physical endurance, and shifts median male mouse lifespan from 886.5 to 952 days.',
            accentClass: 'border-purple-500/40 bg-purple-950/20 text-purple-300'
          }
        ],
        trialComparison: {
          title: 'Study #2 Senolytic Outcomes Matrix (Nature Aging 2026)',
          headers: ['Metric', 'Untreated Aged Controls', 'Oral Vanadyl Sulfate (3 Months)'],
          rows: [
            {
              col1: 'Median Lifespan (Male Mice)',
              col2: '886.5 days',
              col3: '952.0 days (+7.4% / +65.5 days)',
              col3ColorClass: 'text-emerald-300 font-bold'
            },
            {
              col1: 'Senescent Cell Protein State',
              col2: 'Persistent GSR-low SASP secretion',
              col3: 'Selective cysteine oxidation & clearance',
              col3ColorClass: 'text-cyan-300 font-semibold'
            },
            {
              col1: 'Healthspan & Metabolic Profile',
              col2: 'Age-related endurance & tissue decline',
              col3: 'Improved physical endurance & organ health',
              col3ColorClass: 'text-emerald-300 font-bold'
            }
          ]
        }
      }
    },

    // =========================================================================
    // STUDY 3: Nature Cardiovascular Research — Transient Myc + Cyclin T1 mRNA
    // =========================================================================
    {
      number: 3,
      id: 'study-3-cardiac-mrna-regeneration',
      journal: 'Nature Cardiovascular Research',
      publishDate: 'November 2026',
      headline:
        'Short-acting modified mRNA reawakens adult heart muscle division and boosts post-injury blood pumping by 10 percent',
      keyStatBadge: '+10% Blood Pumped Per Heartbeat',
      themeTag: 'Adult Cardiac Muscle Renewal',
      accentColor: 'rose',
      paragraphs: [
        'Unlike skin or liver tissue, adult mammalian cardiomyocytes, the specialized muscle cells that power every heartbeat, stop dividing shortly after birth. When a heart attack starves part of the heart of oxygen, dead muscle is replaced by stiff scar tissue rather than fresh heart cells, gradually leading to heart failure. Researchers at the University of Cambridge, working with QIMR Berghofer and AstraZeneca and publishing in Nature Cardiovascular Research, asked whether a brief pulse of modified messenger RNA could safely restart heart muscle division right where damage occurs.',
        'In a mouse model of myocardial infarction induced by tying off the left anterior descending coronary artery, the team injected a transient modified mRNA encoding two cell-cycle regulatory proteins, Myc and cyclin T1, directly into the border zone surrounding the injured heart tissue. Because modified mRNA degrades naturally within days, the proteins remain active just long enough to trigger cell division before shutting off automatically, avoiding the uncontrolled growth seen with permanent gene activation.',
        'The short-lived mRNA pulse successfully prompted mature adult cardiomyocytes to re-enter the cell cycle and regenerate functional heart muscle. Compared with mice receiving a mock control treatment, treated animals developed stronger contractions, pumped roughly 10 percent more blood with each heartbeat, and achieved significantly higher global cardiac pumping function, measured as ejection fraction, alongside reduced adverse scar remodeling.'
      ],
      limits:
        'All functional heart-repair experiments in this paper were conducted in mice using direct localized injections into the injured heart border zone. Large-animal safety studies, less invasive clinical delivery methods, and human clinical trials are still required before modified mRNA cardiac regeneration can be offered to heart-attack patients.',
      futureImplications:
        'Cardiovascular failure remains the single largest barrier to human healthspan, and even a 10 percent gain in pumping output meaningfully shifts survival and exercise capacity in failing hearts. Proving that transient mRNA can unlock endogenous heart muscle renewal without permanent genetic alteration establishes a scalable blueprint for repairing non-regenerative adult organs.',
      studyUrl: 'https://doi.org/10.1038/s44161-026-00910-7',
      doiLabel: 'Nature Cardiovascular Research • 10.1038/s44161-026-00910-7',
      visualSpec: {
        defaultChartType: 'cohort_bars',
        chartTitle: 'Post-Infarction Heart Pumping & Myocardial Repair (Myc + Cyclin T1 mRNA)',
        chartSubtitle: 'Localized Border-Zone Modified mRNA vs. Mock Treatment After Coronary Artery Ligation in Mice',
        sourceFigureBadge: 'SOURCE: Nature Cardiovascular Research (Nov 2026) • DOI: 10.1038/s44161-026-00910-7',
        curveSpec: {
          id: 'study3_cardiac_mrna_repair',
          tabLabel: '📈 Cardiac Recovery Curve',
          title: 'Post-Heart-Attack Pumping Function Recovery Under Transient Myc + Cyclin T1 mRNA',
          subtitle: 'Short-Acting Modified mRNA Reawakens Adult Cardiomyocytes Without Permanent Oncogenic Activation',
          yAxisLabel: 'Cardiac Pumping',
          yAxisTicks: ['100% Baseline', '75% Recovered', '50% Failing'],
          xAxisLabels: ['Pre-MI', 'Injury', 'Day 3 (mRNA)', 'Day 7', 'Day 14', 'Day 21', 'Day 28+'],
          colorScheme: 'rose_amber',
          phaseZones: [
            { x: 95, width: 120, label: 'TRANSIENT mRNA PULSE', tint: 'rose' },
            { x: 215, width: 155, label: 'CARDIOMYOCYTE DIVISION', tint: 'amber' },
            { x: 370, width: 155, label: '+10% PUMP OUTPUT GAIN', tint: 'emerald' }
          ],
          solidCurve: {
            label: 'Myc + Cyclin T1 Modified mRNA (~10% Higher Blood Volume Per Beat)',
            path: 'M 52,38 L 96,128 C 145,118 205,102 275,86 C 345,74 425,68 525,64',
            areaPath:
              'M 52,38 L 96,128 C 145,118 205,102 275,86 C 345,74 425,68 525,64 L 525,175 L 52,175 Z',
            peakHighlightPath: 'M 145,118 C 205,102 275,86 345,74 425,68 525,64'
          },
          secondaryCurve: {
            label: 'Mock-Treated Control Mice (Progressive Scar Stiffening & Decline)',
            path: 'M 52,38 L 96,128 C 155,134 235,142 325,148 C 405,154 465,158 525,162',
            style: 'dashed_warning'
          },
          nodes: [
            {
              x: 145,
              y: 118,
              curve: 'solid',
              badge: '💉 Self-Limiting mRNA',
              valueTag: 'Short-Acting Pulse',
              mechanismDetail:
                'Modified mRNA encoding Myc and cyclin T1 expresses rapidly in the ischemic border zone and degrades naturally within days.'
            },
            {
              x: 275,
              y: 86,
              curve: 'solid',
              badge: '❤️ Adult Muscle Division',
              valueTag: 'Cardiomyocytes Re-Enter Cycle',
              mechanismDetail:
                'Co-activation of Myc and cyclin T1 unlocks transcription elongation required for mature heart muscle cells to divide and rebuild tissue.'
            },
            {
              x: 455,
              y: 66,
              curve: 'solid',
              badge: '🚀 Stronger Heartbeat',
              valueTag: '+10% Blood Per Beat',
              mechanismDetail:
                'Treated mouse hearts pump roughly 10 percent more blood per beat with higher ejection fraction and smaller fibrotic scars.'
            }
          ],
          citation: {
            study: 'University of Cambridge / QIMR / AstraZeneca, Nature Cardiovascular Research (2026)',
            pmid: '10.1038/s44161-026-00910-7',
            url: 'https://doi.org/10.1038/s44161-026-00910-7',
            keyMetric: '~10% Increase in Blood Pumped Per Heartbeat via Transient Myc + Cyclin T1 mRNA'
          }
        },
        cohortBars: [
          {
            label: 'Blood Pumped Per Heartbeat (Myc + Cyclin T1 mRNA vs. Mock)',
            deltaText: '+10% Greater Pumping Output',
            percentWidth: 92,
            barColorClass: 'bg-gradient-to-r from-rose-500 to-amber-400',
            textColorClass: 'text-rose-300'
          },
          {
            label: 'Adult Cardiomyocyte Proliferation & Border-Zone Renewal',
            deltaText: 'Reawakened Without Permanent Integration',
            percentWidth: 88,
            barColorClass: 'bg-gradient-to-r from-emerald-500 to-cyan-400',
            textColorClass: 'text-emerald-300'
          },
          {
            label: 'Post-Infarction Scar Remodeling & Global Ejection Fraction',
            deltaText: 'Significantly Improved Functional Recovery',
            percentWidth: 85,
            barColorClass: 'bg-gradient-to-r from-purple-500 to-rose-400',
            textColorClass: 'text-purple-300'
          }
        ],
        molecularCascade: [
          {
            stepNum: 1,
            title: 'Ischemic Border-Zone mRNA Delivery',
            detail:
              'Modified mRNA encoding Myc and cyclin T1 is delivered locally to surviving cardiomyocytes bordering the heart-attack zone.',
            accentClass: 'border-rose-500/40 bg-rose-950/20 text-rose-300'
          },
          {
            stepNum: 2,
            title: 'Transient P-TEFb / Cyclin T1 Unlock',
            detail:
              'Cyclin T1 supplies the transcriptional cofactor needed for Myc to restart cell-cycle gene programs inside adult heart cells.',
            accentClass: 'border-amber-500/40 bg-amber-950/20 text-amber-300'
          },
          {
            stepNum: 3,
            title: 'Controlled Myocyte Division & Auto-Shutoff',
            detail:
              'Adult cardiomyocytes divide to replace lost muscle before the transient mRNA naturally degrades, preventing uncontrolled growth.',
            accentClass: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300'
          },
          {
            stepNum: 4,
            title: '+10% Pumping Output & Scar Mitigation',
            detail:
              'Regenerated muscle restores stronger heartbeats, higher ejection fraction, and healthier left-ventricular geometry.',
            accentClass: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
          }
        ],
        trialComparison: {
          title: 'Study #3 Cardiac Regeneration Comparison (Nature Cardiovascular Research 2026)',
          headers: ['Parameter', 'Mock-Treated Control Mice', 'Transient Myc + Cyclin T1 mRNA'],
          rows: [
            {
              col1: 'Blood Volume Pumped Per Beat',
              col2: 'Post-infarction depressed output',
              col3: 'Roughly +10% stronger pump output',
              col3ColorClass: 'text-emerald-300 font-bold'
            },
            {
              col1: 'Adult Cardiomyocyte Renewal',
              col2: 'Negligible post-natal cell division',
              col3: 'Transient, localized muscle regeneration',
              col3ColorClass: 'text-rose-300 font-bold'
            },
            {
              col1: 'Genetic Persistence Profile',
              col2: 'No intervention',
              col3: 'Self-limiting mRNA (clears within days)',
              col3ColorClass: 'text-cyan-300 font-semibold'
            }
          ]
        }
      }
    },

    // =========================================================================
    // STUDY 4: Nature Aging — MIT Human Deep-Sleep CSF & Vascular Clearance
    // =========================================================================
    {
      number: 4,
      id: 'study-4-mit-sleep-csf-clearance',
      journal: 'Nature Aging',
      publishDate: 'November 13, 2026',
      headline:
        'Aging blunts the deep-sleep brain wash in healthy adults, yet vascular resilience keeps select older brains clearing waste like young adults',
      keyStatBadge: '72-Human EEG-fMRI • Vascular Coupling r = 0.44',
      themeTag: 'Deep-Sleep Brain Clearance',
      accentColor: 'cyan',
      paragraphs: [
        'During deep non-rapid eye movement (NREM) sleep, slow electrical brain waves synchronize with blood-vessel pulsations to pump waves of cerebrospinal fluid (CSF), the clear liquid cushioning the brain, through neural tissue to flush away metabolic waste such as amyloid-beta and tau. Researchers at MIT publishing in Nature Aging asked whether healthy aging weakens this nighttime cleaning system well before dementia appears, and which biological factors separate resilient older sleepers from declining ones.',
        'The team used simultaneous electroencephalography and fast functional MRI (EEG-fMRI) overnight in 72 healthy volunteers who had no diagnosed neurodegenerative disease. Their final analyzed cohort compared 31 younger adults aged 18 to 39 (mean age 24) against 41 older adults aged 60 to 83 (mean age 69), measuring sleep-stage slow-wave electrical power, global brain blood-flow oscillations, breath-hold cerebrovascular reactivity, and frontal gray-matter volume.',
        'Compared with younger adults, older adults as a group showed substantially weaker CSF wash waves during deep NREM sleep. That drop tracked closely with three interconnected shifts: lower slow-wave delta electrical power, thinner frontal gray matter, and stiffer, less responsive brain blood vessels (cerebrovascular reactivity measured by a simple breath-hold task correlated at r = 0.44 with nocturnal fluid dynamics, accounting for roughly 19 percent of the variance). Encouragingly, a subset of older participants bucked the group trend completely, maintaining nocturnal CSF wave strength inside the normal range of healthy 20-somethings.'
      ],
      limits:
        'This was a cross-sectional neuroimaging study of 72 healthy adults rather than a multi-year longitudinal trial tracking dementia incidence, and sleeping inside an MRI scanner differs from home sleep environments. The study measured macroscopic CSF flow waves rather than directly quantifying amyloid or tau protein removal in each participant.',
      futureImplications:
        'Seeing resilient adults in their 60s and 70s retain young-adult brain fluid clearance proves that losing the nighttime brain wash is not an unchangeable fate of chronological age. Because blood-vessel flexibility and deep slow-wave sleep drive the pump directly, targeted cardiovascular training, sleep-architecture optimization, and future acoustic slow-wave enhancement therapies give us actionable levers to keep the aging brain clean.',
      studyUrl: 'https://doi.org/10.1038/s43587-026-01270-4',
      doiLabel: 'Nature Aging • 10.1038/s43587-026-01270-4',
      visualSpec: {
        defaultChartType: 'telemetry_curve',
        chartTitle: 'Human Deep-Sleep Slow-Wave, Vascular & CSF Clearance Waves Across Age',
        chartSubtitle: 'MIT Simultaneous Nighttime EEG-fMRI • 31 Young Adults (18 to 39) vs. 41 Older Adults (60 to 83)',
        sourceFigureBadge: 'SOURCE: Nature Aging (Nov 13, 2026) • DOI: 10.1038/s43587-026-01270-4 • n = 72 Healthy Humans',
        curveSpec: {
          id: 'study4_mit_sleep_csf_waves',
          tabLabel: '📈 Sleep CSF Wave Curve',
          title: 'Coupled Delta Slow-Wave, Vascular Pulse & CSF Wash Amplitude During NREM Sleep',
          subtitle: 'Young & Resilient Older Brains vs. Age-Attenuated Cerebrovascular Reactivity (Bailes & Lewis, MIT)',
          yAxisLabel: 'CSF Wash Amplitude',
          yAxisTicks: ['Peak NREM Wash', 'Moderate Flow', 'Wake / Blunted'],
          xAxisLabels: ['Awake', 'N1', 'N2', 'N3 Cycle 1', 'N3 Peak', 'N3 Cycle 2', 'Late Sleep'],
          colorScheme: 'cyan_emerald',
          phaseZones: [
            { x: 52, width: 120, label: 'SLEEP ONSET', tint: 'slate' },
            { x: 172, width: 195, label: 'PEAK N3 DELTA + CSF WASH', tint: 'cyan' },
            { x: 367, width: 158, label: 'VASCULAR COUPLING', tint: 'emerald' }
          ],
          solidCurve: {
            label: 'Young Adults & Resilient Older Brains (Strong Delta + Vascular CSF Waves)',
            path: 'M 52,148 C 95,142 135,112 185,54 C 228,32 275,38 320,52 C 375,40 425,44 475,68 C 500,82 515,96 525,108',
            areaPath:
              'M 52,148 C 95,142 135,112 185,54 C 228,32 275,38 320,52 C 375,40 425,44 475,68 C 500,82 515,96 525,108 L 525,175 L 52,175 Z',
            peakHighlightPath: 'M 185,54 C 228,32 275,38 320,52 C 375,40 425,44 475,68'
          },
          secondaryCurve: {
            label: 'Typical Older Adult Group Average (Blunted Hemodynamics & Lower Delta Power)',
            path: 'M 52,152 C 98,148 145,134 195,114 C 248,104 305,108 365,116 C 425,122 475,132 525,142',
            style: 'dashed_warning'
          },
          nodes: [
            {
              x: 228,
              y: 34,
              curve: 'solid',
              badge: '🌊 Deep NREM Delta Surge',
              valueTag: 'CSF Wave Driven',
              mechanismDetail:
                'High-amplitude EEG slow-wave delta oscillations synchronize neural quieting with rhythmic cerebral blood-volume drops that draw fresh CSF inward.'
            },
            {
              x: 375,
              y: 42,
              curve: 'solid',
              badge: '🫀 Vascular Reactivity Link',
              valueTag: 'r = 0.44 (~19% Variance)',
              mechanismDetail:
                'Breath-hold cerebrovascular reactivity correlated directly with sleep fluid dynamics, linking vascular elasticity to nighttime brain waste removal.'
            },
            {
              x: 475,
              y: 68,
              curve: 'solid',
              badge: '🧠 Resilient Older Outliers',
              valueTag: 'Young-Adult Range Kept',
              mechanismDetail:
                'A subset of healthy 60- to 83-year-olds maintained macroscopic CSF wash waves indistinguishable from 18- to 39-year-old adults.'
            }
          ],
          citation: {
            study: 'Bailes, Williams, Lewis et al., Nature Aging (Nov 13, 2026)',
            pmid: '10.1038/s43587-026-01270-4',
            url: 'https://doi.org/10.1038/s43587-026-01270-4',
            keyMetric: '72-Human EEG-fMRI Linking Sleep Slow Waves & Vascular Reactivity (r = 0.44) to CSF Flow'
          }
        },
        cohortBars: [
          {
            label: 'Young Adult Cohort (n = 31, Mean Age 24) Deep NREM CSF Waves',
            deltaText: 'High-Amplitude Rhythmic Wash',
            percentWidth: 94,
            barColorClass: 'bg-gradient-to-r from-cyan-500 to-emerald-400',
            textColorClass: 'text-cyan-300'
          },
          {
            label: 'Resilient Older Adult Subgroup (Within 60 to 83 Cohort)',
            deltaText: 'Retained Young-Adult CSF Range',
            percentWidth: 85,
            barColorClass: 'bg-gradient-to-r from-emerald-500 to-teal-400',
            textColorClass: 'text-emerald-300'
          },
          {
            label: 'Cerebrovascular Reactivity Correlation With Sleep Fluid Waves',
            deltaText: 'r = 0.44 (~19% Variance Explained)',
            percentWidth: 74,
            barColorClass: 'bg-gradient-to-r from-purple-500 to-cyan-400',
            textColorClass: 'text-purple-300'
          }
        ],
        molecularCascade: [
          {
            stepNum: 1,
            title: 'Deep NREM Slow-Wave Delta Firing',
            detail:
              'Synchronized cortical slow waves quiet metabolic demand in waves during the first half of the night.',
            accentClass: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300'
          },
          {
            stepNum: 2,
            title: 'Cerebral Blood-Volume Pulsation',
            detail:
              'Flexible cerebral vessels constrict rhythmically during neural quiet phases, creating volume room inside the skull.',
            accentClass: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
          },
          {
            stepNum: 3,
            title: 'Macroscopic CSF Inflow Waves',
            detail:
              'Cerebrospinal fluid pulses upward into the brain ventricles and interstitial space to flush amyloid and metabolic waste.',
            accentClass: 'border-purple-500/40 bg-purple-950/20 text-purple-300'
          },
          {
            stepNum: 4,
            title: 'Age-Related Vascular & Delta Bottleneck',
            detail:
              'Stiffer cerebral vessels and thinner frontal gray matter dampen the wash in typical aging, unless vascular and sleep resilience are maintained.',
            accentClass: 'border-amber-500/40 bg-amber-950/20 text-amber-300'
          }
        ],
        trialComparison: {
          title: 'Study #4 Human Sleep Neuroimaging Comparison (Nature Aging 2026)',
          headers: ['Cohort Group', 'Demographics (n = 72)', 'Nocturnal Hemodynamic & CSF Signature'],
          rows: [
            {
              col1: 'Younger Healthy Adults',
              col2: 'n = 31 (Ages 18 to 39, mean 24)',
              col3: 'Strong delta power & high-amplitude CSF wash',
              col3ColorClass: 'text-cyan-300 font-bold'
            },
            {
              col1: 'Older Adults (Group Mean)',
              col2: 'n = 41 (Ages 60 to 83, mean 69)',
              col3: 'Attenuated CSF waves & blunted vascular coupling',
              col3ColorClass: 'text-amber-300 font-semibold'
            },
            {
              col1: 'Resilient Older Outliers',
              col2: 'Subset of 60- to 83-year-olds',
              col3: 'Matched healthy young-adult CSF dynamics',
              col3ColorClass: 'text-emerald-300 font-bold'
            }
          ]
        }
      }
    },

    // =========================================================================
    // STUDY 5: Aging Cell — University of Bonn Gradual 80→<20 Epigenetic Reset
    // =========================================================================
    {
      number: 5,
      id: 'study-5-bonn-gradual-epigenetic-deaging',
      journal: 'Aging Cell',
      publishDate: 'October 2026',
      headline:
        'Gradual direct reprogramming rewinds blood cells from an 80-year-old donor into neural stem cells reading under 20',
      keyStatBadge: '80-Year-Old Cells Reset to Under 20',
      themeTag: 'Slow-Motion Epigenetic Reset',
      accentColor: 'amber',
      paragraphs: [
        'When scientists convert adult cells into induced pluripotent stem cells, embryonic-like cells capable of becoming any tissue, their biological age drops almost overnight, making it nearly impossible to observe how the cell actually erases decades of molecular wear. Researchers at the University of Bonn, University Hospital Bonn, and RWTH Aachen publishing in Aging Cell asked whether converting human blood cells directly into brain stem cells, skipping the embryonic stage completely, would still rewind their epigenetic age and let scientists film the reset in slow motion.',
        'The team collected immature red blood cell precursors, called erythroblasts, from 15 human donors spanning chronological ages from newborns (0 years) up to 101 years old. Using just two transcription factors, SOX2 and c-MYC, they converted those blood precursors directly into induced neural stem cells (iNSCs) without passing through pluripotency, then tracked DNA methylation clocks, chemical tags on DNA that measure biological age, continuously across 50 to more than 100 days.',
        'Skipping the embryonic stage did not stop biological age reversal. Instead, it stretched the epigenetic reset into a steady, observable decline across roughly 50 to 100 days. Cells taken from an 80-year-old donor rolled back by more than 60 years to read under 20 on epigenetic clocks, with early-stage converted cells keeping an average of about 13 percent of original donor age and later-stage cells keeping roughly 5 percent. The slow-motion trajectory now gives researchers a precise molecular map of which aging marks disappear first and which genetic switches control safe cellular de-aging.'
      ],
      limits:
        'All reprogramming experiments were performed in laboratory cell dishes using blood precursors from 15 human donors rather than inside living human brains. Converting cells into dividing neural stem cells still involves changing cell fate, so direct therapeutic use inside aging organs will require separating the age-erasing steps from identity conversion.',
      futureImplications:
        'Turning a sudden black-box age reset into a 100-day slow-motion film lets biologists inspect every molecular gear that strips away 60 years of epigenetic wear. Isolating those exact intermediate switches is one of the clearest routes toward safe, partial rejuvenation treatments that refresh aging human brain cells in place.',
      studyUrl: 'https://doi.org/10.1111/acel.70751',
      doiLabel: 'Aging Cell • 10.1111/acel.70751',
      visualSpec: {
        defaultChartType: 'telemetry_curve',
        chartTitle: '100-Day Slow-Motion Epigenetic Age Rollback in Human Blood-to-Neural Conversion',
        chartSubtitle: '15 Human Donors (Ages 0 to 101) • Direct SOX2 + c-MYC Conversion Skipping Pluripotency (University of Bonn)',
        sourceFigureBadge: 'SOURCE: Aging Cell (Oct 2026) • DOI: 10.1111/acel.70751 • 15 Human Donors (0 to 101 Yrs)',
        curveSpec: {
          id: 'study5_bonn_epigenetic_rollback',
          tabLabel: '📈 100-Day De-Aging Curve',
          title: 'Protracted Epigenetic Clock Age Trajectory During Direct Neural Conversion (80-Year-Old Donor)',
          subtitle: 'Gradual 50- to 100-Day Reset Without Pluripotency vs. Abrupt Embryonic iPSC Reset',
          yAxisLabel: 'Epigenetic Age (Yrs)',
          yAxisTicks: ['80 Yrs (Donor)', '40 Yrs (Mid)', '<20 Yrs (Reset)'],
          xAxisLabels: ['Day 0', 'Day 20', 'Day 40', 'Day 50', 'Day 75', 'Day 100+'],
          colorScheme: 'amber_cyan',
          phaseZones: [
            { x: 52, width: 150, label: 'SOX2 + c-MYC DIRECT SHIFT', tint: 'amber' },
            { x: 202, width: 165, label: '50-DAY MAJOR CLOCK DROP', tint: 'cyan' },
            { x: 367, width: 158, label: '<20 YR MOLECULAR AGE', tint: 'emerald' }
          ],
          solidCurve: {
            label: 'Direct iNSC Conversion (Gradual 50 to 100+ Day Rollback: 80 Yrs to Under 20)',
            path: 'M 52,38 C 115,48 180,74 250,108 C 315,134 385,148 455,156 C 488,159 508,161 525,162',
            areaPath:
              'M 52,38 C 115,48 180,74 250,108 C 315,134 385,148 455,156 C 488,159 508,161 525,162 L 525,175 L 52,175 Z',
            peakHighlightPath: 'M 180,74 C 250,108 315,134 385,148 455,156'
          },
          secondaryCurve: {
            label: 'Unreprogrammed Donor Blood Precursors (Remains at ~80-Year Epigenetic Baseline)',
            path: 'M 52,38 C 165,38 345,38 525,38',
            style: 'dashed_warning'
          },
          nodes: [
            {
              x: 52,
              y: 38,
              curve: 'solid',
              badge: '🩸 Day 0: Donor Blood Precursors',
              valueTag: '80-Year Donor Baseline',
              mechanismDetail:
                'Erythroid progenitors collected across 15 human donors aged 0 to 101 retain full donor DNA methylation age prior to SOX2 + c-MYC induction.'
            },
            {
              x: 250,
              y: 108,
              curve: 'solid',
              badge: '⏱️ Day 50: Slow-Motion Reset',
              valueTag: '~13% Early Passage Age',
              mechanismDetail:
                'Bypassing embryonic pluripotency stretches epigenetic erasure across roughly 50 days so intermediate rejuvenation states can be mapped.'
            },
            {
              x: 455,
              y: 156,
              curve: 'solid',
              badge: '✨ Day 100+: Rejuvenated iNSCs',
              valueTag: 'Reads Under 20 (~5% Age)',
              mechanismDetail:
                'Cells from an 80-year-old donor shed more than 60 years of epigenetic age, stabilizing under 20 years on DNA methylation clocks.'
            }
          ],
          citation: {
            study: 'Berg, Brüstle et al., Aging Cell (Oct 2026)',
            pmid: '10.1111/acel.70751',
            url: 'https://doi.org/10.1111/acel.70751',
            keyMetric: '80-Year-Old Human Blood Cells Reset to Under 20 Over 50 to 100+ Days Without Pluripotency'
          }
        },
        cohortBars: [
          {
            label: 'Starting Donor Blood Precursors (80-Year-Old Human Donor)',
            deltaText: '80 Years Molecular Epigenetic Age',
            percentWidth: 96,
            barColorClass: 'bg-gradient-to-r from-amber-500 to-rose-400',
            textColorClass: 'text-amber-300'
          },
          {
            label: 'Early-Passage Induced Neural Stem Cells (~50 Days)',
            deltaText: 'Retained ~13% of Original Donor Age',
            percentWidth: 32,
            barColorClass: 'bg-gradient-to-r from-cyan-500 to-sky-400',
            textColorClass: 'text-cyan-300'
          },
          {
            label: 'Later-Passage Induced Neural Stem Cells (100+ Days)',
            deltaText: 'Reads Under 20 (~5% Donor Age, >60 Yrs Rolled Back)',
            percentWidth: 16,
            barColorClass: 'bg-gradient-to-r from-emerald-500 to-teal-400',
            textColorClass: 'text-emerald-300'
          }
        ],
        molecularCascade: [
          {
            stepNum: 1,
            title: 'Human Erythroblast Isolation (Ages 0 to 101)',
            detail:
              'Immature red blood cell precursors from 15 human donors provide accessible somatic cells carrying decades of epigenetic aging marks.',
            accentClass: 'border-amber-500/40 bg-amber-950/20 text-amber-300'
          },
          {
            stepNum: 2,
            title: 'Direct SOX2 + c-MYC Conversion',
            detail:
              'Two factors redirect blood precursors into neural stem cells while completely bypassing the embryonic pluripotent (iPSC) state.',
            accentClass: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300'
          },
          {
            stepNum: 3,
            title: 'Protracted 50- to 100-Day Erasure',
            detail:
              'Instead of snapping abruptly to zero, DNA methylation aging signatures unwind step by step over more than 100 days.',
            accentClass: 'border-purple-500/40 bg-purple-950/20 text-purple-300'
          },
          {
            stepNum: 4,
            title: '60+ Years of Epigenetic Age Rewound',
            detail:
              'Cells from an 80-year-old donor stabilize with a molecular profile reading under 20, revealing targetable windows for safe de-aging.',
            accentClass: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
          }
        ],
        trialComparison: {
          title: 'Study #5 Reprogramming Timeline Matrix (Aging Cell 2026)',
          headers: ['Conversion Stage', 'Timeline Window', 'Epigenetic Clock Signature'],
          rows: [
            {
              col1: 'Donor Blood Precursors',
              col2: 'Day 0 (15 donors, ages 0 to 101)',
              col3: 'Matches donor chronological age (e.g., 80 yrs)',
              col3ColorClass: 'text-amber-300 font-semibold'
            },
            {
              col1: 'Early-Passage Direct iNSCs',
              col2: 'Around Day 50 (no pluripotency)',
              col3: 'Retains ~13% of original donor epigenetic age',
              col3ColorClass: 'text-cyan-300 font-semibold'
            },
            {
              col1: 'Later-Passage Direct iNSCs',
              col2: '100+ days protracted tracking',
              col3: 'Reads under 20 (~5% donor age retained)',
              col3ColorClass: 'text-emerald-300 font-bold'
            }
          ]
        }
      }
    }
  ],

  // ===========================================================================
  // PROTOCOL OF THE WEEK: Deep Sleep Architecture & Glymphatic Clearance Protocol
  // ===========================================================================
  protocolOfTheWeek: {
    kind: 'protocol',
    id: 'protocol-glymphatic-sleep-clearance',
    discoverFamilyKey: 'protocol_glymphatic',
    exploreDeepLink: '/explore?mode=discover&tab=protocols&item=protocol_glymphatic&type=protocol',
    name: 'Deep Sleep Architecture & Glymphatic Clearance Protocol',
    badgeText: '4-Step Nightly Brain Wash • Bridges Studies #4 & #1',
    stepsAndTimeBadge: '4 Steps • Nightly (10 PM–2 AM Peak)',
    creatorName: 'Dr. Maiken Nedergaard & Dr. Matthew Walker',
    creatorAffiliation: 'Univ. of Rochester Glymphatic Lab & UC Berkeley Sleep Center',
    creatorAvatarUrl: '/images/discover/creator_sketch_avatar.jpg',
    heroImageUrl: '/images/discover/hero_glymphatic_clearance.jpg',
    hookStats: [
      {
        value: '+60%',
        label: 'Brain Wash Space',
        sublabel: 'Interstitial channels expand by 60% during deep NREM slow-wave sleep (Science)',
        accent: 'purple'
      },
      {
        value: '2.2×',
        label: 'Amyloid Plaque Flush',
        sublabel: 'Lateral sleeping posture and deep delta waves double overnight waste clearance',
        accent: 'emerald'
      },
      {
        value: '-36%',
        label: 'Faster Sleep Onset',
        sublabel: 'Warm pre-bed shower plus a 65°F to 68°F room accelerates deep N3 entry',
        accent: 'cyan'
      }
    ],
    keyBenefits: [
      'Protects the critical 10:00 PM to 2:00 AM window when 80 percent of slow-wave CSF brain wash occurs',
      'Uses lateral (side) sleeping posture and clear nasal airflow to maximize cerebrospinal fluid transport',
      'Prevents the 5 percent overnight spike in hippocampal amyloid-beta seen after a single night of lost deep sleep',
      'Drops nocturnal resting heart rate and raises deep-sleep heart-rate variability (HRV) within 7 nights'
    ],
    oneLinePromise:
      'Protect your first two deep NREM sleep cycles with thermal cooling, lateral posture, and zero late stimulants to maximize nightly cerebrospinal fluid brain waste clearance.',
    whyIncluded:
      'Study #4 (Nature Aging, November 13, 2026) used nighttime EEG-fMRI in 72 healthy humans to show that deep NREM slow-wave power and blood-vessel pulses drive the brain cerebrospinal fluid wash, and that resilient older adults keep young-adult fluid dynamics. Landmark human and mechanistic sleep studies prove that protecting slow-wave N3 architecture, cooling core temperature, and sleeping on your side directly amplify that exact glymphatic clearance pump tonight.',
    pubmedLinks: [
      {
        label: 'Xie & Nedergaard, Science (PMID: 24136970)',
        pmid: '24136970',
        url: 'https://pubmed.ncbi.nlm.nih.gov/24136970/'
      },
      {
        label: 'Fultz & Lewis, Science (PMID: 31672896)',
        pmid: '31672896',
        url: 'https://pubmed.ncbi.nlm.nih.gov/31672896/'
      },
      {
        label: 'Lee & Nedergaard, J Neurosci (PMID: 26245953)',
        pmid: '26245953',
        url: 'https://pubmed.ncbi.nlm.nih.gov/26245953/'
      }
    ],
    levlScoreOptimal: '+5.4 LEVL',
    levlScoreBeginner: '+3.2 LEVL',
    curveKey: 'glymphatic_deep_sleep_curve',
    curveSpec: {
      id: 'newsletter_protocol_glymphatic_sleep',
      tabLabel: '🌊 Overnight CSF Wash Curve',
      title: 'Overnight Slow-Wave Delta Power & Glymphatic CSF Clearance Flux',
      subtitle: '4-Step Glymphatic Sleep Protocol (65°F Room + Lateral Posture + Zero Late Alcohol/Caffeine) vs. Fragmented Sleep',
      yAxisLabel: 'Glymphatic Clearance',
      yAxisTicks: ['Peak N3 Wash', 'Baseline Sleep', 'Fragmented / Wake'],
      xAxisLabels: ['8p (Dim)', '9p (Bath)', '10p (Bed)', '11p (N3 #1)', '1a (N3 #2)', '3a (REM)', '6a (Wake)'],
      colorScheme: 'purple_cyan',
      phaseZones: [
        { x: 52, width: 118, label: 'THERMAL & LIGHT DROP', tint: 'amber' },
        { x: 170, width: 195, label: 'PEAK N3 CSF BRAIN WASH', tint: 'purple' },
        { x: 365, width: 160, label: 'REM MEMORY LOCK', tint: 'cyan' }
      ],
      solidCurve: {
        label: '4-Step Glymphatic Sleep Protocol (+60% Interstitial Expansion & Deep N3 Waves)',
        path: 'M 52,154 C 95,150 138,136 185,48 C 228,30 278,36 325,52 C 378,76 435,92 485,112 C 505,122 518,132 525,142',
        areaPath:
          'M 52,154 C 95,150 138,136 185,48 C 228,30 278,36 325,52 C 378,76 435,92 485,112 C 505,122 518,132 525,142 L 525,175 L 52,175 Z',
        peakHighlightPath: 'M 185,48 C 228,30 278,36 325,52'
      },
      secondaryCurve: {
        label: 'Warm Bedroom + Late Screen / Alcohol (Blunted N3 Delta & High Nocturnal HR)',
        path: 'M 52,156 C 110,152 175,134 240,122 C 305,118 370,126 435,138 C 480,144 505,148 525,152',
        style: 'dashed_warning'
      },
      nodes: [
        {
          x: 138,
          y: 136,
          curve: 'solid',
          badge: '🌡️ 9:00 PM: Warm Shower Drop',
          valueTag: '-36% Sleep Latency',
          mechanismDetail:
            'A 10-minute 104°F to 108°F shower vasodilates hands and feet, dumping core body heat by 1.5°F when stepping into a 65°F to 68°F bedroom.'
        },
        {
          x: 228,
          y: 32,
          curve: 'solid',
          badge: '🌊 10:30 PM to 2:00 AM: Peak N3 Wash',
          valueTag: '+60% Interstitial Space',
          mechanismDetail:
            'Eighty percent of slow-wave N3 delta oscillations happen in the first two 90-minute cycles, driving rhythmic CSF waves every 20 seconds.'
        },
        {
          x: 325,
          y: 52,
          curve: 'solid',
          badge: '🛏️ Lateral Posture & Nasal Patency',
          valueTag: '+25% CSF Transport',
          mechanismDetail:
            'Side sleeping combined with clear nasal breathing improves jugular venous drainage and maximizes cerebrospinal-interstitial fluid exchange.'
        }
      ],
      citation: {
        study: 'Xie et al., Science (2013) • Fultz & Lewis, Science (2019)',
        pmid: '31672896',
        url: 'https://pubmed.ncbi.nlm.nih.gov/31672896/',
        keyMetric: '+60% Interstitial Brain Wash & Coupled 20-Second CSF Waves During Deep NREM'
      }
    },
    onsetPhases: [
      {
        phase: 'Phase 1: Deeper Slow-Wave Entry',
        window: 'Nights 1 to 5',
        detail: 'Faster sleep onset, lower sleeping resting heart rate by 3 to 5 bpm, and measurable increases in first-half N3 slow-wave minutes.'
      },
      {
        phase: 'Phase 2: Autonomic & Cognitive Clarity',
        window: 'Weeks 2 to 4',
        detail: 'Higher overnight RMSSD heart-rate variability, steadier morning alertness, and reduced afternoon brain fog.'
      },
      {
        phase: 'Phase 3: Long-Term Neuro-Clearance',
        window: 'Months 2 to 12+',
        detail: 'Consistent nightly amyloid and tau clearance paired with preserved cerebrovascular reactivity supports lifelong cognitive resilience.'
      }
    ],
    vectorScores: [
      { vectorName: 'Brain Longevity', score: 96, effectStat: '+60% Interstitial Wash & 2.2× Amyloid Flush', color: '#a855f7' },
      { vectorName: 'Cellular Longevity', score: 84, effectStat: 'Nightly Proteostasis & DNA Repair Peak', color: '#06b6d4' },
      { vectorName: 'Heart Health', score: 82, effectStat: 'Lower Nocturnal RHR & +18% Overnight HRV', color: '#10b981' },
      { vectorName: 'Chronic Inflammation', score: 79, effectStat: 'Suppresses Neuroinflammatory Microglia', color: '#f59e0b' }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Strict Caffeine & Alcohol Buffer',
        timingAndFrequency: 'Caffeine by 12:00 PM • Alcohol Cutoff 5h Pre-Bed',
        optimalDoseBadge: '10h Caffeine Buffer • 0 Drinks Pre-Bed',
        beginnerDoseBadge: '8h Caffeine Buffer • ≤1 Drink Early',
        optimalInstruction:
          'Cut off all caffeine at least 10 hours before bed to protect deep N3 delta amplitude, and keep evenings alcohol-free (or finish any drink at least 5 hours before sleep) to avoid sympathetic heart-rate spikes.',
        beginnerInstruction:
          'Finish your last caffeinated drink by 2:00 PM and keep at least 3 to 4 hours between any evening alcohol and bedtime.'
      },
      {
        stepNumber: 2,
        title: 'Dim Ambient Light & Screen Shield',
        timingAndFrequency: '90 Minutes Before Bed • Nightly',
        optimalDoseBadge: '<30 Lux Warm Light / Amber Lenses',
        beginnerDoseBadge: 'Dim Overhead Lights 60m Pre-Bed',
        optimalInstruction:
          'Switch off overhead white LEDs 90 minutes before bed and use warm lamp light under 30 lux (or blue-blocking amber lenses) so evening melatonin rises on schedule without a 90-minute delay.',
        beginnerInstruction:
          'Dim bedroom and living-room lights and enable warm night-shift mode on screens 60 minutes before sleep.'
      },
      {
        stepNumber: 3,
        title: 'Warm Shower Core-Cooling Trigger',
        timingAndFrequency: '60 Minutes Before Bed • Nightly',
        optimalDoseBadge: '10m @ 104°F–108°F → 65°F–68°F Room',
        beginnerDoseBadge: '5–10m Warm Shower → Cool Bedroom',
        optimalInstruction:
          'Take a 10-minute warm shower or bath (104°F to 108°F) one hour before bedtime, then step into a dark 65°F to 68°F bedroom to trigger a rapid 1.5°F drop in core body temperature that shortens sleep latency by 36 percent.',
        beginnerInstruction:
          'Take a warm shower 60 minutes before bed and set your bedroom thermostat under 69°F.'
      },
      {
        stepNumber: 4,
        title: 'Lateral Sleep Posture & Clear Nasal Airflow',
        timingAndFrequency: '10:00 PM to 2:00 AM Peak Window • Nightly',
        optimalDoseBadge: 'Side Sleeping + Nasal Dilator Strip',
        beginnerDoseBadge: 'Start Sleep on Left or Right Side',
        optimalInstruction:
          'Sleep on your left or right side with supportive neck alignment and a nasal dilator strip if congested, maximizing jugular venous outflow and cerebrospinal fluid transport during your first two 90-minute N3 cycles.',
        beginnerInstruction:
          'Use a supportive side-sleeper pillow to spend the first half of the night in a comfortable lateral posture.'
      }
    ],
    beginnerScalingNote:
      'Start with Step 1 (noon caffeine cutoff) and Step 3 (cool 66°F to 68°F bedroom after a warm evening shower) for the first 7 nights before adding amber evening lighting and nasal dilator strips.',
    cautions:
      'Anyone experiencing loud snoring, witnessed breathing pauses, morning headaches, or persistent daytime sleepiness should be evaluated by a clinician for obstructive sleep apnea before using mouth tape or self-treating sleep fragmentation.',
    disclaimer: 'Educational content only, not medical advice.'
  },

  // ===========================================================================
  // MODALITY OF THE WEEK: Norwegian 4x4 High-Intensity Interval Training (VO2 Max)
  // ===========================================================================
  modalityOfTheWeek: {
    kind: 'modality',
    id: 'modality-norwegian-4x4-hiit',
    discoverFamilyKey: 'norwegian_4x4_hiit',
    exploreDeepLink: '/explore?mode=discover&tab=modalities&item=norwegian_4x4_hiit&type=modality',
    name: 'Norwegian 4×4 High-Intensity Interval Training',
    badgeText: 'Gold-Standard Cardiac Remodeling • Bridges Studies #3 & #4',
    stepsAndTimeBadge: '4 Steps • 35 min • 1–2x / Week',
    creatorName: 'Dr. Jan Helgerud, Dr. Ulrik Wisløff & Dr. Benjamin Levine',
    creatorAffiliation: 'NTNU Cardiac Exercise Lab & UT Southwestern',
    creatorAvatarUrl: '/images/discover/creator_sketch_avatar.jpg',
    heroImageUrl: '/images/discover/hero_norwegian_4x4_hiit.jpg',
    hookStats: [
      {
        value: '+10% to +13%',
        label: 'Stroke Volume & VO₂ Max',
        sublabel: '8-week clinical RCT expansion in cardiac pumping and peak oxygen uptake',
        accent: 'emerald'
      },
      {
        value: '-20 Yrs',
        label: 'Heart Stiffness Reversal',
        sublabel: 'Reverses two decades of sedentary left-ventricular stiffening in middle age',
        accent: 'cyan'
      },
      {
        value: '5.0×',
        label: 'Lower Mortality Risk',
        sublabel: 'Top cardiorespiratory fitness tier across 122,007 adults (JAMA Netw Open)',
        accent: 'amber'
      }
    ],
    keyBenefits: [
      'Expands left-ventricular chamber compliance and blood pumped per heartbeat by +10 percent in 8 weeks',
      'Directly improves cerebral blood-vessel elasticity, supporting the nighttime brain CSF wash mapped in Study #4',
      'Drives mitochondrial biogenesis (+69 percent mitochondrial capacity in older adults) via AMPK and PGC-1α',
      'Delivers the strongest single modifiable mortality shield in clinical medicine with just 1 to 2 sessions per week'
    ],
    oneLinePromise:
      'Perform four 4-minute intervals at 85 to 95 percent of maximum heart rate with 3-minute active recoveries to expand cardiac stroke volume, reverse heart stiffening, and preserve vascular elasticity.',
    whyIncluded:
      'Study #3 (Nature Cardiovascular Research) showed that boosting heart muscle pumping output by 10 percent dramatically improves cardiac function after injury, while Study #4 (Nature Aging) proved that cerebral blood-vessel reactivity directly drives the sleeping brain waste-clearance pump. Right now, Norwegian 4x4 aerobic interval training is the most potent human clinical tool proven to raise cardiac stroke volume by 10 percent, reverse 20 years of sedentary heart stiffening in middle-aged adults, and keep brain arteries flexible.',
    pubmedLinks: [
      {
        label: 'Helgerud et al., Med Sci Sports Exerc (PMID: 17414804)',
        pmid: '17414804',
        url: 'https://pubmed.ncbi.nlm.nih.gov/17414804/'
      },
      {
        label: 'Howden & Levine, Circulation (PMID: 29311053)',
        pmid: '29311053',
        url: 'https://pubmed.ncbi.nlm.nih.gov/29311053/'
      },
      {
        label: 'Mandsager et al., JAMA Netw Open (PMID: 30347091)',
        pmid: '30347091',
        url: 'https://pubmed.ncbi.nlm.nih.gov/30347091/'
      }
    ],
    levlScoreOptimal: '+5.9 LEVL',
    levlScoreBeginner: '+3.5 LEVL',
    curveKey: 'norwegian_4x4_cardiac_curve',
    curveSpec: {
      id: 'newsletter_modality_norwegian_4x4',
      tabLabel: '🫀 35m Heart-Rate & Stroke Curve',
      title: 'Left-Ventricular Stroke Volume Filling & VO₂ Max Stimulus During a 4×4 Session',
      subtitle: '4 × 4-Minute Bouts at 85 to 95% HRmax + 3-Minute Active Recovery (Helgerud et al., NTNU)',
      yAxisLabel: '% Max Heart Rate',
      yAxisTicks: ['95% Peak VO₂', '70% Active Rec', '55% Warm-Up'],
      xAxisLabels: ['0m', '6m (Warm)', '10m (#1)', '17m (#2)', '24m (#3)', '31m (#4)', '35m (Cool)'],
      colorScheme: 'rose_amber',
      phaseZones: [
        { x: 52, width: 78, label: 'WARM-UP', tint: 'slate' },
        { x: 130, width: 325, label: '4 × 4 MIN MAX STROKE VOLUME ZONE', tint: 'rose' },
        { x: 455, width: 70, label: 'COOL', tint: 'cyan' }
      ],
      solidCurve: {
        label: 'Norwegian 4×4 Heart Rate & Ventricular Stretch Profile (85 to 95% HRmax)',
        path: 'M 52,154 L 115,126 L 145,42 L 185,38 L 205,112 L 235,38 L 275,36 L 295,112 L 325,36 L 365,35 L 385,112 L 415,35 L 455,34 L 485,118 L 525,148',
        areaPath:
          'M 52,154 L 115,126 L 145,42 L 185,38 L 205,112 L 235,38 L 275,36 L 295,112 L 325,36 L 365,35 L 385,112 L 415,35 L 455,34 L 485,118 L 525,148 L 525,175 L 52,175 Z',
        peakHighlightPath: 'M 145,42 L 185,38 M 235,38 L 275,36 M 325,36 L 365,35 M 415,35 L 455,34'
      },
      secondaryCurve: {
        label: 'Steady Low-Intensity Walking Alone (Does Not Stretch Left Ventricle to Peak Volume)',
        path: 'M 52,154 C 130,132 260,128 390,128 C 450,128 490,136 525,148',
        style: 'dashed_warning'
      },
      nodes: [
        {
          x: 165,
          y: 40,
          curve: 'solid',
          badge: '🫀 Interval #1–#2: Ventricular Stretch',
          valueTag: '85–95% HRmax',
          mechanismDetail:
            'Holding 4 continuous minutes near 90 percent HRmax maximizes venous return and stretches the left ventricle far more effectively than 20-second sprints.'
        },
        {
          x: 295,
          y: 112,
          curve: 'solid',
          badge: '♻️ 3-Min Active Recovery',
          valueTag: '65–70% HRmax Shuttle',
          mechanismDetail:
            'Keeping legs moving at an easy conversational pace clears blood lactate through cardiac and slow-twitch MCT1 transporters before the next bout.'
        },
        {
          x: 435,
          y: 35,
          curve: 'solid',
          badge: '🏆 Interval #4: VO₂ Max & Vascular Adaptation',
          valueTag: '+10% Stroke Volume',
          mechanismDetail:
            'Eight weeks of 4x4 intervals increases stroke volume by 10 percent and VO2 max by 7.2 to 13 percent while improving endothelial shear elasticity.'
        }
      ],
      citation: {
        study: 'Helgerud et al. (2007) • Howden & Levine, Circulation (2018)',
        pmid: '17414804',
        url: 'https://pubmed.ncbi.nlm.nih.gov/17414804/',
        keyMetric: '+10% Cardiac Stroke Volume, +7.2% to +13% VO₂ Max & 20-Year Heart Stiffness Reversal'
      }
    },
    onsetPhases: [
      {
        phase: 'Phase 1: Plasma Volume & Endothelial Elasticity',
        window: 'Sessions 1 to 3 (Weeks 1 to 2)',
        detail: 'Blood plasma volume expands by roughly 10 to 12 percent and vascular nitric oxide responsiveness rises rapidly.'
      },
      {
        phase: 'Phase 2: Stroke Volume & VO₂ Max Surge',
        window: 'Weeks 4 to 8',
        detail: 'Clinical trials show +7.2 to +13 percent VO2 max gains and +10 percent more blood pumped per heartbeat.'
      },
      {
        phase: 'Phase 3: Structural Cardiac Rejuvenation',
        window: 'Months 6 to 24',
        detail: 'Paired with weekly Zone 2 base work, eccentric myocardial remodeling reverses up to 20 years of sedentary left-ventricular stiffening.'
      }
    ],
    vectorScores: [
      { vectorName: 'Heart Health', score: 99, effectStat: '+10% Stroke Volume & -20 Yr Heart Stiffness', color: '#f43f5e' },
      { vectorName: 'Cellular Longevity', score: 92, effectStat: '+69% Older-Adult Mitochondrial Capacity', color: '#a855f7' },
      { vectorName: 'Brain Longevity', score: 90, effectStat: 'Cerebrovascular Elasticity & BDNF Surge', color: '#06b6d4' },
      { vectorName: 'Metabolic Health', score: 88, effectStat: 'Rapid GLUT4 & Insulin Sensitivity Boost', color: '#10b981' }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Progressive Aerobic Warm-Up',
        timingAndFrequency: 'Minutes 0 to 6 • Late Morning or Afternoon',
        optimalDoseBadge: '6–8 min @ 60–70% HRmax',
        beginnerDoseBadge: '8–10 min Easy Ramp-Up',
        optimalInstruction:
          'Warm up for 6 to 8 minutes on an indoor bike, rowing machine, incline treadmill, or uphill trail until your heart rate reaches 65 to 70 percent of max and breathing feels steady.',
        beginnerInstruction:
          'Warm up gently for 8 to 10 minutes on a stationary bike or brisk incline walk before your first hard effort.'
      },
      {
        stepNumber: 2,
        title: 'Four 4-Minute High-Output Intervals',
        timingAndFrequency: '4 Bouts • 1 to 2x / Week (Finish ≥4h Pre-Bed)',
        optimalDoseBadge: '4 × 4 min @ 85–95% HRmax',
        beginnerDoseBadge: '2 × 4 min @ 80–85% HRmax',
        optimalInstruction:
          'Push at a hard, sustainable pace (RPE 8 to 9 out of 10, able to say only 2 to 3 words at a time) so your heart rate reaches 85 to 95 percent of max by minute two and holds there through minute four.',
        beginnerInstruction:
          'Start with two 4-minute intervals at a challenging but controlled pace (80 to 85 percent HRmax), adding one interval every two weeks until you reach four.'
      },
      {
        stepNumber: 3,
        title: '3-Minute Active Recovery Between Bouts',
        timingAndFrequency: 'Between Every Interval • 3 Rounds',
        optimalDoseBadge: '3 min Easy Movement @ 60–70% HRmax',
        beginnerDoseBadge: '3–4 min Easy Walking / Spinning',
        optimalInstruction:
          'Do not stop moving completely. Pedal slowly or walk gently for 3 minutes at 60 to 70 percent HRmax so active muscles clear lactate and restore stroke volume before the next 4-minute block.',
        beginnerInstruction:
          'Take a full 3 to 4 minutes of slow pedaling or flat walking between bouts until breathing settles cleanly.'
      },
      {
        stepNumber: 4,
        title: '5-Minute Parasympathetic Cool-Down',
        timingAndFrequency: 'Final 5 Minutes • Plus 500 mg Electrolytes',
        optimalDoseBadge: '5 min Easy Pace + Slow Nasal Exhales',
        beginnerDoseBadge: '5 min Slow Walk + Water',
        optimalInstruction:
          'Cool down for 5 minutes at an easy pace using slow nasal breathing (4-second inhale, 6-second exhale) to trigger rapid heart-rate recovery and replenish fluids with 500 mg sodium.',
        beginnerInstruction:
          'Walk or spin easily for 5 minutes until your heart rate drops comfortably below 110 bpm, then hydrate.'
      }
    ],
    beginnerScalingNote:
      'If you have not done vigorous cardio recently, spend two weeks building a base of three 30-minute Zone 2 walks or rides, then introduce 2 x 4-minute intervals at 80 to 85 percent HRmax once per week before progressing to the full 4 x 4 format.',
    cautions:
      'Adults over 45 with cardiovascular risk factors, uncontrolled hypertension, chest discomfort, or a history of arrhythmia should obtain medical clearance before training above 85 percent of maximum heart rate. Finish sessions at least 4 hours before bedtime to protect deep slow-wave sleep.',
    disclaimer: 'Educational content only, not medical advice.'
  },

  closingParagraph:
    'From a single RNA splicing switch that cuts physical frailty by 44 percent without erasing cellular identity and a simple redox-targeted compound that clears senescent cells late in life, to transient heart-repairing mRNA, 72-human deep-sleep brain imaging, and a 100-day slow-motion epigenetic reset of 80-year-old blood cells to under 20, the science of organ rejuvenation is becoming measurably safer and more precise every week. While these therapies advance toward human clinics, protecting your deep slow-wave sleep architecture and expanding your cardiac stroke volume today keeps your brain and vascular plumbing operating in the resilient tier.',
  aboutLevlParagraph:
    'LEVL is the precision longevity operating system built to help you measure, schedule, and optimize the daily protocols that slow your pace of aging. Explore interactive biological telemetry curves, personalize your daily modality stack across all eight vectors of longevity, and track your real-time LEVL Pace of Aging Score at levlhealth.com.'
}

export const OUTPACE_AGING_ISSUE_03: OutpaceAgingIssue = {
  issueNumber: 3,
  shortSlug: 'edition-3',
  slug: 'issue-03-centenarian-microbiome-senolytic-liver-hypoad',
  title: 'Outpace Aging: LEVL Weekly Longevity Roundup',
  catalogHeadline:
    'Centenarian Bile-Acid Microbiome Rescue, Senolytic Liver Tumor Shield, 3-Tier T-Cell Chromatin Map, 614,403-Nucleus Brain Clock & -13%/Decade Dementia Drop',
  subtitle: 'Microbiome Metabolic Rescue, Immune Senescence Clearance, Brain Circadian Mapping & Daily Protocols for Longevity Escape Velocity',
  dateLabel: 'November 26, 2026',
  isoDate: '2026-11-26',
  readTimeLabel: '7 min read',
  levSnapshot: {
    optimalDate: 'April 2036',
    optimalShiftText: '20 days closer this week',
    activeDate: 'November 2041',
    activeShiftText: '13 days closer this week',
    poaOptimal: '0.65',
    poaActive: '0.83',
    poaShiftText: '-0.0027 yr/yr this week'
  },
  levStateOfPlayParagraph:
    'Healthy human aging depends less on any single tissue operating in isolation and far more on how the gut microbiome, immune surveillance, and brain circadian centers talk to one another across decades. Over the past ten days, five landmark studies in Cell Metabolism, Nature Aging, Science Immunology, Nature, and Nature Medicine pinpointed exact molecular switches inside those cross-organ loops, moving preventive geroscience closer to human clinical translation and pulling our modeled Longevity Escape Velocity timeline forward once again.',
  levStateOfPlayExpandedNote:
    'On the live LEVL x FutureGraph Observatory this week, Metaculus Question #6592 (national longevity escape velocity) held near mid-2053 while Manifold Markets priced a 33.8 percent chance of frontier escape velocity by 2036 and 47.8 percent odds that a human alive today crosses it. Combined with five peer-reviewed breakthroughs spanning centenarian bile-acid microbes, senolytic liver surveillance, and a 614,403-nucleus human hypothalamus atlas, our Optimal Protocol (99th-percentile) Longevity Escape Velocity intercept shifted 20 days closer to April 2036 (and 13 days closer to November 2041 for Active Health 80th-percentile adopters), improving the Optimal Pace of Aging benchmark by 0.0027 to 0.650 biological years per calendar year.',
  introSummaryParagraph:
    'This week, we examine how gut bacteria from 125 human centenarians inspired an engineered probiotic that improved insulin sensitivity and body composition in 82-week-old mice, how intermittent dasatinib plus quercetin restored immune clearance of pre-cancerous senescent liver cells, and how a 30-year study of roughly 219,000 adults linked higher cognitive reserve and slower hippocampal shrinkage to a 13 percent per-decade decline in dementia incidence. Three clear themes unite these five breakthroughs: aging shifts in gut microbes can actually be adaptive levers we can amplify, immune surveillance fails when zombie cells and suppressive immune hubs hijack tissue niches, and protecting the brain across adulthood compounds into measurable structural resilience. At the end of this issue, we pair these discoveries with one Protocol of the Week and one Modality of the Week so you can immediately apply gut-barrier reinforcement and intermittent senolytic clearance to slow your personal pace of aging.',
  themes: [
    {
      id: 'theme-microbiome-metabolic-adaptations',
      title: '1. Adaptive Microbiome Chemistry Counters Metabolic Aging',
      summary: 'Elevated bile salt hydrolase activity in human centenarians and engineered bacteria in 82-week-old mice restores late-life insulin sensitivity and fat-to-lean composition.'
    },
    {
      id: 'theme-immune-senescent-surveillance',
      title: '2. Reopening Immune Clearance & Chromatin Resilience',
      summary: 'Clearing Spp1+ macrophages with senolytics blocks liver tumor initiation while chromatin mapping exposes how CD8 T cells drift into suppressive dysfunction.'
    },
    {
      id: 'theme-lifespan-brain-resilience',
      title: '3. Protecting Circadian Brain Centers & Cognitive Reserve',
      summary: 'A 614,403-nucleus hypothalamic atlas and a 219,000-person 30-year cohort prove that preserving sleep-clock circuits and adult brain health lowers dementia risk.'
    }
  ],
  studies: [
    // =========================================================================
    // STUDY 1: Cell Metabolism — Centenarian Bile Salt Hydrolase (UCSD)
    // =========================================================================
    {
      number: 1,
      id: 'study-1-centenarian-bsh-microbiome',
      journal: 'Cell Metabolism',
      publishDate: 'November 16, 2026',
      headline:
        'Centenarian microbiome enzyme signature engineered into gut bacteria restores insulin sensitivity and lean mass in 82-week-old mice',
      keyStatBadge: '125 Centenarians • 82-Wk Mice Rescued',
      themeTag: 'Microbiome Bile-Acid Rescue',
      accentColor: 'emerald',
      paragraphs: [
        'For years, geroscientists assumed that age-related shifts in the gut microbiome (the trillions of bacteria living in our digestive tract) were purely signs of decay that fuel chronic inflammation. Yet intermittent fasting and caloric restriction consistently extend lifespan in part by reshaping those microbes and the bile acids they modify. Researchers at the University of California San Diego publishing in Cell Metabolism asked whether one of the hallmark microbial changes seen in extreme old age might actually be a protective adaptation rather than a defect.',
        'The team reanalyzed human microbiome and bile acid data across 280 participants, comparing 125 human centenarians against 107 older adults and 48 young adults. They focused on bile salt hydrolase (BSH), a bacterial enzyme that removes amino-acid tags such as taurine from liver-made bile acids inside the intestine, changing how those molecules signal to fat, muscle, and liver cells. To test cause and effect directly, the researchers engineered native mouse gut bacteria to produce higher luminal levels of BSH and introduced them into 82-week-old aged mice, tracking metabolic readouts at roughly 20 weeks and body composition at roughly 32 weeks after treatment.',
        'Centenarians carried a distinct signature of elevated bile acid deconjugation and higher BSH gene activity compared with younger cohorts, suggesting the pathway supports exceptional human longevity. When engineered BSH-producing bacteria colonized 82-week-old mice, treated animals showed significantly improved insulin sensitivity and modestly improved glucose tolerance by roughly 20 weeks post-intervention. By roughly 32 weeks, the BSH-boosted mice achieved lower body weight, reduced fat mass, higher lean muscle mass, stronger fat oxidation, and improved mitochondrial function compared with control animals.'
      ],
      limits:
        'The interventional experiments relied on genetically engineered native bacteria tested in 82-week-old laboratory mice rather than human volunteers, and the centenarian comparison was observational rather than a randomized clinical trial. Exact human probiotic strains, dosing schedules, and long-term safety profiles for sustained luminal bile salt hydrolase elevation still require formal clinical testing.',
      futureImplications:
        'Reframing microbiome bile acid deconjugation as a conserved protective adaptation opens a practical engineering path for live biotherapeutic medicines targeting late-life metabolic decline. Rather than attempting broad, unpredictable fecal transplants, next-generation longevity probiotics can deliver single, well-defined microbial enzymes to preserve insulin sensitivity and mitochondrial fat burning into advanced age.',
      studyUrl: 'https://doi.org/10.1016/j.cmet.2026.10.016',
      doiLabel: 'Cell Metabolism • 10.1016/j.cmet.2026.10.016',
      visualSpec: {
        defaultChartType: 'telemetry_curve',
        chartTitle: 'Engineered Microbiome BSH Activity: Metabolic & Body Composition Rescue',
        chartSubtitle: 'UCSD Cohort (125 Centenarians, 107 Older, 48 Young) + 82-Week-Old Mouse Intervention',
        sourceFigureBadge: 'SOURCE: Cell Metabolism (Nov 16, 2026) • DOI: 10.1016/j.cmet.2026.10.016 • PMID: 43038987',
        curveSpec: {
          id: 'study1_ucsd_bsh_microbiome',
          tabLabel: '🦠 Metabolic Rescue Curve',
          title: 'Insulin Sensitivity & Lean-Mass Trajectory After Engineered BSH Colonization',
          subtitle: '82-Week-Old Aged Mice Receiving Native BSH-Engineered Bacteria vs. Control Aged Mice',
          yAxisLabel: 'Metabolic Resilience',
          yAxisTicks: ['Youthful Gain', '82-Wk Baseline', 'Metabolic Decline'],
          xAxisLabels: ['82 Wks (Start)', '+8 Wks', '+16 Wks', '+20 Wks (GTT)', '+26 Wks', '+32 Wks (Body Comp)'],
          colorScheme: 'emerald_teal',
          phaseZones: [
            { x: 52, width: 140, label: 'LUMINAL BSH ENGRAFTMENT', tint: 'cyan' },
            { x: 192, width: 155, label: 'WK 20: INSULIN SENSITIVITY', tint: 'emerald' },
            { x: 347, width: 178, label: 'WK 32: LEAN MASS & MITO GAIN', tint: 'purple' }
          ],
          solidCurve: {
            label: 'Engineered BSH Bacteria Group (Improved Insulin Sensitivity & Lean Composition)',
            path: 'M 52,118 C 110,108 165,86 225,68 C 295,52 375,40 455,32 L 525,28',
            areaPath:
              'M 52,118 C 110,108 165,86 225,68 C 295,52 375,40 455,32 L 525,28 L 525,175 L 52,175 Z',
            peakHighlightPath: 'M 225,68 C 295,52 375,40 455,32 L 525,28'
          },
          secondaryCurve: {
            label: 'Control Aged Mice (Progressive Fat Accumulation & Insulin Resistance)',
            path: 'M 52,118 C 125,126 215,138 315,148 C 405,156 470,162 525,166',
            style: 'dashed_warning'
          },
          nodes: [
            {
              x: 135,
              y: 98,
              curve: 'solid',
              badge: '🧬 Centenarian BSH Signature',
              valueTag: 'n = 125 Centenarians',
              mechanismDetail:
                'Reanalysis of 280 humans revealed elevated bile salt hydrolase transcriptional activity and taurine-conjugated bile acid deconjugation in centenarians.'
            },
            {
              x: 265,
              y: 58,
              curve: 'solid',
              badge: '🩸 ~20 Weeks: Glycemic Control',
              valueTag: 'Insulin Sensitivity ↑',
              mechanismDetail:
                'Roughly 20 weeks after engineered BSH bacteria colonization, aged mice achieved significantly stronger insulin sensitivity and improved glucose tolerance.'
            },
            {
              x: 455,
              y: 32,
              curve: 'solid',
              badge: '⚡ ~32 Weeks: Body Composition',
              valueTag: 'Lean Mass & Fat Oxidation ↑',
              mechanismDetail:
                'By 32 weeks post-treatment, mice exhibited lower body weight, reduced fat mass, higher lean mass, and enhanced mitochondrial fat utilization.'
            }
          ],
          citation: {
            study: 'Dantas Machado, Zarrinpar et al., Cell Metabolism (2026)',
            pmid: '43038987',
            url: 'https://doi.org/10.1016/j.cmet.2026.10.016',
            keyMetric: 'BSH Engineered Bacteria Improve Insulin Sensitivity (Wk 20) & Lean Mass (Wk 32)'
          }
        },
        cohortBars: [
          {
            label: 'Human Centenarian Bile-Acid Deconjugation Validation (n = 125 vs. 155 Controls)',
            deltaText: 'Enriched BSH Signature',
            percentWidth: 92,
            barColorClass: 'bg-gradient-to-r from-emerald-500 to-teal-400',
            textColorClass: 'text-emerald-300'
          },
          {
            label: '82-Wk Mouse Insulin Sensitivity & Glucose Tolerance (~20 Wks Post-BSH)',
            deltaText: 'Significant Metabolic Gain',
            percentWidth: 88,
            barColorClass: 'bg-gradient-to-r from-cyan-500 to-sky-400',
            textColorClass: 'text-cyan-300'
          },
          {
            label: 'Late-Life Body Composition & Mitochondrial Fat Oxidation (~32 Wks)',
            deltaText: 'Fat Mass ↓ • Lean Mass ↑',
            percentWidth: 90,
            barColorClass: 'bg-gradient-to-r from-purple-500 to-indigo-400',
            textColorClass: 'text-purple-300'
          }
        ],
        molecularCascade: [
          {
            stepNum: 1,
            title: 'Centenarian Cohort Discovery',
            detail:
              'Cross-sectional profiling of 125 centenarians, 107 older adults, and 48 young adults links elevated microbial BSH gene activity to resilient aging.',
            accentClass: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
          },
          {
            stepNum: 2,
            title: 'Engineered Native BSH Colonization',
            detail:
              'Native commensal bacteria engineered for high bile salt hydrolase expression stably increase intestinal deconjugation of taurine-linked bile acids.',
            accentClass: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300'
          },
          {
            stepNum: 3,
            title: 'Insulin Signaling Restoration (Wk 20)',
            detail:
              'Remodeled luminal bile acid pools improve systemic insulin sensitivity and glucose tolerance in 82-week-old mice by roughly 20 weeks.',
            accentClass: 'border-purple-500/40 bg-purple-950/20 text-purple-300'
          },
          {
            stepNum: 4,
            title: 'Mitochondrial & Lean Remodeling (Wk 32)',
            detail:
              'Sustained BSH signaling drives fat oxidation, mitochondrial efficiency, lower fat mass, and preserved lean mass by 32 weeks.',
            accentClass: 'border-amber-500/40 bg-amber-950/20 text-amber-300'
          }
        ],
        trialComparison: {
          title: 'Study #1 Centenarian vs. Engineered BSH Intervention Matrix',
          headers: ['Cohort / Arm', 'Luminal BSH Status', 'Observed Metabolic Phenotype'],
          rows: [
            {
              col1: 'Human Centenarians (n = 125)',
              col2: 'Naturally elevated BSH transcription',
              col3: 'Conserved exceptional metabolic resilience',
              col3ColorClass: 'text-emerald-300 font-bold'
            },
            {
              col1: 'Aged Mice + Engineered BSH (82 Wk)',
              col2: 'Boosted native BSH bacteria',
              col3: 'Better insulin sensitivity (20w) & lean mass (32w)',
              col3ColorClass: 'text-cyan-300 font-semibold'
            },
            {
              col1: 'Control Aged Mice',
              col2: 'Unaugmented baseline microbiome',
              col3: 'Higher fat mass & progressive insulin resistance',
              col3ColorClass: 'text-slate-400'
            }
          ]
        }
      }
    },

    // =========================================================================
    // STUDY 2: Nature Aging — Senolytic Surveillance & Liver Cancer (UConn / Xu)
    // =========================================================================
    {
      number: 2,
      id: 'study-2-senolytic-liver-surveillance',
      journal: 'Nature Aging',
      publishDate: 'November 26, 2026',
      headline:
        'Intermittent dasatinib plus quercetin clears senescent liver cells and Spp1+ macrophages to block tumor initiation in aged mice',
      keyStatBadge: 'D+Q Clears Spp1+ Niche & Tumors',
      themeTag: 'Senolytic Cancer Defense',
      accentColor: 'amber',
      paragraphs: [
        'Cellular senescence, the process in which stressed cells permanently stop dividing, originally evolved as an anti-cancer brake that locks mutated cells out of the cell cycle. In young bodies, the immune system promptly tracks down and removes those senescent cells before they cause harm. Researchers publishing today in Nature Aging examined why that cleanup system breaks down with age and turns protective senescence into a launchpad for liver cancer.',
        'The team introduced the cancer-driving NRAS G12V gene mutation into liver cells (hepatocytes) of both young and aged mice to trigger oncogene-induced senescence, and also analyzed human liver tissue samples from older patients with cirrhosis and liver cancer. By tracking immune cells inside the aging liver over time, they tested whether clearing specific inflammatory macrophages or giving intermittent senolytic drugs (dasatinib plus quercetin, compounds that selectively trigger death in senescent cells) could restore immune cleanup and prevent tumors.',
        'While young mice rapidly cleared mutated senescent liver cells and stayed tumor-free, aged mice left those zombie hepatocytes lingering in the tissue. That delayed clearance triggered a sharp buildup of Spp1-positive macrophages (immune scavenger cells producing the signaling protein osteopontin), which also appeared abundantly in older human liver cancer samples and created a chronically inflamed, tumor-friendly niche. Depleting Spp1-positive macrophages accelerated senescent cell removal and blocked cancer onset, while intermittent dasatinib plus quercetin treatment partially restored hepatocyte clearance, calmed liver inflammation, and significantly lowered liver tumor incidence in aged mice.'
      ],
      limits:
        'The mechanistic causal tests and dasatinib plus quercetin interventions were performed in mouse models carrying engineered NRAS G12V liver mutations, while the human data came from observational tissue biopsies. Long-term preventive dosing schedules of prescription senolytics in healthy older humans require prospective clinical trials to weigh efficacy against side effects.',
      futureImplications:
        'Showing that aged organs develop cancer not merely from DNA mutations, but because lingering senescent cells recruit Spp1-positive macrophages into a toxic niche, strengthens the rationale for preventive senolytic medicine. Pairing targeted macrophage modulation with intermittent senolytic pulsing could become a powerful strategy to cut age-related solid-tumor risk.',
      studyUrl: 'https://doi.org/10.1038/s43587-026-01275-z',
      doiLabel: 'Nature Aging • 10.1038/s43587-026-01275-z',
      visualSpec: {
        defaultChartType: 'cohort_bars',
        chartTitle: 'Senescent Hepatocyte Surveillance & Spp1+ Macrophage Niche Blockade',
        chartSubtitle: 'Young vs. Aged Mice (NRAS G12V Model) + Human Cirrhosis / Liver Cancer Biopsies',
        sourceFigureBadge: 'SOURCE: Nature Aging (Nov 26, 2026) • DOI: 10.1038/s43587-026-01275-z • Yan, Xu et al.',
        curveSpec: {
          id: 'study2_liver_senolytic_surveillance',
          tabLabel: '🛡️ Senescence Clearance Curve',
          title: 'Oncogene-Induced Senescent Hepatocyte Clearance & Tumor Risk Trajectory',
          subtitle: 'Young Surveillance vs. Aged Spp1+ Niche Accumulation vs. Intermittent Dasatinib + Quercetin',
          yAxisLabel: 'Senescent & Tumor Burden',
          yAxisTicks: ['High Niche Risk', 'Moderate Burden', 'Cleared / Protected'],
          xAxisLabels: ['NRAS Pulse', 'Day 6', 'Day 12', 'Wk 4', 'Wk 8', 'Tumor Endpoint'],
          colorScheme: 'rose_amber',
          phaseZones: [
            { x: 52, width: 145, label: 'ONCOGENE SENESCENCE', tint: 'amber' },
            { x: 197, width: 170, label: 'SPP1+ MACROPHAGE INFLUX', tint: 'rose' },
            { x: 367, width: 158, label: 'D+Q SENOLYTIC CLEARANCE', tint: 'emerald' }
          ],
          solidCurve: {
            label: 'Aged Mice + Intermittent D+Q or Spp1+ Depletion (Restored Clearance & Lower Tumors)',
            path: 'M 52,82 C 110,64 165,60 225,84 C 285,112 355,134 435,146 L 525,152',
            areaPath:
              'M 52,82 C 110,64 165,60 225,84 C 285,112 355,134 435,146 L 525,152 L 525,175 L 52,175 Z',
            peakHighlightPath: 'M 225,84 C 285,112 355,134 435,146 L 525,152'
          },
          secondaryCurve: {
            label: 'Untreated Aged Mice (Impaired Surveillance, Spp1+ Niche & Liver Tumor Initiation)',
            path: 'M 52,82 C 115,62 185,50 265,42 C 355,34 445,28 525,24',
            style: 'dashed_warning'
          },
          nodes: [
            {
              x: 135,
              y: 66,
              curve: 'solid',
              badge: '🧬 NRAS G12V Hepatocytes',
              valueTag: 'Oncogene Senescence',
              mechanismDetail:
                'Expression of NRAS G12V forces hepatocytes into protective cell-cycle arrest, requiring rapid immune clearance.'
            },
            {
              x: 265,
              y: 42,
              curve: 'secondary',
              badge: '🔥 Aged Spp1+ Macrophage Niche',
              valueTag: 'Tumor-Prone Microenvironment',
              mechanismDetail:
                'Delayed senescent hepatocyte removal in aged mice recruits Spp1+ macrophages that sustain inflammation and tumor initiation.'
            },
            {
              x: 435,
              y: 146,
              curve: 'solid',
              badge: '🧹 Intermittent D+Q Senolysis',
              valueTag: 'Lower Tumor Incidence',
              mechanismDetail:
                'Intermittent dasatinib plus quercetin partially restores senescent cell clearance, quiets hepatic inflammation, and reduces liver tumors.'
            }
          ],
          citation: {
            study: 'Yan, Zhu, Wu, Xu et al., Nature Aging (2026)',
            pmid: '10.1038/s43587-026-01275-z',
            url: 'https://doi.org/10.1038/s43587-026-01275-z',
            keyMetric: 'D+Q & Spp1+ Depletion Restore Senescent Liver Surveillance & Cut Tumors'
          }
        },
        cohortBars: [
          {
            label: 'Young Mouse Oncogene-Induced Senescent Hepatocyte Clearance',
            deltaText: 'Rapid & Tumor-Free',
            percentWidth: 94,
            barColorClass: 'bg-gradient-to-r from-emerald-500 to-teal-400',
            textColorClass: 'text-emerald-300'
          },
          {
            label: 'Aged Mouse Spp1+ Macrophage Depletion (Clearance & Cancer Prevention)',
            deltaText: 'Surveillance Restored',
            percentWidth: 88,
            barColorClass: 'bg-gradient-to-r from-amber-500 to-orange-400',
            textColorClass: 'text-amber-300'
          },
          {
            label: 'Intermittent Dasatinib + Quercetin Senolytic Arm (Inflammation & Tumors)',
            deltaText: 'Tumor Incidence ↓',
            percentWidth: 85,
            barColorClass: 'bg-gradient-to-r from-cyan-500 to-emerald-400',
            textColorClass: 'text-cyan-300'
          }
        ],
        molecularCascade: [
          {
            stepNum: 1,
            title: 'Age-Blunted Immune Surveillance',
            detail:
              'Aged livers lose the ability to promptly clear NRAS G12V senescent hepatocytes compared with young controls.',
            accentClass: 'border-amber-500/40 bg-amber-950/20 text-amber-300'
          },
          {
            stepNum: 2,
            title: 'Spp1+ Macrophage Niche Expansion',
            detail:
              'Lingering senescent cells trigger accumulation of Spp1+ macrophages, mirrored in older human cirrhosis and liver cancer tissues.',
            accentClass: 'border-rose-500/40 bg-rose-950/20 text-rose-300'
          },
          {
            stepNum: 3,
            title: 'Dasatinib + Quercetin Senolysis',
            detail:
              'Intermittent D+Q dosing or Spp1+ macrophage depletion clears stalled senescent hepatocytes and lowers hepatic inflammation.',
            accentClass: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
          },
          {
            stepNum: 4,
            title: 'Reduced Liver Tumor Initiation',
            detail:
              'Restoring senescent cell clearance disrupts the pro-tumor inflammatory niche and significantly cuts liver tumor formation.',
            accentClass: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300'
          }
        ],
        trialComparison: {
          title: 'Study #2 Senescent Surveillance Arms (Nature Aging, Nov 26, 2026)',
          headers: ['Experimental Group', 'Macrophage / Senescent State', 'Liver Tumor Outcome'],
          rows: [
            {
              col1: 'Young Mice (NRAS G12V)',
              col2: 'Efficient senescent clearance',
              col3: 'Protected against tumor initiation',
              col3ColorClass: 'text-emerald-300 font-bold'
            },
            {
              col1: 'Aged Mice + Intermittent D+Q',
              col2: 'Restored hepatocyte clearance',
              col3: 'Lower hepatic inflammation & tumor risk',
              col3ColorClass: 'text-cyan-300 font-semibold'
            },
            {
              col1: 'Untreated Aged Mice',
              col2: 'Spp1+ macrophage buildup',
              col3: 'Steatotic HCC-like tumor progression',
              col3ColorClass: 'text-amber-300'
            }
          ]
        }
      }
    },

    // =========================================================================
    // STUDY 3: Science Immunology — CD8 T Cell Chromatin Aging & CD32b+ Tregs
    // =========================================================================
    {
      number: 3,
      id: 'study-3-cd8-chromatin-aging',
      journal: 'Science Immunology',
      publishDate: 'November 20, 2026',
      headline:
        'Epigenetic map reveals three-layer chromatin erosion in aging CD8 T cells and an emerging CD32b+ suppressor population',
      keyStatBadge: '3-Tier Chromatin Map + CD32b+ Tregs',
      themeTag: 'Immune Chromatin Rewiring',
      accentColor: 'cyan',
      paragraphs: [
        'One reason older adults face steeper risks from viral infections, cancer, and poor vaccine responses is immunosenescence, the progressive aging of the immune system. At the center of that defense network sit CD8 killer T cells, the specialized white blood cells that hunt down infected and abnormal cells. Researchers at Monash University publishing in Science Immunology asked whether aging simply wears those T cells out randomly or follows a predictable epigenetic script.',
        'The team mapped chromatin accessibility, a direct measurement of which DNA switches remain physically open and readable inside cell nuclei, across both healthy and dysfunctional CD8 T cell subsets isolated from young and aged mice. By comparing naive, virtual memory T cells (immune cells that acquire memory-like traits with age without meeting a specific pathogen), and exhausted memory T cells, they separated reversible fatigue from deep structural reprogramming.',
        'The chromatin atlas uncovered three distinct layers of regulatory loss driving T cell aging. First, dysfunctional aged CD8 T cells closed off DNA regions governing cellular stemness, stripping away their regenerative reserve. Second, exhausted memory T cells lost accessibility at restraint genes that normally keep activation balanced. Third, both senescent virtual memory T cells and exhausted memory T cells opened up terminal inhibitory switches, including strong upregulation of the inhibitory receptor gene Fcgr2b (which encodes CD32b) in a distinct subset of aged CD8 regulatory T cells that actively dampen immune responses.'
      ],
      limits:
        'This chromatin accessibility atlas was generated in young and aged mouse CD8 T cell subsets rather than human longitudinal blood cohorts. Whether blocking CD32b or epigenetically reopening stemness loci in aged human T cells safely restores vaccine and anti-tumor immunity without triggering autoimmunity remains to be tested in clinical studies.',
      futureImplications:
        'Pinpointing the exact DNA switches that lock aged killer T cells into dysfunction turns vague immune decline into actionable drug targets. Identifying CD32b-positive suppressor CD8 T cells gives immunologists a concrete surface marker to deplete or reprogram so older immune systems can maintain youthful surveillance.',
      studyUrl: 'https://doi.org/10.1126/sciimmunol.aej5412',
      doiLabel: 'Science Immunology • 10.1126/sciimmunol.aej5412',
      visualSpec: {
        defaultChartType: 'telemetry_curve',
        chartTitle: 'Three-Layer Chromatin Drift & Emergence of Aged CD32b+ CD8 Tregs',
        chartSubtitle: 'Monash University Chromatin Accessibility Atlas • Young vs. Aged Mouse CD8 Subsets',
        sourceFigureBadge: 'SOURCE: Science Immunology (Nov 20, 2026) • DOI: 10.1126/sciimmunol.aej5412 • PMID: 43063303',
        curveSpec: {
          id: 'study3_cd8_chromatin_aging',
          tabLabel: '🛡️ T-Cell Chromatin Curve',
          title: 'CD8 T-Cell Stemness Loss vs. Terminal Inhibitory Chromatin Opening With Age',
          subtitle: 'Chromatin Accessibility Across Functional Young vs. Dysfunctional Aged Tmem & TVM Subsets',
          yAxisLabel: 'Chromatin Openness',
          yAxisTicks: ['High Openness', 'Balanced Gate', 'Closed / Repressed'],
          xAxisLabels: ['Young Naive', 'Young Tmem', 'Aged Functional', 'Early Exhausted', 'Aged TVM', 'CD32b+ CD8 Treg'],
          colorScheme: 'cyan_emerald',
          phaseZones: [
            { x: 52, width: 155, label: 'STEMNESS & RESTRAINT INTACT', tint: 'emerald' },
            { x: 207, width: 165, label: 'STEMNESS & RESTRAINT LOSS', tint: 'cyan' },
            { x: 372, width: 153, label: 'FCGR2B / TERMINAL INHIBITION', tint: 'purple' }
          ],
          solidCurve: {
            label: 'Stemness & Restraint Gene Chromatin Accessibility (Declines Across Dysfunction)',
            path: 'M 52,34 C 125,38 195,52 265,86 C 345,124 435,148 525,160',
            areaPath:
              'M 52,34 C 125,38 195,52 265,86 C 345,124 435,148 525,160 L 525,175 L 52,175 Z'
          },
          secondaryCurve: {
            label: 'Terminal Inhibitory & Fcgr2b (CD32b) Accessibility (Rises in Aged CD8 Tregs)',
            path: 'M 52,158 C 135,154 225,140 315,104 C 395,68 465,42 525,32',
            style: 'crossover_partner'
          },
          nodes: [
            {
              x: 135,
              y: 39,
              curve: 'solid',
              badge: '🌱 Layer 1: Stemness Reserve',
              valueTag: 'Open in Young CD8',
              mechanismDetail:
                'Healthy young CD8 T cells maintain open chromatin at stemness loci required for proliferative renewal.'
            },
            {
              x: 265,
              y: 86,
              curve: 'solid',
              badge: '⚖️ Layer 2: Restraint Erosion',
              valueTag: 'Exhausted Tmem Shift',
              mechanismDetail:
                'Exhausted memory T cells lose chromatin accessibility at restraint genes that prevent over-differentiation.'
            },
            {
              x: 455,
              y: 44,
              curve: 'secondary',
              badge: '🚫 Layer 3: Fcgr2b / CD32b+ Treg',
              valueTag: 'Suppressive Hallmark',
              mechanismDetail:
                'Aged virtual memory T cells open terminal inhibitory loci and upregulate Fcgr2b (CD32b), forming suppressive CD8 Tregs.'
            }
          ],
          citation: {
            study: 'Thiele, La Gruta et al., Science Immunology (2026)',
            pmid: '43063303',
            url: 'https://doi.org/10.1126/sciimmunol.aej5412',
            keyMetric: '3-Level Chromatin Loss & Fcgr2b+ CD8 Treg Emergence in Immune Aging'
          }
        },
        cohortBars: [
          {
            label: 'Layer 1: Stemness Gene Chromatin Accessibility in Dysfunctional CD8 Cells',
            deltaText: 'Reduced Renewal Access',
            percentWidth: 88,
            barColorClass: 'bg-gradient-to-r from-cyan-500 to-sky-400',
            textColorClass: 'text-cyan-300'
          },
          {
            label: 'Layer 2: Differentiation Restraint Loci in Exhausted Memory T (Tmem) Cells',
            deltaText: 'Loss of Post-Activation Brake',
            percentWidth: 84,
            barColorClass: 'bg-gradient-to-r from-amber-500 to-orange-400',
            textColorClass: 'text-amber-300'
          },
          {
            label: 'Layer 3: Terminal Inhibitory & Fcgr2b (CD32b) Opening in Aged TVM Tregs',
            deltaText: 'CD8 Treg Emergence',
            percentWidth: 92,
            barColorClass: 'bg-gradient-to-r from-purple-500 to-rose-400',
            textColorClass: 'text-purple-300'
          }
        ],
        molecularCascade: [
          {
            stepNum: 1,
            title: 'Stemness Locus Closure',
            detail:
              'Dysfunctional aged CD8 T cells lose open chromatin at self-renewal genes, capping proliferative expansion.',
            accentClass: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300'
          },
          {
            stepNum: 2,
            title: 'Restraint Gate Loss in Tmem',
            detail:
              'Exhausted memory T cells lose access to restraint genes that normally curb runaway terminal differentiation.',
            accentClass: 'border-amber-500/40 bg-amber-950/20 text-amber-300'
          },
          {
            stepNum: 3,
            title: 'Terminal Inhibitory Chromatin Opening',
            detail:
              'Both senescent virtual memory T cells (TVM) and exhausted Tmem cells open inhibitory chromatin programs.',
            accentClass: 'border-rose-500/40 bg-rose-950/20 text-rose-300'
          },
          {
            stepNum: 4,
            title: 'Fcgr2b (CD32b)+ CD8 Treg Shift',
            detail:
              'Upregulated Fcgr2b marks an emerging regulatory CD8 T cell population that dampens aged immune defense.',
            accentClass: 'border-purple-500/40 bg-purple-950/20 text-purple-300'
          }
        ],
        trialComparison: {
          title: 'Study #3 Aged CD8 T-Cell Chromatin Dysfunction Tiers',
          headers: ['Regulatory Tier', 'Affected Subset', 'Chromatin Direction'],
          rows: [
            {
              col1: 'Tier 1: Stemness Genes',
              col2: 'Dysfunctional CD8 T cells',
              col3: 'Decreased accessibility (lower renewal)',
              col3ColorClass: 'text-cyan-300 font-semibold'
            },
            {
              col1: 'Tier 2: Restraint Genes',
              col2: 'Exhausted memory T (Tmem)',
              col3: 'Decreased accessibility (lost brake)',
              col3ColorClass: 'text-amber-300 font-semibold'
            },
            {
              col1: 'Tier 3: Terminal Inhibitory + Fcgr2b',
              col2: 'Aged TVM / CD8 Tregs',
              col3: 'Increased accessibility (CD32b+ shift)',
              col3ColorClass: 'text-purple-300 font-bold'
            }
          ]
        }
      }
    },

    // =========================================================================
    // STUDY 4: Nature — HypoAD Human Hypothalamus Atlas (Buck / WashU)
    // =========================================================================
    {
      number: 4,
      id: 'study-4-hypoad-brain-clock',
      journal: 'Nature',
      publishDate: 'November 18, 2026',
      headline:
        'Human brain atlas across 458 MRIs and 614,403 cell nuclei reveals circadian and metabolic switch loss in the aging hypothalamus',
      keyStatBadge: '458 MRIs • 614,403 Nuclei (HypoAD)',
      themeTag: 'Brain Circadian Control',
      accentColor: 'purple',
      paragraphs: [
        'Memory regions like the hippocampus get most of the attention in brain aging research, yet sleep fragmentation, metabolic shifts, and circadian drift often show up years before noticeable memory loss. Those core survival rhythms are governed by the hypothalamus, a compact deep-brain control hub containing specialized subregions such as the suprachiasmatic nucleus (the master biological clock). Researchers from the Buck Institute and Washington University publishing in Nature built the first comprehensive human cellular and structural map of how this region ages.',
        'The team assembled HypoAD, a multimodal atlas combining high-resolution magnetic resonance imaging (MRI) scans from 458 living individuals with single-nucleus RNA sequencing (a technique that reads gene activity inside individual cell nuclei) across 614,403 nuclei from young participants, older adults without dementia, and patients with Alzheimer\'s disease. They then applied machine-learning classifiers to identify which cell types and molecular pathways most strongly distinguish healthy aging from neurodegenerative decline.',
        'Subregions governing sleep, circadian timing, metabolism, and stress responses showed marked vulnerability in both tissue volume and gene expression across aging and Alzheimer\'s disease. At the cellular level, machine-learning models flagged inflammatory signaling and circadian rhythm regulators as top molecular predictors: microglia (the brain\'s resident immune cells) shifted into a pro-inflammatory state, while inhibitory neurons inside sleep- and circadian-regulating hypothalamic nuclei suffered the sharpest disruptions in G-protein-coupled receptor (GPCR) and cell-to-cell signaling.'
      ],
      limits:
        'HypoAD is a cross-sectional human imaging and postmortem single-nucleus transcriptomic atlas rather than an interventional drug trial, meaning it maps correlation and cellular vulnerability without proving that rescuing a single hypothalamic receptor halts dementia. Translating these molecular targets across the human blood-brain barrier remains an active challenge.',
      futureImplications:
        'Mapping 614,403 hypothalamic nuclei gives researchers a precision blueprint for treating early sleep, circadian, and metabolic symptoms of brain aging before irreversible memory loss sets in. Because GPCRs are among the most druggable targets in pharmacology, HypoAD points directly toward receptor-specific therapies and lifestyle anchors that protect deep-brain clock neurons.',
      studyUrl: 'https://doi.org/10.1038/s41586-026-11305-w',
      doiLabel: 'Nature • 10.1038/s41586-026-11305-w',
      visualSpec: {
        defaultChartType: 'cohort_bars',
        chartTitle: 'HypoAD Atlas: Human Hypothalamic Vulnerability Across Aging & Alzheimer\'s',
        chartSubtitle: '458 Living Human High-Resolution MRIs + 614,403 Single-Nucleus Transcriptomes',
        sourceFigureBadge: 'SOURCE: Nature (Nov 18, 2026) • DOI: 10.1038/s41586-026-11305-w • PMID: 43052445',
        curveSpec: {
          id: 'study4_hypoad_hypothalamus',
          tabLabel: '🧠 HypoAD Cell Shift Curve',
          title: 'Hypothalamic Sleep/Circadian Neuron Signaling vs. Microglial Inflammation',
          subtitle: 'Multimodal Trajectories Across Young, Non-Dementia Older Controls & Alzheimer\'s Disease',
          yAxisLabel: 'Pathway Integrity',
          yAxisTicks: ['Youthful Clock', 'Mid-Age Drift', 'AD Disruption'],
          xAxisLabels: ['Young Adult', 'Mid-Age', 'Older Resilient', 'Early Sleep Drift', 'Prodromal AD', 'Clinical AD'],
          colorScheme: 'purple_cyan',
          phaseZones: [
            { x: 52, width: 155, label: 'CIRCADIAN GPCR INTEGRITY', tint: 'cyan' },
            { x: 207, width: 165, label: 'VOLUMETRIC & SLEEP SHIFT', tint: 'purple' },
            { x: 372, width: 153, label: 'MICROGLIAL INFLAMMATION', tint: 'rose' }
          ],
          solidCurve: {
            label: 'Sleep & Circadian Inhibitory Neuron GPCR / Ligand-Receptor Signaling',
            path: 'M 52,32 C 125,36 195,48 265,78 C 345,112 435,142 525,158',
            areaPath:
              'M 52,32 C 125,36 195,48 265,78 C 345,112 435,142 525,158 L 525,175 L 52,175 Z'
          },
          secondaryCurve: {
            label: 'Pro-Inflammatory Microglial Activation (Key ML Predictor in HypoAD)',
            path: 'M 52,158 C 135,154 225,136 315,98 C 395,64 465,40 525,30',
            style: 'dashed_warning'
          },
          nodes: [
            {
              x: 145,
              y: 40,
              curve: 'solid',
              badge: '🧪 458 MRIs + 614,403 Nuclei',
              valueTag: 'HypoAD Atlas',
              mechanismDetail:
                'Integrates structural MRI across 458 living people with 614,403 hypothalamic nuclei from young, aged, and AD donors.'
            },
            {
              x: 275,
              y: 82,
              curve: 'solid',
              badge: '⏰ Sleep & Circadian Neurons',
              valueTag: 'GPCR Signaling Drop',
              mechanismDetail:
                'Inhibitory neurons in sleep- and circadian-regulating subregions suffer the sharpest transcriptional and ligand-receptor loss.'
            },
            {
              x: 455,
              y: 42,
              curve: 'secondary',
              badge: '🔥 Microglial Inflammatory Shift',
              valueTag: 'Top AD Predictor',
              mechanismDetail:
                'Machine-learning classifiers identify pro-inflammatory microglial transitions and circadian dysregulation as primary AD predictors.'
            }
          ],
          citation: {
            study: 'Yu, Germann, Webb et al., Nature (2026)',
            pmid: '43052445',
            url: 'https://doi.org/10.1038/s41586-026-11305-w',
            keyMetric: '458-MRI & 614,403-Nucleus Atlas Links Circadian Neuron & Microglial Shifts'
          }
        },
        cohortBars: [
          {
            label: 'HypoAD Living Human Volumetric MRI Cohort (Subregional Mapping)',
            deltaText: '458 Living Individuals',
            percentWidth: 92,
            barColorClass: 'bg-gradient-to-r from-purple-500 to-indigo-400',
            textColorClass: 'text-purple-300'
          },
          {
            label: 'Single-Nucleus Transcriptomic Atlas Scale (Young, Older & AD Brains)',
            deltaText: '614,403 Cell Nuclei',
            percentWidth: 96,
            barColorClass: 'bg-gradient-to-r from-cyan-500 to-sky-400',
            textColorClass: 'text-cyan-300'
          },
          {
            label: 'ML Predictor Signal: Circadian GPCR Disruption & Microglial Inflammation',
            deltaText: 'Sleep-Clock Neurons Hit',
            percentWidth: 88,
            barColorClass: 'bg-gradient-to-r from-rose-500 to-amber-400',
            textColorClass: 'text-rose-300'
          }
        ],
        molecularCascade: [
          {
            stepNum: 1,
            title: 'Subregional Hypothalamic Atrophy',
            detail:
              'MRI analysis of 458 individuals maps selective volume loss in subregions controlling sleep, circadian clocks, stress, and metabolism.',
            accentClass: 'border-purple-500/40 bg-purple-950/20 text-purple-300'
          },
          {
            stepNum: 2,
            title: 'Circadian Inhibitory Neuron Drift',
            detail:
              'Single-nucleus profiling across 614,403 nuclei reveals heavy transcriptional disruption in sleep- and circadian-regulating inhibitory neurons.',
            accentClass: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300'
          },
          {
            stepNum: 3,
            title: 'GPCR & Ligand-Receptor Breakdown',
            detail:
              'Loss of G-protein-coupled receptor signaling disrupts inter-neuronal coordination before late-stage cortical plaque symptoms.',
            accentClass: 'border-amber-500/40 bg-amber-950/20 text-amber-300'
          },
          {
            stepNum: 4,
            title: 'Pro-Inflammatory Microglial Shift',
            detail:
              'Microglia transition into inflammatory states flagged by machine learning as core molecular predictors of Alzheimer\'s progression.',
            accentClass: 'border-rose-500/40 bg-rose-950/20 text-rose-300'
          }
        ],
        trialComparison: {
          title: 'Study #4 HypoAD Cellular & Structural Findings (Nature, Nov 18, 2026)',
          headers: ['Hypothalamic Component', 'Observed Shift', 'Clinical Longevity Relevance'],
          rows: [
            {
              col1: 'Sleep & Circadian Nuclei',
              col2: 'Volume & inhibitory GPCR loss',
              col3: 'Explains early sleep & clock disruption',
              col3ColorClass: 'text-purple-300 font-bold'
            },
            {
              col1: 'Hypothalamic Microglia',
              col2: 'Pro-inflammatory transition',
              col3: 'Key machine-learning AD predictor',
              col3ColorClass: 'text-rose-300 font-semibold'
            },
            {
              col1: 'Metabolic & Stress Subregions',
              col2: 'Altered ligand-receptor wiring',
              col3: 'Links lifestyle habits to deep-brain health',
              col3ColorClass: 'text-cyan-300 font-semibold'
            }
          ]
        }
      }
    },

    // =========================================================================
    // STUDY 5: Nature Medicine — Generational Cognitive Reserve & -13%/Decade Dementia
    // =========================================================================
    {
      number: 5,
      id: 'study-5-generational-cognitive-dividend',
      journal: 'Nature Medicine',
      publishDate: 'November 17, 2026',
      headline:
        '30-year study of 219,000 adults links higher baseline memory and slower decline to a 13 percent per-decade drop in dementia',
      keyStatBadge: '219k Adults • -13%/Decade Dementia',
      themeTag: 'Lifespan Brain Resilience',
      accentColor: 'rose',
      paragraphs: [
        'Despite rising life expectancies, epidemiological registries across Europe and the United States have documented a remarkable public-health win: the risk of developing dementia at any given age has fallen by roughly 13 percent per decade. Scientists long debated whether later-born generations simply start older age with a higher cognitive reserve from better childhood education, or whether their brains actually lose memory more slowly once they reach their sixties, seventies, and eighties.',
        'In Nature Medicine, researchers led by Anders Fjell and Kristine Walhovd harmonized approximately 783,000 episodic-memory assessments (standardized word-list recall tests measuring everyday event memory) from roughly 219,000 participants across five major longitudinal aging cohorts in the United States and Europe followed for up to 30 years. They paired these multi-decade memory trajectories with neuroimaging substudies measuring hippocampal atrophy, the gradual shrinkage of the brain\'s core memory hub.',
        'The analysis proved that later-born generations enjoy a powerful double dividend: they enter old age with higher baseline memory capacity and experience slower cognitive decline afterward, with the steepest gains concentrated among people who would otherwise be the fastest decliners. Structural MRI scans confirmed that slower memory loss was mirrored by slower hippocampal shrinkage and lower rates of clinical impairment. Combined, these generational gains are large enough to account for the 13 percent per-decade decline in dementia incidence, demonstrating that protecting brain health across both early life and adulthood measurably slows cognitive aging.'
      ],
      limits:
        'The five cohorts analyzed were drawn from Western populations in Europe and the United States, so the exact magnitude of generational memory gains may differ in regions with distinct cardiovascular, educational, or environmental histories. Because the design is observational across birth cohorts, it cannot isolate the exact percentage contribution of individual factors like blood-pressure control versus nutrition.',
      futureImplications:
        'Confirming that both baseline brain reserve and late-life hippocampal decline rate are plastic across human generations proves that cognitive aging is modifiable at population scale. Pairing adult vascular, metabolic, and sleep protocols with early-life brain health investments can keep compounding this 13 percent per-decade dementia reduction.',
      studyUrl: 'https://doi.org/10.1038/s41591-026-04759-y',
      doiLabel: 'Nature Medicine • 10.1038/s41591-026-04759-y',
      visualSpec: {
        defaultChartType: 'telemetry_curve',
        chartTitle: 'Generational "Double Dividend": Higher Starting Memory & Slower Hippocampal Decline',
        chartSubtitle: '~783,000 Episodic Memory Assessments Across ~219,000 Adults (5 Western Cohorts, Up to 30 Yrs)',
        sourceFigureBadge: 'SOURCE: Nature Medicine (Nov 17, 2026) • DOI: 10.1038/s41591-026-04759-y • PMID: 43045795',
        curveSpec: {
          id: 'study5_generational_cognitive_dividend',
          tabLabel: '📈 30-Yr Memory Curve',
          title: 'Episodic Memory & Hippocampal Preservation Across Birth Cohorts',
          subtitle: 'Later-Born Generations vs. Earlier-Born Cohorts Followed Up to 30 Years',
          yAxisLabel: 'Episodic Memory',
          yAxisTicks: ['High Reserve', 'Mid-Age Level', 'Clinical Risk'],
          xAxisLabels: ['Age 55', 'Age 62', 'Age 68', 'Age 74', 'Age 80', 'Age 85+'],
          colorScheme: 'rose_amber',
          phaseZones: [
            { x: 52, width: 155, label: 'HIGHER ENTRY BASELINE', tint: 'emerald' },
            { x: 207, width: 170, label: 'SLOWER HIPPOCAMPAL ATROPHY', tint: 'cyan' },
            { x: 377, width: 148, label: '-13% / DECADE DEMENTIA', tint: 'rose' }
          ],
          solidCurve: {
            label: 'Later-Born Generations (Higher Starting Memory + Slower Decline & Atrophy)',
            path: 'M 52,36 C 135,40 215,50 295,66 C 375,84 455,104 525,120',
            areaPath:
              'M 52,36 C 135,40 215,50 295,66 C 375,84 455,104 525,120 L 525,175 L 52,175 Z',
            peakHighlightPath: 'M 207,48 C 295,66 375,84 455,104 L 525,120'
          },
          secondaryCurve: {
            label: 'Earlier-Born Cohorts (Lower Entry Baseline & Steeper Late-Life Slope)',
            path: 'M 52,66 C 135,78 215,96 295,120 C 375,142 455,156 525,166',
            style: 'dashed_warning'
          },
          nodes: [
            {
              x: 115,
              y: 39,
              curve: 'solid',
              badge: '🎓 Dividend 1: Entry Capacity',
              valueTag: 'Higher Baseline',
              mechanismDetail:
                'Later-born cohorts enter older adulthood with higher baseline episodic memory built across early-life development.'
            },
            {
              x: 295,
              y: 66,
              curve: 'solid',
              badge: '🧠 Dividend 2: Slower Decline',
              valueTag: 'Slower Hippocampal Loss',
              mechanismDetail:
                'Adults show longer periods of stable memory and slower hippocampal tissue shrinkage, concentrated in the fastest decliners.'
            },
            {
              x: 475,
              y: 109,
              curve: 'solid',
              badge: '📉 Population Impact',
              valueTag: '-13% / Decade Dementia',
              mechanismDetail:
                'Combined memory reserve and slower structural decline account for the 13% per-decade fall in Western dementia incidence.'
            }
          ],
          citation: {
            study: 'Fjell, Walhovd et al., Nature Medicine (2026)',
            pmid: '43045795',
            url: 'https://doi.org/10.1038/s41591-026-04759-y',
            keyMetric: '783,000 Memory Assessments Link Double Dividend to -13%/Decade Dementia Rate'
          }
        },
        cohortBars: [
          {
            label: 'Harmonized Multi-Cohort Sample Size (HRS, ELSA, SHARE, TILDA, LASA)',
            deltaText: '~219,000 Individuals',
            percentWidth: 95,
            barColorClass: 'bg-gradient-to-r from-rose-500 to-amber-400',
            textColorClass: 'text-rose-300'
          },
          {
            label: 'Longitudinal Episodic-Memory Assessments Tracked Up to 30 Years',
            deltaText: '~783,000 Assessments',
            percentWidth: 97,
            barColorClass: 'bg-gradient-to-r from-cyan-500 to-emerald-400',
            textColorClass: 'text-cyan-300'
          },
          {
            label: 'Dementia Incidence Reduction Explained by Combined Memory Dividend',
            deltaText: '-13% Per Decade',
            percentWidth: 88,
            barColorClass: 'bg-gradient-to-r from-emerald-500 to-teal-400',
            textColorClass: 'text-emerald-300'
          }
        ],
        molecularCascade: [
          {
            stepNum: 1,
            title: 'Early-Life Reserve Building',
            detail:
              'Education, nutrition, and early brain development elevate the baseline episodic memory level entering older age.',
            accentClass: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
          },
          {
            stepNum: 2,
            title: 'Adult Decline Slope Compression',
            detail:
              'Improved adult vascular, metabolic, and lifestyle conditions flatten the rate of memory loss, especially among rapid decliners.',
            accentClass: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300'
          },
          {
            stepNum: 3,
            title: 'Hippocampal Structure Preservation',
            detail:
              'Neuroimaging substudies confirm slower hippocampal atrophy tracking alongside longer periods of stable cognitive function.',
            accentClass: 'border-purple-500/40 bg-purple-950/20 text-purple-300'
          },
          {
            stepNum: 4,
            title: '-13% Per-Decade Dementia Drop',
            detail:
              'Together, higher baseline reserve and slower adulthood decline explain the multi-decade decline in dementia incidence.',
            accentClass: 'border-rose-500/40 bg-rose-950/20 text-rose-300'
          }
        ],
        trialComparison: {
          title: 'Study #5 Generational Double Dividend Breakdown (Nature Medicine, Nov 17, 2026)',
          headers: ['Lifespan Window', 'Primary Brain Effect', 'Measured Outcome'],
          rows: [
            {
              col1: 'Early-Life Development',
              col2: 'Sets peak baseline memory',
              col3: 'Higher cognitive entry into old age',
              col3ColorClass: 'text-emerald-300 font-bold'
            },
            {
              col1: 'Adulthood & Midlife',
              col2: 'Shapes rate of decline',
              col3: 'Slower hippocampal atrophy & longer stability',
              col3ColorClass: 'text-cyan-300 font-semibold'
            },
            {
              col1: 'Combined Cohort Effect',
              col2: '783k tests / 219k adults',
              col3: 'Accounts for -13% per-decade dementia rate',
              col3ColorClass: 'text-rose-300 font-bold'
            }
          ]
        }
      }
    }
  ],

  // ===========================================================================
  // PROTOCOL OF THE WEEK: Gut Microbiome Diversity & Barrier Sealing Protocol
  // ===========================================================================
  protocolOfTheWeek: {
    kind: 'protocol',
    id: 'dr_justin_sonnenburg_gut_barrier_protocol',
    discoverFamilyKey: 'protocol_gut_microbiome',
    exploreDeepLink: '/explore?mode=discover&tab=protocols&item=dr_justin_sonnenburg_gut_barrier_protocol&type=protocol',
    name: 'Gut Microbiome Diversity & Barrier Sealing Protocol',
    badgeText: '4-Step Gut-Immune Reset • Bridges Studies #1 & #4',
    stepsAndTimeBadge: '4 Steps • Daily With Meals',
    creatorName: 'Dr. Justin Sonnenburg & Dr. Christopher Gardner',
    creatorAffiliation: 'Stanford University School of Medicine',
    creatorAvatarUrl: '/images/discover/creator_sketch_avatar.jpg',
    heroImageUrl: '/images/discover/hero_gut_microbiome.jpg',
    hookStats: [
      {
        value: '-19',
        label: 'Inflammatory Cytokines',
        sublabel: 'Six daily servings of fermented foods lowered 19 inflammatory proteins including IL-6 (Cell)',
        accent: 'emerald'
      },
      {
        value: '+30%',
        label: 'Insulin Sensitivity',
        sublabel: 'Pasteurized Akkermansia muciniphila boosted human insulin sensitivity in Nature Medicine RCT',
        accent: 'cyan'
      },
      {
        value: '-35%',
        label: 'LPS Endotoxin Leak',
        sublabel: 'Mucus-layer thickening and colonocyte butyrate seal tight junctions against systemic endotoxins',
        accent: 'purple'
      }
    ],
    keyBenefits: [
      'Expands gut microbial alpha-diversity and lowers 19 inflammatory cytokines including IL-6 within 10 weeks',
      'Directly reinforces the gut-metabolic axis highlighted by Study #1 in Cell Metabolism',
      'Thickens the protective colonic mucus layer and seals tight junctions to cut circulating LPS endotoxins by 35 percent',
      'Supplies colonocytes with butyrate fuel while protecting blood-brain and hypothalamic homeostasis'
    ],
    oneLinePromise:
      'Combine 6 daily servings of live fermented foods with pasteurized Akkermansia, microencapsulated tributyrin, and zinc carnosine to expand microbial diversity, seal the gut barrier, and quiet systemic inflammation.',
    whyIncluded:
      'Study #1 (Cell Metabolism, November 16, 2026) analyzed 125 centenarians and 82-week-old mice to prove that beneficial gut-microbe enzymes restore late-life insulin sensitivity and body composition, while Study #4 (Nature, November 18, 2026) linked brain inflammation to hypothalamic clock breakdown. Dr. Justin Sonnenburg\'s Stanford Cell clinical trial protocol is the most validated human daily stack to boost microbial diversity, lower 19 inflammatory cytokines, and seal the gut barrier tonight.',
    pubmedLinks: [
      {
        label: 'Wastyk & Sonnenburg, Cell (PMID: 34256014)',
        pmid: '34256014',
        url: 'https://pubmed.ncbi.nlm.nih.gov/34256014/'
      },
      {
        label: 'Depommier et al., Nature Medicine (PMID: 31263284)',
        pmid: '31263284',
        url: 'https://pubmed.ncbi.nlm.nih.gov/31263284/'
      },
      {
        label: 'Canani et al., Nutrients (PMID: 31464303)',
        pmid: '31464303',
        url: 'https://pubmed.ncbi.nlm.nih.gov/31464303/'
      }
    ],
    levlScoreOptimal: '+5.6 LEVL',
    levlScoreBeginner: '+3.4 LEVL',
    curveKey: 'gut_microbiome_fermented_diversity',
    curveSpec: {
      id: 'newsletter_protocol_gut_microbiome',
      tabLabel: '🦠 Diversity vs. IL-6 Curve',
      title: 'Stanford Fermented Food & Barrier Protocol: Alpha-Diversity vs. Systemic IL-6',
      subtitle: '6 Servings/Day Fermented Foods + Pasteurized Akkermansia + Tributyrin Butyrate (10-Week RCT)',
      yAxisLabel: 'Diversity & Cytokines',
      yAxisTicks: ['Peak Diversity', 'Baseline', '-19 Cytokines (IL-6)'],
      xAxisLabels: ['Baseline', 'Week 2', 'Week 4', 'Week 6', 'Week 8', 'Week 10 (Stanford RCT)'],
      colorScheme: 'emerald_teal',
      phaseZones: [
        { x: 52, width: 145, label: 'FERMENTED SEEDING', tint: 'cyan' },
        { x: 197, width: 170, label: 'MUCIN & BUTYRATE SEAL', tint: 'emerald' },
        { x: 367, width: 158, label: '-19 CYTOKINES DROPPED', tint: 'purple' }
      ],
      solidCurve: {
        label: 'Gut Microbiome Alpha-Diversity & Mucin Barrier Integrity (Rising Across 10 Weeks)',
        path: 'M 52,135 C 125,125 205,98 295,68 C 385,42 455,28 525,24',
        areaPath:
          'M 52,135 C 125,125 205,98 295,68 C 385,42 455,28 525,24 L 525,175 L 52,175 Z',
        peakHighlightPath: 'M 295,68 C 385,42 455,28 525,24'
      },
      secondaryCurve: {
        label: '19 Inflammatory Cytokines Including IL-6 & LPS Endotoxemia (Falling)',
        path: 'M 52,48 C 125,58 205,85 295,115 C 385,142 455,155 525,160',
        style: 'crossover_partner'
      },
      nodes: [
        {
          x: 165,
          y: 112,
          curve: 'solid',
          badge: '🥣 Weeks 1 to 4: Fermented Shift',
          valueTag: '6 Servings / Day',
          mechanismDetail:
            'Unpasteurized kefir, kimchi, sauerkraut, yogurt, and kombucha supply live lactic-acid bacteria and postbiotic acids across meals.'
        },
        {
          x: 345,
          y: 54,
          curve: 'solid',
          badge: '🛡️ Weeks 6 to 8: Mucin & Tight Seal',
          valueTag: 'Akkermansia + Tributyrin',
          mechanismDetail:
            'Pasteurized Akkermansia activates TLR2 mucin renewal while enteric tributyrin fuels colonocytes and tight-junction assembly.'
        },
        {
          x: 525,
          y: 160,
          curve: 'secondary',
          badge: '📉 Week 10: Cytokine Drop',
          valueTag: '-19 Inflammatory Proteins',
          mechanismDetail:
            'Stanford RCT participants consuming fermented foods monotonically increased alpha-diversity and lowered 19 inflammatory cytokines including IL-6.'
        }
      ],
      citation: {
        study: 'Wastyk, Sonnenburg et al., Cell (2021) • Depommier et al., Nat Med (2019)',
        pmid: '34256014',
        url: 'https://pubmed.ncbi.nlm.nih.gov/34256014/',
        keyMetric: 'Increased Microbiome Diversity & Reduced 19 Inflammatory Cytokines'
      }
    },
    onsetPhases: [
      {
        phase: 'Phase 1: Luminal Acidification & Comfort',
        window: 'Days 3 to 14',
        detail: 'Gradual introduction of 2 to 6 fermented servings and zinc carnosine steadies digestion and lowers post-meal bloating.'
      },
      {
        phase: 'Phase 2: Mucin Thickness & Barrier Seal',
        window: 'Weeks 3 to 6',
        detail: 'Pasteurized Akkermansia and tributyrin support goblet-cell mucin secretion and lower circulating LPS endotoxins.'
      },
      {
        phase: 'Phase 3: Systemic Cytokine & Metabolic Reset',
        window: 'Weeks 8 to 12+',
        detail: 'Microbiome alpha-diversity expands while systemic IL-6, hs-CRP, and fasting insulin sensitivity improve.'
      }
    ],
    vectorScores: [
      { vectorName: 'Chronic Inflammation', score: 94, effectStat: '-19 Cytokines (IL-6) & -35% LPS Leak', color: '#10b981' },
      { vectorName: 'Metabolic Health', score: 88, effectStat: '+30% Insulin Sensitivity & GLP-1 Tone', color: '#06b6d4' },
      { vectorName: 'Heart Health', score: 78, effectStat: 'Lowers Endothelial TLR4 Plaque Trigger', color: '#38bdf8' },
      { vectorName: 'Brain Longevity', score: 74, effectStat: 'Shields Blood-Brain Barrier & Vagal Tone', color: '#a855f7' }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'High-Diversity Fermented Foods Across Meals',
        timingAndFrequency: 'Distributed Across Meals • Daily',
        optimalDoseBadge: '6 Servings/Day (Kefir, Kimchi, Kraut)',
        beginnerDoseBadge: '2–3 Servings/Day (2-Wk Ramp)',
        optimalInstruction:
          'Consume 6 small servings of live, unpasteurized fermented foods spread across meals (for example: 2 oz kefir at breakfast, 2 tbsp sauerkraut or kimchi at lunch, 4 oz kombucha afternoon, 1 tbsp miso or natto at dinner).',
        beginnerInstruction:
          'Start with 2 to 3 daily servings of live yogurt, kefir, or sauerkraut during Weeks 1 to 2 before building up to 6 servings.'
      },
      {
        stepNumber: 2,
        title: 'Pasteurized Akkermansia muciniphila',
        timingAndFrequency: 'With First Solid Meal • Daily',
        optimalDoseBadge: '10 Billion Pasteurized Cells AM',
        beginnerDoseBadge: '10B Cells AM or Polyphenol Fiber',
        optimalInstruction:
          'Take 1 capsule containing 10 billion pasteurized Akkermansia muciniphila cells with your first meal so the intact Amuc_1100 outer membrane protein activates enterocyte TLR2 mucin secretion.',
        beginnerInstruction:
          'Pair morning fermented foods with polyphenol-rich berries or add 10 billion pasteurized Akkermansia cells with breakfast.'
      },
      {
        stepNumber: 3,
        title: 'Microencapsulated Tributyrin (Colonocyte Butyrate)',
        timingAndFrequency: 'First Meal & Dinner • Daily',
        optimalDoseBadge: '500 mg Twice Daily With Food (1,000 mg)',
        beginnerDoseBadge: '500 mg Once Daily With Dinner',
        optimalInstruction:
          'Take 500 mg enteric-coated tributyrin with your first meal and 500 mg with dinner (swallow whole without chewing) to deliver butyrate directly to colonic cells for tight-junction repair.',
        beginnerInstruction:
          'Begin with a single 500 mg enteric-coated tributyrin capsule with dinner for 7 days before adding the morning dose.'
      },
      {
        stepNumber: 4,
        title: 'Zinc Carnosine Mucosal Restitution Support',
        timingAndFrequency: 'Waking & Pre-Bed Between Meals • 8–12 Wk Cycle',
        optimalDoseBadge: '75 mg Twice Daily (Empty Stomach)',
        beginnerDoseBadge: '75 mg Once Daily Before Bed',
        optimalInstruction:
          'Take 75 mg zinc carnosine (polaprezinc) upon waking and 75 mg before bed between meals so the chelated polymer adheres to mucosal lining and accelerates epithelial repair.',
        beginnerInstruction:
          'Take 75 mg zinc carnosine once nightly before bed for an 8-week mucosal repair cycle.'
      }
    ],
    beginnerScalingNote:
      'Ramp fermented foods gradually from 2 servings to 6 servings over 14 days to let gut motility adapt smoothly, and add tributyrin and zinc carnosine one week at a time.',
    cautions:
      'Individuals with histamine intolerance, severe small intestinal bacterial overgrowth (SIBO), or copper deficiency should introduce fermented foods and zinc carnosine slowly under clinician guidance.',
    disclaimer: 'Educational content only, not medical advice.'
  },

  // ===========================================================================
  // MODALITY OF THE WEEK: Hit-and-Run Fisetin + Quercetin Senolytic Pulse
  // ===========================================================================
  modalityOfTheWeek: {
    kind: 'modality',
    id: 'fisetin_quercetin_senolytic_pulse',
    discoverFamilyKey: 'senolytic_clearance',
    exploreDeepLink: '/explore?mode=discover&tab=modalities&item=fisetin_quercetin_senolytic_pulse&type=modality',
    name: 'Hit-and-Run Fisetin + Quercetin Senolytic Pulse',
    badgeText: '2-Day Monthly Zombie-Cell Pulse • Bridges Studies #2 & #3',
    stepsAndTimeBadge: '4 Steps • 2 Days / Month',
    creatorName: 'Dr. James Kirkland & Dr. Tamara Tchkonia',
    creatorAffiliation: 'Mayo Clinic Kogod Center on Aging',
    creatorAvatarUrl: '/images/discover/creator_sketch_avatar.jpg',
    heroImageUrl: '/images/discover/hero_senolytic_clearance.jpg',
    hookStats: [
      {
        value: '-35% to -62%',
        label: 'Senescent Burden',
        sublabel: 'Short oral hit-and-run senolytic pulsing cleared human p16INK4a+ cells (EBioMedicine)',
        accent: 'emerald'
      },
      {
        value: '3.5×–4.5×',
        label: 'EVOO Absorption',
        sublabel: 'Co-ingesting lipophilic flavonols with extra virgin olive oil multiplies plasma uptake',
        accent: 'cyan'
      },
      {
        value: '2 Days/Mo',
        label: 'Hit-and-Run Rhythm',
        sublabel: '28-day drug-free recovery window lets healthy progenitor stem cells repopulate cleanly',
        accent: 'amber'
      }
    ],
    keyBenefits: [
      'Targets pro-survival BCL-2/BCL-xL pathways in stalled senescent cells without continuous daily dosing',
      'Directly mirrors Study #2 (Nature Aging, November 26, 2026), which used intermittent quercetin-based senolysis to clear aged hepatocytes',
      'Lowers circulating senescence-associated secretory phenotype (SASP) inflammatory signals such as IL-6 and MMP-9',
      'Preserves a full 28-day washout period each month so healthy dividing tissues regenerate uninhibited'
    ],
    oneLinePromise:
      'Pulse high-dose Fisetin and Quercetin alongside 1 tablespoon of extra virgin olive oil for just 2 consecutive days per month to clear senescent zombie cells while leaving healthy tissues undisturbed.',
    whyIncluded:
      'Study #2 (Nature Aging, November 26, 2026) demonstrated that intermittent senolytic therapy containing quercetin restores immune clearance of senescent liver cells and lowers tumor formation, while Study #3 (Science Immunology, November 20, 2026) highlighted how aging tissue stalls into chronic inflammatory dysfunction. The Mayo Clinic Hit-and-Run Fisetin plus Quercetin pulse translates that intermittent clearance principle into a structured, non-prescription longevity protocol.',
    pubmedLinks: [
      {
        label: 'Yousefzadeh et al., EBioMedicine (PMID: 30289008)',
        pmid: '30289008',
        url: 'https://pubmed.ncbi.nlm.nih.gov/30289008/'
      },
      {
        label: 'Hickson et al., EBioMedicine (PMID: 31542391)',
        pmid: '31542391',
        url: 'https://pubmed.ncbi.nlm.nih.gov/31542391/'
      },
      {
        label: 'Kirkland & Tchkonia, J Intern Med (PMID: 32686219)',
        pmid: '32686219',
        url: 'https://pubmed.ncbi.nlm.nih.gov/32686219/'
      }
    ],
    levlScoreOptimal: '+4.8 LEVL',
    levlScoreBeginner: '+2.9 LEVL',
    curveKey: 'senolytic_hit_and_run_clearance',
    curveSpec: {
      id: 'newsletter_modality_senolytic_pulse',
      tabLabel: '🧹 30-Day Senolytic Pulse',
      title: 'Hit-and-Run Senolytic Pulse: Zombie-Cell Apoptosis & 28-Day Stem Renewal',
      subtitle: '2-Day High-Dose Fisetin (20 mg/kg) + Quercetin + EVOO vs. Daily Micro-Dosing',
      yAxisLabel: 'Senescent Cell Burden',
      yAxisTicks: ['100% SASP Burden', '60% (-40% Cleared)', 'Progenitor Renewal'],
      xAxisLabels: ['Pre-Pulse', 'Day 1–2 (Pulse)', 'Day 5', 'Day 14', 'Day 21', 'Day 30 (Reset)'],
      colorScheme: 'emerald_teal',
      phaseZones: [
        { x: 95, width: 95, label: '48H APOPTOSIS PULSE', tint: 'amber' },
        { x: 190, width: 335, label: '28-DAY PROGENITOR REGENERATION', tint: 'emerald' }
      ],
      solidCurve: {
        label: 'Monthly 2-Day High-Dose Pulse (Crosses SCAP Threshold → -40% Zombie Cells)',
        path: 'M 52,42 L 105,42 C 135,48 165,125 215,138 C 285,148 395,146 525,135',
        areaPath:
          'M 52,42 L 105,42 C 135,48 165,125 215,138 C 285,148 395,146 525,135 L 525,175 L 52,175 Z',
        peakHighlightPath: 'M 105,42 C 135,48 165,125 215,138'
      },
      secondaryCurve: {
        label: 'Daily Low-Dose Micro-Dosing (Never Crosses Senescent Apoptosis Threshold)',
        path: 'M 52,42 C 175,45 325,48 525,52',
        style: 'dashed_warning'
      },
      nodes: [
        {
          x: 135,
          y: 65,
          curve: 'solid',
          badge: '💊 Day 1 to 2: Pulse + EVOO',
          valueTag: 'SCAP Inhibition',
          mechanismDetail:
            'Only a concentrated 2-day bolus paired with dietary lipids crosses the threshold to disable BCL-2 and BCL-xL survival shields inside senescent cells.'
        },
        {
          x: 215,
          y: 138,
          curve: 'solid',
          badge: '🧹 Day 5 to 11: Macrophage Cleanup',
          valueTag: '-35% to -62% Cleared',
          mechanismDetail:
            'Apoptotic senescent cells are cleared by immune macrophages over 5 to 11 days, lowering circulating SASP cytokines.'
        },
        {
          x: 415,
          y: 142,
          curve: 'solid',
          badge: '🌱 Day 7 to 30: Tissue Recovery',
          valueTag: '28-Day Washout',
          mechanismDetail:
            'Senescent cells take 4 to 6 weeks to re-accumulate, allowing healthy tissue stem cells 28 full days to repair without drug exposure.'
        }
      ],
      citation: {
        study: 'Kirkland & Tchkonia (2020) • Hickson et al., EBioMedicine (2019)',
        pmid: '32686219',
        url: 'https://pubmed.ncbi.nlm.nih.gov/32686219/',
        keyMetric: 'Intermittent 2-Day Hit-and-Run Pulses Clear Senescent Cells Safely'
      }
    },
    onsetPhases: [
      {
        phase: 'Phase 1: SCAP Survival Blockade',
        window: 'Days 1 to 2 (Pulse Weekend)',
        detail: 'High-concentration fisetin and quercetin transiently inhibit BCL-2/BCL-xL anti-apoptotic survival pathways inside senescent cells.'
      },
      {
        phase: 'Phase 2: Macrophage Clearance & SASP Drop',
        window: 'Days 5 to 14',
        detail: 'Immune scavenger cells clear apoptotic zombie cells and circulating inflammatory cytokines decline.'
      },
      {
        phase: 'Phase 3: Progenitor Renewal Window',
        window: 'Days 15 to 30',
        detail: 'Healthy tissue stem cells replenish cleared niches during the 28-day washout before the next monthly pulse.'
      }
    ],
    vectorScores: [
      { vectorName: 'Cellular Longevity', score: 92, effectStat: '-35% to -62% p16INK4a+ Burden', color: '#10b981' },
      { vectorName: 'Chronic Inflammation', score: 89, effectStat: 'Lowers SASP (IL-6, TNF-α, MMP-9)', color: '#06b6d4' },
      { vectorName: 'Cancer Defense', score: 82, effectStat: 'Clears Pro-Tumorigenic Senescent Niche', color: '#f59e0b' },
      { vectorName: 'Metabolic Health', score: 78, effectStat: 'Reduces Adipose Senescent Inflammation', color: '#a855f7' }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Pick Two Consecutive Monthly Pulse Days',
        timingAndFrequency: 'First Weekend of Month • 2 Consecutive Days',
        optimalDoseBadge: '2 Days / Month (Sat + Sun)',
        beginnerDoseBadge: '2 Days / Quarter Entry Pulse',
        optimalInstruction:
          'Schedule two consecutive low-stress weekend days once per month (for example, the first Saturday and Sunday of each month) so your body completes the 48-hour pulse cleanly.',
        beginnerInstruction:
          'Begin with a single 2-day weekend pulse once every 6 to 8 weeks to assess digestive comfort and recovery.'
      },
      {
        stepNumber: 2,
        title: 'Pair With 1 Tbsp Extra Virgin Olive Oil',
        timingAndFrequency: 'Midday Lipid-Containing Meal • Days 1 & 2',
        optimalDoseBadge: '1 Tbsp EVOO (3.5×–4.5× Uptake)',
        beginnerDoseBadge: '1 Tbsp EVOO or Avocado Fat',
        optimalInstruction:
          'Always take fisetin and quercetin alongside 1 tablespoon of cold-pressed extra virgin olive oil (or a lipid-rich meal) to boost micellar lymphatic absorption by 3.5- to 4.5-fold.',
        beginnerInstruction:
          'Take your capsules in the middle of a fat-containing lunch with 1 tablespoon of olive oil.'
      },
      {
        stepNumber: 3,
        title: 'Administer Fisetin + Quercetin Pulse Dose',
        timingAndFrequency: 'Morning / Midday Bolus • Days 1 & 2 Only',
        optimalDoseBadge: '20 mg/kg Fisetin + 1,000 mg Quercetin',
        beginnerDoseBadge: '500 mg Fisetin + 500 mg Quercetin',
        optimalInstruction:
          'Take 20 mg/kg fisetin (typically 1,200 to 1,600 mg for a 60 to 80 kg adult, or equivalent liposomal formulation) plus 1,000 mg quercetin dihydrate or phytosome on Day 1 and Day 2.',
        beginnerInstruction:
          'Start at a gentler 500 mg fisetin plus 500 mg quercetin dose on Day 1 and Day 2 before scaling toward Mayo Clinic clinical trial weights.'
      },
      {
        stepNumber: 4,
        title: 'Observe the 28-Day Washout & Renewal Window',
        timingAndFrequency: 'Days 3 to 30 • Zero High-Dose Senolytics',
        optimalDoseBadge: '28 Days Drug-Free + Hydration',
        beginnerDoseBadge: '28+ Days Normal Nutrition',
        optimalInstruction:
          'Stop high-dose senolytics completely for the remaining 28 days of the month, prioritizing 8 hours of sleep, protein intake, and hydration while healthy progenitor cells repopulate cleared tissues.',
        beginnerInstruction:
          'Return immediately to your baseline nutrition, sleep, and exercise routine for at least 4 weeks between pulses.'
      }
    ],
    beginnerScalingNote:
      'Never run high-dose senolytics every day; start with 500 mg fisetin plus 500 mg quercetin with 1 tablespoon of olive oil for 2 days, then wait a full 28 to 42 days before repeating.',
    cautions:
      'Adults taking prescription anticoagulants (such as warfarin), antiplatelet drugs, CYP3A4-metabolized medications, or immunosuppressants, as well as anyone actively healing from surgery or pregnant, should consult their physician before using high-dose quercetin or fisetin.',
    disclaimer: 'Educational content only, not medical advice.'
  },

  closingParagraph:
    'From 125 human centenarians pointing the way toward engineered microbiome enzymes that restore late-life insulin sensitivity and lean mass, and intermittent senolytics clearing Spp1-positive macrophages to block liver tumor initiation, to a three-layer chromatin map of aging killer T cells, a 614,403-nucleus human hypothalamus atlas, and a 219,000-person 30-year study proving a 13 percent per-decade decline in dementia incidence, longevity science is rapidly mapping how our organs coordinate aging. While next-generation live biotherapeutics and precision immunotherapies advance toward clinics, stacking daily fermented gut-barrier nutrition with intermittent hit-and-run senolytic hygiene keeps your metabolic, immune, and brain networks aligned on the fastest trajectory toward longevity escape velocity.',
  aboutLevlParagraph:
    'LEVL is the precision longevity operating system built to help you measure, schedule, and optimize the daily protocols that slow your pace of aging. Explore interactive biological telemetry curves, personalize your daily modality stack across all eight vectors of longevity, and track your real-time LEVL Pace of Aging Score at levlhealth.com.'
}

export const OUTPACE_AGING_ISSUE_04: OutpaceAgingIssue = {
  issueNumber: 4,
  shortSlug: 'edition-4',
  slug: 'issue-04-exercise-acidification-talhesin-rabit-proteome',
  title: 'Outpace Aging: LEVL Weekly Longevity Roundup',
  catalogHeadline:
    'Exercise Acidification & Multi-Organ Senescence, Artificial Egg Cohesin (74.1%), 1.48M-Patient AI Proteomes, Canine NMN vs. Rapamycin & Bone Telomere Gene Therapy',
  subtitle:
    'Exercise Thresholds, Reproductive Chromosome Cohesion, AI Proteomic Clocks, Cross-Species Geroprotectors & Daily Protocols for Longevity Escape Velocity',
  dateLabel: 'December 3, 2026',
  isoDate: '2026-12-03',
  readTimeLabel: '7 min read',
  levSnapshot: {
    optimalDate: 'March 2036',
    optimalShiftText: '22 days closer this week',
    activeDate: 'November 2041',
    activeShiftText: '14 days closer this week',
    poaOptimal: '0.648',
    poaActive: '0.83',
    poaShiftText: '-0.0026 yr/yr this week'
  },
  levStateOfPlayParagraph:
    'Geroscience is rapidly sharpening its precision: rather than treating aging as vague wear and tear, researchers are identifying exact physical thresholds, artificial chromosome repairs, and population-scale AI blood estimators that turn biological maintenance into measurable engineering. Over the past ten days, five peer-reviewed breakthroughs in Cell Metabolism, Science, Science Translational Medicine, Aging Cell, and Advanced Science mapped how muscle pH, egg chromosome tethers, routine electronic health records, large-animal geroprotectors, and osteocyte telomeres govern healthspan across organs.',
  levStateOfPlayExpandedNote:
    'On the live LEVL x FutureGraph Observatory this week, Metaculus Question #6592 (152 forecasters) held steady near mid-2053 while Manifold Markets priced a 33.8 percent chance of frontier escape velocity by 2036, 47.8 percent odds that at least one person alive today crosses it, and 10.6 percent odds before 2030. Combined with five peer-reviewed studies spanning exercise acidification thresholds, TALhesin egg cohesion rescue, and 1.48M-patient proteomic AI inference, our conservative Optimal Protocol (99th-percentile) Longevity Escape Velocity intercept moved 22 days closer to March 2036 (and 14 days closer to November 2041 for Active Health 80th-percentile adopters), improving the Optimal Pace of Aging benchmark by 0.0026 to 0.648 biological years per calendar year (and 0.830 for Active Health adopters).',
  introSummaryParagraph:
    'This week, we examine why moderate exercise decelerates aging whereas excessive muscle acidification sends a secreted protein signal that stresses distant skin, lung, and heart cells, how an engineered molecular glue called TALhesin restored chromosome accuracy in aged mouse eggs from 46.7 percent back to 74.1 percent, and how Stanford researchers inferred plasma proteomes from routine electronic health records across more than 1.48 million patients to capture organ-specific aging. We also compare stem cells, NMN, and rapamycin head to head in 18 aged retired police dogs and uncover how mechanical bone loading protects osteocyte telomeres. At the end of this issue, we translate those mechanisms into our Protocol of the Week (LIFTMOR Osteogenic Loading) and Modality of the Week (Zone 2 Steady-State Cardio) so you can capture mitochondrial and skeletal longevity without overtraining.',
  socialLeadHook: {
    headline: 'Can Working Out Too Hard Actually Speed Up Aging?',
    subheadline:
      'In ~456,000 adults, moderate exercise consistently slowed biological aging, while extreme, unbuffered endurance stress acidified muscles and sent an aging protein signal (EPDR1) to skin, lungs, and heart.'
  },
  themes: [
    {
      id: 'theme-dose-calibrated-stress',
      title: '1. Calibrated Mechanical & Metabolic Stress Slows Aging',
      summary:
        'Staying below the muscle-acidifying EPDR1 threshold and loading bone above 1,500 microstrain preserves mitochondria and osteocyte telomeres.'
    },
    {
      id: 'theme-precision-structural-repair',
      title: '2. Engineered Molecular Tethers & Targeted Gene Rescue',
      summary:
        'Separase-cleavable TALhesin rescues aged egg chromosome separation while bone-targeted AAV-DSS-Macf1 protects osteocyte TERT transcription.'
    },
    {
      id: 'theme-population-ai-and-canines',
      title: '3. AI Proteomic Clocks & Large-Animal Validation',
      summary:
        'RABIT brings plasma-level risk prediction to 1.48M clinical records while an 18-dog trial proves cMSCs, NMN, and rapamycin share anti-inflammatory convergence.'
    }
  ],
  studies: [
    // =========================================================================
    // STUDY 1: Cell Metabolism — Muscle Acidification & EPDR1-LRP1 Senescence
    // =========================================================================
    {
      number: 1,
      id: 'study-1-exercise-acidification-epdr1',
      journal: 'Cell Metabolism',
      publishDate: 'December 2, 2026',
      headline:
        'Population data in ~456,000 adults reveals how excessive muscle acidification triggers EPDR1-driven multi-organ senescence',
      socialHeadline:
        'Moderate exercise slows aging, while muscle-acidifying overtraining can speed it up',
      socialSummary:
        'Tracking ~456,000 UK Biobank adults and marathon runners revealed a J-shaped aging curve. Extreme muscle acid buildup releases a blood protein (EPDR1) that stresses skin, lung, and heart cells, and buffering that acid with sodium bicarbonate blocked the effect in mice.',
      keyStatBadge: '~456k Cohort • J-Shaped Curve',
      themeTag: 'Exercise Threshold Biology',
      accentColor: 'emerald',
      paragraphs: [
        'Regular physical activity is one of the strongest known protectors of human healthspan, yet clinicians have long wondered whether pushing endurance volume past recovery capacity can backfire. Publishing in Cell Metabolism, researchers at Central South University, the Chinese Academy of Sciences, and Naval Medical University analyzed two large human cohorts, The Human Phenome Atlas (THPA, 578 participants) and the UK Biobank (roughly 456,000 participants), alongside a dedicated marathon runner cohort and mouse exercise models.',
        'Across both human populations, the team found a nonlinear, J-shaped relationship between exercise volume and biological aging traits, with facial skin aging serving as a visible readout. Moderate training consistently slowed aging phenotypes, whereas excessive strenuous training was linked to accelerated multi-organ senescence (a state where stressed cells stop dividing cleanly and release inflammatory signals). In the marathon cohort, circulating levels of a muscle-secreted protein called EPDR1 (Ependymin-related protein 1) rose alongside signs of accelerated skin aging.',
        'Tracing the mechanism in mice and cultured cells, the authors showed that excessive exercise drives anaerobic glycolysis and lowers pH inside skeletal muscle. This tissue acidification triggers liquid-liquid phase separation (the spontaneous formation of concentrated protein droplets inside a cell) of the RNA-binding protein YBX1, which teams up with eIF4E to boost EPDR1 translation. Secreted EPDR1 then travels through the bloodstream and binds LRP1 receptors on fibroblasts in skin, lung, and heart tissue, impairing mitochondria and inducing cellular senescence. Crucially, buffering muscle acidification with oral sodium bicarbonate suppressed this cascade and prevented multi-organ aging phenotypes in mice.'
      ],
      limits:
        'Human cohort associations in THPA, the UK Biobank, and the marathon group are observational and cannot isolate exact individual overtraining thresholds across different fitness levels. Oral sodium bicarbonate rescue was demonstrated in mouse models of excessive exercise rather than in a randomized human longevity trial.',
      futureImplications:
        'Identifying the pH-dependent YBX1-EPDR1-LRP1 signaling axis turns exercise prescription into precision dosing rather than a blind more-is-better race. Measuring circulating EPDR1 or training primarily below the lactate acidification ceiling can help athletes capture mitochondrial gains while preventing multi-organ stress.',
      studyUrl: 'https://doi.org/10.1016/j.cmet.2026.11.005',
      doiLabel: 'Cell Metabolism • 10.1016/j.cmet.2026.11.005',
      visualSpec: {
        defaultChartType: 'telemetry_curve',
        chartTitle: 'J-Shaped Exercise Aging Curve: Moderate Zone 2 vs. Acidifying Overtraining',
        chartSubtitle: 'THPA (n = 578), UK Biobank (~456,000), Marathon Cohort & Mouse Sodium Bicarbonate Rescue',
        sourceFigureBadge: 'SOURCE: Cell Metabolism (Dec 2, 2026) • DOI: 10.1016/j.cmet.2026.11.005 • PMID: 43126135',
        curveSpec: {
          id: 'study1_exercise_epdr1_curve',
          tabLabel: '🏃 J-Shaped Aging Curve',
          title: 'Exercise Volume vs. Multi-Organ Senescence & EPDR1 Signaling',
          subtitle: 'Moderate Aerobic Output vs. Acidifying Overtraining & Bicarbonate Buffering',
          yAxisLabel: 'Senescence & EPDR1',
          yAxisTicks: ['Elevated EPDR1', 'Baseline Risk', 'Protected Zone'],
          xAxisLabels: ['Sedentary', 'Light Walk', 'Optimal Zone 2', 'High Threshold', 'Excessive Load', 'Bicarbonate Rescue'],
          colorScheme: 'emerald_teal',
          phaseZones: [
            { x: 52, width: 175, label: 'OPTIMAL ADAPTATION', tint: 'emerald' },
            { x: 227, width: 155, label: 'LACTATE & pH DROP', tint: 'amber' },
            { x: 382, width: 143, label: 'EPDR1-LRP1 / BUFFERING', tint: 'cyan' }
          ],
          solidCurve: {
            label: 'Unbuffered Exercise Aging Trajectory (Optimal Protection Followed by J-Curve Upturn)',
            path: 'M 52,92 C 115,126 175,150 235,146 C 305,140 365,92 435,44 L 525,36',
            areaPath:
              'M 52,92 C 115,126 175,150 235,146 C 305,140 365,92 435,44 L 525,36 L 525,175 L 52,175 Z',
            peakHighlightPath: 'M 115,126 C 175,150 235,146 285,134'
          },
          secondaryCurve: {
            label: 'Oral Sodium Bicarbonate / Buffered Acidosis (Blocks YBX1-EPDR1 Senescence)',
            path: 'M 235,146 C 310,144 405,140 525,136',
            style: 'crossover_partner'
          },
          nodes: [
            {
              x: 205,
              y: 148,
              curve: 'solid',
              badge: '💚 Optimal Sweet Spot',
              valueTag: 'Lowest Aging Phenotypes',
              mechanismDetail:
                'Moderate aerobic exercise in UK Biobank (~456,000) and THPA (n = 578) minimizes multi-organ and skin aging phenotypes without muscle acidification.'
            },
            {
              x: 425,
              y: 50,
              curve: 'solid',
              badge: '⚠️ Acidification Trigger',
              valueTag: 'YBX1 LLPS → EPDR1 ↑',
              mechanismDetail:
                'Low muscle pH triggers YBX1 liquid-liquid phase separation, increasing EPDR1 secretion that acts on LRP1 receptors in skin, lung, and heart fibroblasts.'
            },
            {
              x: 525,
              y: 136,
              curve: 'secondary',
              badge: '🛡️ Bicarbonate Blockade',
              valueTag: 'Multi-Organ Rescue',
              mechanismDetail:
                'Oral sodium bicarbonate neutralizes muscle acidification in mice, suppressing EPDR1 release and preventing systemic senescence.'
            }
          ],
          citation: {
            study: 'Guo, Huang, Wang, Zheng et al., Cell Metabolism (2026)',
            pmid: '43126135',
            url: 'https://doi.org/10.1016/j.cmet.2026.11.005',
            keyMetric: 'J-Shaped Exercise Aging Curve Mediated by Muscle pH → YBX1 → EPDR1 → LRP1'
          }
        },
        cohortBars: [
          {
            label: 'UK Biobank & THPA Human Exercise-Aging Validation',
            deltaText: '~456,000 + 578 Adults',
            percentWidth: 96,
            barColorClass: 'bg-gradient-to-r from-emerald-500 to-teal-400',
            textColorClass: 'text-emerald-300'
          },
          {
            label: 'Circulating EPDR1 Link to Skin Aging in Marathon Cohort',
            deltaText: 'Positive Biomarker Link',
            percentWidth: 84,
            barColorClass: 'bg-gradient-to-r from-amber-500 to-orange-400',
            textColorClass: 'text-amber-300'
          },
          {
            label: 'Multi-Organ Senescence Prevention via Oral Sodium Bicarbonate (Mice)',
            deltaText: 'Axis Suppressed',
            percentWidth: 90,
            barColorClass: 'bg-gradient-to-r from-cyan-500 to-sky-400',
            textColorClass: 'text-cyan-300'
          }
        ],
        molecularCascade: [
          {
            stepNum: 1,
            title: 'Excessive Glycolytic Acidification',
            detail:
              'Over-threshold intense exercise drops skeletal muscle pH via sustained anaerobic glycolysis.',
            accentClass: 'border-amber-500/40 bg-amber-950/20 text-amber-300'
          },
          {
            stepNum: 2,
            title: 'YBX1 Phase Separation',
            detail:
              'Acidic pH triggers YBX1 liquid-liquid phase separation and YBX1-eIF4E assembly to boost Epdr1 translation.',
            accentClass: 'border-purple-500/40 bg-purple-950/20 text-purple-300'
          },
          {
            stepNum: 3,
            title: 'EPDR1-LRP1 Distant Signaling',
            detail:
              'Secreted EPDR1 binds LRP1 receptors on skin, lung, and heart fibroblasts, impairing mitochondria and driving senescence.',
            accentClass: 'border-rose-500/40 bg-rose-950/20 text-rose-300'
          },
          {
            stepNum: 4,
            title: 'Bicarbonate pH Neutralization',
            detail:
              'Oral sodium bicarbonate buffers muscle pH, halts EPDR1 surge, and prevents multi-organ aging phenotypes in mice.',
            accentClass: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
          }
        ],
        trialComparison: {
          title: 'Study #1 Exercise Dose-Response & Mechanistic Cohorts (Cell Metabolism, Dec 2, 2026)',
          headers: ['Study Layer', 'Model / Cohort', 'Observed Outcome'],
          rows: [
            {
              col1: 'Population Epidemiology',
              col2: 'THPA (578) & UK Biobank (~456k)',
              col3: 'Nonlinear J-shaped aging association',
              col3ColorClass: 'text-emerald-300 font-bold'
            },
            {
              col1: 'Endurance Biomarker',
              col2: 'Human marathon cohort',
              col3: 'Serum EPDR1 tracks skin-aging phenotypes',
              col3ColorClass: 'text-amber-300 font-semibold'
            },
            {
              col1: 'Preclinical Rescue',
              col2: 'Oral sodium bicarbonate in mice',
              col3: 'Blocks YBX1-EPDR1-LRP1 & organ senescence',
              col3ColorClass: 'text-cyan-300 font-bold'
            }
          ]
        }
      }
    },

    // =========================================================================
    // STUDY 2: Science — TALhesin Artificial Cohesin Restores Aged Eggs
    // =========================================================================
    {
      number: 2,
      id: 'study-2-talhesin-aged-egg-cohesion',
      journal: 'Science',
      publishDate: 'November 26, 2026',
      headline:
        'Engineered TALhesin molecular glue restores aged mouse egg chromosome cohesion from 46.7 percent back to 74.1 percent',
      socialHeadline:
        'Synthetic "molecular glue" lifts chromosome accuracy in older eggs from 46.7% back to 74.1%',
      socialSummary:
        'As eggs age, the protein rings holding chromosomes together wear down, driving fertility decline after 35. Researchers engineered a cleavable replacement tether (TALhesin) that restored older mouse egg accuracy to young-egg levels (74.1% vs. 74.7%) and bound donated human eggs.',
      keyStatBadge: '46.7% → 74.1% Cohesion',
      themeTag: 'Reproductive Rejuvenation',
      accentColor: 'cyan',
      paragraphs: [
        'Female reproductive aging is one of the earliest biological clocks to tick in humans, with fertility declining steeply from roughly age 35 onward. The main culprit is not a shortage of energy alone, but structural chromosome fragility: eggs progressively lose cohesin (the ring-shaped protein complex that holds sister chromatids, the two identical DNA copies of a chromosome, together until fertilization). Without enough cohesin, sister chromatids split apart too early, creating eggs with incorrect chromosome numbers (aneuploidy).',
        'In Science, Alexandre Webster, Melina Schuh, and colleagues at the Max Planck Institute for Multidisciplinary Sciences engineered an artificial cohesion replacement system called TALhesin. Built using DNA-binding TAL effector proteins, TALhesin acts like a programmable molecular tether that physically links sister chromatids together inside aged eggs. Crucially, the team built a separase-cleavable sequence directly into the tether so the cell\'s own natural division enzyme, separase, cuts the artificial bond right on schedule during anaphase.',
        'In aged mouse eggs, untreated controls showed only 46.7 percent normal chromatid cohesion without premature separation. Introducing TALhesin lifted intact cohesion to 74.1 percent, virtually matching the 74.7 percent baseline observed in young mouse eggs. Moving toward clinical relevance, the researchers also demonstrated that the engineered cohesion tether can bind and link chromosomes in donated unfertilized human eggs.'
      ],
      limits:
        'Functional rescue of premature sister chromatid separation was quantified in aged mouse oocytes, whereas human testing was limited to chromosome-tethering proof of principle in donated unfertilized eggs rather than live embryo development or clinical IVF birth outcomes. Long-term developmental safety and delivery protocols must be validated before clinical use.',
      futureImplications:
        'Proving that age-depleted structural protein complexes inside human oocytes can be replaced by cleavable synthetic tethers opens an entirely new engineering avenue for reproductive longevity. Future refinement of TALhesin delivery could dramatically cut age-related aneuploidy and miscarriage rates in women pursuing motherhood later in life.',
      studyUrl: 'https://doi.org/10.1126/science.aei5852',
      doiLabel: 'Science • 10.1126/science.aei5852',
      visualSpec: {
        defaultChartType: 'cohort_bars',
        chartTitle: 'TALhesin Artificial Cohesion System: Aged Mouse Egg Restoration vs. Young Baseline',
        chartSubtitle: 'Percent of Mammalian Oocytes Without Premature Sister Chromatid Separation (PSSC)',
        sourceFigureBadge: 'SOURCE: Science (Nov 26, 2026) • DOI: 10.1126/science.aei5852 • PMID: 43097647',
        curveSpec: {
          id: 'study2_talhesin_cohesion_curve',
          tabLabel: '🧬 Chromatid Cohesion Reset',
          title: 'Scheduled Chromatid Tethering & Separase Cleavage Across Meiosis',
          subtitle: 'Aged Untreated Oocytes vs. TALhesin-Rescued Aged & Young Baseline Oocytes',
          yAxisLabel: 'Intact Cohesion (%)',
          yAxisTicks: ['75% (Young)', '60%', '45% (Aged)'],
          xAxisLabels: ['GV Arrest', 'NEBD', 'Metaphase I', 'Anaphase I (Cleavage)', 'Metaphase II', 'Egg Accuracy'],
          colorScheme: 'cyan_emerald',
          phaseZones: [
            { x: 52, width: 175, label: 'TALHESIN CHROMOSOME TETHER', tint: 'cyan' },
            { x: 227, width: 145, label: 'SEPARASE CLEAVAGE', tint: 'purple' },
            { x: 372, width: 153, label: '74.1% INTACT COHESION', tint: 'emerald' }
          ],
          solidCurve: {
            label: 'TALhesin-Treated Aged Mouse Eggs (74.1% Intact Cohesion, Matching 74.7% Young)',
            path: 'M 52,42 C 145,42 255,44 355,44 C 425,44 475,45 525,45',
            areaPath:
              'M 52,42 C 145,42 255,44 355,44 C 425,44 475,45 525,45 L 525,175 L 52,175 Z',
            peakHighlightPath: 'M 255,44 C 355,44 445,45 525,45'
          },
          secondaryCurve: {
            label: 'Untreated Aged Mouse Eggs (Cohesin Loss Drives 46.7% Intact Cohesion)',
            path: 'M 52,46 C 145,68 235,106 345,134 C 425,146 475,152 525,154',
            style: 'dashed_warning'
          },
          nodes: [
            {
              x: 150,
              y: 43,
              curve: 'solid',
              badge: '🔗 Synthetic Glue Lock',
              valueTag: 'TAL Effector Tether',
              mechanismDetail:
                'TALhesin physically bridges sister chromatids to compensate for age-related loss of endogenous cohesin rings.'
            },
            {
              x: 300,
              y: 44,
              curve: 'solid',
              badge: '✂️ Scheduled Release',
              valueTag: 'Separase Cleavable',
              mechanismDetail:
                'An engineered separase cleavage motif lets the cell deactivate TALhesin cleanly at anaphase onset without locking chromosomes.'
            },
            {
              x: 525,
              y: 45,
              curve: 'solid',
              badge: '🎯 Youthful Parity',
              valueTag: '74.1% vs 74.7% Young',
              mechanismDetail:
                'Aged mouse eggs rose from 46.7% to 74.1% error-free cohesion, matching young control eggs (74.7%) and translating to human oocyte tethering.'
            }
          ],
          citation: {
            study: 'Webster, Schuh et al., Science (2026)',
            pmid: '43097647',
            url: 'https://doi.org/10.1126/science.aei5852',
            keyMetric: 'Intact Sister Chromatid Cohesion Restored From 46.7% to 74.1% in Aged Eggs'
          }
        },
        cohortBars: [
          {
            label: 'Young Control Mouse Eggs (Normal Chromatid Cohesion Baseline)',
            deltaText: '74.7% Intact',
            percentWidth: 94,
            barColorClass: 'bg-gradient-to-r from-emerald-500 to-teal-400',
            textColorClass: 'text-emerald-300'
          },
          {
            label: 'Aged Mouse Eggs + TALhesin Engineered Cohesion System',
            deltaText: '74.1% Intact',
            percentWidth: 93,
            barColorClass: 'bg-gradient-to-r from-cyan-500 to-sky-400',
            textColorClass: 'text-cyan-300'
          },
          {
            label: 'Untreated Aged Mouse Eggs (Premature Separation Vulnerability)',
            deltaText: '46.7% Intact',
            percentWidth: 59,
            barColorClass: 'bg-gradient-to-r from-rose-500 to-amber-500',
            textColorClass: 'text-rose-300'
          }
        ],
        molecularCascade: [
          {
            stepNum: 1,
            title: 'Age-Driven Cohesin Depletion',
            detail:
              'After roughly age 35 in humans, oocyte cohesin degrades, raising premature sister chromatid separation (PSSC).',
            accentClass: 'border-rose-500/40 bg-rose-950/20 text-rose-300'
          },
          {
            stepNum: 2,
            title: 'TALhesin Artificial Tethering',
            detail:
              'DNA-binding TAL effector dimers physically clamp sister chromatids together across meiotic maturation.',
            accentClass: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300'
          },
          {
            stepNum: 3,
            title: 'Separase-Timed Deactivation',
            detail:
              'An engineered separase-cleavable linker ensures clean separation on cue during anaphase without entangling chromosomes.',
            accentClass: 'border-purple-500/40 bg-purple-950/20 text-purple-300'
          },
          {
            stepNum: 4,
            title: '74.1% Cohesion & Human Proof',
            detail:
              'Aged mouse egg accuracy jumps from 46.7% to 74.1% (young baseline 74.7%) with successful human chromosome tethering.',
            accentClass: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
          }
        ],
        trialComparison: {
          title: 'Study #2 Oocyte Chromosome Cohesion Benchmark (Science, Nov 26, 2026)',
          headers: ['Oocyte Cohort', 'Intervention', 'Intact Cohesion Rate'],
          rows: [
            {
              col1: 'Untreated Aged Mouse Eggs',
              col2: 'Endogenous depleted cohesin',
              col3: '46.7% intact cohesion',
              col3ColorClass: 'text-rose-300 font-semibold'
            },
            {
              col1: 'TALhesin Aged Mouse Eggs',
              col2: 'Separase-cleavable artificial tether',
              col3: '74.1% intact cohesion',
              col3ColorClass: 'text-cyan-300 font-bold'
            },
            {
              col1: 'Young Mouse Eggs + Human Proof',
              col2: 'Young baseline / Human oocyte tether',
              col3: '74.7% young • Human binding verified',
              col3ColorClass: 'text-emerald-300 font-bold'
            }
          ]
        }
      }
    },

    // =========================================================================
    // STUDY 3: Science Translational Medicine — RABIT AI EHR Proteomes (1.48M+)
    // =========================================================================
    {
      number: 3,
      id: 'study-3-rabit-ehr-proteome-aging',
      journal: 'Science Translational Medicine',
      publishDate: 'November 25, 2026',
      headline:
        'RABIT AI infers blood proteomes from routine health records across 1.48M+ patients, boosting 5-year disease prediction up to 70.3%',
      socialHeadline:
        'Stanford AI reads hidden organ aging from routine doctor records across 1.48M+ patients',
      socialSummary:
        'Measuring thousands of blood proteins is expensive, yet standard medical records already exist for millions. Stanford’s RABIT model maps routine records into blood-protein aging space, boosting 5-year disease prediction across 14 conditions by up to 70.3%.',
      keyStatBadge: '1.48M+ Patients • +70.3% AUPRC',
      themeTag: 'AI Proteomic Aging Clocks',
      accentColor: 'purple',
      paragraphs: [
        'Measuring thousands of plasma proteins (the proteome, the dynamic collection of proteins circulating in blood) reveals organ-by-organ biological aging years before symptoms appear, yet running high-plex proteomic assays on every hospital patient remains expensive and rare. By contrast, longitudinal electronic health records (EHRs, covering routine labs, diagnoses, medications, and vitals) already exist for millions of people. In Science Translational Medicine, Stanford researchers David Seong, Tony Wyss-Coray, Nima Aghaeepour, and colleagues introduced RABIT (Real-world AI-based Biomarker Inference Technology) to bridge that gap.',
        'RABIT learns a mapping between longitudinal EHR histories and high-dimensional plasma proteomics from patients who have both measurements, allowing the model to project ordinary clinical records into an inferred proteomic representation space. The authors validated these biologically augmented EHR profiles in an internal cohort of 449,223 individuals and an independent external US health system cohort of 1,038,419 patients.',
        'Inferred RABIT proteomes closely mirrored directly measured plasma protein patterns and outperformed raw EHR inputs alone. Adding RABIT representations improved 5-year disease onset prediction across 14 conditions by a mean adjusted AUPRC (area under the precision-recall curve, a strict accuracy score for rare clinical events) gain of 33.7 percent in the 449,223-person cohort and 70.3 percent in the 1,038,419-patient external cohort. RABIT also reproduced organ-specific biological aging changes and beat established clinical risk models for chronic kidney disease progression, major adverse cardiovascular events, and lung cancer immunotherapy response.'
      ],
      limits:
        'RABIT infers proteomic representations from clinical patterns recorded in electronic health records, meaning it depends on longitudinal EHR completeness and can miss rare molecular shifts absent from routine clinical history. Prospective randomized deployment is still needed to confirm that RABIT-guided interventions alter long-term outcomes.',
      futureImplications:
        'Projecting standard medical records into proteomic aging space lets health systems and longevity clinics screen millions of existing patients for accelerated organ aging at near-zero marginal assay cost. This approach can identify high-risk adults years earlier for targeted preventive trials and follow-up blood-based multi-omic testing.',
      studyUrl: 'https://doi.org/10.1126/scitranslmed.aeh7963',
      doiLabel: 'Science Translational Medicine • 10.1126/scitranslmed.aeh7963',
      visualSpec: {
        defaultChartType: 'cohort_bars',
        chartTitle: 'RABIT EHR-to-Proteome Inference: 5-Year Disease Prediction Across 14 Conditions',
        chartSubtitle: 'Internal Cohort (n = 449,223) and External Health System Cohort (n = 1,038,419)',
        sourceFigureBadge: 'SOURCE: Science Translational Medicine (Nov 25, 2026) • DOI: 10.1126/scitranslmed.aeh7963 • PMID: 43084641',
        curveSpec: {
          id: 'study3_rabit_proteome_curve',
          tabLabel: '🧠 AI Proteome Scaling',
          title: '5-Year Risk Stratification: Standard EHR vs. RABIT Proteome Augmentation',
          subtitle: 'Mean Adjusted AUPRC Gains Across 14 Diseases & Organ-Specific Aging Readouts',
          yAxisLabel: 'Predictive Precision',
          yAxisTicks: ['+70.3% Gain', '+33.7% Gain', 'EHR Baseline'],
          xAxisLabels: ['Raw EHR', 'Proteome Projection', '14-Disease Panel', 'CKD & MACE', 'Organ Aging', '1.04M External'],
          colorScheme: 'purple_cyan',
          phaseZones: [
            { x: 52, width: 155, label: 'EHR → PROTEOME SPACE', tint: 'cyan' },
            { x: 207, width: 165, label: '+33.7% INTERNAL (449K)', tint: 'purple' },
            { x: 372, width: 153, label: '+70.3% EXTERNAL (1.04M)', tint: 'emerald' }
          ],
          solidCurve: {
            label: 'RABIT-Augmented EHR Profiles (Organ Aging + 5-Year Onset Prediction)',
            path: 'M 52,148 C 125,134 195,104 275,82 C 365,58 445,38 525,26',
            areaPath:
              'M 52,148 C 125,134 195,104 275,82 C 365,58 445,38 525,26 L 525,175 L 52,175 Z',
            peakHighlightPath: 'M 275,82 C 365,58 445,38 525,26'
          },
          secondaryCurve: {
            label: 'Unaugmented Standard EHR Risk Baseline',
            path: 'M 52,148 C 155,146 315,142 525,136',
            style: 'dashed_warning'
          },
          nodes: [
            {
              x: 135,
              y: 132,
              curve: 'solid',
              badge: '🔬 Paired Training',
              valueTag: 'EHR + Plasma Olink/Soma',
              mechanismDetail:
                'Learns latent plasma proteome geometry from patients with paired longitudinal medical records and measured blood proteomics.'
            },
            {
              x: 275,
              y: 82,
              curve: 'solid',
              badge: '📊 Internal Validation',
              valueTag: '+33.7% AUPRC (n = 449,223)',
              mechanismDetail:
                'Boosted 5-year disease onset prediction across 14 conditions by +33.7% mean adjusted AUPRC while resolving organ-specific aging trajectories.'
            },
            {
              x: 525,
              y: 26,
              curve: 'solid',
              badge: '🏥 External Health System',
              valueTag: '+70.3% AUPRC (n = 1,038,419)',
              mechanismDetail:
                'Generalized to over one million external patients with a +70.3% mean adjusted AUPRC lift across 14 conditions and beat clinical scores for CKD and MACE.'
            }
          ],
          citation: {
            study: 'Seong, Wyss-Coray, Aghaeepour et al., Sci Transl Med (2026)',
            pmid: '43084641',
            url: 'https://doi.org/10.1126/scitranslmed.aeh7963',
            keyMetric: '+33.7% (449k) and +70.3% (1.04M) Mean Adjusted AUPRC for 5-Yr Disease Onset'
          }
        },
        cohortBars: [
          {
            label: 'External Cohort 5-Yr Prediction Gain Across 14 Diseases (n = 1,038,419)',
            deltaText: '+70.3% Adj. AUPRC',
            percentWidth: 96,
            barColorClass: 'bg-gradient-to-r from-purple-500 to-indigo-400',
            textColorClass: 'text-purple-300'
          },
          {
            label: 'Internal Cohort 5-Yr Prediction Gain Across 14 Diseases (n = 449,223)',
            deltaText: '+33.7% Adj. AUPRC',
            percentWidth: 82,
            barColorClass: 'bg-gradient-to-r from-cyan-500 to-sky-400',
            textColorClass: 'text-cyan-300'
          },
          {
            label: 'Organ Aging, CKD Progression, MACE & Anti-PD-1 Response',
            deltaText: 'Beats Clinical Models',
            percentWidth: 91,
            barColorClass: 'bg-gradient-to-r from-emerald-500 to-teal-400',
            textColorClass: 'text-emerald-300'
          }
        ],
        molecularCascade: [
          {
            stepNum: 1,
            title: 'Paired EHR + Proteome Learning',
            detail:
              'Projects routine longitudinal labs, vitals, and diagnosis histories into high-dimensional plasma proteomic space.',
            accentClass: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300'
          },
          {
            stepNum: 2,
            title: 'Organ-Specific Aging Reconstruction',
            detail:
              'Inferred proteomes closely match measured blood proteins and capture organ-level biological aging signals.',
            accentClass: 'border-purple-500/40 bg-purple-950/20 text-purple-300'
          },
          {
            stepNum: 3,
            title: '14-Disease 5-Year Forecasting',
            detail:
              'Delivers +33.7% (n = 449,223) and +70.3% (n = 1,038,419) adjusted AUPRC improvements over unaugmented records.',
            accentClass: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
          },
          {
            stepNum: 4,
            title: 'Small-Cohort Hypothesis Scaling',
            detail:
              'Extends discovery signatures, such as CMV immune states in brain tumors, onto million-patient clinical datasets.',
            accentClass: 'border-amber-500/40 bg-amber-950/20 text-amber-300'
          }
        ],
        trialComparison: {
          title: 'Study #3 RABIT Multi-Cohort Validation (Science Translational Medicine, Nov 25, 2026)',
          headers: ['Validation Tier', 'Sample Size', 'Measured Performance'],
          rows: [
            {
              col1: 'Internal Paired-EHR Validation',
              col2: 'n = 449,223 patients',
              col3: '+33.7% mean adj. AUPRC (14 conditions)',
              col3ColorClass: 'text-purple-300 font-bold'
            },
            {
              col1: 'External US Health System',
              col2: 'n = 1,038,419 patients',
              col3: '+70.3% mean adj. AUPRC (14 conditions)',
              col3ColorClass: 'text-emerald-300 font-bold'
            },
            {
              col1: 'Specialty Clinical Endpoints',
              col2: 'CKD, MACE, NSCLC anti-PD-1',
              col3: 'Outperforms established clinical models',
              col3ColorClass: 'text-cyan-300 font-semibold'
            }
          ]
        }
      }
    },

    // =========================================================================
    // STUDY 4: Aging Cell — Aged Dog Comparison: cMSCs vs. NMN vs. Rapamycin
    // =========================================================================
    {
      number: 4,
      id: 'study-4-canine-msc-nmn-rapamycin',
      journal: 'Aging Cell',
      publishDate: 'December 1, 2026',
      headline:
        'Head-to-head trial in 18 aged dogs shows stem cells, NMN, and rapamycin lower IL-6 and TNF-alpha while converging on immune youthfulness',
      socialHeadline:
        'Stem cells, NMN, and rapamycin all lowered aging inflammation in 18 older police dogs',
      socialSummary:
        'In a head-to-head trial in retired working dogs (~65 in human years), all three longevity therapies improved heart resilience and reduced inflammatory markers IL-6 and TNF-alpha, converging on younger immune-cell gene patterns through different pathways.',
      keyStatBadge: '18 Aged Dogs • 3 Geroprotectors',
      themeTag: 'Translational Dog Trial',
      accentColor: 'amber',
      paragraphs: [
        'Closing the gap between inbred laboratory mice and free-living humans requires large-animal models that share our environment and complex multi-morbidity patterns. In Aging Cell, researchers conducted a prospective molecular and physiological comparison of three flagship geroprotectors in 18 aged retired police dogs (Belgian Malinois and Chinese Kunming breeds averaging 9 years old, roughly equivalent to 65 human years).',
        'The dogs were assigned to receive intravenous allogeneic umbilical-cord canine mesenchymal stem cells (cMSCs, 5 x 10^7 cells on Days 1 and 30, n = 6), oral nicotinamide mononucleotide (NMN, 2.5 grams per dog every 48 hours, n = 5), or oral rapamycin (3 milligrams per dog every 48 hours, n = 6), with paired blood sampling before treatment and 15 days after the second cMSC window. All three regimens proved clinically safe and well tolerated.',
        'Physiologically, every treatment significantly increased heart rate reserve (a measure of cardiovascular autonomic responsiveness), with cMSCs and NMN also reducing mean resting heart rate, and all three significantly lowered blood levels of the aging inflammatory cytokines IL-6 and TNF-alpha. Whole-blood RNA sequencing across 10 paired dogs revealed that although each therapy engaged distinct primary pathways, cell cycle for cMSCs, bioenergetics for NMN, and DNA repair for rapamycin, all three converged on attenuating immunosenescence (age-related immune decline), spotlighting CCRL2, TOX, PYCR1, and NRG2 as shared modifiable biomarkers.'
      ],
      limits:
        'The study enrolled 18 retired working dogs without a parallel untreated control group sampled across identical timepoints, and only 10 dogs yielded paired high-quality RNA sequencing libraries across the three arms. Longer follow-up trials with placebo controls are needed to confirm durability and lifespan impact.',
      futureImplications:
        'Demonstrating that three mechanistically different longevity interventions, stem cells, NAD+ precursors, and mTOR inhibition, converge on lower IL-6, lower TNF-alpha, higher heart rate reserve, and shared immune gene remodeling in large mammals strengthens the biological rationale for rational combination geroprotectors in both companion dogs and humans.',
      studyUrl: 'https://doi.org/10.1111/acel.70868',
      doiLabel: 'Aging Cell • 10.1111/acel.70868',
      visualSpec: {
        defaultChartType: 'telemetry_curve',
        chartTitle: 'Aged Canine Geroprotector Trial: Shared Convergence Across cMSCs, NMN & Rapamycin',
        chartSubtitle: '18 Retired Police Dogs (~9 Yrs / ~65 Human Yrs Equivalent) Evaluated via ELISA & RNA-Seq',
        sourceFigureBadge: 'SOURCE: Aging Cell (Dec 1, 2026) • DOI: 10.1111/acel.70868 • PMID: 43116519',
        curveSpec: {
          id: 'study4_canine_geroprotectors_curve',
          tabLabel: '🐕 3-Arm Canine Convergence',
          title: 'Convergent Attenuation of Immunosenescence & Cytokines Across 3 Interventions',
          subtitle: 'cMSCs (5×10^7 IV) vs. NMN (2.5 g q48h) vs. Rapamycin (3 mg q48h) in Aged Dogs',
          yAxisLabel: 'Immune & Cardiac Resilience',
          yAxisTicks: ['Youthful Shift', 'Aged Baseline', 'Inflammaging'],
          xAxisLabels: ['Day 0 Baseline', 'Day 10', 'Day 20', 'Day 30 (Dose 2)', 'Day 40', 'Day 45 Readout'],
          colorScheme: 'amber_cyan',
          phaseZones: [
            { x: 52, width: 155, label: 'DIVERGENT PATHWAY ENTRY', tint: 'amber' },
            { x: 207, width: 165, label: 'IL-6 & TNF-α SUPPRESSION', tint: 'cyan' },
            { x: 372, width: 153, label: 'IMMUNOSENESCENCE RESET', tint: 'emerald' }
          ],
          solidCurve: {
            label: 'Convergent Resilience Index (Heart Rate Reserve ↑, IL-6/TNF-α ↓, TOX ↓, PYCR1 ↑)',
            path: 'M 52,138 C 125,124 205,94 285,72 C 365,50 445,36 525,28',
            areaPath:
              'M 52,138 C 125,124 205,94 285,72 C 365,50 445,36 525,28 L 525,175 L 52,175 Z',
            peakHighlightPath: 'M 285,72 C 365,50 445,36 525,28'
          },
          secondaryCurve: {
            label: 'Circulating Pro-Inflammatory Cytokines (IL-6 & TNF-α Trajectory)',
            path: 'M 52,52 C 125,64 205,92 285,118 C 365,138 445,152 525,160',
            style: 'crossover_partner'
          },
          nodes: [
            {
              x: 135,
              y: 120,
              curve: 'solid',
              badge: '🧬 Distinct Upstream Paths',
              valueTag: 'cMSC / NMN / Rapa',
              mechanismDetail:
                'cMSCs activated cell-cycle/hematopoietic pathways, NMN drove bioenergetics, and rapamycin engaged DNA repair.'
            },
            {
              x: 285,
              y: 72,
              curve: 'solid',
              badge: '❤️ Physiological Gain',
              valueTag: 'Heart Rate Reserve ↑',
              mechanismDetail:
                'All 3 cohorts increased heart rate reserve, while cMSCs and NMN also lowered mean heart rate and all 3 cut plasma IL-6 and TNF-alpha.'
            },
            {
              x: 525,
              y: 28,
              curve: 'solid',
              badge: '🛡️ Shared Biomarkers',
              valueTag: 'CCRL2, TOX, PYCR1, NRG2',
              mechanismDetail:
                'Transcriptomic screening across 10 paired dogs identified shared immunosenescence remodeling centered on CCRL2, TOX, PYCR1, and NRG2.'
            }
          ],
          citation: {
            study: 'Zeng, Wang et al., Aging Cell (2026)',
            pmid: '43116519',
            url: 'https://doi.org/10.1111/acel.70868',
            keyMetric: '18 Aged Dogs: cMSCs, NMN & Rapamycin Lower IL-6/TNF-α & Remodel Immunosenescence'
          }
        },
        cohortBars: [
          {
            label: 'Heart Rate Reserve Gain Across All 3 Cohorts (18 Aged Police Dogs)',
            deltaText: 'Significant Increase (3/3 Arms)',
            percentWidth: 92,
            barColorClass: 'bg-gradient-to-r from-amber-500 to-yellow-400',
            textColorClass: 'text-amber-300'
          },
          {
            label: 'Circulating IL-6 & TNF-alpha Reduction (16 Paired ELISA Samples)',
            deltaText: 'Significant Drop (3/3 Arms)',
            percentWidth: 89,
            barColorClass: 'bg-gradient-to-r from-emerald-500 to-teal-400',
            textColorClass: 'text-emerald-300'
          },
          {
            label: 'Shared Immunosenescence Gene Remodeling (CCRL2, TOX, PYCR1, NRG2)',
            deltaText: '4 Key Biomarkers Validated',
            percentWidth: 86,
            barColorClass: 'bg-gradient-to-r from-cyan-500 to-sky-400',
            textColorClass: 'text-cyan-300'
          }
        ],
        molecularCascade: [
          {
            stepNum: 1,
            title: 'cMSCs (5×10^7 IV, Days 1 & 30)',
            detail:
              'Stimulated cell-cycle and hematopoietic programs, lowered resting HR, and regulated NRG2 and TOX.',
            accentClass: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
          },
          {
            stepNum: 2,
            title: 'NMN (2.5 g Oral q48h)',
            detail:
              'Activated bioenergetic and immune pathways, upregulated PYCR1, downregulated TOX and CD160, and lowered resting HR.',
            accentClass: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300'
          },
          {
            stepNum: 3,
            title: 'Rapamycin (3 mg Oral q48h)',
            detail:
              'Engaged immune and DNA-repair transcriptional programs, increased heart rate reserve, and lowered IL-6 and TNF-alpha.',
            accentClass: 'border-purple-500/40 bg-purple-950/20 text-purple-300'
          },
          {
            stepNum: 4,
            title: 'Shared Immune Youthfulness',
            detail:
              'All three interventions converged on attenuated immunosenescence across 18 dogs averaging 65 human-equivalent years.',
            accentClass: 'border-amber-500/40 bg-amber-950/20 text-amber-300'
          }
        ],
        trialComparison: {
          title: 'Study #4 Prospective 3-Arm Canine Trial Design (Aging Cell, Dec 1, 2026)',
          headers: ['Intervention Arm', 'Dosing & Schedule', 'Primary Transcriptomic & Physiological Signature'],
          rows: [
            {
              col1: 'Allogeneic cMSCs (n = 6)',
              col2: '5×10^7 cells IV (Days 1 & 30)',
              col3: 'Cell cycle + NRG2; HR ↓, IL-6/TNF-α ↓',
              col3ColorClass: 'text-emerald-300 font-bold'
            },
            {
              col1: 'Oral NMN (n = 5)',
              col2: '2.5 g/dog every 48h',
              col3: 'Bioenergetics + PYCR1 ↑ / TOX ↓; HR ↓, IL-6/TNF-α ↓',
              col3ColorClass: 'text-cyan-300 font-bold'
            },
            {
              col1: 'Oral Rapamycin (n = 6)',
              col2: '3 mg/dog every 48h',
              col3: 'DNA repair + immune genes; HR reserve ↑, IL-6/TNF-α ↓',
              col3ColorClass: 'text-amber-300 font-semibold'
            }
          ]
        }
      }
    },

    // =========================================================================
    // STUDY 5: Advanced Science — MACF1-TCF7-TERT Osteocyte Telomere Rescue
    // =========================================================================
    {
      number: 5,
      id: 'study-5-macf1-osteocyte-telomere-bone',
      journal: 'Advanced Science',
      publishDate: 'November 26, 2026',
      headline:
        'Mechanical unloading erodes osteocyte telomeres via MACF1 loss, while bone-targeted AAV gene therapy restores TERT and stops bone loss',
      socialHeadline:
        'Why heavy weight bearing protects the protective DNA caps inside your bone cells',
      socialSummary:
        'When bones stop experiencing physical load, embedded bone cells lose a key structural protein (MACF1), causing their protective telomere DNA caps to shrink faster. Bone-targeted gene therapy restored the pathway and halted disuse bone loss in mice.',
      keyStatBadge: 'MACF1 → TCF7 → TERT Axis',
      themeTag: 'Skeletal Telomere Defense',
      accentColor: 'rose',
      paragraphs: [
        'Astronauts in microgravity and older adults confined to bed rest lose bone density at an alarming pace, mirroring accelerated skeletal aging. Central to this loss are osteocytes (long-lived bone cells embedded in mineralized bone that act as the skeleton\'s strain sensors). Until now, researchers did not know the exact link connecting physical unloading to premature cellular aging inside osteocytes.',
        'Publishing in Advanced Science, Zhihao Chen, Airong Qian, and colleagues discovered that mechanical unloading rapidly triggers osteocyte senescence and telomere attrition (shortening of the protective DNA caps at chromosome ends). The missing link is MACF1 (Microtubule Actin Crosslinking Factor 1), a mechanosensitive cytoskeletal scaffolding protein that drops sharply when bones stop bearing weight.',
        'Mechanistically, MACF1 normally chaperones beta-catenin into the cell nucleus to turn on Transcription Factor 7 (TCF7), which directly drives transcription of TERT (telomerase reverse transcriptase, the enzyme that maintains telomere length). Unloading collapses this MACF1/beta-catenin/TCF7/TERT pathway, leaving osteocytes senescent and fragile. Encouragingly, delivering bone-targeted adeno-associated virus gene therapy (AAV-DSS-Macf1) restored the entire signaling cascade, preserved telomere homeostasis, and prevented unloading-induced bone loss in mice.'
      ],
      limits:
        'The causal rescue experiments using AAV-DSS-Macf1 gene therapy and mechanical unloading models were performed in mice and cultured bone cells rather than human clinical trials. Safe human bone-targeted AAV dosing and durability will require translational toxicology studies.',
      futureImplications:
        'Linking physical bone strain directly to telomerase transcription inside osteocytes explains at the molecular level why heavy axial loading protects skeletal youthfulness and why immobility accelerates systemic bone fragility. Bone-homing MACF1 gene therapy offers a targeted blueprint for protecting immobile patients and long-duration space travelers.',
      studyUrl: 'https://doi.org/10.1002/advs.79017',
      doiLabel: 'Advanced Science • 10.1002/advs.79017',
      visualSpec: {
        defaultChartType: 'telemetry_curve',
        chartTitle: 'Osteocyte Mechanosensing Axis: MACF1 → β-Catenin → TCF7 → TERT Telomere Shield',
        chartSubtitle: 'Mechanical Unloading Bone Attrition vs. Bone-Targeted AAV-DSS-Macf1 Gene Rescue',
        sourceFigureBadge: 'SOURCE: Advanced Science (Nov 26, 2026) • DOI: 10.1002/advs.79017 • PMID: 43098989',
        curveSpec: {
          id: 'study5_macf1_osteocyte_telomere_curve',
          tabLabel: '🦴 Osteocyte Telomere Curve',
          title: 'Osteocyte Telomere Length & Bone Mass Under Unloading vs. AAV-DSS-Macf1',
          subtitle: 'MACF1/β-Catenin/TCF7/TERT Signaling Preservation Prevents Disuse Osteoporosis',
          yAxisLabel: 'Telomere & Bone Integrity',
          yAxisTicks: ['Protected TERT', 'Load Threshold', 'Senescent Loss'],
          xAxisLabels: ['Baseline Load', 'Unloading', 'MACF1 Drop', 'Telomere Attrition', 'Senescence', 'AAV-Macf1 Rescue'],
          colorScheme: 'rose_amber',
          phaseZones: [
            { x: 52, width: 170, label: 'UNLOADING MACF1 DROP', tint: 'rose' },
            { x: 222, width: 150, label: 'TERT & TELOMERE LOSS', tint: 'amber' },
            { x: 372, width: 153, label: 'AAV-DSS-MACF1 RESCUE', tint: 'emerald' }
          ],
          solidCurve: {
            label: 'Loaded Bone / AAV-DSS-Macf1 Treated (Intact β-Catenin → TCF7 → TERT Axis)',
            path: 'M 52,38 C 145,40 235,44 335,42 C 415,40 475,36 525,32',
            areaPath:
              'M 52,38 C 145,40 235,44 335,42 C 415,40 475,36 525,32 L 525,175 L 52,175 Z',
            peakHighlightPath: 'M 335,42 C 415,40 475,36 525,32'
          },
          secondaryCurve: {
            label: 'Mechanical Unloading (MACF1 Loss → Telomere Attrition → Bone Loss)',
            path: 'M 52,42 C 135,76 225,118 335,144 C 425,158 475,164 525,168',
            style: 'dashed_warning'
          },
          nodes: [
            {
              x: 135,
              y: 76,
              curve: 'secondary',
              badge: '⚠️ Disuse Signal',
              valueTag: 'MACF1 Downregulated',
              mechanismDetail:
                'Loss of mechanical loading suppresses osteocyte MACF1, cutting nuclear translocation of beta-catenin.'
            },
            {
              x: 315,
              y: 138,
              curve: 'secondary',
              badge: '🧬 Telomere Erosion',
              valueTag: 'TCF7 / TERT Collapse',
              mechanismDetail:
                'Reduced TCF7 transcriptional drive lowers TERT expression, accelerating telomere shortening and osteocyte senescence.'
            },
            {
              x: 525,
              y: 32,
              curve: 'solid',
              badge: '💉 Bone-Targeted Gene Therapy',
              valueTag: 'AAV-DSS-Macf1 Rescue',
              mechanismDetail:
                'Bone-homing AAV-DSS-Macf1 restores beta-catenin/TCF7/TERT signaling, protects telomeres, and prevents disuse bone loss.'
            }
          ],
          citation: {
            study: 'Chen, Qian et al., Advanced Science (2026)',
            pmid: '43098989',
            url: 'https://doi.org/10.1002/advs.79017',
            keyMetric: 'MACF1/β-Catenin/TCF7/TERT Axis Rescued by Bone-Targeted AAV-DSS-Macf1'
          }
        },
        cohortBars: [
          {
            label: 'Osteocyte MACF1 → β-Catenin Nuclear Translocation Axis',
            deltaText: 'Mechanosensitive Switch',
            percentWidth: 91,
            barColorClass: 'bg-gradient-to-r from-rose-500 to-amber-400',
            textColorClass: 'text-rose-300'
          },
          {
            label: 'TCF7-Driven TERT Transcription & Telomere Preservation',
            deltaText: 'Prevents Premature Senescence',
            percentWidth: 88,
            barColorClass: 'bg-gradient-to-r from-cyan-500 to-sky-400',
            textColorClass: 'text-cyan-300'
          },
          {
            label: 'Bone-Targeted AAV-DSS-Macf1 Vector Protection Against Bone Loss',
            deltaText: 'Disuse Bone Loss Blocked',
            percentWidth: 93,
            barColorClass: 'bg-gradient-to-r from-emerald-500 to-teal-400',
            textColorClass: 'text-emerald-300'
          }
        ],
        molecularCascade: [
          {
            stepNum: 1,
            title: 'Mechanical Unloading Drops MACF1',
            detail:
              'Lack of physical skeletal strain downregulates MACF1 inside bone-embedded osteocytes.',
            accentClass: 'border-rose-500/40 bg-rose-950/20 text-rose-300'
          },
          {
            stepNum: 2,
            title: 'β-Catenin Nuclear Entry Stalls',
            detail:
              'Without MACF1 scaffolding, beta-catenin fails to enter the nucleus and activate TCF7.',
            accentClass: 'border-amber-500/40 bg-amber-950/20 text-amber-300'
          },
          {
            stepNum: 3,
            title: 'TERT Loss & Osteocyte Senescence',
            detail:
              'Suppressed TERT transcription causes telomere attrition, driving premature osteocyte senescence and bone resorption.',
            accentClass: 'border-purple-500/40 bg-purple-950/20 text-purple-300'
          },
          {
            stepNum: 4,
            title: 'AAV-DSS-Macf1 Bone Rescue',
            detail:
              'Bone-targeted AAV-DSS-Macf1 restores TERT-mediated telomere maintenance and blocks unloading bone loss.',
            accentClass: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
          }
        ],
        trialComparison: {
          title: 'Study #5 Osteocyte Mechano-Telomere Mechanism (Advanced Science, Nov 26, 2026)',
          headers: ['Condition', 'MACF1 / TCF7 / TERT State', 'Skeletal Outcome'],
          rows: [
            {
              col1: 'Mechanical Unloading',
              col2: 'MACF1 ↓ → nuclear β-catenin ↓ → TERT ↓',
              col3: 'Telomere shortening & bone loss',
              col3ColorClass: 'text-rose-300 font-semibold'
            },
            {
              col1: 'Normal Mechanical Load',
              col2: 'MACF1 ↑ → TCF7 ↑ → TERT maintained',
              col3: 'Osteocyte telomere homeostasis',
              col3ColorClass: 'text-cyan-300 font-bold'
            },
            {
              col1: 'Unloading + AAV-DSS-Macf1',
              col2: 'Bone-homing vector restores axis',
              col3: 'Prevents senescence & disuse bone loss',
              col3ColorClass: 'text-emerald-300 font-bold'
            }
          ]
        }
      }
    }
  ],

  // ===========================================================================
  // PROTOCOL OF THE WEEK: Prof. Belinda Beck LIFTMOR Osteogenic Loading Protocol
  // ===========================================================================
  protocolOfTheWeek: {
    kind: 'protocol',
    id: 'belinda_beck_liftmor_bone_density_protocol',
    discoverFamilyKey: 'protocol_bone_liftmor',
    exploreDeepLink: '/explore?mode=discover&tab=protocols&item=belinda_beck_liftmor_bone_density_protocol&type=protocol',
    name: 'LIFTMOR Osteogenic Loading & Trabecular Bone Protocol',
    badgeText: '4-Step Skeletal Longevity Stack • Bridges Study #5',
    stepsAndTimeBadge: '4 Steps • 2× Heavy + Daily Micro-Load',
    creatorName: 'Dr. Belinda Beck',
    creatorAffiliation: 'Griffith University & The Bone Clinic',
    creatorAvatarUrl: '/images/discover/creator_sketch_avatar.jpg',
    heroImageUrl: '/images/discover/hero_bone_mechanostat.jpg',
    hookStats: [
      {
        value: '+2.9%',
        label: 'Lumbar Spine BMD',
        sublabel: 'LIFTMOR RCT gained +2.9% lumbar spine density vs. -1.2% loss in controls (JBMR)',
        accent: 'emerald'
      },
      {
        value: '+1.5%',
        label: 'Femoral Neck BMD',
        sublabel: 'High-load axial compound lifts and drops thickened cortical hip architecture',
        accent: 'cyan'
      },
      {
        value: '-40%',
        label: 'Calcium Wasting',
        sublabel: 'Whole-bone MCHA + 6 mg boron cut urinary calcium loss and preserved trabeculae',
        accent: 'purple'
      }
    ],
    keyBenefits: [
      'Crosses the >1,500 microstrain mechanical threshold needed to suppress sclerostin and activate osteoblast bone building',
      'Directly reinforces the osteocyte mechanosensing pathway spotlighted in Study #5 (Advanced Science)',
      'Delivers +2.9% lumbar spine and +1.5% femoral neck bone mineral density gains in randomized human clinical trials',
      'Pairs twice-weekly heavy axial resistance with daily 3-minute impact hops and whole-bone mineral matrix support'
    ],
    oneLinePromise:
      'Combine twice-weekly 5×5 heavy axial compound lifts with daily 3-minute impact hops, whole-bone MCHA plus boron, and gentle osteogenic vibration to reverse bone loss and protect osteocyte youthfulness.',
    whyIncluded:
      'Study #5 (Advanced Science, November 26, 2026) proved that when bones lack mechanical loading, osteocytes lose MACF1, suffer telomere erosion, and trigger disuse osteoporosis. Prof. Belinda Beck\'s randomized LIFTMOR clinical trial protocol provides the exact human mechanical loading stimulus (>80% 1RM axial compression plus rapid impact strain) that keeps osteocytes mechanosensitive and builds real bone mineral density.',
    pubmedLinks: [
      {
        label: 'Watson & Beck, J Bone Miner Res (PMID: 28975661)',
        pmid: '28975661',
        url: 'https://pubmed.ncbi.nlm.nih.gov/28975661/'
      },
      {
        label: 'Tucker et al., Am J Health Promot (PMID: 24497475)',
        pmid: '24497475',
        url: 'https://pubmed.ncbi.nlm.nih.gov/24497475/'
      },
      {
        label: 'Nielsen et al., FASEB J (PMID: 3678698)',
        pmid: '3678698',
        url: 'https://pubmed.ncbi.nlm.nih.gov/3678698/'
      }
    ],
    levlScoreOptimal: '+5.8 LEVL',
    levlScoreBeginner: '+3.6 LEVL',
    curveKey: 'bone_mechanostat_liftmor',
    curveSpec: {
      id: 'newsletter_protocol_bone_liftmor',
      tabLabel: '🦴 8-Month DEXA Bone Curve',
      title: 'LIFTMOR High-Load Mechanostat vs. Low-Load Control Bone Density Trajectory',
      subtitle: '5×5 @ 80–85% 1RM + Impact Hops + MCHA/Boron Over 8 Months (JBMR RCT)',
      yAxisLabel: 'Lumbar Spine BMD (%)',
      yAxisTicks: ['+3.0% Gain', '0% Baseline', '-1.5% Loss'],
      xAxisLabels: ['Baseline', 'Month 2', 'Month 4', 'Month 6', 'Month 8 (DEXA)', 'Year 1+'],
      colorScheme: 'emerald_teal',
      phaseZones: [
        { x: 52, width: 145, label: '>1,500 MICROSTRAIN LOAD', tint: 'amber' },
        { x: 197, width: 170, label: 'SCLEROSTIN SUPPRESSION', tint: 'cyan' },
        { x: 367, width: 158, label: '+2.9% SPINE BMD GAIN', tint: 'emerald' }
      ],
      solidCurve: {
        label: 'LIFTMOR Heavy Axial Loading + Impact Hops (+2.9% Spine BMD, +1.5% Hip BMD)',
        path: 'M 52,112 C 125,104 205,84 295,62 C 385,44 455,32 525,26',
        areaPath:
          'M 52,112 C 125,104 205,84 295,62 C 385,44 455,32 525,26 L 525,175 L 52,175 Z',
        peakHighlightPath: 'M 295,62 C 385,44 455,32 525,26'
      },
      secondaryCurve: {
        label: 'Low-Load Stretching / Home Exercise Control (-1.2% Spine BMD Loss)',
        path: 'M 52,112 C 145,118 255,128 365,138 C 445,146 485,152 525,156',
        style: 'dashed_warning'
      },
      nodes: [
        {
          x: 135,
          y: 102,
          curve: 'solid',
          badge: '🏋️ Weeks 1 to 6: Technique Lock',
          valueTag: 'Progressive 5×5 Load',
          mechanismDetail:
            'Builds movement mastery on deadlifts, squats, and overhead presses before scaling to 80%–85% 1RM.'
        },
        {
          x: 295,
          y: 62,
          curve: 'solid',
          badge: '🧬 Months 3 to 5: Osteocyte Signal',
          valueTag: 'Piezo1 + Wnt/β-Catenin',
          mechanismDetail:
            'Axial strain >1,500 microstrain opens osteocyte Piezo1 channels, suppresses sclerostin, and drives beta-catenin bone formation.'
        },
        {
          x: 475,
          y: 30,
          curve: 'solid',
          badge: '📈 Month 8: Clinical DEXA Win',
          valueTag: '+2.9% Spine / +1.5% Hip',
          mechanismDetail:
            'In the LIFTMOR RCT, postmenopausal women with low bone mass gained +2.9% lumbar spine BMD and +1.5% femoral neck BMD with zero fractures.'
        }
      ],
      citation: {
        study: 'Watson, Beck et al., J Bone Miner Res (2018)',
        pmid: '28975661',
        url: 'https://pubmed.ncbi.nlm.nih.gov/28975661/',
        keyMetric: '+2.9% Lumbar Spine BMD & +1.5% Femoral Neck BMD With Zero Fracture Events'
      }
    },
    onsetPhases: [
      {
        phase: 'Phase 1: Neuromuscular & Form Base',
        window: 'Weeks 1 to 4',
        detail:
          'Master hip-hinge, squat, and overhead press alignment at light loads alongside 25 to 50 gentle vertical hops.'
      },
      {
        phase: 'Phase 2: Osteogenic Microstrain Threshold',
        window: 'Months 2 to 4',
        detail:
          'Reach 80% to 85% 1RM for 5×5 working sets twice weekly, suppressing sclerostin and boosting bone formation markers.'
      },
      {
        phase: 'Phase 3: Trabecular & Cortical Accretion',
        window: 'Months 6 to 8+',
        detail:
          'Measurable gains appear on follow-up DEXA scans across lumbar spine (+2.9%) and femoral neck (+1.5%).'
      }
    ],
    vectorScores: [
      { vectorName: 'Bone Density', score: 98, effectStat: '+2.9% Spine BMD & +1.5% Hip BMD', color: '#10b981' },
      { vectorName: 'Testosterone', score: 85, effectStat: '+15%–20% Acute Anabolic Pulse', color: '#06b6d4' },
      { vectorName: 'Metabolic Health', score: 82, effectStat: 'GLUT4 Glycogen & Insulin Sensitivity', color: '#38bdf8' },
      { vectorName: 'Cellular Longevity', score: 72, effectStat: 'Protects Osteocyte & Satellite Pools', color: '#a855f7' }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Heavy Axial Compound Loading (LIFTMOR 5×5)',
        timingAndFrequency: 'Morning or Midday (≥60m Post-Wake) • 2×/Week (≥72h Rest)',
        optimalDoseBadge: '5×5 @ 80%–85% 1RM (40–45 min)',
        beginnerDoseBadge: '3×5 Trap-Bar & Goblet Squat @ 65%–70%',
        optimalInstruction:
          'Wait at least 60 minutes after waking so spinal discs re-equilibrate, warm up progressively, and perform 5 sets of 5 reps at 80% to 85% of your 1-rep max on deadlifts, squats, and overhead presses twice weekly with 2 to 3 minutes rest.',
        beginnerInstruction:
          'Spend 4 weeks mastering trap-bar deadlifts, goblet squats, and dumbbell overhead presses at moderate weight (65% to 70% effort) before scaling load.'
      },
      {
        stepNumber: 2,
        title: 'Stiff-Legged Multi-Directional Impact Hops',
        timingAndFrequency: 'Morning Upon Waking or Pre-Session • Daily',
        optimalDoseBadge: '50 Vertical Hops/Day (2×25, 30s Rest)',
        beginnerDoseBadge: '20 Gentle Heel Drops/Day',
        optimalInstruction:
          'On a solid floor, perform 2 sets of 25 low-height vertical hops (2 to 3 inches high), landing firmly through the heels with soft-locked knees to send osteogenic shear pulses up the tibia and femoral neck.',
        beginnerInstruction:
          'Start with 2 sets of 10 low-impact heel drops from tip-toes onto a thin mat until your ankles and Achilles tendons adapt.'
      },
      {
        stepNumber: 3,
        title: 'Whole-Bone MCHA Calcium + Boron Fructoborate',
        timingAndFrequency: 'With Dinner • Daily',
        optimalDoseBadge: '1,000 mg Ca (MCHA) + 6 mg Boron',
        beginnerDoseBadge: '500 mg Ca (MCHA) + 3 mg Boron',
        optimalInstruction:
          'Take 1,000 mg elemental calcium from whole-bone microcrystalline hydroxyapatite (MCHA, providing a natural 2:1 calcium-to-phosphorus collagen matrix) alongside 6 mg boron fructoborate with your evening meal.',
        beginnerInstruction:
          'Start with 500 mg MCHA calcium plus 3 mg boron with dinner while verifying dietary calcium and vitamin D3/K2 status.'
      },
      {
        stepNumber: 4,
        title: 'Low-Intensity Osteogenic Vibration (LIOV)',
        timingAndFrequency: 'Morning or Midday Standing Break • Daily',
        optimalDoseBadge: '10–15 min @ 0.3g / 30–34 Hz',
        beginnerDoseBadge: '10 min Standing Micro-Bend Break',
        optimalInstruction:
          'Stand with slightly unlocked knees for 10 to 15 minutes on a calibrated 0.3g, 30 to 34 Hz low-intensity vibration plate to bias bone marrow stem cells toward osteoblast bone formation.',
        beginnerInstruction:
          'If a calibrated 0.3g plate is unavailable, pair your daily 50 impact hops with brisk stair climbing or weighted walking breaks.'
      }
    ],
    beginnerScalingNote:
      'Never jump straight to 85% 1RM barbells without coaching; spend 4 weeks building hinge and brace mechanics with a trap bar or goblet squat, and progress loads by 2.5% to 5% only when every rep stays crisp.',
    cautions:
      'Individuals with unstable vertebral fractures, acute disc herniation with nerve compression, severe untreated osteoporosis, or hypercalcemia should obtain physician and physiotherapist clearance before axial loading or impact hops.',
    disclaimer: 'Educational content only, not medical advice.'
  },

  // ===========================================================================
  // MODALITY OF THE WEEK: Zone 2 Steady-State Aerobic Base
  // ===========================================================================
  modalityOfTheWeek: {
    kind: 'modality',
    id: 'zone_2_cardio',
    discoverFamilyKey: 'zone_2_cardio',
    exploreDeepLink: '/explore?mode=discover&tab=modalities&item=zone_2_cardio&type=modality',
    name: 'Zone 2 Steady-State Cardio (<2.0 mmol/L Lactate)',
    badgeText: '3–4 Hrs/Week Aerobic Base • Bridges Study #1',
    stepsAndTimeBadge: '4 Steps • 45–60 min × 3–4/Wk',
    creatorName: 'Dr. Iñigo San-Millán & Dr. Peter Attia',
    creatorAffiliation: 'University of Colorado School of Medicine',
    creatorAvatarUrl: '/images/discover/creator_sketch_avatar.jpg',
    heroImageUrl: '/images/discover/hero_zone_2_cardio.jpg',
    hookStats: [
      {
        value: '+40%',
        label: 'Mito Density',
        sublabel: 'Expands slow-twitch Type I fiber mitochondrial reticulum and cristae area',
        accent: 'emerald'
      },
      {
        value: '<2.0',
        label: 'Lactate Ceiling',
        sublabel: 'Keeps blood lactate at 1.7–1.9 mmol/L so muscle avoids acidifying EPDR1 stress',
        accent: 'cyan'
      },
      {
        value: '-24%',
        label: 'HOMA-IR Drop',
        sublabel: 'Improves MCT1 lactate clearance, fat oxidation (FATmax), and insulin sensitivity',
        accent: 'amber'
      }
    ],
    keyBenefits: [
      'Captures the protective bottom of Study #1\'s J-shaped exercise curve without triggering glycolytic muscle acidification',
      'Expands Type I slow-twitch mitochondrial density by up to 40 percent and boosts capillary perfusion',
      'Upregulates MCT1 transporters to clear blood lactate rapidly and lower fasting insulin resistance (HOMA-IR)',
      'Sustainable 3 to 4 times weekly with minimal systemic cortisol or joint recovery debt'
    ],
    oneLinePromise:
      'Train 45 to 60 minutes just below the 2.0 mmol/L blood lactate ceiling using the nasal or talk-test guardrail to maximize mitochondrial biogenesis without triggering overtraining acidification.',
    whyIncluded:
      'Study #1 (Cell Metabolism, December 2, 2026) analyzed ~456,000 UK Biobank participants to show that moderate exercise delays multi-organ aging whereas excessive muscle acidification triggers YBX1 phase separation and EPDR1-LRP1 senescence. Dr. Iñigo San-Millán\'s Zone 2 protocol keeps you locked in the 1.7 to 1.9 mmol/L aerobic sweet spot where mitochondrial density surges and muscle pH stays cleanly buffered.',
    pubmedLinks: [
      {
        label: 'San-Millán & Brooks, Sports Med (PMID: 28623613)',
        pmid: '28623613',
        url: 'https://pubmed.ncbi.nlm.nih.gov/28623613/'
      },
      {
        label: 'San-Millán & Brooks, J Sport Health Sci (PMID: 28708630)',
        pmid: '28708630',
        url: 'https://pubmed.ncbi.nlm.nih.gov/28708630/'
      }
    ],
    levlScoreOptimal: '+5.5 LEVL',
    levlScoreBeginner: '+3.8 LEVL',
    curveKey: 'zone_2_lactate_crossover',
    curveSpec: {
      id: 'newsletter_modality_zone2_lactate',
      tabLabel: '⚡ Lactate & FATmax Curve',
      title: 'Zone 2 Lactate Crossover: Peak Fat Oxidation vs. Acidifying Glycolytic Spillover',
      subtitle: 'Staying at 1.7–1.9 mmol/L Lactate Maximizes Mitochondria Without EPDR1 Acidification',
      yAxisLabel: 'Mitochondrial Fat Ox',
      yAxisTicks: ['Peak FATmax', 'Moderate Output', 'Glycolytic Spike'],
      xAxisLabels: ['Zone 1 (<1.2)', 'Zone 2 Entry', '1.7–1.9 mmol/L', '2.0 Crossover', 'Zone 3 (>2.5)', 'All-Out Acidosis'],
      colorScheme: 'emerald_teal',
      phaseZones: [
        { x: 52, width: 135, label: 'ZONE 1 WARMUP', tint: 'cyan' },
        { x: 187, width: 175, label: 'ZONE 2 SWEET SPOT (<2.0)', tint: 'emerald' },
        { x: 362, width: 163, label: 'LACTATE & ACIDOSIS SPILL', tint: 'amber' }
      ],
      solidCurve: {
        label: 'Mitochondrial Fat Oxidation & Type I Biogenesis (Peaks at 1.7–1.9 mmol/L)',
        path: 'M 52,132 C 115,105 185,48 275,32 C 345,30 405,78 465,126 L 525,156',
        areaPath:
          'M 52,132 C 115,105 185,48 275,32 C 345,30 405,78 465,126 L 525,156 L 525,175 L 52,175 Z',
        peakHighlightPath: 'M 185,48 C 235,36 295,30 345,36'
      },
      secondaryCurve: {
        label: 'Blood Lactate & Muscle Acidification Trajectory (Rises Past 2.0 mmol/L)',
        path: 'M 52,158 C 145,154 245,148 335,134 C 415,102 475,52 525,24',
        style: 'dashed_warning'
      },
      nodes: [
        {
          x: 275,
          y: 32,
          curve: 'solid',
          badge: '🔥 Peak FATmax Zone',
          valueTag: '1.7–1.9 mmol/L',
          mechanismDetail:
            'Recruits oxidative Type I slow-twitch fibers at maximal fat oxidation (0.5–0.8 g/min) while driving +40% mitochondrial cristae density.'
        },
        {
          x: 350,
          y: 128,
          curve: 'secondary',
          badge: '🚧 2.0 mmol/L Ceiling',
          valueTag: 'Talk-Test Guardrail',
          mechanismDetail:
            'Crossing 2.0 mmol/L lactate activates adipocyte GPR81 to blunt lipolysis and begins shifting toward glycolytic acidification.'
        },
        {
          x: 495,
          y: 42,
          curve: 'secondary',
          badge: '⚠️ Excess Glycolysis',
          valueTag: 'Acidification Zone',
          mechanismDetail:
            'Chronic excessive training above recovery capacity elevates muscle acidification and EPDR1 signaling unless properly polarized and buffered.'
        }
      ],
      citation: {
        study: 'San-Millán & Brooks, Sports Med (2018)',
        pmid: '28623613',
        url: 'https://pubmed.ncbi.nlm.nih.gov/28623613/',
        keyMetric: '1.7–1.9 mmol/L Zone 2 Maximizes Mitochondrial Density (+40%) & Lactate Clearance'
      }
    },
    onsetPhases: [
      {
        phase: 'Phase 1: Glycemic & Autonomic Calm',
        window: 'Weeks 1 to 2',
        detail:
          'Insulin sensitivity improves by roughly 18 percent as contracting Type I fibers clear post-meal glucose.'
      },
      {
        phase: 'Phase 2: MCT1 Lactate Clearance Gain',
        window: 'Weeks 4 to 6',
        detail:
          'Muscle MCT1 transporters upregulate by roughly 30 to 35 percent, raising sustainable Zone 2 power at the same heart rate.'
      },
      {
        phase: 'Phase 3: Mitochondrial Reticulum Expansion',
        window: 'Weeks 8 to 12+',
        detail:
          'Slow-twitch mitochondrial density climbs up to 40 percent while resting heart rate drops 4 to 8 beats per minute.'
      }
    ],
    vectorScores: [
      { vectorName: 'Metabolic Health', score: 96, effectStat: '+40% Mito Density & -24% HOMA-IR', color: '#10b981' },
      { vectorName: 'Heart Health', score: 94, effectStat: '-4 to -8 BPM Resting HR & Capillary Growth', color: '#06b6d4' },
      { vectorName: 'Cellular Longevity', score: 90, effectStat: 'PGC-1α & Mitofusin-2 Remodeling', color: '#38bdf8' },
      { vectorName: 'Brain Longevity', score: 80, effectStat: 'Cerebrovascular Perfusion & BDNF Tone', color: '#a855f7' }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Lock Intensity Below the 2.0 mmol/L Ceiling',
        timingAndFrequency: 'Morning or Afternoon • 3–4×/Week',
        optimalDoseBadge: '65%–75% HRmax (1.7–1.9 mmol/L)',
        beginnerDoseBadge: 'Conversational Talk-Test Pace',
        optimalInstruction:
          'Choose a steady-state modality (cycling ergometer, incline treadmill walk, rowing, or smooth running) and hold output right at the upper limit where you can still speak full 8-to-12-word sentences comfortably (typically 65% to 75% of max heart rate or 1.7 to 1.9 mmol/L blood lactate).',
        beginnerInstruction:
          'Use strict nasal breathing or the talk test: if you can only speak 3 or 4 words at a time, slow down immediately until full sentences feel sustainable.'
      },
      {
        stepNumber: 2,
        title: 'Sustain 45 to 60 Continuous Minutes',
        timingAndFrequency: 'Continuous Steady Output • Per Session',
        optimalDoseBadge: '45–60 min Continuous (3–4 Hrs/Wk)',
        beginnerDoseBadge: '25–30 min Continuous Ramp',
        optimalInstruction:
          'Stay continuously in Zone 2 for 45 to 60 minutes per session (totaling 180 to 240 minutes weekly) because the first 20 minutes still burn substantial glycogen before minutes 25 to 60 maximize CPT1 fatty-acid oxidation.',
        beginnerInstruction:
          'Start with 25 to 30 minutes three times per week and add 5 minutes per session each week until reaching 45 minutes smoothly.'
      },
      {
        stepNumber: 3,
        title: 'Guard Against Zone 3 ("Gray Zone") Drift',
        timingAndFrequency: 'Minutes 25–60 • Cardiac Drift Check',
        optimalDoseBadge: 'Adjust Power Down 3%–5% Late',
        beginnerDoseBadge: 'Drop Pace If Breathing Mouth-Only',
        optimalInstruction:
          'As core temperature rises after minute 25, reduce wattage or treadmill grade slightly so heart rate does not creep past your Zone 2 ceiling into acidifying Zone 3 glycolysis.',
        beginnerInstruction:
          'Check your heart rate every 10 minutes and back off slightly on hills or late in the session if breathing turns ragged.'
      },
      {
        stepNumber: 4,
        title: 'Polarize With 80/20 Recovery Spacing',
        timingAndFrequency: 'Weekly Training Balance • Ongoing',
        optimalDoseBadge: '80% Zone 2 / ≤20% High Intensity',
        beginnerDoseBadge: 'Pure Zone 2 Base for 6 Weeks',
        optimalInstruction:
          'Keep roughly 80 percent of weekly endurance minutes in low-acidification Zone 2 and cap intense intervals at one focused weekly session, preserving recovery sleep and avoiding chronic EPDR1 elevation.',
        beginnerInstruction:
          'Focus exclusively on 3 weekly Zone 2 sessions for your first 6 weeks before adding any high-intensity interval work.'
      }
    ],
    beginnerScalingNote:
      'Begin with 3 sessions of 25 to 30 minutes per week on a stationary bike or brisk 5% to 8% incline treadmill walk using strict nasal breathing, adding 5 minutes each week toward the 45-to-60-minute sweet spot.',
    cautions:
      'Individuals with unstable angina, uncontrolled arrhythmias, or recent cardiac events should obtain physician clearance and target heart-rate zones before beginning structured endurance training.',
    disclaimer: 'Educational content only, not medical advice.'
  },

  closingParagraph:
    'From population data across roughly 456,000 adults showing how excessive exercise acidifies muscle and triggers EPDR1-driven multi-organ senescence, and engineered TALhesin raising aged egg chromosome cohesion from 46.7 percent back to 74.1 percent, to RABIT inferring plasma proteomes across 1.48 million medical records, three distinct geroprotectors converging in 18 aged dogs, and bone-targeted AAV gene therapy protecting osteocyte telomeres, longevity science is converging on calibrated precision. By pairing twice-weekly LIFTMOR heavy axial bone loading with steady Zone 2 aerobic sessions below the lactate acidification ceiling, you can build structural resilience and mitochondrial capacity today while clinical rejuvenation therapies race closer.',
  aboutLevlParagraph:
    'LEVL is the precision longevity operating system built to help you measure, schedule, and optimize the daily protocols that slow your pace of aging. Explore interactive biological telemetry curves, personalize your daily modality stack across all eight vectors of longevity, and track your real-time LEVL Pace of Aging Score at levlhealth.com.'
}

export const OUTPACE_AGING_ISSUE_05: OutpaceAgingIssue = {
  issueNumber: 5,
  shortSlug: 'edition-5',
  slug: 'issue-05-cgas-sting-hfpef-dectin1-calerie-ligstroside',
  title: 'Outpace Aging: LEVL Weekly Longevity Roundup',
  catalogHeadline:
    'Brain Plaque Cleanup Restored via STING Blockade, Cardiac Epigenetics Reverses Stiff Heart Failure, Blood-Pressure Immune Memory, 177-Adult CALERIE Trial & Olive Polyphenol Healthspan',
  subtitle:
    'Microglial Brain Cleanup, Heart Muscle Epigenetic Reset, Vascular Immune Memory, 24-Month Human Calorie Restriction & Daily Vascular Protocols for Longevity Escape Velocity',
  dateLabel: 'December 10, 2026',
  isoDate: '2026-12-10',
  readTimeLabel: '8 min read',
  levSnapshot: {
    optimalDate: 'March 2036',
    optimalShiftText: '20 days closer this week',
    activeDate: 'October 2041',
    activeShiftText: '13 days closer this week',
    poaOptimal: '0.645',
    poaActive: '0.828',
    poaShiftText: '-0.0026 yr/yr this week'
  },
  levStateOfPlayParagraph:
    'Aging organs rarely fail because a single part wears out; more often, chronic alarm signals lock healthy cells into defensive, energy-wasting states. Over the past ten days, five peer-reviewed studies in Nature, Cell, Nature Cardiovascular Research, and Aging Cell pinpointed exact molecular switches behind brain plaque buildup, stiff aging hearts, lingering blood-pressure risk, 24-month human calorie restriction, and olive-oil polyphenol protection. Together, they show that quieting misplaced immune alarms and resetting cellular metabolism can restore youthful organ repair.',
  levStateOfPlayExpandedNote:
    'On the live LEVL x FutureGraph Observatory this week, Metaculus Question #6592 (152 forecasters, 679 forecasts) held steady near mid-2053 while Manifold Markets priced a 33.9 percent chance of frontier escape velocity by 2036, 47.8 percent odds that at least one person alive today crosses it, 10.6 percent odds before 2030, and 30.0 percent odds for 12-month Robust Mouse Rejuvenation. Combined with five peer-reviewed breakthroughs spanning brain microglial plaque clearing, cardiac epigenome remodeling, vascular trained immunity, 24-month human CALERIE serum testing, and olive polyphenol PRDX1 activation, our conservative Optimal Protocol (99th-percentile) Longevity Escape Velocity intercept moved 20 days closer to March 2036 (and 13 days closer into October 2041 for Active Health 80th-percentile adopters), lowering the Optimal Pace of Aging benchmark by 0.0026 to 0.645 biological years per calendar year (and 0.828 for Active Health adopters).',
  introSummaryParagraph:
    'This week, we explore how shutting down an overactive DNA-sensing alarm in the brain restores the cleanup cells that clear Alzheimer plaques, and how dialing back methionine recycling resets heart gene activity to reverse stiff, aging-related heart failure. We also examine why past high blood pressure leaves a 14-week inflammatory imprint inside bone marrow stem cells that accelerates artery plaque even after pressure drops, what blood serum from 177 adults in the landmark two-year CALERIE trial reveals about human mitochondrial energy conservation, and how the extra-virgin olive oil compound ligstroside boosts cellular antioxidant defenses by more than threefold to extend worm lifespan and sharpen aged mouse memory. At the end of this issue, we connect these discoveries to two daily vascular habits: our Protocol of the Week (ApoB & Endothelial Reversal) and our Modality of the Week (5-Minute Resistive Breath Training, IMST).',
  socialLeadHook: {
    headline: 'Recharging Brain Cleanup Cells & Reversing Stiff Aging Hearts',
    subheadline:
      'In Nature and Cell this week, blocking a misplaced brain immune alarm restored plaque clearing and memory, while tuning heart gene methylation reversed stiff heart failure (HFpEF).'
  },
  themes: [
    {
      id: 'theme-silencing-chronic-alarms',
      title: '1. Silencing Misplaced Immune Alarms Restores Repair',
      summary:
        'Blocking brain cGAS-STING restores microglial plaque cleanup via MEF2C, while blocking Dectin-1 erases hypertension-trained artery inflammation.'
    },
    {
      id: 'theme-metabolic-epigenome-reset',
      title: '2. Metabolic Switches Reset Heart & Energy Programs',
      summary:
        'Slowing cardiac methionine salvage reverses stiff heart failure (HFpEF), while 24-month human calorie restriction lowers T3 by 22.7% to conserve cellular energy.'
    },
    {
      id: 'theme-olive-polyphenol-vascular-defense',
      title: '3. Polyphenol Antioxidants & Daily Vascular Hygiene',
      summary:
        'Olive-oil ligstroside boosts PRDX1 antioxidant defense to 327.9%, pairing naturally with ApoB clearance, EVOO, and 5-minute IMST blood-pressure training.'
    }
  ],
  studies: [
    // =========================================================================
    // STUDY 1: Nature — cGAS-STING-MEF2C Microglial Amyloid Clearance
    // =========================================================================
    {
      number: 1,
      id: 'study-1-cgas-sting-microglia-clearance',
      journal: 'Nature',
      publishDate: 'December 9, 2026',
      headline:
        'Blocking an age-activated brain immune alarm (cGAS-STING) restores plaque-clearing microglia and improves spatial memory',
      socialHeadline:
        'Switching off an aging brain alarm lets cleanup cells clear plaques and sharpen memory',
      socialSummary:
        'In Nature, researchers showed that aging locks brain cleanup cells (microglia) into an inflammatory loop via the cGAS-STING alarm, shutting down the MEF2C cleanup switch. Blocking STING in aged mice shrank plaques and restored spatial memory.',
      keyStatBadge: 'MEF2C Switch Restored • Nature',
      themeTag: 'Brain Immune Clearance',
      accentColor: 'purple',
      paragraphs: [
        'Advancing age is the single largest risk factor for Alzheimer\'s disease, yet scientists have struggled to explain why microglia (the brain\'s resident immune cleanup cells) stop clearing toxic amyloid-beta plaques as decades pass. Publishing in Nature, Seoyeon Lee, Nathan Zemke, Bing Ren, Xiangmin Xu, and colleagues profiled gene activity and chromatin accessibility (how tightly DNA is packed or open for reading) across aging and amyloid-prone mouse hippocampi, alongside postmortem human Alzheimer\'s brain tissue and stem-cell-derived human microglia.',
        'They discovered that aging triggers progressive activation of cGAS-STING, a cellular DNA-sensing immune alarm normally built to fight viruses. When cGAS-STING stays switched on inside older microglia, it forces those cells into a chronic interferon-driven inflammatory state. Instead of patrolling and engulfing protein debris, alarmed microglia shut down MEF2 (myocyte enhancer factor 2) and its human counterpart MEF2C, master gene switches that keep DNA enhancers open for garbage-clearing phagocytosis.',
        'When the team treated aged mice with a pharmacological STING inhibitor, microglia shifted cleanly out of their inflammatory stall and back into active plaque-clearing mode, shrinking brain amyloid-beta plaque load and improving spatial memory performance. Confirming human relevance, hippocampal microglia from people with Alzheimer\'s disease showed the exact same combination of elevated inflammatory IRF3 signaling and depleted nuclear MEF2C, and STING blockade failed to rescue amyloid clearance in human stem-cell microglia engineered without MEF2C.'
      ],
      limits:
        'Spatial memory improvement and plaque clearance were demonstrated using a small-molecule STING inhibitor in mouse models of aging and amyloid pathology rather than in a human clinical trial. Because cGAS-STING also defends against viral infections and tumors, systemic dosing windows and brain-selective targeting require careful clinical safety testing.',
      futureImplications:
        'By linking age-related DNA leakage and cGAS-STING activation directly to MEF2C loss, this study shifts neurodegeneration therapy from passively absorbing plaques to recharging the brain\'s own cellular janitors. Brain-penetrant STING inhibitors and therapies that preserve nuclear MEF2C offer a concrete strategy to keep microglial clearance youthful.',
      studyUrl: 'https://doi.org/10.1038/s41586-026-11362-1',
      doiLabel: 'Nature • 10.1038/s41586-026-11362-1',
      visualSpec: {
        defaultChartType: 'telemetry_curve',
        chartTitle: 'Microglial Reprogramming: Silencing cGAS-STING Restores MEF2C Plaque Cleanup',
        chartSubtitle: 'Mouse Hippocampus, Human Alzheimer\'s Microglia & Human iPSC Microglia Validation',
        sourceFigureBadge: 'SOURCE: Nature (Dec 9, 2026) • DOI: 10.1038/s41586-026-11362-1 • PMID: 43161474',
        curveSpec: {
          id: 'study1_cgas_sting_microglia_curve',
          tabLabel: '🧠 Microglial Cleanup Reset',
          title: 'Brain Aging & Amyloid Clearance: Untreated STING Alarm vs. STING Blockade',
          subtitle: 'Restoring Nuclear MEF2C Enhancer Access Reverses Microglial Stalling',
          yAxisLabel: 'Phagocytic Cleanup',
          yAxisTicks: ['Youthful Cleanup', 'Declining', 'Inflammatory Stall'],
          xAxisLabels: ['Young Brain', 'Early Aging', 'cGAS-STING Rise', 'MEF2C Loss', 'STING Blockade', 'Memory Rescue'],
          colorScheme: 'purple_cyan',
          phaseZones: [
            { x: 52, width: 165, label: 'YOUTHFUL MEF2C ACCESS', tint: 'cyan' },
            { x: 217, width: 145, label: 'cGAS-STING STALL', tint: 'amber' },
            { x: 362, width: 163, label: 'STING INHIBITOR RESCUE', tint: 'emerald' }
          ],
          solidCurve: {
            label: 'STING Inhibition Trajectory (Restores MEF2C, Clears Plaques, Improves Memory)',
            path: 'M 52,42 C 135,54 205,94 275,126 C 345,112 425,64 525,44',
            areaPath:
              'M 52,42 C 135,54 205,94 275,126 C 345,112 425,64 525,44 L 525,175 L 52,175 Z',
            peakHighlightPath: 'M 275,126 C 345,112 425,64 525,44'
          },
          secondaryCurve: {
            label: 'Untreated Aging Trajectory (Chronic Interferon State & Plaque Accumulation)',
            path: 'M 205,94 C 285,128 385,148 525,158',
            style: 'dashed_warning'
          },
          nodes: [
            {
              x: 245,
              y: 114,
              curve: 'solid',
              badge: '🚨 cGAS-STING Activation',
              valueTag: 'IRF3 ↑ / MEF2C ↓',
              mechanismDetail:
                'Age-driven cGAS-STING signaling pushes microglia into an interferon-responsive state and depletes MEF2C at phagocytosis enhancers.'
            },
            {
              x: 375,
              y: 96,
              curve: 'solid',
              badge: '💊 Pharmacological STING Blockade',
              valueTag: 'MEF2C Restored',
              mechanismDetail:
                'Inhibiting STING in aged mice restores MEF2 enhancer occupancy and shifts microglia back into amyloid-clearing phagocytes.'
            },
            {
              x: 525,
              y: 44,
              curve: 'solid',
              badge: '🧠 Functional Rescue',
              valueTag: 'Plaques ↓ / Memory ↑',
              mechanismDetail:
                'Aged mice show lower plaque burden and improved spatial memory; MEF2C-deficient human iPSC microglia confirm MEF2C dependency.'
            }
          ],
          citation: {
            study: 'Lee, Zemke, Ren, Xu et al., Nature (2026)',
            pmid: '43161474',
            url: 'https://doi.org/10.1038/s41586-026-11362-1',
            keyMetric: 'STING Inhibition Restores MEF2C-Driven Microglial Plaque Clearance & Spatial Memory'
          }
        },
        cohortBars: [
          {
            label: 'Hippocampal cGAS-STING & Interferon Surge With Aging',
            deltaText: 'Accelerated Activation',
            percentWidth: 88,
            barColorClass: 'bg-gradient-to-r from-amber-500 to-rose-400',
            textColorClass: 'text-amber-300'
          },
          {
            label: 'Aged Mouse Plaque Reduction & Spatial Memory Rescue (STING Inhibitor)',
            deltaText: 'Cleanup & Memory Restored',
            percentWidth: 94,
            barColorClass: 'bg-gradient-to-r from-purple-500 to-cyan-400',
            textColorClass: 'text-purple-300'
          },
          {
            label: 'Human Alzheimer\'s & iPSC Microglia MEF2C Validation',
            deltaText: 'MEF2C Essential',
            percentWidth: 91,
            barColorClass: 'bg-gradient-to-r from-emerald-500 to-teal-400',
            textColorClass: 'text-emerald-300'
          }
        ],
        molecularCascade: [
          {
            stepNum: 1,
            title: 'Age-Linked DNA Alarm (cGAS-STING)',
            detail:
              'Aging and amyloid pathology chronically activate cGAS-STING DNA sensing inside hippocampal microglia.',
            accentClass: 'border-amber-500/40 bg-amber-950/20 text-amber-300'
          },
          {
            stepNum: 2,
            title: 'MEF2C Cleanup Switch Shut Off',
            detail:
              'Heightened interferon signaling reduces nuclear MEF2C availability and occupancy at phagocytosis enhancers.',
            accentClass: 'border-rose-500/40 bg-rose-950/20 text-rose-300'
          },
          {
            stepNum: 3,
            title: 'STING Blockade Reopens Enhancers',
            detail:
              'Pharmacological STING inhibition suppresses interferon locking and restores MEF2C-regulated cleanup genes.',
            accentClass: 'border-purple-500/40 bg-purple-950/20 text-purple-300'
          },
          {
            stepNum: 4,
            title: 'Plaque Clearance & Spatial Memory',
            detail:
              'Recharged microglia clear amyloid plaques and rescue spatial memory in aged mice.',
            accentClass: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
          }
        ],
        trialComparison: {
          title: 'Study #1 Cross-Species Brain Microglia Validation (Nature, Dec 9, 2026)',
          headers: ['Experimental Layer', 'Primary Finding', 'Mechanistic Requirement'],
          rows: [
            {
              col1: 'Aged & AD Mouse Hippocampus',
              col2: 'Progressive cGAS-STING & IRF3 surge',
              col3: 'Losses in phagocytosis enhancer access',
              col3ColorClass: 'text-amber-300 font-semibold'
            },
            {
              col1: 'STING Inhibitor Treatment',
              col2: 'Lower plaques & better spatial memory',
              col3: 'Restores MEF2 enhancer occupancy',
              col3ColorClass: 'text-emerald-300 font-bold'
            },
            {
              col1: 'Human AD & iPSC Microglia',
              col2: 'High IRF3 + low nuclear MEF2C',
              col3: 'MEF2C required for STING-block rescue',
              col3ColorClass: 'text-cyan-300 font-bold'
            }
          ]
        }
      }
    },

    // =========================================================================
    // STUDY 2: Cell — Methionine Salvage Pathway & HFpEF Cardiac Epigenome
    // =========================================================================
    {
      number: 2,
      id: 'study-2-methionine-salvage-hfpef',
      journal: 'Cell',
      publishDate: 'December 7, 2026',
      headline:
        'Slowing methionine recycling resets heart cell gene controls and reverses stiff aging heart failure (HFpEF)',
      socialHeadline:
        'Tuning one amino-acid recycling loop reversed stiff aging heart failure in preclinical models',
      socialSummary:
        'Heart failure with preserved ejection fraction (HFpEF, where stiff heart muscle cannot relax) is the most common form of heart failure. Cell showed that inhibiting methionine salvage resets cardiac epigenetics and reverses HFpEF.',
      keyStatBadge: 'HFpEF Reversed • Cell',
      themeTag: 'Cardiac Epigenome Reset',
      accentColor: 'emerald',
      paragraphs: [
        'Heart failure with preserved ejection fraction (HFpEF) is now the most prevalent form of heart failure in aging adults. Unlike classic heart failure where the heart pumps too weakly, an HFpEF heart squeezes normally but grows metabolically rigid and stiff, failing to relax and fill with blood. Because no single metabolic pathway had previously explained this stiffening, treatment options have remained limited.',
        'In Cell, Qihao Sun, Lianjiu Su, Arjun Deb, and colleagues at UCLA uncovered an unexpected culprit: the methionine salvage pathway, a biochemical recycling loop that recovers the essential amino acid methionine and supplies methyl groups used to tag DNA and histone proteins across the epigenome (the chemical switches that control which heart genes stay active). Using isotope metabolic tracing and single-nucleus multi-omics, the team showed that excessive methionine salvage drives harmful chromatin methylation patterns and energetic failure inside stressed heart muscle cells.',
        'Remarkably, interrupting this pathway both prevented and reversed established HFpEF in rodent models. Deleting the pathway\'s rate-limiting enzyme MTAP (methylthioadenosine phosphorylase) remodeled cardiac chromatin, restored healthy gene expression, and corrected metabolic defects. Even more promising for human translation, both a methionine-restricted diet and systemic administration of methylthioadenosine (MTA, a natural metabolite that slows methionine salvage) reproduced the epigenetic reset and reversed HFpEF heart dysfunction.'
      ],
      limits:
        'Prevention and reversal of HFpEF via MTAP deletion, dietary methionine restriction, and systemic MTA were demonstrated in mouse and rat models rather than in human heart failure patients. Because methionine is an essential amino acid needed for protein synthesis and tissue maintenance, safe long-term human dosing thresholds for MTA or methionine restriction must be established in clinical trials.',
      futureImplications:
        'Linking a single druggable amino-acid recycling enzyme (MTAP) directly to cardiac chromatin remodeling turns stiff aging heart failure from a mechanical dead end into a reversible epigenetic problem. Selective MTAP-modulating drugs and timed nutritional strategies could soon complement existing cardiometabolic therapies for older adults.',
      studyUrl: 'https://doi.org/10.1016/j.cell.2026.11.021',
      doiLabel: 'Cell • 10.1016/j.cell.2026.11.021',
      visualSpec: {
        defaultChartType: 'telemetry_curve',
        chartTitle: 'Cardiac Epigenetic Remodeling: Methionine Salvage Blockade Reverses HFpEF',
        chartSubtitle: 'MTAP Deletion, Dietary Methionine Restriction & Systemic MTA in Preclinical HFpEF',
        sourceFigureBadge: 'SOURCE: Cell (Dec 7, 2026) • DOI: 10.1016/j.cell.2026.11.021 • PMID: 43148566',
        curveSpec: {
          id: 'study2_methionine_hfpef_curve',
          tabLabel: '🫀 Heart Epigenome Reset',
          title: 'Cardiac Diastolic Relaxation & Metabolic Rescue via MSP Tuning',
          subtitle: 'Pathological Methionine Salvage Overdrive vs. MTAP / MTA / Methionine Restriction',
          yAxisLabel: 'Cardiac Relaxation',
          yAxisTicks: ['Restored Function', 'Mild Stiffness', 'HFpEF Failure'],
          xAxisLabels: ['Healthy Heart', 'Metabolic Stress', 'MSP / SAM Overdrive', 'MTAP / MTA Reset', 'Chromatin Remodel', 'HFpEF Reversed'],
          colorScheme: 'emerald_teal',
          phaseZones: [
            { x: 52, width: 170, label: 'METHIONINE SALVAGE DRIVE', tint: 'amber' },
            { x: 222, width: 150, label: 'MTAP / MTA BLOCKADE', tint: 'cyan' },
            { x: 372, width: 153, label: 'EPIGENOME & HFpEF RESCUE', tint: 'emerald' }
          ],
          solidCurve: {
            label: 'MSP Intervention (MTAP Deletion, Methionine Restriction, or Systemic MTA)',
            path: 'M 52,36 C 125,52 195,98 265,134 C 335,112 425,58 525,38',
            areaPath:
              'M 52,36 C 125,52 195,98 265,134 C 335,112 425,58 525,38 L 525,175 L 52,175 Z',
            peakHighlightPath: 'M 265,134 C 335,112 425,58 525,38'
          },
          secondaryCurve: {
            label: 'Untreated HFpEF Progression (Abnormal Methylation & Diastolic Stiffness)',
            path: 'M 195,98 C 285,138 395,154 525,162',
            style: 'dashed_warning'
          },
          nodes: [
            {
              x: 245,
              y: 126,
              curve: 'solid',
              badge: '⚠️ Stiff Heart Failure',
              valueTag: 'Excess MSP Methylation',
              mechanismDetail:
                'Overactive methionine salvage feeds excess methyl donors into cardiac chromatin, locking cardiomyocytes into metabolic rigidity.'
            },
            {
              x: 375,
              y: 92,
              curve: 'solid',
              badge: '🧬 MTAP / MTA Intervention',
              valueTag: 'Chromatin Reset',
              mechanismDetail:
                'Deleting MTAP, restricting methionine, or administering MTA lowers pathological methylation and reprograms cardiac gene transcription.'
            },
            {
              x: 525,
              y: 38,
              curve: 'solid',
              badge: '💚 Functional Reversal',
              valueTag: 'HFpEF Attenuated',
              mechanismDetail:
                'Single-nucleus multi-omics and isotope tracing confirm restored fuel metabolism and reversal of HFpEF.'
            }
          ],
          citation: {
            study: 'Sun, Su, Deb et al., Cell (2026)',
            pmid: '43148566',
            url: 'https://doi.org/10.1016/j.cell.2026.11.021',
            keyMetric: 'MTAP Deletion, Methionine Restriction & MTA Reverse Preclinical HFpEF'
          }
        },
        cohortBars: [
          {
            label: 'Genetic MTAP Deletion (Prevents & Reverses Rodent HFpEF)',
            deltaText: 'Full Rescue',
            percentWidth: 96,
            barColorClass: 'bg-gradient-to-r from-emerald-500 to-teal-400',
            textColorClass: 'text-emerald-300'
          },
          {
            label: 'Dietary Methionine Restriction (Recapitulates Cardiac Protection)',
            deltaText: 'Metabolic Reset',
            percentWidth: 88,
            barColorClass: 'bg-gradient-to-r from-cyan-500 to-sky-400',
            textColorClass: 'text-cyan-300'
          },
          {
            label: 'Systemic Methylthioadenosine / MTA Therapy (Pharmacologic Rescue)',
            deltaText: 'Epigenome Remodeled',
            percentWidth: 91,
            barColorClass: 'bg-gradient-to-r from-purple-500 to-cyan-400',
            textColorClass: 'text-purple-300'
          }
        ],
        molecularCascade: [
          {
            stepNum: 1,
            title: 'Methionine Salvage Overdrive',
            detail:
              'HFpEF hearts over-activate MTAP-driven methionine recycling, altering methyl-donor pools.',
            accentClass: 'border-amber-500/40 bg-amber-950/20 text-amber-300'
          },
          {
            stepNum: 2,
            title: 'Cardiac Chromatin Stiffening',
            detail:
              'Excess methylation represses metabolic flexibility genes and impairs diastolic heart relaxation.',
            accentClass: 'border-rose-500/40 bg-rose-950/20 text-rose-300'
          },
          {
            stepNum: 3,
            title: 'MTAP / MTA Pathway Inhibition',
            detail:
              'Genetic MTAP loss, methionine restriction, or MTA treatment normalizes epigenome methylation.',
            accentClass: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300'
          },
          {
            stepNum: 4,
            title: 'Metabolic & Diastolic Recovery',
            detail:
              'Heart muscle restores energy flux and reverses established HFpEF pathology.',
            accentClass: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
          }
        ],
        trialComparison: {
          title: 'Study #2 Three-Pronged Cardiac Epigenetic Rescue (Cell, Dec 7, 2026)',
          headers: ['Intervention', 'Mechanism', 'HFpEF Outcome'],
          rows: [
            {
              col1: 'Mtap Gene Deletion',
              col2: 'Blocks rate-limiting salvage enzyme',
              col3: 'Prevents & reverses HFpEF',
              col3ColorClass: 'text-emerald-300 font-bold'
            },
            {
              col1: 'Methionine-Restricted Diet',
              col2: 'Lowers substrate flux into pathway',
              col3: 'Recapitulates cardiac protection',
              col3ColorClass: 'text-cyan-300 font-bold'
            },
            {
              col1: 'Systemic MTA Administration',
              col2: 'Pharmacologically inhibits salvage loop',
              col3: 'Remodels epigenome & rescues heart',
              col3ColorClass: 'text-purple-300 font-semibold'
            }
          ]
        }
      }
    },

    // =========================================================================
    // STUDY 3: Nature Cardiovascular Research — Ang II Trained Immunity
    // =========================================================================
    {
      number: 3,
      id: 'study-3-angii-trained-immunity-atherosclerosis',
      journal: 'Nature Cardiovascular Research',
      publishDate: 'December 9, 2026',
      headline:
        'Past high blood pressure stamps a 14-week inflammatory memory onto bone marrow stem cells that accelerates plaque',
      socialHeadline:
        'Why past high blood pressure keeps raising heart risk even after numbers normalize',
      socialSummary:
        'Nature Cardiovascular Research found that blood-pressure hormone angiotensin II reprograms bone marrow stem cells via the Dectin-1 receptor for 14+ weeks. Standard blood-pressure pills did not erase it, but blocking Dectin-1 stopped plaque progression.',
      keyStatBadge: '14-Wk Immune Memory',
      themeTag: 'Vascular Immune Memory',
      accentColor: 'cyan',
      paragraphs: [
        'Cardiologists have long noticed a frustrating clinical puzzle: people with a history of high blood pressure still carry elevated heart attack and stroke risk years after medications bring their blood pressure back into the healthy range. Publishing in Nature Cardiovascular Research, Matthew Dungan, Emma Hope, Amanda Doran, and colleagues uncovered a biological explanation rooted inside bone marrow stem cells.',
        'The team discovered that transient surges of angiotensin II (a hormone that constricts blood vessels and drives hypertension) trigger trained immunity (a lasting inflammatory "memory" inside innate immune cells, distinct from antibody immunity) inside bone marrow blood-forming stem cells. Even when researchers transplanted bone marrow from angiotensin-II-exposed mice into atherosclerosis-prone recipients with zero ongoing angiotensin II exposure, the recipient mice produced hyper-inflammatory monocytes that retained altered gene activity for up to 14 weeks and accelerated artery plaque buildup.',
        'Crucially, standard angiotensin receptor blocker blood-pressure drugs failed to prevent this stem-cell reprogramming. Instead, the researchers traced the signal to Dectin-1, an innate immune receptor typically known for sensing fungal cell walls. Deleting Dectin-1 genetically or blocking it with an antibody completely erased the persistent inflammatory memory and halted accelerated atherosclerosis, revealing a blood-pressure-independent target for lifelong vascular protection.'
      ],
      limits:
        'Durable 14-week trained immunity transfer and Dectin-1 antibody rescue were established in bone marrow transplantation and atherosclerosis mouse models rather than in human clinical trials. Whether human hypertensive patients show identical bone-marrow Dectin-1 programming over multi-year timescales remains to be measured directly.',
      futureImplications:
        'Explaining residual post-hypertension heart risk as a reversible stem-cell immune memory opens two immediate priorities: keeping systolic blood pressure low early in life before angiotensin II imprints marrow progenitors, and testing targeted Dectin-1 blockers alongside lipid-lowering care for patients with prior hypertension.',
      studyUrl: 'https://doi.org/10.1038/s44161-026-00915-2',
      doiLabel: 'Nature Cardiovascular Research • 10.1038/s44161-026-00915-2',
      visualSpec: {
        defaultChartType: 'cohort_bars',
        chartTitle: 'Hypertension-Trained Immunity: Residual Atherosclerosis Risk Beyond Blood Pressure',
        chartSubtitle: '14-Week Monocyte Reprogramming vs. Standard ARB Drugs & Dectin-1 Blockade',
        sourceFigureBadge: 'SOURCE: Nat Cardiovasc Res (Dec 9, 2026) • DOI: 10.1038/s44161-026-00915-2 • PMID: 43161428',
        curveSpec: {
          id: 'study3_angii_dectin1_curve',
          tabLabel: '🛡️ Erasing Plaque Memory',
          title: 'Post-Hypertension Immune Memory Over 14 Weeks: ARB vs. Dectin-1 Blockade',
          subtitle: 'Transferable Bone Marrow Monocyte Inflammation After Angiotensin II Exposure',
          yAxisLabel: 'Monocyte Inflammation',
          yAxisTicks: ['Accelerated Plaque', 'Residual Risk', 'Baseline Quiet'],
          xAxisLabels: ['Ang II Exposure', 'BP Normalized', 'Week 4', 'Week 8', 'Week 12', 'Week 14'],
          colorScheme: 'cyan_emerald',
          phaseZones: [
            { x: 52, width: 135, label: 'ANG II MARROW IMPRINT', tint: 'amber' },
            { x: 187, width: 175, label: '14-WEEK TRAINED IMMUNITY', tint: 'purple' },
            { x: 362, width: 163, label: 'DECTIN-1 BLOCKADE', tint: 'emerald' }
          ],
          solidCurve: {
            label: 'Untreated / ARB-Only Trajectory (14-Week Persistent Monocyte Memory & Plaque)',
            path: 'M 52,148 C 105,64 165,40 245,42 C 335,44 435,50 525,54',
            areaPath:
              'M 52,148 C 105,64 165,40 245,42 C 335,44 435,50 525,54 L 525,175 L 52,175 Z',
            peakHighlightPath: 'M 165,40 C 245,42 335,44 435,50'
          },
          secondaryCurve: {
            label: 'Dectin-1 Deletion or Antibody Blockade (Abrogates Trained Immunity)',
            path: 'M 52,148 C 135,142 255,144 385,146 L 525,148',
            style: 'crossover_partner'
          },
          nodes: [
            {
              x: 115,
              y: 56,
              curve: 'solid',
              badge: '🩸 Ang II Surge',
              valueTag: 'HSPC Rewired',
              mechanismDetail:
                'Angiotensin II signals through Dectin-1 on bone marrow stem cells to imprint long-lasting inflammatory metabolism.'
            },
            {
              x: 345,
              y: 45,
              curve: 'solid',
              badge: '🧬 14-Wk Residual Risk',
              valueTag: 'ARB-Resistant',
              mechanismDetail:
                'Even after transplant without ongoing Ang II or with ARB blockade, monocytes retain inflammatory transcription for 14 weeks.'
            },
            {
              x: 475,
              y: 147,
              curve: 'secondary',
              badge: '🛡️ Dectin-1 Blockade',
              valueTag: 'Plaque Surge Blocked',
              mechanismDetail:
                'Genetic deletion or antibody inhibition of Dectin-1 prevents trained immunity and halts accelerated atherosclerosis.'
            }
          ],
          citation: {
            study: 'Dungan, Hope, Doran et al., Nat Cardiovasc Res (2026)',
            pmid: '43161428',
            url: 'https://doi.org/10.1038/s44161-026-00915-2',
            keyMetric: 'Dectin-1 Mediates 14-Week Hypertension Immune Memory & Residual Plaque Risk'
          }
        },
        cohortBars: [
          {
            label: 'Bone Marrow Transplant Monocyte Memory Persistence (No Ongoing Ang II)',
            deltaText: '14 Weeks Sustained',
            percentWidth: 92,
            barColorClass: 'bg-gradient-to-r from-amber-500 to-rose-400',
            textColorClass: 'text-amber-300'
          },
          {
            label: 'Standard Angiotensin Receptor Blocker (ARB) Effect on Memory',
            deltaText: 'Failed to Prevent',
            percentWidth: 28,
            barColorClass: 'bg-slate-600',
            textColorClass: 'text-slate-300'
          },
          {
            label: 'Genetic Deletion or Anti-Dectin-1 Antibody Blockade',
            deltaText: 'Memory & Plaque Abrogated',
            percentWidth: 95,
            barColorClass: 'bg-gradient-to-r from-cyan-500 to-emerald-400',
            textColorClass: 'text-emerald-300'
          }
        ],
        molecularCascade: [
          {
            stepNum: 1,
            title: 'Hypertensive Ang II Exposure',
            detail:
              'Blood-pressure hormone angiotensin II engages bone marrow blood-forming stem cells.',
            accentClass: 'border-amber-500/40 bg-amber-950/20 text-amber-300'
          },
          {
            stepNum: 2,
            title: 'Noncanonical Dectin-1 Activation',
            detail:
              'Dectin-1 rewires cellular metabolism and imprints durable inflammatory trained immunity.',
            accentClass: 'border-purple-500/40 bg-purple-950/20 text-purple-300'
          },
          {
            stepNum: 3,
            title: '14-Week Hyper-Inflammatory Monocytes',
            detail:
              'Progeny monocytes drive vascular plaque growth for months even after blood pressure normalizes.',
            accentClass: 'border-rose-500/40 bg-rose-950/20 text-rose-300'
          },
          {
            stepNum: 4,
            title: 'Dectin-1 Antibody Protection',
            detail:
              'Inhibiting Dectin-1 erases trained immunity and prevents accelerated atherosclerosis.',
            accentClass: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
          }
        ],
        trialComparison: {
          title: 'Study #3 Blood-Pressure-Independent Vascular Risk Pathways (Nat Cardiovasc Res, Dec 9, 2026)',
          headers: ['Treatment Arm', 'Immune Memory Status', 'Atherosclerosis Trajectory'],
          rows: [
            {
              col1: 'Ang II Marrow → Ldlr-/- Mice',
              col2: '14-week persistent inflammatory profile',
              col3: 'Accelerated arterial plaque',
              col3ColorClass: 'text-rose-300 font-bold'
            },
            {
              col1: 'Angiotensin Receptor Blocker',
              col2: 'Trained immunity persists',
              col3: 'Residual vascular risk remains',
              col3ColorClass: 'text-amber-300 font-semibold'
            },
            {
              col1: 'Anti-Dectin-1 Antibody / KO',
              col2: 'Reprogramming completely blocked',
              col3: 'Plaque progression halted',
              col3ColorClass: 'text-emerald-300 font-bold'
            }
          ]
        }
      }
    },

    // =========================================================================
    // STUDY 4: Aging Cell — 177-Adult CALERIE 24-Month Calorie Restriction
    // =========================================================================
    {
      number: 4,
      id: 'study-4-calerie-human-mitochondria-t3',
      journal: 'Aging Cell',
      publishDate: 'December 2026',
      headline:
        'Two-year human calorie restriction (n = 177) cuts thyroid T3 by 22.7% and shifts young cells into low-wear energy mode',
      socialHeadline:
        'In 177 adults over 2 years, calorie restriction reprogrammed blood signals to save cellular energy',
      socialSummary:
        'Testing serum from the 24-month CALERIE randomized trial showed calorie restriction lowered T3 thyroid hormone by 22.7% and shifted young human cells into a stress-free energy-conserving state, while 72-year-old donor cells lost sensitivity.',
      keyStatBadge: '177 Adults • 24-Mo RCT Serum',
      themeTag: 'Human Calorie Restriction',
      accentColor: 'amber',
      paragraphs: [
        'Calorie restriction without malnutrition extends lifespan across nearly every animal species tested, yet how sustained human calorie restriction reshapes cellular energy engines has remained debated. In Aging Cell, Lek Wei Seow, Stephen Dozier, and colleagues tested blood serum collected from 177 healthy, non-obese adults (mean age 38 years; 121 randomized to ~25 percent calorie restriction and 56 eating normally) in the landmark two-year CALERIE 2 randomized clinical trial.',
        'By bathing primary human fibroblasts (connective tissue cells) from a 33-year-old donor and a 72-year-old donor in participant serum from baseline, Month 12, and Month 24, the team isolated the systemic signals circulating in human blood. After 24 months, serum from calorie-restricted adults significantly lowered both basal mitochondrial oxygen burn (p = 0.0174) and maximal respiratory capacity (p = 0.0092) in young donor cells compared to normal-diet serum. Crucially, ATP-making coupling efficiency stayed high (84.0 percent vs. 86.3 percent) and inner-membrane proton leak did not rise (p = 0.782), proving this was healthy energy conservation rather than mitochondrial damage.',
        'Searching for the blood signals driving this shift, the researchers found that 24 months of calorie restriction lowered circulating triiodothyronine (T3, the active thyroid hormone that paces cellular metabolic rate) by 22.7 percent, making residual T3 and growth-factor carrier IGFBP-3 direct predictors of respiration. Strikingly, when the exact same 24-month serum bathed fibroblasts from a 72-year-old donor, the cells showed no respiratory shift at all, revealing that cell-intrinsic aging eventually blunts how tissues respond to youthful blood signals.'
      ],
      limits:
        'Recipient cellular bioenergetics were measured ex vivo in primary skin fibroblasts from two male donors (ages 33 and 72) rather than directly inside living human muscle or heart biopsies. Because only two donor cell lines were tested, larger multi-donor studies are needed to confirm when and why older cells lose hormone sensitivity.',
      futureImplications:
        'Demonstrating that human calorie restriction tunes down metabolic wear through circulating hormones like T3 and IGFBP-3, while older cells grow resistant to those cues, reinforces two longevity principles: start mild metabolic pacing earlier in adulthood, and pair systemic protocols with cell-level rejuvenation so aging tissues can still hear healthy signals.',
      studyUrl: 'https://doi.org/10.1111/acel.70867',
      doiLabel: 'Aging Cell • 10.1111/acel.70867',
      visualSpec: {
        defaultChartType: 'cohort_bars',
        chartTitle: 'CALERIE 24-Month Human Serum Assay: Metabolic Pacing by Donor Cell Age',
        chartSubtitle: '177 Non-Obese Adults (121 CR vs. 56 Control) Tested on Age-33 vs. Age-72 Human Cells',
        sourceFigureBadge: 'SOURCE: Aging Cell (Dec 2026) • DOI: 10.1111/acel.70867 • PMID: 43149971',
        curveSpec: {
          id: 'study4_calerie_human_serum_curve',
          tabLabel: '⚡ 24-Mo CR Energy Shift',
          title: 'CALERIE 2 Serum Effects on Mitochondrial Burn: Month 0 to Month 24',
          subtitle: 'Young Cells Enter Stress-Free Energy Conservation; Older Cells Resist Signal',
          yAxisLabel: 'Mitochondrial Burn',
          yAxisTicks: ['Baseline Control', '12-Mo Trend', '24-Mo Conserved'],
          xAxisLabels: ['Baseline (M0)', 'Month 6', 'Month 12 (Trend)', 'Month 18', 'Month 24 (Sig.)', 'Coupling >84%'],
          colorScheme: 'amber_cyan',
          phaseZones: [
            { x: 52, width: 155, label: 'EARLY T3 ADAPTATION', tint: 'cyan' },
            { x: 207, width: 165, label: '24-MO SERUM REMODELING', tint: 'amber' },
            { x: 372, width: 153, label: 'INTACT EFFICIENCY (>84%)', tint: 'emerald' }
          ],
          solidCurve: {
            label: 'Young Human Cells (33yo) + 24-Mo CR Serum (Lower Basal & Max Burn, Intact Coupling)',
            path: 'M 52,48 C 145,54 225,74 305,98 C 385,126 455,140 525,144',
            areaPath:
              'M 52,48 C 145,54 225,74 305,98 C 385,126 455,140 525,144 L 525,175 L 52,175 Z',
            peakHighlightPath: 'M 305,98 C 385,126 455,140 525,144'
          },
          secondaryCurve: {
            label: 'Older Human Cells (72yo) + 24-Mo CR Serum (No Respiratory Response)',
            path: 'M 52,52 C 165,52 315,54 525,56',
            style: 'dashed_warning'
          },
          nodes: [
            {
              x: 245,
              y: 80,
              curve: 'solid',
              badge: '📉 Month 12 Trend',
              valueTag: 'Max Resp p = 0.062',
              mechanismDetail:
                'By Month 12, circulating T3 declines and CR serum shows a downward trend in maximal mitochondrial respiration.'
            },
            {
              x: 425,
              y: 134,
              curve: 'solid',
              badge: '🔋 Month 24 Conservation',
              valueTag: 'T3 -22.7% • p = 0.0092',
              mechanismDetail:
                '24 months of CR lowers circulating T3 by 22.7% and reduces basal (p = 0.0174) and maximal (p = 0.0092) respiration with unchanged proton leak (p = 0.782).'
            },
            {
              x: 475,
              y: 55,
              curve: 'secondary',
              badge: '🧱 72yo Cell Resistance',
              valueTag: 'Intrinsic Age Gate',
              mechanismDetail:
                '72-year-old fibroblasts fail to shift respiration in response to CR serum, highlighting cell-intrinsic aging barriers.'
            }
          ],
          citation: {
            study: 'Seow, Dozier et al., Aging Cell (2026)',
            pmid: '43149971',
            url: 'https://doi.org/10.1111/acel.70867',
            keyMetric: '24-Mo CALERIE Serum Lowers T3 -22.7% & Conserves Young Cell Respiration'
          }
        },
        cohortBars: [
          {
            label: '24-Month CR Serum: Circulating Thyroid T3 Reduction (n = 177 RCT)',
            deltaText: '-22.7% T3 Drop',
            percentWidth: 92,
            barColorClass: 'bg-gradient-to-r from-amber-500 to-emerald-400',
            textColorClass: 'text-amber-300'
          },
          {
            label: 'Young Donor Cells (33yo): Basal & Maximal Respiration Shift',
            deltaText: 'p = 0.0174 / 0.0092',
            percentWidth: 94,
            barColorClass: 'bg-gradient-to-r from-emerald-500 to-teal-400',
            textColorClass: 'text-emerald-300'
          },
          {
            label: 'Mitochondrial Coupling Efficiency Preserved (No Membrane Leak)',
            deltaText: '84.0% Intact (p = 0.782 leak)',
            percentWidth: 86,
            barColorClass: 'bg-gradient-to-r from-cyan-500 to-sky-400',
            textColorClass: 'text-cyan-300'
          }
        ],
        molecularCascade: [
          {
            stepNum: 1,
            title: '24-Month ~25% Calorie Restriction',
            detail:
              '121 healthy adults sustain calorie reduction vs. 56 normal-diet controls in CALERIE 2.',
            accentClass: 'border-amber-500/40 bg-amber-950/20 text-amber-300'
          },
          {
            stepNum: 2,
            title: 'T3 (-22.7%) & IGFBP-3 Remodeling',
            detail:
              'Circulating metabolic pacemaker hormone T3 drops, tying residual T3 and IGFBP-3 directly to cell respiration.',
            accentClass: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300'
          },
          {
            stepNum: 3,
            title: 'Energy-Conserving Mitochondrial Shift',
            detail:
              'Young fibroblasts lower basal and maximal oxygen burn while maintaining >84% ATP coupling and stable proton leak.',
            accentClass: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
          },
          {
            stepNum: 4,
            title: 'Age-72 Intrinsic Responsiveness Barrier',
            detail:
              'Older 72-year-old fibroblasts do not respond to CR serum, showing why cellular aging also needs direct repair.',
            accentClass: 'border-purple-500/40 bg-purple-950/20 text-purple-300'
          }
        ],
        trialComparison: {
          title: 'Study #4 CALERIE 2 Bioenergetic Assay Comparison (Aging Cell, Dec 2026)',
          headers: ['Assay Condition', 'Mitochondrial Shift', 'Membrane & Signal Status'],
          rows: [
            {
              col1: 'Young Cells + 12-Mo CR Serum',
              col2: 'Trend to lower max burn (p = 0.062)',
              col3: 'Coupling intact (84.9%)',
              col3ColorClass: 'text-cyan-300 font-semibold'
            },
            {
              col1: 'Young Cells + 24-Mo CR Serum',
              col2: 'Basal p = 0.0174; Max p = 0.0092',
              col3: 'T3 -22.7%; no proton leak (p = 0.782)',
              col3ColorClass: 'text-emerald-300 font-bold'
            },
            {
              col1: 'Older Cells (72yo) + 24-Mo Serum',
              col2: 'No significant respiration change',
              col3: 'Intrinsic cell age blocks cue',
              col3ColorClass: 'text-amber-300 font-semibold'
            }
          ]
        }
      }
    },

    // =========================================================================
    // STUDY 5: Aging Cell — Olive Polyphenol Ligstroside Binds PRDX1
    // =========================================================================
    {
      number: 5,
      id: 'study-5-ligstroside-olive-prdx1-healthspan',
      journal: 'Aging Cell',
      publishDate: 'December 2026',
      headline:
        'Olive-oil polyphenol ligstroside boosts antioxidant enzyme PRDX1 to 327.9%, extending worm lifespan and aged mouse healthspan',
      socialHeadline:
        'An olive-oil compound boosts cellular antioxidant defense 3.3× to extend healthspan across species',
      socialSummary:
        'In Aging Cell, olive-oil polyphenol ligstroside bound directly to the antioxidant enzyme PRDX1, boosting activity to 327.9%, extending C. elegans lifespan (+25% oxidative survival), and improving memory and coat health in aged mice.',
      keyStatBadge: '327.9% PRDX1 • Healthspan ↑',
      themeTag: 'Olive Polyphenol Healthspan',
      accentColor: 'rose',
      paragraphs: [
        'Extra virgin olive oil is a cornerstone of Mediterranean longevity diets, yet scientists have only begun isolating which specific olive molecules actively slow cellular aging. In Aging Cell, Yajie Hu, Jintao He, and colleagues at Fudan University investigated ligstroside, a naturally occurring phenolic compound in olives and extra virgin olive oil, across roundworms (Caenorhabditis elegans), human vascular cells, and three distinct mouse aging models.',
        'In C. elegans, 200 µM ligstroside extended median lifespan, cut age-related senescence staining, and lifted acute oxidative-stress survival by roughly 25 percent during initial hydrogen peroxide exposure. In mice exposed to premature-aging chemotherapy (doxorubicin) or whole-body radiation, oral ligstroside reduced senescent cell accumulation across kidney, liver, and lung tissue. Most impressively, when 16-month-old naturally aged mice (roughly equivalent to 60-year-old humans) received oral ligstroside every other day for three months, they retained thicker coats, shifted lung gene expression closer to young mice, and scored significantly higher on novel-object memory tests.',
        'Using chemical proteomics and surface plasmon resonance (a physical laser-binding assay that measures how tightly a drug grips a protein), the team pinpointed peroxiredoxin 1 (PRDX1, a frontline cellular enzyme that neutralizes toxic hydrogen peroxide before it triggers cellular senescence) as ligstroside\'s direct target. Ligstroside bound PRDX1 with high affinity (KD = 397.4 nM), stabilized its 3D structure against heat stress, and boosted its peroxide-clearing enzyme speed to 327.9 percent of baseline.'
      ],
      limits:
        'Naturally aged mouse experiments were conducted exclusively in 16-month-old male mice using oral gavage at 100 mg/kg every other day rather than in female cohorts or human randomized trials. Behavioral testing focused primarily on novel object recognition, and human blood bioavailability from culinary olive oil versus purified ligstroside supplements still requires direct pharmacokinetic comparison.',
      futureImplications:
        'Identifying PRDX1 activation (327.9 percent peak activity) as a direct molecular target of olive-oil ligstroside explains why high-polyphenol extra virgin olive oil consistently outperforms refined fats in human longevity studies. It also gives longevity medicine a concrete biomarker and natural scaffold for next-generation antioxidant geroprotectors.',
      studyUrl: 'https://doi.org/10.1111/acel.70879',
      doiLabel: 'Aging Cell • 10.1111/acel.70879',
      visualSpec: {
        defaultChartType: 'telemetry_curve',
        chartTitle: 'Ligstroside PRDX1 Enzyme Activation & Multi-Species Healthspan Protection',
        chartSubtitle: 'C. elegans Survival (+25% Oxidative Rescue), 3-Month Aged Mouse Trial & PRDX1 Binding',
        sourceFigureBadge: 'SOURCE: Aging Cell (Dec 2026) • DOI: 10.1111/acel.70879 • PMID: 43145035',
        curveSpec: {
          id: 'study5_ligstroside_prdx1_curve',
          tabLabel: '🫒 PRDX1 & Healthspan',
          title: 'PRDX1 Antioxidant Amplification & Multi-Organ Senescence Suppression',
          subtitle: 'Olive Polyphenol Ligstroside (KD = 397.4 nM) vs. Untreated Aging Trajectory',
          yAxisLabel: 'Antioxidant & Healthspan',
          yAxisTicks: ['327.9% PRDX1', 'Youthful Buffer', 'Aged Decline'],
          xAxisLabels: ['Baseline', 'PRDX1 Bind', '327.9% Peroxidase', 'ROS & p16 ↓', 'Worm Survival', '3-Mo Mouse Memory'],
          colorScheme: 'rose_amber',
          phaseZones: [
            { x: 52, width: 155, label: 'DIRECT PRDX1 BINDING', tint: 'amber' },
            { x: 207, width: 155, label: '327.9% ROS CLEARANCE', tint: 'cyan' },
            { x: 362, width: 163, label: 'MULTI-ORGAN HEALTHSPAN', tint: 'emerald' }
          ],
          solidCurve: {
            label: 'Ligstroside-Treated Trajectory (PRDX1 Boost → Lower Organ Senescence & Better Memory)',
            path: 'M 52,138 C 125,112 195,54 275,34 C 355,32 435,44 525,48',
            areaPath:
              'M 52,138 C 125,112 195,54 275,34 C 355,32 435,44 525,48 L 525,175 L 52,175 Z',
            peakHighlightPath: 'M 195,54 C 275,34 355,32 435,44'
          },
          secondaryCurve: {
            label: 'Untreated Aging Control (Rising ROS, SA-β-gal & Tissue Senescence)',
            path: 'M 52,138 C 165,144 315,154 525,162',
            style: 'dashed_warning'
          },
          nodes: [
            {
              x: 195,
              y: 54,
              curve: 'solid',
              badge: '🔬 Direct Target Grip',
              valueTag: 'PRDX1 KD = 397.4 nM',
              mechanismDetail:
                'Chemical proteomics, CETSA thermal shift, and SPR confirm direct ligstroside binding to PRDX1.'
            },
            {
              x: 295,
              y: 33,
              curve: 'solid',
              badge: '⚡ 3.3× Peroxidase Speed',
              valueTag: '327.9% PRDX1 Activity',
              mechanismDetail:
                'Ligstroside accelerates PRDX1 hydrogen-peroxide detoxification to 327.9% of control, cutting senescence markers across kidney, lung, liver, and brain.'
            },
            {
              x: 525,
              y: 48,
              curve: 'solid',
              badge: '🧠 3-Mo Aged Mouse Win',
              valueTag: 'Memory & Fur ↑',
              mechanismDetail:
                '16-month-old mice treated every other day for 3 months show better novel-object memory, healthier coat score, and youthful lung transcription.'
            }
          ],
          citation: {
            study: 'Hu, He et al., Aging Cell (2026)',
            pmid: '43145035',
            url: 'https://doi.org/10.1111/acel.70879',
            keyMetric: 'Ligstroside Boosts PRDX1 to 327.9% & Extends Worm Lifespan and Mouse Healthspan'
          }
        },
        cohortBars: [
          {
            label: 'Recombinant Human PRDX1 Peroxidase Enzyme Activity',
            deltaText: '327.9% Peak Activity',
            percentWidth: 97,
            barColorClass: 'bg-gradient-to-r from-rose-500 to-amber-400',
            textColorClass: 'text-rose-300'
          },
          {
            label: 'C. elegans Acute Oxidative Stress Survival (Initial 5h)',
            deltaText: '+25% Higher Survival',
            percentWidth: 84,
            barColorClass: 'bg-gradient-to-r from-amber-500 to-emerald-400',
            textColorClass: 'text-amber-300'
          },
          {
            label: '16-Month Aged Mice (3-Month Every-Other-Day Oral Dose)',
            deltaText: 'Memory, Fur & Lung Reset',
            percentWidth: 91,
            barColorClass: 'bg-gradient-to-r from-emerald-500 to-teal-400',
            textColorClass: 'text-emerald-300'
          }
        ],
        molecularCascade: [
          {
            stepNum: 1,
            title: 'Olive Polyphenol Ligstroside Entry',
            detail:
              'Orally delivered ligstroside enters systemic circulation and crosses into brain, lung, kidney, and liver tissues.',
            accentClass: 'border-amber-500/40 bg-amber-950/20 text-amber-300'
          },
          {
            stepNum: 2,
            title: 'Direct PRDX1 Enzyme Binding',
            detail:
              'Binds peroxiredoxin 1 (KD = 397.4 nM), thermally stabilizing the antioxidant enzyme.',
            accentClass: 'border-rose-500/40 bg-rose-950/20 text-rose-300'
          },
          {
            stepNum: 3,
            title: '327.9% Peroxide Clearance Surge',
            detail:
              'Accelerates Trx-TrxR-NADPH peroxide neutralization and suppresses p16, Il6, and SA-β-gal senescence.',
            accentClass: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300'
          },
          {
            stepNum: 4,
            title: 'Organ & Cognitive Healthspan',
            detail:
              'Extends C. elegans median lifespan and preserves memory, coat health, and youthful gene profiles in aged mice.',
            accentClass: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
          }
        ],
        trialComparison: {
          title: 'Study #5 Multi-Model Ligstroside Healthspan Results (Aging Cell, Dec 2026)',
          headers: ['Model System', 'Dosing Protocol', 'Key Longevity Outcome'],
          rows: [
            {
              col1: 'C. elegans Roundworms',
              col2: '200 µM continuous',
              col3: 'Median lifespan ↑ & +25% oxidative survival',
              col3ColorClass: 'text-amber-300 font-bold'
            },
            {
              col1: 'Chemo / Irradiated Mice',
              col2: '100 mg/kg/day oral (10–35d)',
              col3: 'Lower kidney, lung & liver senescence',
              col3ColorClass: 'text-cyan-300 font-semibold'
            },
            {
              col1: '16-Mo Naturally Aged Mice',
              col2: '100 mg/kg q48h for 3 months',
              col3: 'Higher memory index & youthful lung genes',
              col3ColorClass: 'text-emerald-300 font-bold'
            }
          ]
        }
      }
    }
  ],

  // ===========================================================================
  // PROTOCOL OF THE WEEK: Dayspring & Attia ApoB & Endothelial Reversal
  // ===========================================================================
  protocolOfTheWeek: {
    kind: 'protocol',
    id: 'dayspring_attia_apob_vascular_protocol',
    discoverFamilyKey: 'protocol_dayspring_vascular',
    exploreDeepLink: '/explore?mode=discover&tab=protocols&item=dayspring_attia_apob_vascular_protocol&type=protocol',
    name: 'ApoB & Endothelial Vascular Reversal Protocol',
    badgeText: '4-Step Lipid & Heart Protocol • Bridges Studies #2, #3 & #5',
    stepsAndTimeBadge: '4 Steps • Daily Nutrition + 5× Cardio/Wk',
    creatorName: 'Dr. Thomas Dayspring & Dr. Peter Attia',
    creatorAffiliation: 'Clinical Lipidology & Early Medical',
    creatorAvatarUrl: '/images/discover/creator_sketch_avatar.jpg',
    heroImageUrl: '/images/discover/hero_apob_vascular.jpg',
    hookStats: [
      {
        value: '-22%',
        label: 'ApoB Clearance',
        sublabel: 'Viscous soluble fiber + <15g saturated fat upregulate liver LDL docking receptors',
        accent: 'emerald'
      },
      {
        value: '<60',
        label: 'ApoB Target (mg/dL)',
        sublabel: 'Flattens cumulative decades-long arterial plaque exposure before events occur',
        accent: 'cyan'
      },
      {
        value: '30 mL',
        label: 'Polyphenol EVOO',
        sublabel: 'Daily high-polyphenol olive oil supplies ligstroside & oleic acid for endothelial health',
        accent: 'purple'
      }
    ],
    keyBenefits: [
      'Cuts circulating ApoB (the protein tag on every plaque-forming cholesterol particle) by 15%–24% through bile-acid trapping and liver receptor activation',
      'Directly delivers 30 mL daily high-polyphenol extra virgin olive oil containing ligstroside from Study #5',
      'Combines Zone 2 aerobic flow and weekly 4×4 intervals to stimulate eNOS (the artery-relaxing nitric oxide enzyme) and protect stiff aging hearts (Study #2)',
      'Reduces arterial inflammation that compounds post-hypertension monocyte plaque risk highlighted in Study #3'
    ],
    oneLinePromise:
      'Combine <15 g/day saturated fat, ≥15 g viscous soluble fiber, 30 mL high-polyphenol extra virgin olive oil, 3 g marine omega-3s, and polarized aerobic training to drive ApoB below 60 mg/dL and protect blood vessels.',
    whyIncluded:
      'Studies #2, #3, and #5 this week highlight how stiff aging hearts, lingering blood-pressure immune memory, and oxidative vessel damage converge on cardiovascular aging. Dr. Thomas Dayspring and Dr. Peter Attia\'s 8-week vascular protocol attacks all three levers simultaneously: lowering saturated fat while trapping gut bile acids clears plaque-forming ApoB particles, Zone 2 and 4×4 cardio tune heart relaxation and nitric oxide, and 30 mL of high-polyphenol extra virgin olive oil supplies natural ligstroside to boost PRDX1 antioxidant defense.',
    pubmedLinks: [
      {
        label: 'Jovanovski et al., Am J Clin Nutr (PMID: 30239559)',
        pmid: '30239559',
        url: 'https://pubmed.ncbi.nlm.nih.gov/30239559/'
      },
      {
        label: 'Estruch et al., N Engl J Med PREDIMED (PMID: 29897866)',
        pmid: '29897866',
        url: 'https://pubmed.ncbi.nlm.nih.gov/29897866/'
      },
      {
        label: 'San-Millán & Brooks, Sports Med (PMID: 28623613)',
        pmid: '28623613',
        url: 'https://pubmed.ncbi.nlm.nih.gov/28623613/'
      }
    ],
    levlScoreOptimal: '+6.1 LEVL',
    levlScoreBeginner: '+4.0 LEVL',
    curveKey: 'apob_cumulative_plaque_exposure',
    curveSpec: {
      id: 'newsletter_protocol_apob_vascular',
      tabLabel: '🩸 Cumulative ApoB Slope',
      title: 'Lifetime Arterial Cholesterol Exposure ("ApoB Pack-Years")',
      subtitle: 'Total ApoB Particles × Decades vs. Clinical Artery-Plaque Threshold (ASCVD)',
      yAxisLabel: 'Coronary Plaque Burden',
      yAxisTicks: ['Heart Event Line', 'Early Plaque', 'Clean Arteries'],
      xAxisLabels: ['Age 25', 'Age 35', 'Age 45 (Lower ApoB)', 'Age 55', 'Age 65', 'Age 75', 'Age 85'],
      colorScheme: 'cyan_emerald',
      thresholdLine: {
        y: 54,
        label: '🚨 Clinical ASCVD Event Line (Cumulative Plaque / Heart-Attack Risk Zone)',
        color: '#f43f5e'
      },
      solidCurve: {
        label: 'Optimal ApoB (<60 mg/dL • Keeps Lifetime Plaque Below Danger Zone)',
        path: 'M 52,162 C 115,150 175,134 235,118 C 315,110 415,102 525,94',
        areaPath:
          'M 52,162 C 115,150 175,134 235,118 C 315,110 415,102 525,94 L 525,175 L 52,175 Z',
        peakHighlightPath: 'M 235,118 C 315,110 415,102 525,94'
      },
      secondaryCurve: {
        label: 'Untreated "Average" ApoB (>105 mg/dL • Crosses Event Line at Age 62)',
        path: 'M 52,162 C 135,142 215,118 295,88 C 365,58 435,34 525,18',
        style: 'dashed_warning'
      },
      nodes: [
        {
          x: 235,
          y: 118,
          curve: 'solid',
          badge: '🎯 Target ApoB <60 mg/dL',
          valueTag: 'Slope Flattened',
          mechanismDetail:
            'Keeping ApoB below 60 mg/dL drastically reduces the daily headcount of lipoprotein particles entering artery walls.'
        },
        {
          x: 375,
          y: 105,
          curve: 'solid',
          badge: '🫒 Fiber + EVOO + Omega-3',
          valueTag: '-15% to -24% ApoB',
          mechanismDetail:
            'Soluble psyllium traps bile acids to boost liver LDL receptors while EVOO polyphenols protect particles from oxidation.'
        },
        {
          x: 495,
          y: 96,
          curve: 'solid',
          badge: '🫀 Decades Below Threshold',
          valueTag: 'Clean Vessel Span',
          mechanismDetail:
            'Combining low ApoB with steady Zone 2 and weekly 4×4 intervals preserves arterial compliance and microvascular flow.'
        }
      ],
      citation: {
        study: 'Jovanovski et al. (2018) & Estruch et al. PREDIMED (2018)',
        pmid: '30239559',
        url: 'https://pubmed.ncbi.nlm.nih.gov/30239559/',
        keyMetric: '-15% to -24% ApoB & LDL-C Via Bile-Acid Sequestration + MUFA/EVOO Substitution'
      }
    },
    onsetPhases: [
      {
        phase: 'Phase 1: Bile-Acid Trapping & Fat Swap',
        window: 'Weeks 1 to 2',
        detail:
          'Capping saturated fat below 15 g/day and adding viscous soluble fiber begins upregulating liver LDL clearance receptors.'
      },
      {
        phase: 'Phase 2: Triglyceride & Endothelial Reset',
        window: 'Weeks 3 to 5',
        detail:
          'Zone 2 sessions and 3 g/day marine omega-3s lower fasting triglycerides and boost nitric-oxide vessel dilation.'
      },
      {
        phase: 'Phase 3: Week-8 ApoB Blood Re-Test',
        window: 'Weeks 6 to 8+',
        detail:
          'Repeat fasting ApoB, hs-CRP, and triglyceride panels confirm particle drop toward the <60 mg/dL optimal zone.'
      }
    ],
    vectorScores: [
      { vectorName: 'Heart Health', score: 98, effectStat: '-15% to -24% ApoB & Triglyceride Drop', color: '#10b981' },
      { vectorName: 'Metabolic Health', score: 90, effectStat: 'Lower Post-Meal Glucose & Liver Fat', color: '#06b6d4' },
      { vectorName: 'Brain Longevity', score: 84, effectStat: 'Protects Cerebral Small-Vessel Flow', color: '#38bdf8' },
      { vectorName: 'Chronic Inflammation', score: 82, effectStat: '-22% hs-CRP & Lower OxLDL Stress', color: '#a855f7' }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Viscous Soluble Fiber + <15g Saturated Fat + EVOO',
        timingAndFrequency: 'Pre-Meal & Main Meals • Daily',
        optimalDoseBadge: '<15 g Sat Fat + 15 g Soluble Fiber + 30 mL EVOO',
        beginnerDoseBadge: '5 g Psyllium + Swap Butter for EVOO',
        optimalInstruction:
          'Mix 5 g whole psyllium husk in 12 oz water 10 minutes before lunch and dinner alongside oat beta-glucan (totaling ≥15 g viscous soluble fiber), keep saturated fat under 15 g/day, and drizzle 30 mL high-polyphenol extra virgin olive oil (rich in ligstroside from Study #5) onto finished meals.',
        beginnerInstruction:
          'Start with 5 g psyllium husk once daily before dinner with plenty of water and replace butter or coconut oil with 1 to 2 tablespoons of fresh extra virgin olive oil.'
      },
      {
        stepNumber: 2,
        title: 'Zone 2 Steady-State Vascular Flow',
        timingAndFrequency: 'Morning or Midday • 4×/Week',
        optimalDoseBadge: '45–60 min @ 65%–75% HRmax',
        beginnerDoseBadge: '25–30 min Conversational Walk/Cycle',
        optimalInstruction:
          'Perform 45 to 60 minutes of conversational Zone 2 cycling, rowing, or incline walking four days per week to activate muscle lipoprotein lipase and clear triglyceride-rich VLDL remnants.',
        beginnerInstruction:
          'Begin with 25 to 30 minutes of brisk walking or easy cycling three times weekly at a pace where full sentences feel comfortable.'
      },
      {
        stepNumber: 3,
        title: 'Weekly Norwegian 4×4 Arterial Shear Intervals',
        timingAndFrequency: 'Morning (Friday) • 1×/Week',
        optimalDoseBadge: '4 × 4 min @ 90%–95% HRmax (3m Easy)',
        beginnerDoseBadge: '4 × 2 min Brisk Uphill Intervals',
        optimalInstruction:
          'After an 8-minute warmup, complete four 4-minute intervals at 90% to 95% peak heart rate separated by 3 minutes of easy movement to generate brisk blood-flow shear that keeps large arteries elastic.',
        beginnerInstruction:
          'Wait 4 to 6 weeks on Zone 2 before adding four gentle 2-minute brisk uphill efforts with 3 minutes of easy walking between rounds.'
      },
      {
        stepNumber: 4,
        title: 'High-Dose Marine Omega-3 (EPA + DHA)',
        timingAndFrequency: 'With Lunch or Dinner • Daily',
        optimalDoseBadge: '2,000 mg EPA + 1,000 mg DHA Daily',
        beginnerDoseBadge: '1,000–1,500 mg EPA/DHA With Dinner',
        optimalInstruction:
          'Take 3,000 mg combined EPA and DHA fish oil (or purified ethyl ester/re-esterified triglyceride form) with a fat-containing meal to lower liver VLDL secretion and target an Omega-3 Index above 8%.',
        beginnerInstruction:
          'Start with 1,000 to 1,500 mg combined EPA/DHA alongside dinner or eat wild fatty fish three times per week.'
      }
    ],
    beginnerScalingNote:
      'Introduce viscous soluble fiber gradually over 10 days with extra hydration to avoid bloating, and test baseline fasting ApoB and hs-CRP before Week 1 so you can verify your exact 8-week drop.',
    cautions:
      'Separate psyllium husk by at least 2 hours from prescription medications so fiber does not impair drug absorption. Individuals with coronary disease, bleeding disorders, or on blood thinners should consult their physician before high-dose omega-3s or vigorous intervals.',
    disclaimer: 'Educational content only, not medical advice.'
  },

  // ===========================================================================
  // MODALITY OF THE WEEK: High-Resistance IMST Breath Training
  // ===========================================================================
  modalityOfTheWeek: {
    kind: 'modality',
    id: 'high_resistance_imst_30_breaths',
    discoverFamilyKey: 'imst_handgrip',
    exploreDeepLink: '/explore?mode=discover&tab=modalities&item=high_resistance_imst_30_breaths&type=modality',
    name: 'High-Resistance Inspiratory Muscle Strength Training (IMST)',
    badgeText: '5 Min/Day Vascular Reset • Bridges Studies #1 & #3',
    stepsAndTimeBadge: '4 Steps • 5 Min/Day (30 Breaths)',
    creatorName: 'Dr. Daniel Craighead & Prof. Douglas Seals',
    creatorAffiliation: 'University of Colorado Boulder',
    creatorAvatarUrl: '/images/discover/creator_sketch_avatar.jpg',
    heroImageUrl: '/images/discover/hero_imst_vascular.jpg',
    hookStats: [
      {
        value: '-9.0',
        label: 'Systolic BP (mmHg)',
        sublabel: '6-week randomized trial lowered casual systolic blood pressure on par with medications',
        accent: 'emerald'
      },
      {
        value: '+45%',
        label: 'Artery Dilation (FMD)',
        sublabel: 'Boosts vessel-relaxing endothelial nitric oxide (eNOS) and cerebral blood-flow reactivity',
        accent: 'cyan'
      },
      {
        value: '5 Min',
        label: 'Daily Commitment',
        sublabel: '30 resisted inhales per day with 75% of BP gains retained 6 weeks after tapering',
        accent: 'amber'
      }
    ],
    keyBenefits: [
      'Lowers casual systolic blood pressure by 9 mmHg in 6 weeks, helping prevent the hypertension-driven stem-cell immune memory uncovered in Study #3',
      'Increases endothelial flow-mediated dilation by +45% and boosts cerebral artery reactivity (PMID 37682232), supporting brain vascular health tied to Study #1',
      'Requires just 5 minutes per day (30 resisted inhales) with high clinical adherence (>95%) and minimal joint stress',
      'Reduces circulating vascular inflammation markers and sympathetic blood-vessel tightening signals'
    ],
    oneLinePromise:
      'Perform 30 brisk resisted inhales (5 sets of 6 breaths, ~5 minutes/day) at 75% of your maximal inspiratory pressure to drop systolic blood pressure by 9 mmHg and restore artery-relaxing nitric oxide.',
    whyIncluded:
      'Study #3 (Nature Cardiovascular Research, December 9, 2026) proved that episodes of high blood pressure imprint a 14-week inflammatory memory onto bone marrow stem cells that keeps accelerating artery plaque even later. Dr. Daniel Craighead\'s randomized human trials (JAHA 2021; AJP Heart 2023) show that just 5 minutes a day of high-resistance IMST breath training lowers systolic blood pressure by 9 mmHg, boosts endothelial nitric oxide dilation by 45 percent, and sharpens brain blood-vessel reactivity.',
    pubmedLinks: [
      {
        label: 'Craighead et al., J Am Heart Assoc (PMID: 34184544)',
        pmid: '34184544',
        url: 'https://pubmed.ncbi.nlm.nih.gov/34184544/'
      },
      {
        label: 'Craighead et al., Am J Physiol Heart Circ Physiol (PMID: 37682232)',
        pmid: '37682232',
        url: 'https://pubmed.ncbi.nlm.nih.gov/37682232/'
      }
    ],
    levlScoreOptimal: '+4.8 LEVL',
    levlScoreBeginner: '+3.2 LEVL',
    curveKey: 'imst_handgrip_bp_reduction',
    curveSpec: {
      id: 'newsletter_modality_imst_bp',
      tabLabel: '🫀 -9 mmHg Systolic BP',
      title: 'Resistive Breath Training (IMST): 6-Week Blood Pressure & Nitric Oxide Curve',
      subtitle: '5 Mins/Day Resistive Inhales (75% Max Effort) • +45% Artery Flexibility (FMD)',
      yAxisLabel: 'Systolic BP (mmHg)',
      yAxisTicks: ['136 mmHg', '127 mmHg (-9)', '120 mmHg'],
      xAxisLabels: ['Baseline', 'Week 1', 'Week 2', 'Week 4', 'Week 6 (-9 mmHg)', 'Week 8+ (Retained)'],
      colorScheme: 'emerald_teal',
      phaseZones: [
        { x: 52, width: 135, label: 'ENDOTHELIAL SHEAR PRIME', tint: 'cyan' },
        { x: 187, width: 175, label: 'NO SURGE (+45% FMD)', tint: 'emerald' },
        { x: 362, width: 163, label: '-9 mmHg BP & RETENTION', tint: 'amber' }
      ],
      solidCurve: {
        label: '5-Min/Day High-Resistance IMST (-9 mmHg Systolic Blood Pressure)',
        path: 'M 52,38 C 125,48 195,78 275,112 C 345,138 415,148 525,152',
        areaPath:
          'M 52,38 C 125,48 195,78 275,112 C 345,138 415,148 525,152 L 525,175 L 52,175 Z',
        peakHighlightPath: 'M 195,78 C 275,112 345,138 415,148'
      },
      secondaryCurve: {
        label: 'Endothelial Nitric Oxide (eNOS) & Flow-Mediated Dilation (+45% FMD)',
        path: 'M 52,148 C 125,132 195,95 275,62 C 345,38 415,28 525,24',
        style: 'crossover_partner'
      },
      nodes: [
        {
          x: 52,
          y: 38,
          curve: 'solid',
          badge: '💨 30 Resistive Breaths',
          valueTag: '75% PImax (5 Min)',
          mechanismDetail:
            'Inhaling strongly against calibrated resistance creates chest pressure swings that drive brisk arterial shear waves.'
        },
        {
          x: 275,
          y: 62,
          curve: 'secondary',
          badge: '🧪 Nitric Oxide Boost',
          valueTag: '+45% FMD Dilation',
          mechanismDetail:
            'Shear stress activates endothelial nitric oxide synthase (eNOS), boosting nitric oxide bioavailability and cerebrovascular reactivity.'
        },
        {
          x: 475,
          y: 150,
          curve: 'solid',
          badge: '📉 Week 6 Clinical Drop',
          valueTag: '-9.0 mmHg SBP',
          mechanismDetail:
            'Randomized JAHA trial showed -9 mmHg systolic BP reduction at Week 6, with ~75% retained 6 weeks after cessation.'
        }
      ],
      citation: {
        study: 'Craighead et al., J Am Heart Assoc (2021) & AJP Heart (2023)',
        pmid: '34184544',
        url: 'https://pubmed.ncbi.nlm.nih.gov/34184544/',
        keyMetric: '-9.0 mmHg Systolic Blood Pressure & +45% Endothelial Dilation in 5 Min/Day'
      }
    },
    onsetPhases: [
      {
        phase: 'Phase 1: Technique & Pressure Calibration',
        window: 'Weeks 1 to 2',
        detail:
          'Establish maximal inspiratory pressure (PImax) and complete 30 smooth breaths daily at 55% ramping toward 75%.'
      },
      {
        phase: 'Phase 2: Nitric Oxide & BP Drop',
        window: 'Weeks 3 to 5',
        detail:
          'Endothelial nitric oxide bioavailability rises while morning resting systolic blood pressure trends down 4 to 7 mmHg.'
      },
      {
        phase: 'Phase 3: Peak Vascular Remodeling',
        window: 'Weeks 6 to 8+',
        detail:
          'Full -9 mmHg systolic reduction and +45% arterial dilation plateau, with durable benefit even on a 3×/week maintenance cadence.'
      }
    ],
    vectorScores: [
      { vectorName: 'Heart Health', score: 95, effectStat: '-9 mmHg SBP & +45% Artery Dilation', color: '#10b981' },
      { vectorName: 'Brain Longevity', score: 85, effectStat: 'Higher Cerebrovascular Reactivity', color: '#06b6d4' },
      { vectorName: 'Cellular Longevity', score: 74, effectStat: 'Lower Vascular Oxidative Stress', color: '#38bdf8' },
      { vectorName: 'Chronic Inflammation', score: 70, effectStat: 'Suppresses Endothelial Adhesion', color: '#a855f7' }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Calibrate Inspiratory Trainer Resistance',
        timingAndFrequency: 'Morning (Seated) • Week 1 Setup',
        optimalDoseBadge: '75% Max Inspiratory Pressure (PImax)',
        beginnerDoseBadge: '55% PImax Ramp in Week 1',
        optimalInstruction:
          'Sit upright with a calibrated inspiratory muscle trainer (such as a mechanical threshold or electronic POWERbreathe device) and set resistance to 75% of your measured maximal inspiratory pressure (PImax).',
        beginnerInstruction:
          'Start at 50% to 55% resistance during Week 1 while learning crisp diaphragmatic inhalation without neck tension, then increase to 65% in Week 2 and 75% in Week 3.'
      },
      {
        stepNumber: 2,
        title: 'Execute 5 Sets of 6 Crisp Resisted Inhales',
        timingAndFrequency: 'Morning or Midday Break • 5–6×/Week',
        optimalDoseBadge: '30 Breaths Total (5 × 6, 1-Min Rest)',
        beginnerDoseBadge: '20–30 Breaths @ Moderate Resistance',
        optimalInstruction:
          'Pull a fast, deep breath inward against the valve over ~2 seconds, then exhale gently and completely without resistance. Complete 5 sets of 6 breaths with 60 seconds of quiet breathing between sets (about 5 minutes total).',
        beginnerInstruction:
          'Take 3 to 4 slow recovery breaths between each resisted inhale if you feel mild lightheadedness, keeping sets calm and unhurried.'
      },
      {
        stepNumber: 3,
        title: 'Log Weekly Seated Blood Pressure Trends',
        timingAndFrequency: 'Sunday Morning Pre-Caffeine • Weekly',
        optimalDoseBadge: '2× Cuff Readings After 5-Min Rest',
        beginnerDoseBadge: 'Weekly Morning BP Baseline',
        optimalInstruction:
          'Measure seated upper-arm blood pressure twice (1 minute apart) before morning coffee each week to track systolic downward drift alongside resting heart rate.',
        beginnerInstruction:
          'Record a baseline blood pressure average during Week 1 before adjusting resistance so you can clearly observe your 6-week change.'
      },
      {
        stepNumber: 4,
        title: 'Transition to Maintenance After Week 6',
        timingAndFrequency: 'Weeks 7+ • 3–6×/Week',
        optimalDoseBadge: '3–6×/Wk @ 75% PImax',
        beginnerDoseBadge: '3×/Wk Maintenance Habit',
        optimalInstruction:
          'After completing the 6-week induction block, maintain 3 to 6 five-minute sessions weekly; Craighead et al. showed roughly 75% of the blood-pressure drop persists even 6 weeks after stepping down frequency.',
        beginnerInstruction:
          'Lock in a sustainable 3-day-per-week morning routine paired with brisk walking or Zone 2 cardio.'
      }
    ],
    beginnerScalingNote:
      'Start at 50% to 55% resistance for the first 7 days so your diaphragm and ribcage adapt comfortably before stepping up to the 75% clinical trial target in Week 3.',
    cautions:
      'Avoid high-resistance IMST if you have a history of spontaneous pneumothorax, recent thoracic or eye surgery, perforated eardrum, active severe asthma exacerbation, or unrepaired aortic aneurysm. Stop immediately if dizziness or chest pain occurs.',
    disclaimer: 'Educational content only, not medical advice.'
  },

  closingParagraph:
    'From silencing chronic cGAS-STING brain alarms to recharge amyloid-clearing microglia in Nature and tuning methionine salvage in Cell to reverse stiff aging hearts, to uncovering 14-week post-hypertension immune memory in Nature Cardiovascular Research, decoding 24-month human calorie restriction across 177 CALERIE adults, and proving olive-oil ligstroside boosts PRDX1 antioxidant defense to 327.9 percent in Aging Cell, longevity science is locking onto actionable cellular switches. By pairing the ApoB & Endothelial Vascular Reversal Protocol (including 30 mL daily polyphenol-rich extra virgin olive oil) with five minutes a day of high-resistance IMST breath training, you can protect your arteries, heart, and brain today while clinical rejuvenation therapies accelerate closer.',
  aboutLevlParagraph:
    'LEVL is the precision longevity operating system built to help you measure, schedule, and optimize the daily protocols that slow your pace of aging. Explore interactive biological telemetry curves, personalize your daily modality stack across all eight vectors of longevity, and track your real-time LEVL Pace of Aging Score at levlhealth.com.'
}

export const OUTPACE_AGING_ISSUE_06: OutpaceAgingIssue = {
  issueNumber: 6,
  shortSlug: 'edition-6',
  slug: 'issue-06-jellyfish-rejuvenation-brain-methylation-nmr-clock-fasting-adh1b',
  title: 'Outpace Aging: LEVL Weekly Longevity Roundup',
  catalogHeadline:
    'Whole-Body Rejuvenation Switches in Immortal Jellyfish, 1,057-Brain Epigenetic Atlas, 18,925-Person Blood Brain-Risk Models, 29,390-Person Blood Metabolic Clock & 26-Hour Fasting Longevity Genetics',
  subtitle:
    'Cellular Rejuvenation via Growth-Switch Quieting, Brain DNA Methylation Clocks, Blood Proteome Phenotyping, Metabolic Age Reversal & Periodic Fasting Protocols for Longevity Escape Velocity',
  dateLabel: 'December 17, 2026',
  isoDate: '2026-12-17',
  readTimeLabel: '8 min read',
  levSnapshot: {
    optimalDate: 'February 2036',
    optimalShiftText: '18 days closer this week',
    activeDate: 'October 2041',
    activeShiftText: '12 days closer this week',
    poaOptimal: '0.642',
    poaActive: '0.827',
    poaShiftText: '-0.0024 yr/yr this week'
  },
  levStateOfPlayParagraph:
    'For decades, scientists debated whether aging reflects irreversible wear and tear or a biological software state that cells can actively rewrite. Over the past seven days, five peer-reviewed studies in Cell, Nature Aging, and Aging Cell pinpointed exact molecular switches governing whole-organism rejuvenation, brain epigenetic aging across a 106-year human lifespan, blood-based Alzheimer risk tracking, reversible metabolic age distortion, and how a single 26-hour fast unlocks human longevity genes. Together, they show that quieted nutrient-growth switches and measurable blood clocks are bringing personalized age-reversal trials closer to everyday medicine.',
  levStateOfPlayExpandedNote:
    'On the live LEVL x FutureGraph Observatory this week, Metaculus Question #6592 (152 forecasters, 679 forecasts) held steady near mid-2053 while Manifold Markets priced a 33.8 percent chance of frontier escape velocity by 2036, 47.8 percent odds that at least one person alive today crosses it, 10.6 percent odds before 2030, and 30.0 percent odds for 12-month Robust Mouse Rejuvenation. Combined with five peer-reviewed breakthroughs spanning whole-body cellular reprogramming, 1,057 human brain methylation profiles, 18,925-person plasma proteomics, a 29,390-person NMR blood metabolic clock, and 26-hour fasting longevity genetics, our conservative Optimal Protocol (99th-percentile) Longevity Escape Velocity intercept moved 18 days closer into February 2036 (and 12 days closer within October 2041 for Active Health 80th-percentile adopters), lowering the Optimal Pace of Aging benchmark by 0.0024 to 0.642 biological years per calendar year (and 0.827 for Active Health adopters).',
  introSummaryParagraph:
    'This week, we examine how researchers decoded the cellular reset button that lets the immortal jellyfish Turritopsis dohrnii transform adult tissue back into a youthful body by quieting the conserved RAS and PI3K/AKT growth pathway. Closer to human medicine, a 1,057-brain atlas spanning ages 1 to 106 proved that chemical DNA tags (DNA methylation) carry 27.9 percent of aging\'s effect on Alzheimer\'s pathology, while a global blood-protein model across 18,925 adults lifted Alzheimer\'s risk precision by 17.8 percent. We also explore an interpretable blood metabolic clock across 29,390 people showing that calming systemic inflammation can shed roughly three years of metabolic age distortion, and a 2.61-million-genome analysis revealing that a 26-hour fast shifts 470 human genes (over 11 times more than mild intermittent fasting) to activate the longevity resilience gene ADH1B. Finally, we pair these findings with our Protocol of the Week (Dr. Valter Longo\'s 7-Day Fasting-Mimicking & Refeed Cycle) and Modality of the Week (Finnish Dry Sauna).',
  socialLeadHook: {
    headline: 'Whole-Body Rejuvenation Switches & 26-Hour Fasting Longevity Genes',
    subheadline:
      'In Cell, Nature Aging, and Aging Cell: jellyfish whole-body reset switches, brain DNA methylation driving 27.9% of Alzheimer\'s aging, and 26-hour fasting activating 470 human genes.'
  },
  themes: [
    {
      id: 'theme-growth-switch-rejuvenation',
      title: '1. Quieting Growth Switches Unlocks Cellular Renewal',
      summary:
        'Inhibiting the conserved RAS and PI3K/AKT growth pathway triggers whole-organism rejuvenation in Turritopsis dohrnii, echoing how fasting quiets IGF-1 and mTORC1 in human cells.'
    },
    {
      id: 'theme-measurable-brain-metabolic-clocks',
      title: '2. Brain Epigenetic Tags & Blood Clocks Track Reversible Risk',
      summary:
        'Brain DNA methylation carries 27.9% of aging\'s Alzheimer\'s toll across 1,057 brains, while a 29,390-person blood clock links albumin and inflammation to reversible metabolic age.'
    },
    {
      id: 'theme-fasting-heat-repair-stack',
      title: '3. Periodic Fasting-Mimicking Cycles & Heat Repair',
      summary:
        'Pairing periodic low-protein Fasting-Mimicking cycles with regular Finnish sauna sessions suppresses growth accelerators while activating autophagy and heat-shock repair proteins.'
    }
  ],
  studies: [
    // =========================================================================
    // STUDY 1: Cell - Turritopsis dohrnii Genome Reprogramming & Rejuvenation
    // =========================================================================
    {
      number: 1,
      id: 'study-1-turritopsis-organismal-rejuvenation',
      journal: 'Cell',
      publishDate: 'December 10, 2026',
      headline:
        'Quieting a conserved cell-growth pathway triggers whole-body rejuvenation in the immortal jellyfish',
      socialHeadline:
        'Scientists mapped the molecular reset switch that turns adult jellyfish back into youthful polyps',
      socialSummary:
        'In Cell, researchers traced single-cell gene activity during Turritopsis dohrnii life-cycle reversal, showing that chromatin remodeling and inhibiting the conserved RAS and PI3K/AKT growth pathway directly launch whole-body rejuvenation.',
      keyStatBadge: 'Whole-Body Reset Decoded • Cell',
      themeTag: 'Organismal Rejuvenation',
      accentColor: 'purple',
      paragraphs: [
        'Most animals follow a strict one-way biological clock from youth to aging and decline, but the tiny Mediterranean jellyfish Turritopsis dohrnii can reverse course, transforming from a mature adult back into an early juvenile polyp when stressed or injured. Publishing in Cell, Anastasia Grigorenko, Fedor Gusev, Evgeny Rogaev, and colleagues established a controlled laboratory colony of T. dohrnii and tracked single-nucleus gene activity, genome architecture, and chromatin packaging (how tightly DNA is wound or opened for reading) across every stage of this reversal.',
        'Rather than relying only on a hidden pocket of embryonic stem cells, the team discovered that mature, specialized adult cells actively erase their old roles and convert directly into youthful cell types through a coordinated process they named reverse organismal transmorphosis (ROT). This reset required opening up silenced DNA regions via chromatin remodeling, alongside expanded gene families tied to Wnt11 (a tissue-patterning signal) and GTPase/RAS signaling. Modifying histone deacetylase enzymes, which control how tightly DNA spools around structural proteins, could artificially induce the transition.',
        'Through chemical-genetics screening, the researchers pinpointed a single conserved trigger: directly blocking the RAS pathway, and specifically its downstream PI3K/AKT signaling arm (the same nutrient- and insulin-responsive growth pathway that regulates aging in mammals and humans), was sufficient to launch whole-organism rejuvenation. When cells dial down relentless PI3K/AKT growth signaling and loosen chromatin locks, adult tissues can re-enter a coordinated repair and renewal program.'
      ],
      limits:
        'Whole-organism life-cycle reversal was demonstrated in the marine cnidarian Turritopsis dohrnii rather than in mammals, whose complex organs and non-regenerating adult neurons face stricter structural barriers against transdifferentiation. Translating chemical PI3K/AKT and chromatin modulation into safe human partial reprogramming requires preventing uncontrolled cell growth or loss of organ function.',
      futureImplications:
        'Showing that inhibiting a single evolutionarily conserved nutrient-growth axis (RAS to PI3K/AKT) alongside chromatin remodeling can launch coordinated tissue renewal strengthens the blueprint for human chemical reprogramming drugs. Instead of relying exclusively on complex viral gene cocktails, future longevity therapies may pair transient metabolic growth-switch inhibitors with targeted epigenetic openers to rejuvenate aged mammalian tissues.',
      studyUrl: 'https://doi.org/10.1016/j.cell.2026.10.048',
      doiLabel: 'Cell • 10.1016/j.cell.2026.10.048',
      visualSpec: {
        defaultChartType: 'telemetry_curve',
        chartTitle: 'Whole-Body Cellular Reset: Chromatin Opening & RAS/PI3K/AKT Inhibition',
        chartSubtitle: 'Turritopsis dohrnii Reverse Organismal Transmorphosis (Cell, Dec 10, 2026)',
        sourceFigureBadge: 'SOURCE: Cell (Dec 10, 2026) • DOI: 10.1016/j.cell.2026.10.048 • PMID: 43166466',
        curveSpec: {
          id: 'study1_turritopsis_rejuvenation_curve',
          tabLabel: '🪼 Whole-Body Rejuvenation',
          title: 'Adult Cell Identity vs. Youthful Reprogramming Under RAS/PI3K/AKT Blockade',
          subtitle: 'Chromatin Remodeling Unlocks Direct Adult-to-Juvenile Transdifferentiation',
          yAxisLabel: 'Youthful Plasticity',
          yAxisTicks: ['Youthful State', 'Transitioning', 'Locked Adult'],
          xAxisLabels: ['Adult Medusa', 'Stress / Signal', 'RAS/PI3K Block', 'Chromatin Open', 'ROT Shift', 'Youthful Polyp'],
          colorScheme: 'purple_cyan',
          phaseZones: [
            { x: 52, width: 145, label: 'LOCKED ADULT STATE', tint: 'amber' },
            { x: 197, width: 175, label: 'CHROMATIN & PI3K RESET', tint: 'cyan' },
            { x: 372, width: 153, label: 'ORGANISMAL RENEWAL', tint: 'emerald' }
          ],
          solidCurve: {
            label: 'RAS/PI3K/AKT Block & Chromatin Reset',
            path: 'M 52,154 C 125,150 185,124 265,78 C 345,42 425,28 525,24',
            areaPath:
              'M 52,154 C 125,150 185,124 265,78 C 345,42 425,28 525,24 L 525,175 L 52,175 Z',
            peakHighlightPath: 'M 197,118 C 265,78 345,42 425,28'
          },
          secondaryCurve: {
            label: 'Untreated Linear Aging Trajectory (Fixed Differentiated Cell State)',
            path: 'M 52,154 C 175,156 325,160 525,164',
            style: 'dashed_warning'
          },
          nodes: [
            {
              x: 197,
              y: 118,
              curve: 'solid',
              badge: '🛑 RAS / PI3K/AKT Block',
              valueTag: 'Growth Signal Quieted',
              mechanismDetail:
                'Chemical inhibition of the conserved RAS and PI3K/AKT growth axis initiates reverse organismal transmorphosis.'
            },
            {
              x: 315,
              y: 54,
              curve: 'solid',
              badge: '🧬 Chromatin Opening',
              valueTag: 'HDAC + Wnt11 Active',
              mechanismDetail:
                'Histone deacetylase modifiers and Wnt11 developmental genes reopen youthful transcription across somatic nuclei.'
            },
            {
              x: 525,
              y: 24,
              curve: 'solid',
              badge: '🌱 Youthful Tissue Reset',
              valueTag: 'Full Life-Cycle Reversal',
              mechanismDetail:
                'Single-nucleus profiling confirms mature adult cells transdifferentiate into a renewed juvenile organism.'
            }
          ],
          citation: {
            study: 'Grigorenko, Gusev, Rogaev et al., Cell (2026)',
            pmid: '43166466',
            url: 'https://doi.org/10.1016/j.cell.2026.10.048',
            keyMetric: 'RAS/PI3K/AKT Block & Chromatin Reset Trigger Full Rejuvenation'
          }
        },
        cohortBars: [
          {
            label: 'Conserved RAS / PI3K/AKT Growth Pathway Block',
            deltaText: 'Direct Chemical Trigger',
            percentWidth: 96,
            barColorClass: 'bg-gradient-to-r from-purple-500 to-cyan-400',
            textColorClass: 'text-purple-300'
          },
          {
            label: 'Histone Chromatin Reset & Wnt11 Reactivation',
            deltaText: 'Induces ROT Program',
            percentWidth: 91,
            barColorClass: 'bg-gradient-to-r from-cyan-500 to-emerald-400',
            textColorClass: 'text-cyan-300'
          },
          {
            label: 'Direct Adult-Cell Conversion (No Niche Needed)',
            deltaText: 'Whole-Organism Reset',
            percentWidth: 89,
            barColorClass: 'bg-gradient-to-r from-emerald-500 to-teal-400',
            textColorClass: 'text-emerald-300'
          }
        ],
        molecularCascade: [
          {
            stepNum: 1,
            title: 'RAS & PI3K/AKT Quieted',
            detail:
                'Inhibiting the conserved RAS and PI3K/AKT growth cascade lifts the brake holding adult cells in a fixed state.',
            accentClass: 'border-amber-500/40 bg-amber-950/20 text-amber-300'
          },
          {
            stepNum: 2,
            title: 'Histone Locks Reopened',
            detail:
                'Chromatin-remodeling histone deacetylase modifiers loosen packed DNA to expose youthful regulatory regions.',
            accentClass: 'border-purple-500/40 bg-purple-950/20 text-purple-300'
          },
          {
            stepNum: 3,
            title: 'Wnt11 & Reprogramming Factors',
            detail:
                'Expanded Wnt11 and lineage-reset transcription factors coordinate direct somatic cell conversion.',
            accentClass: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300'
          },
          {
            stepNum: 4,
            title: 'Youthful Body Restored',
            detail:
                'Adult jellyfish cells complete reverse organismal transmorphosis into a young, regenerating polyp.',
            accentClass: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
          }
        ],
        trialComparison: {
          title: 'Study #1 Experimental Layers in Turritopsis dohrnii (Cell, Dec 10, 2026)',
          headers: ['Profiling Layer', 'Primary Discovery', 'Human Longevity Relevance'],
          rows: [
            {
              col1: 'Single-Nucleus RNA + Chromatin',
              col2: 'Adult cells convert directly (ROT)',
              col3: 'Somatic identity is chemically plastic',
              col3ColorClass: 'text-purple-300 font-semibold'
            },
            {
              col1: 'Histone Deacetylase Modifiers',
              col2: 'Artificially induce reversal',
              col3: 'Mirrors epigenetic clock reset logic',
              col3ColorClass: 'text-cyan-300 font-bold'
            },
            {
              col1: 'RAS / PI3K/AKT Chemical Screen',
              col2: 'Inhibition directly launches ROT',
              col3: 'Shared with human IGF-1/mTOR longevity axis',
              col3ColorClass: 'text-emerald-300 font-bold'
            }
          ]
        }
      }
    },

    // =========================================================================
    // STUDY 2: Nature Aging - 1,057-Brain DNA Methylation Atlas & AD Mediation
    // =========================================================================
    {
      number: 2,
      id: 'study-2-brain-dna-methylation-mediation',
      journal: 'Nature Aging',
      publishDate: 'December 16, 2026',
      headline:
        'A 1,057-brain atlas proves chemical DNA tags carry 27.9% of how chronological age drives Alzheimer\'s damage',
      socialHeadline:
        'Human brain epigenetic aging directly mediates nearly 28% of age-linked Alzheimer\'s pathology',
      socialSummary:
        'Mapping prefrontal cortex DNA from 1,057 people aged 1 to 106 in Nature Aging revealed 899 chemical DNA tags tied to Alzheimer\'s pathology and showed DNA methylation mediates 27.9% of chronological aging\'s effect on brain damage.',
      keyStatBadge: '27.9% Mediation • 1,057 Brains',
      themeTag: 'Brain Epigenetic Clock',
      accentColor: 'cyan',
      paragraphs: [
        'Growing older is by far the greatest risk factor for Alzheimer\'s disease, yet researchers have debated whether age-related shifts in DNA methylation (chemical tags attached to DNA that act like volume dials on genes) merely mark passing decades or actively help cause brain pathology. Publishing in Nature Aging, Dan Zhou, Keqing Zhu, and the China Brain Multi-omics Atlas Project built a comprehensive lifespan DNA methylation atlas of the human prefrontal cortex using brain tissue from 1,057 donors spanning ages 1 to 106 years.',
        'Comparing these East Asian brain samples against European brain datasets and peripheral blood cohorts revealed an important reality for longevity tracking: age-related methylation changes in the brain match strongly across human ancestry groups, yet differ sharply from methylation patterns measured in standard blood tests. That tissue gap explains why blood-based epigenetic clocks can miss organ-specific brain vulnerability.',
        'Zooming in on disease drivers, the researchers pinpointed 899 CpG sites (specific DNA docking spots where methylation tags attach) tied directly to Alzheimer\'s neuropathology, clustered around Wnt-GTPase signaling, neuron growth, structural scaffolding, and brain immune regulation. Formal mediation modeling proved that prefrontal cortex DNA methylation changes statistically account for 27.9 percent of chronological aging\'s total impact on Alzheimer\'s brain damage, establishing epigenetic drift as an active biological bridge rather than a passive bystander.'
      ],
      limits:
        'Mediation modeling was conducted on postmortem prefrontal cortex tissue rather than longitudinal biopsies from living brains, so residual confounding or reverse effects from early amyloid accumulation cannot be completely ruled out. Because brain methylation patterns diverge from peripheral blood, non-invasive neuroimaging or cerebrospinal-fluid proxies are still needed to track these 899 cortical sites in living patients.',
      futureImplications:
        'Proving that brain epigenetic drift carries 27.9 percent of aging\'s Alzheimer\'s risk across a century-wide human cohort gives targeted epigenetic therapies a concrete clinical goal. Therapies designed to stabilize or reset cortical methylation at Wnt-GTPase and immune-regulatory gene switches could directly interrupt nearly a third of age-driven neurodegenerative vulnerability.',
      studyUrl: 'https://doi.org/10.1038/s43587-026-01284-y',
      doiLabel: 'Nature Aging • 10.1038/s43587-026-01284-y',
      visualSpec: {
        defaultChartType: 'cohort_bars',
        chartTitle: 'Lifespan Brain DNA Methylation Atlas (N = 1,057, Ages 1–106)',
        chartSubtitle: 'Tissue-Specific Brain CpG Sites Mediate 27.9% of Chronological Aging\'s Effect on AD Pathology',
        sourceFigureBadge: 'SOURCE: Nature Aging (Dec 16, 2026) • DOI: 10.1038/s43587-026-01284-y • PMID: 43199614',
        curveSpec: {
          id: 'study2_brain_methylation_curve',
          tabLabel: '🧬 27.9% Brain Epigenetic Link',
          title: 'Prefrontal Cortex DNA Methylation Across 1–106 Years & Alzheimer\'s Mediation',
          subtitle: '899 Pathology-Linked CpG Sites Bridge Chronological Age to Brain Neuropathology',
          yAxisLabel: 'Epigenetic Drift',
          yAxisTicks: ['High AD Risk', 'Moderate Drift', 'Youthful Baseline'],
          xAxisLabels: ['Age 1–20', 'Age 30–40', 'Age 50–60', 'Age 70–80', 'Age 90–106'],
          colorScheme: 'cyan_emerald',
          phaseZones: [
            { x: 52, width: 155, label: 'DEVELOPMENTAL STABILITY', tint: 'emerald' },
            { x: 207, width: 165, label: 'MIDLIFE CPG DRIFT', tint: 'cyan' },
            { x: 372, width: 153, label: '27.9% AD MEDIATION', tint: 'amber' }
          ],
          solidCurve: {
            label: 'Cortical Methylation Drift Across 899 AD-Linked CpG Sites (27.9% Mediation)',
            path: 'M 52,158 C 135,148 225,118 315,82 C 395,52 465,32 525,24',
            areaPath:
              'M 52,158 C 135,148 225,118 315,82 C 395,52 465,32 525,24 L 525,175 L 52,175 Z',
            peakHighlightPath: 'M 315,82 C 395,52 465,32 525,24'
          },
          secondaryCurve: {
            label: 'Non-Brain Blood Clock Signal (Divergent Tissue Aging Profile)',
            path: 'M 52,158 C 155,142 265,126 375,112 C 445,104 495,98 525,94',
            style: 'dashed_warning'
          },
          nodes: [
            {
              x: 135,
              y: 148,
              curve: 'solid',
              badge: '📊 N = 1,057 Lifespan Atlas',
              valueTag: 'Ages 1 to 106 Yrs',
              mechanismDetail:
                'Prefrontal cortex profiling spans an entire human century, matching East Asian and European brain signatures.'
            },
            {
              x: 315,
              y: 82,
              curve: 'solid',
              badge: '🧪 899 AD-Linked CpG Tags',
              valueTag: 'Wnt + Immune Genes',
              mechanismDetail:
                'Methylation shifts concentrate in Wnt-GTPase, neuron morphogenesis, cytoskeletal, and immune genes.'
            },
            {
              x: 525,
              y: 24,
              curve: 'solid',
              badge: '⚖️ Causal Mediation',
              valueTag: '27.9% of Aging Effect',
              mechanismDetail:
                'DNA methylation changes explain 27.9% of chronological aging\'s total impact on Alzheimer\'s neuropathology.'
            }
          ],
          citation: {
            study: 'Zhou, Zhu et al. (CBMAP Consortium), Nature Aging (2026)',
            pmid: '43199614',
            url: 'https://doi.org/10.1038/s43587-026-01284-y',
            keyMetric: 'Brain DNA Methylation Mediates 27.9% of AD Aging Risk (N = 1,057)'
          }
        },
        cohortBars: [
          {
            label: 'Cross-Ancestry Brain Methylation Concordance (East Asian vs. European Cortex)',
            deltaText: 'Conserved Brain Clock',
            percentWidth: 92,
            barColorClass: 'bg-gradient-to-r from-cyan-500 to-blue-400',
            textColorClass: 'text-cyan-300'
          },
          {
            label: 'AD Pathology Explained by Brain Methylation',
            deltaText: '27.9% Mediated',
            percentWidth: 78,
            barColorClass: 'bg-gradient-to-r from-emerald-500 to-teal-400',
            textColorClass: 'text-emerald-300'
          },
          {
            label: '899 Disease-Linked CpG Sites (Wnt & Immune)',
            deltaText: '899 Cortical Loci',
            percentWidth: 86,
            barColorClass: 'bg-gradient-to-r from-purple-500 to-cyan-400',
            textColorClass: 'text-purple-300'
          }
        ],
        molecularCascade: [
          {
            stepNum: 1,
            title: 'Chronological Brain Aging (1–106y)',
            detail:
                'Decades reshape chemical DNA methylation marks in prefrontal cortex tissue across East Asian and European donors.',
            accentClass: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300'
          },
          {
            stepNum: 2,
            title: '899 Pathology-Linked CpG Shifts',
            detail:
                'Epigenetic tags drift across Wnt-GTPase, cytoskeletal remodeling, neuron morphogenesis, and immune genes.',
            accentClass: 'border-purple-500/40 bg-purple-950/20 text-purple-300'
          },
          {
            stepNum: 3,
            title: 'Tissue-Specific Divergence From Blood',
            detail:
                'Brain methylation shifts differ markedly from circulating blood cells, underscoring organ-specific aging clocks.',
            accentClass: 'border-amber-500/40 bg-amber-950/20 text-amber-300'
          },
          {
            stepNum: 4,
            title: '27.9% AD Pathology Mediation',
            detail:
                'Mediation modeling shows cortical methylation carries 27.9% of aging\'s destructive link to Alzheimer\'s pathology.',
            accentClass: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
          }
        ],
        trialComparison: {
          title: 'Study #2 Human Brain Epigenetic Mediation Metrics (Nature Aging, Dec 16, 2026)',
          headers: ['Atlas Dimension', 'Measured Scope', 'Key Biological Finding'],
          rows: [
            {
              col1: 'Lifespan Brain Cohort',
              col2: 'N = 1,057 (ages 1 to 106 years)',
              col3: 'Consistent across East Asian & European brains',
              col3ColorClass: 'text-cyan-300 font-semibold'
            },
            {
              col1: 'Pathology-Linked Sites',
              col2: '899 cortical CpG loci',
              col3: 'Enriched in Wnt-GTPase, neuronal & immune pathways',
              col3ColorClass: 'text-purple-300 font-bold'
            },
            {
              col1: 'Mediation Share',
              col2: '27.9% of chronological aging effect',
              col3: 'Proves epigenetic tags bridge age to AD damage',
              col3ColorClass: 'text-emerald-300 font-bold'
            }
          ]
        }
      }
    },

    // =========================================================================
    // STUDY 3: Nature Aging - Plasma Proteomics Phenotype Scaling (n = 18,925)
    // =========================================================================
    {
      number: 3,
      id: 'study-3-plasma-proteomics-brain-phenotyping',
      journal: 'Nature Aging',
      publishDate: 'December 15, 2026',
      headline:
        'Blood-protein AI models scaled across 18,925 people boost Alzheimer\'s risk precision by 17.8%',
      socialHeadline:
        'Translating deep brain traits onto global blood samples improved Alzheimer\'s precision by 17.8%',
      socialSummary:
        'In Nature Aging, scientists trained blood-protein models on 1,611 deeply studied volunteers and applied them across 18,925 global samples, boosting Alzheimer\'s precision-recall by 17.8% and revealing APOE ε4 and sex-specific tau trajectories.',
      keyStatBadge: '+17.8% Precision • n = 18,925',
      themeTag: 'Plasma Proteomics AI',
      accentColor: 'emerald',
      paragraphs: [
        'Large global blood biobanks now measure thousands of circulating proteins in tens of thousands of volunteers, yet raw blood protein lists rarely tell clinicians what is actually happening inside a person\'s brain. Publishing in Nature Aging, Shinya Tasaki, David Bennett, and the Global Neurodegeneration Proteomics Consortium solved that bottleneck by linking deep clinical autopsy cohorts to global blood datasets.',
        'The team started with 1,611 volunteers in the Religious Orders Study and Memory and Aging Project (ROSMAP), where participants underwent years of memory testing alongside direct brain pathology exams. Using those rich records, they trained machine-learning models to predict roughly 100 specific clinical and brain-damage phenotypes directly from blood plasma proteins, then deployed those models across 18,925 blood samples in the global consortium.',
        'Instead of acting as a black-box risk score, the predicted phenotype layer broke each person\'s risk into clear biological drivers, separating vascular injury, tau tangle accumulation, and APOE ε4 genetic progression (and confirming faster tau buildup in women). Using these interpretable predicted brain traits improved Alzheimer\'s classification precision-recall by an average of 17.8 percent over raw blood protein levels alone.'
      ],
      limits:
        'Although the global validation cohort reached 18,925 individuals, the deep neuropathological training models came primarily from older ROSMAP participants and cross-cohort harmonization still depends on overlapping blood assay platforms. Prospective trials are needed to test how early these blood-predicted brain traits respond to lifestyle or drug interventions.',
      futureImplications:
        'By projecting deep brain autopsy ground truth onto routine blood draws, this framework turns passive blood proteomics into an individualized brain health dashboard. Clinical trials can use these decomposed risk signatures to match patients with vascular, amyloid, or tau-targeted longevity therapies years before dementia symptoms appear.',
      studyUrl: 'https://doi.org/10.1038/s43587-026-01280-2',
      doiLabel: 'Nature Aging • 10.1038/s43587-026-01280-2',
      visualSpec: {
        defaultChartType: 'cohort_bars',
        chartTitle: 'Scaling Deep Brain Phenotyping to 18,925 Global Plasma Proteomes',
        chartSubtitle: 'ROSMAP Training (n = 1,611) → Global Consortium Validation (n = 18,925)',
        sourceFigureBadge: 'SOURCE: Nature Aging (Dec 15, 2026) • DOI: 10.1038/s43587-026-01280-2 • PMID: 43193628',
        curveSpec: {
          id: 'study3_plasma_proteomics_curve',
          tabLabel: '🩸 +17.8% Blood Brain Detection',
          title: 'Raw Blood Proteins vs. Phenotype-Projected Brain Risk Models (n = 18,925)',
          subtitle: 'Predicting ~100 Clinical & Neuropathological Traits Sharpens Individualized Stratification',
          yAxisLabel: 'Detection Precision',
          yAxisTicks: ['+17.8% Gain', 'Moderate', 'Baseline'],
          xAxisLabels: ['Raw Proteins', 'ROSMAP Train', '100 Traits', 'GNPC Scale', 'APOE/Tau Split'],
          colorScheme: 'emerald_teal',
          phaseZones: [
            { x: 52, width: 155, label: 'RAW PROTEIN BASELINE', tint: 'slate' },
            { x: 207, width: 165, label: 'ROSMAP DEPTH (n=1,611)', tint: 'cyan' },
            { x: 372, width: 153, label: 'GLOBAL SCALE (n=18,925)', tint: 'emerald' }
          ],
          solidCurve: {
            label: 'Phenotype-Projected Blood Proteome Model (+17.8% Precision-Recall)',
            path: 'M 52,138 C 145,128 225,96 315,62 C 395,38 465,28 525,24',
            areaPath:
              'M 52,138 C 145,128 225,96 315,62 C 395,38 465,28 525,24 L 525,175 L 52,175 Z',
            peakHighlightPath: 'M 315,62 C 395,38 465,28 525,24'
          },
          secondaryCurve: {
            label: 'Unprojected Raw Blood Protein Levels Alone',
            path: 'M 52,138 C 175,134 325,128 525,122',
            style: 'dashed_warning'
          },
          nodes: [
            {
              x: 207,
              y: 104,
              curve: 'solid',
              badge: '🧠 Deep Autopsy Ground Truth',
              valueTag: 'n = 1,611 (ROSMAP)',
              mechanismDetail:
                'Models learn ~100 clinical and brain-pathology phenotypes from deeply characterized longitudinal volunteers.'
            },
            {
              x: 372,
              y: 44,
              curve: 'solid',
              badge: '🌍 Global Cohort Transfer',
              valueTag: 'n = 18,925 (GNPC)',
              mechanismDetail:
                'Predicted phenotypes generalize across the Global Neurodegeneration Proteomics Consortium.'
            },
            {
              x: 525,
              y: 24,
              curve: 'solid',
              badge: '🎯 Interpretable Precision',
              valueTag: '+17.8% PR Gain',
              mechanismDetail:
                'Decomposes risk into APOE ε4 progression and accelerated tau accumulation in women.'
            }
          ],
          citation: {
            study: 'Tasaki, Bennett et al. (GNPC), Nature Aging (2026)',
            pmid: '43193628',
            url: 'https://doi.org/10.1038/s43587-026-01280-2',
            keyMetric: '+17.8% Higher Precision-Recall Over Raw Plasma Proteins Across n = 18,925'
          }
        },
        cohortBars: [
          {
            label: 'AD Precision-Recall Gain via Brain Phenotypes',
            deltaText: '+17.8% Over Raw Proteins',
            percentWidth: 94,
            barColorClass: 'bg-gradient-to-r from-emerald-500 to-teal-400',
            textColorClass: 'text-emerald-300'
          },
          {
            label: 'Clinical & Brain Traits Modeled From Plasma (ROSMAP)',
            deltaText: '~100 Traits (n = 1,611)',
            percentWidth: 88,
            barColorClass: 'bg-gradient-to-r from-cyan-500 to-blue-400',
            textColorClass: 'text-cyan-300'
          },
          {
            label: 'Global Validation Across Diverse Cohorts (GNPC)',
            deltaText: 'n = 18,925 Participants',
            percentWidth: 97,
            barColorClass: 'bg-gradient-to-r from-purple-500 to-cyan-400',
            textColorClass: 'text-purple-300'
          }
        ],
        molecularCascade: [
          {
            stepNum: 1,
            title: 'Deep ROSMAP Training (n = 1,611)',
            detail:
                'Blood protein signatures are anchored to ~100 verified cognitive and postmortem brain pathology traits.',
            accentClass: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300'
          },
          {
            stepNum: 2,
            title: 'Global GNPC Scaling (n = 18,925)',
            detail:
                'Trained trait predictors transfer onto 18,925 plasma samples from global neurodegeneration studies.',
            accentClass: 'border-purple-500/40 bg-purple-950/20 text-purple-300'
          },
          {
            stepNum: 3,
            title: 'Driver Decomposition (APOE & Tau)',
            detail:
                'Separates APOE ε4 progression, female-accelerated tau buildup, and vascular components.',
            accentClass: 'border-amber-500/40 bg-amber-950/20 text-amber-300'
          },
          {
            stepNum: 4,
            title: '+17.8% Diagnostic Precision Gain',
            detail:
                'Phenotype-projected scores outperform raw blood protein levels alone by 17.8% in precision-recall.',
            accentClass: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
          }
        ],
        trialComparison: {
          title: 'Study #3 Depth-Meets-Breadth Proteomics Architecture (Nature Aging, Dec 15, 2026)',
          headers: ['Model Layer', 'Cohort Scale', 'Clinical Output'],
          rows: [
            {
              col1: 'ROSMAP Deep Phenotyping',
              col2: 'n = 1,611 (~100 traits)',
              col3: 'Maps plasma proteins to brain pathology',
              col3ColorClass: 'text-cyan-300 font-semibold'
            },
            {
              col1: 'GNPC Global Deployment',
              col2: 'n = 18,925 plasma samples',
              col3: 'Captures APOE ε4 & female tau acceleration',
              col3ColorClass: 'text-purple-300 font-bold'
            },
            {
              col1: 'Phenotype vs. Raw Proteins',
              col2: '+17.8% precision-recall gain',
              col3: 'Interpretable individual risk breakdown',
              col3ColorClass: 'text-emerald-300 font-bold'
            }
          ]
        }
      }
    },

    // =========================================================================
    // STUDY 4: Aging Cell - 29,390-Person Interpretable NMR Metabolic Clock
    // =========================================================================
    {
      number: 4,
      id: 'study-4-nmr-metabolic-aging-clock',
      journal: 'Aging Cell',
      publishDate: 'December 14, 2026',
      headline:
        'A 29,390-person blood metabolic clock ties biological age to albumin and inflammation, showing remission drops it ~3 years',
      socialHeadline:
        'An interpretable blood metabolite clock across 29,390 people shows disease-driven aging can partially reverse',
      socialSummary:
        'In Aging Cell, an NMR blood-metabolite clock built from 29,390 people aged 7 to 106 (r = 0.88) identified albumin and ESR inflammation as top drivers, predicted future heart events, and showed remission trims ~3 years of metabolic distortion.',
      keyStatBadge: 'r = 0.88 • 29,390 People',
      themeTag: 'Metabolic Aging Clock',
      accentColor: 'amber',
      paragraphs: [
        'Epigenetic clocks track slow changes on DNA, but circulating blood metabolites change in real time alongside diet, infection, kidney stress, and inflammation. Publishing in Aging Cell, Alain Ibañez de Opakua, Oscar Millet, and colleagues analyzed high-throughput serum nuclear magnetic resonance (NMR, a magnetic scan that measures dozens of blood molecules at once) across 29,390 people aged 7 to 106 years, plus 121 external volunteers in Austria and 3,882 patients spanning 11 distinct diseases.',
        'While raw NMR spectra predicted chronological age with r = 0.93 (roughly 6.5-year average error), overlapping signals hid which specific molecules mattered. By removing redundant signals and pairing metabolites with NMR-estimated clinical markers, the researchers built a transparent, unified clock (r = 0.88 across both sexes; r = 0.909 in women and r = 0.850 in men). Feature attribution showed chronic inflammation dominates metabolic aging, led by blood albumin (the body\'s main transport and repair protein, contributing 3.1 years of age weight) and erythrocyte sedimentation rate (ESR, a classic inflammation readout contributing 2.4 years).',
        'Crucially, testing the 3,882 disease samples revealed that illness does not simply push everyone down one uniform aging path: kidney failure, liver fat disease, acute viral infections, and metabolic syndrome each left distinct molecular footprints, and people who later suffered cardiovascular events already tested metabolically older at baseline. Encouragingly, in inflammatory bowel disease, patients who achieved clinical remission showed roughly 3 years less metabolic age distortion than those with active flares, confirming that metabolic age acceleration is dynamically reversible.'
      ],
      limits:
        'Although the main training pool covered 29,390 people and included an independent 121-person Austrian cohort, most of the 11 disease cohorts were cross-sectional rather than long-term interventional trials tracking the same patients before and after therapy. Cross-cohort accuracy also varied when individual studies were held out (mean r = 0.49 across heterogeneous lab protocols).',
      futureImplications:
        'Because routine NMR blood panels are fast, reproducible, and inexpensive compared with deep multi-omics, an interpretable metabolic clock centered on albumin, inflammation, and kidney-energy balance can serve as an early-warning readout for cardiovascular risk and treatment recovery. Tracking whether lifestyle or anti-inflammatory protocols shave years off metabolic distortion gives clinicians an immediate feedback loop.',
      studyUrl: 'https://doi.org/10.1111/acel.70886',
      doiLabel: 'Aging Cell • 10.1111/acel.70886',
      visualSpec: {
        defaultChartType: 'telemetry_curve',
        chartTitle: 'Interpretable NMR Metabolic Clock Across 29,390 Individuals & 11 Diseases',
        chartSubtitle: 'Albumin (3.1y) & ESR Inflammation (2.4y) Dominate Metabolic Age; Clinical Remission Trims ~3 Years',
        sourceFigureBadge: 'SOURCE: Aging Cell (Dec 14, 2026) • DOI: 10.1111/acel.70886 • PMID: 43182962',
        curveSpec: {
          id: 'study4_nmr_metabolic_clock_curve',
          tabLabel: '⏱️ NMR Metabolic Clock (29K)',
          title: 'Metabolic Age: Healthy Baseline vs. Flare & Remission Recovery',
          subtitle: 'Serum NMR Clock (r = 0.88) Captures Both Baseline CVD Risk & Reversible Allostatic Recovery',
          yAxisLabel: 'Metabolic Age Delta',
          yAxisTicks: ['+3+ Yrs Flare', 'Healthy Slope', 'Remission Drop'],
          xAxisLabels: ['Baseline', 'Inflammation', 'Active Disease', 'Recovery', 'Remission (-3y)'],
          colorScheme: 'amber_cyan',
          phaseZones: [
            { x: 52, width: 135, label: 'BASELINE TRAJECTORY', tint: 'cyan' },
            { x: 187, width: 165, label: 'INFLAMMATORY DISTORTION', tint: 'amber' },
            { x: 352, width: 173, label: 'ALLOSTATIC REMISSION (-3y)', tint: 'emerald' }
          ],
          solidCurve: {
            label: 'Inflammatory Flare & Remission Recovery (~3-Year Reduction in Metabolic Distortion)',
            path: 'M 52,126 C 125,112 195,52 275,38 C 355,44 435,98 525,118',
            areaPath:
              'M 52,126 C 125,112 195,52 275,38 C 355,44 435,98 525,118 L 525,175 L 52,175 Z',
            peakHighlightPath: 'M 275,38 C 355,44 435,98 525,118'
          },
          secondaryCurve: {
            label: 'Healthy Population Reference Trajectory (n = 29,390, Ages 7–106)',
            path: 'M 52,126 C 175,124 345,122 525,120',
            style: 'crossover_partner'
          },
          nodes: [
            {
              x: 115,
              y: 115,
              curve: 'solid',
              badge: '🩸 Top Predictors (SHAP)',
              valueTag: 'Albumin 3.1y • ESR 2.4y',
              mechanismDetail:
                'Serum albumin (3.1 years) and ESR inflammation (2.4 years) nearly double the impact of alanine (1.6y) and 1,5-anhydrosorbitol (1.4y).'
            },
            {
              x: 275,
              y: 38,
              curve: 'solid',
              badge: '🚨 Pre-Event Acceleration',
              valueTag: 'Higher Baseline CVD Age',
              mechanismDetail:
                'Individuals who later experienced cardiovascular events already exhibited elevated predicted metabolic age at baseline.'
            },
            {
              x: 525,
              y: 118,
              curve: 'solid',
              badge: '📉 Reversible Distortion',
              valueTag: '~3 Yrs Lower',
              mechanismDetail:
                'IBD patients in clinical remission displayed ~3 years lower metabolic distortion than active-disease patients.'
            }
          ],
          citation: {
            study: 'Ibañez de Opakua, Millet et al., Aging Cell (2026)',
            pmid: '43182962',
            url: 'https://doi.org/10.1111/acel.70886',
            keyMetric: 'r = 0.88 NMR Clock (n = 29,390) + ~3-Year Remission Recovery'
          }
        },
        cohortBars: [
          {
            label: 'Unified Interpretable Clock Accuracy Across Lifespan (n = 29,390, Ages 7–106)',
            deltaText: 'r = 0.88 (Women 0.909)',
            percentWidth: 88,
            barColorClass: 'bg-gradient-to-r from-amber-500 to-cyan-400',
            textColorClass: 'text-amber-300'
          },
          {
            label: 'Full 1D NOESY Serum Spectral Age Accuracy (Raw NMR Signal)',
            deltaText: 'r = 0.93 (RMSE 6.5y)',
            percentWidth: 93,
            barColorClass: 'bg-gradient-to-r from-cyan-500 to-emerald-400',
            textColorClass: 'text-cyan-300'
          },
          {
            label: 'Metabolic Age Distortion Reduction in Clinical Remission vs. Active IBD',
            deltaText: '~3 Years Lower',
            percentWidth: 84,
            barColorClass: 'bg-gradient-to-r from-emerald-500 to-teal-400',
            textColorClass: 'text-emerald-300'
          }
        ],
        molecularCascade: [
          {
            stepNum: 1,
            title: 'Serum NMR Profiling (n = 29,390)',
            detail:
                'High-throughput NMR spectroscopy measures lipoproteins, amino acids, energy metabolites, and inflammatory markers.',
            accentClass: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300'
          },
          {
            stepNum: 2,
            title: 'Albumin & ESR Lead Age Drivers',
            detail:
                'Removing redundant signals exposes albumin (3.1y) and ESR inflammation (2.4y) as top aging determinants.',
            accentClass: 'border-amber-500/40 bg-amber-950/20 text-amber-300'
          },
          {
            stepNum: 3,
            title: 'Disease-Specific Signatures',
            detail:
                'Kidney disease, fatty liver, infections, and pre-event CVD show distinct distortions rather than uniform aging.',
            accentClass: 'border-rose-500/40 bg-rose-950/20 text-rose-300'
          },
          {
            stepNum: 4,
            title: 'Remission Reverses Distortion',
            detail:
                'Patients entering clinical remission recover ~3 years of metabolic age distortion back toward healthy norms.',
            accentClass: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
          }
        ],
        trialComparison: {
          title: 'Study #4 NMR Metabolic Aging Clock Performance (Aging Cell, Dec 14, 2026)',
          headers: ['Model / Cohort', 'Sample Size', 'Measured Performance / Shift'],
          rows: [
            {
              col1: 'Interpretable Unified Clock',
              col2: 'n = 29,390 (ages 7–106)',
              col3: 'r = 0.88 (RMSE ~8.7 yrs); Austria r = 0.81',
              col3ColorClass: 'text-cyan-300 font-semibold'
            },
            {
              col1: 'Top Individual Drivers (SHAP)',
              col2: 'Albumin & ESR Inflammation',
              col3: '3.1 yrs & 2.4 yrs mean age attribution',
              col3ColorClass: 'text-amber-300 font-bold'
            },
            {
              col1: 'Disease Recovery & CVD Risk',
              col2: '11 cohorts (n = 3,882)',
              col3: 'Higher baseline CVD age; ~3 yrs lower in IBD remission',
              col3ColorClass: 'text-emerald-300 font-bold'
            }
          ]
        }
      }
    },

    // =========================================================================
    // STUDY 5: Aging Cell - Acute 26-Hour Fasting & Human Longevity Gene ADH1B
    // =========================================================================
    {
      number: 5,
      id: 'study-5-acute-fasting-adh1b-resilience',
      journal: 'Aging Cell',
      publishDate: 'December 14, 2026',
      headline:
        'A 26-hour fast shifts 470 human genes (11× more than mild fasting) and activates the longevity-linked ADH1B hub',
      socialHeadline:
        'Acute 26-hour fasting unlocks genetic longevity programs far more broadly than daily intermittent fasting',
      socialSummary:
        'Modeling human longevity genetics across 2.61 million effective genomes in Aging Cell showed a single 26-hour fast changes 470 genes (vs. 23–41 in chronic intermittent fasting) and converges directly on the human longevity gene ADH1B.',
      keyStatBadge: '470 Genes • 26h Fast vs. IF',
      themeTag: 'Fasting & Longevity Genetics',
      accentColor: 'rose',
      paragraphs: [
        'Periodic fasting and calorie restriction reliably extend lifespan in animals by quieting nutrient-growth switches such as insulin/IGF-1 and mTOR while turning on cellular recycling (autophagy). Yet in humans, scientists have struggled to prove which fasting duration actually engages the inherited genetic networks behind exceptional longevity and disease-free aging.',
        'Publishing in Aging Cell, Rui Qiang Li, Lin Xu, and colleagues first built a unified genetic model of healthy human aging called gResilience by combining five traits (lifespan, parental lifespan, exceptional longevity, reduced disease burden, and reduced frailty) across an effective sample size of 2.61 million genomes, identifying 42 lead genetic variants across 33 genomic regions. They then tested how human blood and tissue gene expression responds to 6 or 12 months of mild chronic intermittent fasting versus an acute 26-hour fast.',
        'The contrast was dramatic: 6 and 12 months of chronic intermittent fasting altered just 23 and 41 genes, showing weak overlap with inherited longevity resilience. By contrast, a 26-hour acute fast remodeled 470 genes (more than 11 times broader), strongly switching on fat, acyl-CoA, and ketone fuel pathways and overlapping with 7 gResilience genes. Cross-checking protein-genetics data across three independent cohorts (UKB-PPP, deCODE, and Fenland) pinned down ADH1B (specifically its functional variant rs1229984) as a shared bridge linking deep acute fasting directly to human longevity genetics.'
      ],
      limits:
        'Genetic colocalization and multi-tissue transcriptome associations establish strong statistical convergence rather than proving that taking an ADH1B-targeting intervention alone reproduces the lifespan benefits of fasting. In addition, the acute 26-hour fasting transcriptomic dataset measured short-term mRNA shifts rather than multi-year human clinical survival endpoints.',
      futureImplications:
        'Demonstrating that a deeper 26-hour fast flips more than eleven times as many human metabolic genes as mild daily intermittent fasting helps explain why periodic 24-to-120-hour fasting-mimicking cycles deliver stronger cellular remodeling. Targeting the ADH1B-resilience axis and pairing periodic deep fasts with structured refeeding offers a practical path to tap conserved human longevity genetics.',
      studyUrl: 'https://doi.org/10.1111/acel.70884',
      doiLabel: 'Aging Cell • 10.1111/acel.70884',
      visualSpec: {
        defaultChartType: 'cohort_bars',
        chartTitle: 'Chronic Intermittent Fasting vs. 26-Hour Acute Fasting Convergence With gResilience',
        chartSubtitle: 'Multivariate Human Longevity Genetics (Effective N = 2,611,916) + Transcriptomics + Proteogenomics',
        sourceFigureBadge: 'SOURCE: Aging Cell (Dec 14, 2026) • DOI: 10.1111/acel.70884 • PMID: 43186078',
        curveSpec: {
          id: 'study5_acute_fasting_adh1b_curve',
          tabLabel: '🔥 26h Fast vs. Mild IF',
          title: 'Human Gene Remodeling & Longevity Resilience Activation by Fasting Depth',
          subtitle: '26-Hour Acute Fast Shifts 470 Genes (11.5× Chronic 12-Month IF) & Activates ADH1B',
          yAxisLabel: 'Gene Remodeling',
          yAxisTicks: ['470 DEGs (26h)', '200 DEGs', '23–41 DEGs (IF)'],
          xAxisLabels: ['Baseline', '6m Chronic IF', '12m Chronic IF', '16h Window', '26h Acute Fast'],
          colorScheme: 'amber_cyan',
          phaseZones: [
            { x: 52, width: 225, label: 'MILD CHRONIC IF (23–41 GENES)', tint: 'slate' },
            { x: 277, width: 115, label: 'GLYCOGEN DEPLETION', tint: 'amber' },
            { x: 392, width: 133, label: '470 GENES + ADH1B AXIS', tint: 'emerald' }
          ],
          solidCurve: {
            label: 'Acute Fasting Gene Remodeling & gResilience Overlap (470 DEGs at 26h)',
            path: 'M 52,158 C 145,154 225,148 315,126 C 385,96 455,44 525,24',
            areaPath:
              'M 52,158 C 145,154 225,148 315,126 C 385,96 455,44 525,24 L 525,175 L 52,175 Z',
            peakHighlightPath: 'M 385,96 C 455,44 525,24'
          },
          secondaryCurve: {
            label: 'Chronic Intermittent Fasting (23 at 6m → 41 at 12m)',
            path: 'M 52,158 C 165,155 315,150 525,146',
            style: 'dashed_warning'
          },
          nodes: [
            {
              x: 200,
              y: 152,
              curve: 'secondary',
              badge: '⏱️ Chronic IF (6–12 Mo)',
              valueTag: '23–41 Genes',
              mechanismDetail:
                '6 and 12 months of mild intermittent fasting shifted 23 and 41 genes with minimal genetic colocalization.'
            },
            {
              x: 425,
              y: 66,
              curve: 'solid',
              badge: '⚡ 26-Hour Metabolic Switch',
              valueTag: '470 Genes (11.5×)',
              mechanismDetail:
                '26 hours of fasting triggers fatty-acid, acyl-CoA, and lipid remodeling across 470 genes, intersecting 7 longevity genes.'
            },
            {
              x: 525,
              y: 24,
              curve: 'solid',
              badge: '🧬 ADH1B rs1229984',
              valueTag: '3-Cohort pQTL Match',
              mechanismDetail:
                'Proteogenomic colocalization across UKB-PPP, deCODE, and Fenland links ADH1B to gResilience.'
            }
          ],
          citation: {
            study: 'Li, Xu et al., Aging Cell (2026)',
            pmid: '43186078',
            url: 'https://doi.org/10.1111/acel.70884',
            keyMetric: '26h Fast Shifts 470 Genes (vs. 23–41 in IF) & Activates ADH1B'
          }
        },
        cohortBars: [
          {
            label: 'Acute 26-Hour Fast Transcriptional Shift (Fatty-Acid & Ketone Pathways)',
            deltaText: '470 Genes Shifted',
            percentWidth: 96,
            barColorClass: 'bg-gradient-to-r from-rose-500 to-amber-400',
            textColorClass: 'text-rose-300'
          },
          {
            label: '12-Month Chronic Intermittent Fasting Shift',
            deltaText: '41 Genes Shifted',
            percentWidth: 18,
            barColorClass: 'bg-gradient-to-r from-slate-500 to-cyan-500',
            textColorClass: 'text-slate-300'
          },
          {
            label: '6-Month Chronic Intermittent Fasting Shift',
            deltaText: '23 Genes Shifted',
            percentWidth: 12,
            barColorClass: 'bg-gradient-to-r from-slate-600 to-slate-400',
            textColorClass: 'text-slate-400'
          }
        ],
        molecularCascade: [
          {
            stepNum: 1,
            title: 'gResilience Genetic Map (2.61M)',
            detail:
                'Genomic SEM across 5 aging traits isolates 42 lead variants and 33 loci governing inherited human longevity.',
            accentClass: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300'
          },
          {
            stepNum: 2,
            title: '26h Fast Unlocks 470 Genes',
            detail:
                'Acute 26-hour fasting triggers 470 differentially expressed genes (>11× chronic intermittent fasting).',
            accentClass: 'border-amber-500/40 bg-amber-950/20 text-amber-300'
          },
          {
            stepNum: 3,
            title: '7 Convergent Fasting-Longevity Hubs',
            detail:
                'Intersects gResilience at ADH1B, SEMA3F, ZNRF3, SLC22A3, FAT3, FADS3, and CKB across tissues.',
            accentClass: 'border-rose-500/40 bg-rose-950/20 text-rose-300'
          },
          {
            stepNum: 4,
            title: 'ADH1B rs1229984 Colocalization',
            detail:
                'Confirmed across UKB-PPP, deCODE, and Fenland cohorts as a shared genetic-fasting longevity axis.',
            accentClass: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
          }
        ],
        trialComparison: {
          title: 'Study #5 Fasting Depth vs. Human Longevity Genetics (Aging Cell, Dec 14, 2026)',
          headers: ['Intervention / Cohort', 'Transcriptional Scope', 'gResilience Genetic Link'],
          rows: [
            {
              col1: '6–12 Mo Chronic Intermittent Fasting',
              col2: '23 genes (6m) / 41 genes (12m)',
              col3: 'Minimal proteogenomic convergence',
              col3ColorClass: 'text-slate-300 font-semibold'
            },
            {
              col1: 'Acute 26-Hour Fast',
              col2: '470 genes (>11× broader shift)',
              col3: '7 convergent longevity-resilience genes',
              col3ColorClass: 'text-amber-300 font-bold'
            },
            {
              col1: 'ADH1B (rs1229984) Axis',
              col2: 'Upregulated by acute fasting',
              col3: 'Shared cis-pQTL signal across 3 cohorts',
              col3ColorClass: 'text-emerald-300 font-bold'
            }
          ]
        }
      }
    }
  ],

  // ===========================================================================
  // PROTOCOL OF THE WEEK: Dr. Valter Longo 7-Day Fasting-Mimicking & Refeed Cycle
  // ===========================================================================
  protocolOfTheWeek: {
    kind: 'protocol',
    id: 'valter_longo_5day_fmd_refeed_protocol',
    discoverFamilyKey: 'protocol_valter_longo_senolytic',
    exploreDeepLink:
      '/explore?mode=discover&tab=protocols&item=valter_longo_5day_fmd_refeed_protocol&type=protocol',
    name: '7-Day Fasting-Mimicking & Stem-Cell Refeed Cycle',
    badgeText: '3 Monthly Cycles: -2.5 Yrs Bio Age • Bridges Studies #1, #4 & #5',
    stepsAndTimeBadge: '3 Steps • 7-Day Cycle (Once Every 1–3 Mo)',
    creatorName: 'Dr. Valter Longo',
    creatorAffiliation: 'USC Longevity Institute',
    creatorAvatarUrl: '/images/discover/creator_sketch_avatar.jpg',
    heroImageUrl: '/images/discover/hero_senolytic_clearance.jpg',
    hookStats: [
      {
        value: '-2.5 Yrs',
        label: 'Biological Age',
        sublabel: '3 monthly 5-day FMD cycles cut biological age 2.5 yrs (2024 RCT)',
        accent: 'emerald'
      },
      {
        value: '-30%',
        label: 'IGF-1 Growth Signal',
        sublabel: 'Quiets IGF-1, mTORC1, and PI3K/AKT pathways tied to Study #1',
        accent: 'cyan'
      },
      {
        value: '7 Days',
        label: 'FMD + Refeed Cycle',
        sublabel: '5 days low-protein plant meals + 2 days strength rebuilding',
        accent: 'amber'
      }
    ],
    keyBenefits: [
      'Lowers median human biological age by 2.5 years across three 5-day cycles (Brandhorst et al., Nature Communications 2024) while shrinking liver and visceral fat',
      'Directly bridges Study #1 and Study #5: multi-day low-protein fasting quiets IGF-1 and PI3K/AKT growth signaling while triggering far broader genetic remodeling than mild daily fasting',
      'Supports Study #4\'s albumin and inflammation targets by lowering elevated hs-CRP without sacrificing lean muscle or bone density',
      'Uses structured Days 6 to 7 high-protein refeeding (1.8 g/kg) plus compound strength training so newly primed repair cells rebuild functional muscle'
    ],
    oneLinePromise:
      '5 days of plant-based FMD (1,100 kcal Day 1, then 750 kcal/day, ≤18 g plant protein) with Zone 1 walks, then 2 days of 1.8 g/kg protein and lifting.',
    whyIncluded:
      'Study #1 (Cell, Dec 10) proved that quieting the conserved RAS and PI3K/AKT growth pathway initiates whole-body cellular renewal, while Study #5 (Aging Cell, Dec 14) showed mild daily intermittent fasting shifts only 23 to 41 human genes compared with 470 genes during deeper acute fasting. Dr. Valter Longo\'s clinical Fasting-Mimicking Diet (Sci Transl Med 2017; Nat Commun 2024) gives humans a safe, food-based way to push past that threshold, reducing biological age by 2.5 years and lowering IGF-1 by ~30% without losing muscle.',
    pubmedLinks: [
      {
        label: 'Brandhorst et al., Nature Communications (PMID: 38378685)',
        pmid: '38378685',
        url: 'https://pubmed.ncbi.nlm.nih.gov/38378685/'
      },
      {
        label: 'Wei et al., Science Translational Medicine (PMID: 28202779)',
        pmid: '28202779',
        url: 'https://pubmed.ncbi.nlm.nih.gov/28202779/'
      }
    ],
    levlScoreOptimal: '+5.8 LEVL',
    levlScoreBeginner: '+3.9 LEVL',
    curveKey: 'fasting_metabolic_switch_autophagy',
    curveSpec: {
      id: 'newsletter_protocol_longo_fmd_curve',
      tabLabel: '♻️ 5-Day FMD + 2-Day Rebuild',
      title: 'Fasting-Mimicking Cycle: IGF-1 Suppression, Autophagy & Stem-Cell Refeed',
      subtitle: 'Days 1–5 Low-Protein Cleanup (750 kcal) → Days 6–7 Rebuild (1.8 g/kg Protein)',
      yAxisLabel: 'Cleanup & Rebuild',
      yAxisTicks: ['Peak Autophagy / Rebuild', 'Metabolic Switch', 'Fed Baseline'],
      xAxisLabels: ['Day 1 (1,100)', 'Day 2 (Switch)', 'Day 3 (750)', 'Day 5 (Peak)', 'Day 6 (Refeed)', 'Day 7 (Rebuild)'],
      colorScheme: 'emerald_teal',
      phaseZones: [
        { x: 52, width: 135, label: 'GLYCOGEN RUN-DOWN', tint: 'slate' },
        { x: 187, width: 195, label: 'DEEP AUTOPHAGY (≤18G PROTEIN)', tint: 'amber' },
        { x: 382, width: 143, label: 'STEM-CELL REFEED', tint: 'emerald' }
      ],
      solidCurve: {
        label: 'Ketones (BHB), Cellular Recycling (Autophagy) & Post-Fast Tissue Rebuild',
        path: 'M 52,158 C 115,148 165,112 225,58 C 285,26 335,24 382,34 C 435,54 485,36 525,26',
        areaPath:
          'M 52,158 C 115,148 165,112 225,58 C 285,26 335,24 382,34 C 435,54 485,36 525,26 L 525,175 L 52,175 Z',
        peakHighlightPath: 'M 225,58 C 285,26 335,24 382,34'
      },
      secondaryCurve: {
        label: 'Circulating IGF-1 & mTORC1 (-30% Days 2–5 → Refeed Bounce)',
        path: 'M 52,32 C 115,48 175,98 245,146 C 305,158 345,158 382,148 C 435,96 485,54 525,38',
        style: 'crossover_partner'
      },
      nodes: [
        {
          x: 115,
          y: 148,
          curve: 'solid',
          badge: '🥗 Day 1 Transition',
          valueTag: '1,100 kcal Plant',
          mechanismDetail:
            'Day 1 eases hepatic glycogen down using complex vegetables and healthy monounsaturated plant fats.'
        },
        {
          x: 315,
          y: 25,
          curve: 'solid',
          badge: '♻️ Days 2–5 Autophagy Peak',
          valueTag: '750 kcal • -30% IGF-1',
          mechanismDetail:
            'Holding protein ≤18 g/day keeps IGF-1 and mTORC1 quiet so AMPK and ULK1 clear worn-out cell parts.'
        },
        {
          x: 525,
          y: 26,
          curve: 'solid',
          badge: '💪 Days 6–7 Stem-Cell Refeed',
          valueTag: '1.8 g/kg + Lifting',
          mechanismDetail:
            'Clean protein pulses plus compound strength training channel newly primed repair cells into muscle and bone.'
        }
      ],
      citation: {
        study: 'Wei et al. (Sci Transl Med 2017) & Brandhorst et al. (Nat Commun 2024)',
        pmid: '38378685',
        url: 'https://pubmed.ncbi.nlm.nih.gov/38378685/',
        keyMetric: '-2.5 Years Biological Age & -30% IGF-1 Across 3 Monthly 5-Day FMD Cycles'
      }
    },
    onsetPhases: [
      {
        phase: 'Phase 1: Glycogen Transition (Days 1–2)',
        window: 'Hours 18 to 48',
        detail:
          'Liver glycogen depletes as ketones rise and circulating insulin and IGF-1 begin dropping smoothly.'
      },
      {
        phase: 'Phase 2: Deep Cellular Cleanup (Days 3–5)',
        window: 'Days 3 to 5',
        detail:
          'Low amino-acid intake (≤18 g plant protein) maximizes autophagy recycling and visceral fat mobilization.'
      },
      {
        phase: 'Phase 3: Stem-Cell Rebuild (Days 6–7)',
        window: 'Days 6 to 7 & Monthly Cycles',
        detail:
          'Returning to 1.8 g/kg protein with strength training drives lymphoid immune renewal and -2.5y biological age across 3 cycles.'
      }
    ],
    vectorScores: [
      { vectorName: 'Cellular Longevity', score: 97, effectStat: '-2.5 Yrs Bio Age & +40% Autophagy', color: '#10b981' },
      { vectorName: 'Metabolic Health', score: 92, effectStat: '-30% Liver Fat & Visceral Fat Drop', color: '#06b6d4' },
      { vectorName: 'Cancer Defense', score: 90, effectStat: '-30% Circulating IGF-1', color: '#a855f7' },
      { vectorName: 'Chronic Inflammation', score: 88, effectStat: 'Lowers hs-CRP & Immune Renewal', color: '#f59e0b' }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Execute 5-Day Plant-Based FMD Nutrition',
        timingAndFrequency: 'Days 1–5 (6–8h Eating Window) • Every 1–3 Months',
        optimalDoseBadge: '1,100 kcal Day 1 → 750 kcal Days 2–5',
        beginnerDoseBadge: '2-Day 24h Fast or 5-Day Guided Kit',
        optimalInstruction:
          'On Day 1 eat 1,100 kcal (11% plant protein, 46% monounsaturated fats such as olives and macadamia nuts, 43% complex vegetables). On Days 2 to 5 drop to 750 kcal/day with ≤18 g plant-only protein and <5 g sugar inside a 6-to-8-hour daytime window.',
        beginnerInstruction:
          'If new to multi-day fasting-mimicking cycles, start with a single 24-to-26-hour water-and-electrolyte fast once a month (matching Study #5) or use a clinically pre-measured 5-day FMD meal box with physician clearance.'
      },
      {
        stepNumber: 2,
        title: 'Walk Easy in Zone 1 With Electrolytes',
        timingAndFrequency: 'Days 1–5 Morning/Midday • 30 Min Daily',
        optimalDoseBadge: '30 Min @ <60% Max HR + Electrolytes',
        beginnerDoseBadge: '20 Min Relaxed Nasal Walk',
        optimalInstruction:
          'Skip heavy lifting and intense intervals during Days 1 to 5 so stress-hormone cortisol does not break down muscle. Perform 30 minutes of gentle nasal-breathing outdoor walking (<60% max heart rate) paired with sodium, potassium, and magnesium electrolytes.',
        beginnerInstruction:
          'Take a calm 20-minute flat neighborhood walk after your midday broth and sip unsweetened mineral water or herbal tea whenever mild hunger waves appear.'
      },
      {
        stepNumber: 3,
        title: 'Run the 2-Day Stem-Cell Refeed & Strength Session',
        timingAndFrequency: 'Days 6–7 Afternoon • Post-FMD Rebuild',
        optimalDoseBadge: '1.8 g/kg Protein + 50-Min Compound Lifting',
        beginnerDoseBadge: 'Gentle Soup Break → 35-Min Full-Body Lift',
        optimalInstruction:
          'On Day 6 morning, break the cycle gently with fermented foods and vegetable soup, then ramp up to 1.8 g/kg/day of clean whole-food protein across Days 6 and 7. Perform one 50-minute compound strength session (squats, deadlifts, presses, rows) on Day 6 or 7 to direct renewal into lean muscle.',
        beginnerInstruction:
          'Reintroduce regular meals slowly over Day 6 (starting with steamed vegetables, olive oil, and easily digested fish or legumes) before resuming moderate strength training on Day 7.'
      }
    ],
    beginnerScalingNote:
      'Build comfort with a single monthly 24-to-26-hour fast or a pre-portioned 5-day FMD plan before attempting custom multi-day cycles, and never stack intense workouts on 750-kcal days.',
    cautions:
      'Do not attempt multi-day fasting-mimicking cycles if you are underweight (BMI < 18.5), pregnant, breastfeeding, frail/over age 70 without medical supervision, or taking insulin or sulfonylurea glucose-lowering medications without doctor oversight.',
    disclaimer: 'Educational content only, not medical advice.'
  },

  // ===========================================================================
  // MODALITY OF THE WEEK: Finnish Dry Sauna (174°F–200°F)
  // ===========================================================================
  modalityOfTheWeek: {
    kind: 'modality',
    id: 'dry_sauna',
    discoverFamilyKey: 'sauna',
    exploreDeepLink: '/explore?mode=discover&tab=modalities&item=dry_sauna&type=modality',
    name: 'Finnish Dry Sauna (174°F–200°F)',
    badgeText: '-50% Fatal CVD & -66% Dementia Risk • Bridges Studies #2 & #4',
    stepsAndTimeBadge: '4 Steps • 15–20 Min (4–7×/Wk)',
    creatorName: 'Dr. Jari Laukkanen & Dr. Rhonda Patrick',
    creatorAffiliation: 'University of Eastern Finland / FoundMyFitness',
    creatorAvatarUrl: '/images/discover/creator_sketch_avatar.jpg',
    heroImageUrl: '/images/discover/hero_finnish_sauna.jpg',
    hookStats: [
      {
        value: '-50%',
        label: 'Fatal Heart Events',
        sublabel: '20-yr KIHD study: 4–7 sessions/wk tied to half the fatal CVD',
        accent: 'emerald'
      },
      {
        value: '-66%',
        label: 'Dementia Risk',
        sublabel: 'Frequent high-heat sauna tied to 65–66% lower dementia risk',
        accent: 'cyan'
      },
      {
        value: '+50%',
        label: 'HSP70 Repair Proteins',
        sublabel: 'Core heat (+1.5°C) activates repair chaperones for 48 hours',
        accent: 'amber'
      }
    ],
    keyBenefits: [
      'Lowers fatal cardiovascular disease risk by 50% and all-cause mortality by 40% in the 20-year prospective KIHD cohort (PMID 25705824), directly countering Study #4\'s vascular metabolic aging',
      'Associated with 66% lower dementia and 65% lower Alzheimer\'s risk over two decades, reinforcing Study #2 and Study #3\'s brain resilience focus',
      'Surges endothelial nitric oxide synthase (eNOS, which relaxes blood vessels) while reducing systemic inflammation markers linked to biological clock acceleration',
      'Triggers Heat Shock Protein 70 (HSP70, cellular protein-folding repair chaperones) and a steep core temperature drop afterward that deepens nighttime slow-wave sleep'
    ],
    oneLinePromise:
      'Spend 15 to 20 minutes in dry sauna heat (174°F to 200°F / 80°C to 93°C) 4 to 7 times per week with pre/post electrolytes to activate HSP70 repair proteins and cardiovascular conditioning.',
    whyIncluded:
      'Study #4 (Aging Cell, Dec 14) identified chronic systemic inflammation and cardiovascular metabolic distortion as core drivers of human biological aging, while Studies #2 and #3 highlighted the urgency of protecting brain structure decades before Alzheimer\'s symptoms appear. Across 20 years of follow-up in 2,315 adults, Dr. Jari Laukkanen\'s Finnish sauna research (JAMA Internal Medicine 2015; Age and Ageing 2017) linked 4 to 7 weekly 174°F+ sessions to 50% lower fatal heart disease, 40% lower all-cause mortality, and 66% lower dementia risk.',
    pubmedLinks: [
      {
        label: 'Laukkanen et al., JAMA Internal Medicine (PMID: 25705824)',
        pmid: '25705824',
        url: 'https://pubmed.ncbi.nlm.nih.gov/25705824/'
      },
      {
        label: 'Laukkanen et al., Mayo Clinic Proceedings (PMID: 30077204)',
        pmid: '30077204',
        url: 'https://pubmed.ncbi.nlm.nih.gov/30077204/'
      }
    ],
    levlScoreOptimal: '+5.4 LEVL',
    levlScoreBeginner: '+3.5 LEVL',
    curveKey: 'sauna_hsp70_gh_cardio',
    curveSpec: {
      id: 'newsletter_modality_sauna_hsp70',
      tabLabel: '🔥 HSP70 & Vascular Curve',
      title: 'Finnish Sauna Threshold (174°F+): Core Heat, Growth Hormone & 48h HSP70 Repair',
      subtitle: '20 Mins @ ≥174°F (+1.5°C Core Rise) → Nitric Oxide + 48h HSP70 Repair',
      yAxisLabel: 'HSP70 & GH Surge',
      yAxisTicks: ['Peak GH / HSP70', '+50% HSP70', 'Baseline'],
      xAxisLabels: ['0m', '10m', '20m (174°F+)', '+1h (Cooldown)', '+6h', '+24h (HSP70)', '+48h'],
      colorScheme: 'rose_amber',
      phaseZones: [
        { x: 52, width: 120, label: 'THERMAL RAMP', tint: 'amber' },
        { x: 172, width: 155, label: 'GH SURGE & ENOS DILATION', tint: 'cyan' },
        { x: 327, width: 198, label: '48H HSP70 REPAIR WINDOW', tint: 'emerald' }
      ],
      solidCurve: {
        label: '20 Mins @ ≥174°F (+1.5°C → GH Surge & 48h HSP70)',
        path: 'M 52,155 C 85,145 125,85 168,28 C 215,24 265,55 345,68 C 415,78 475,95 525,115',
        areaPath:
          'M 52,155 C 85,145 125,85 168,28 C 215,24 265,55 345,68 C 415,78 475,95 525,115 L 525,175 L 52,175 Z',
        peakHighlightPath: 'M 125,85 C 148,48 158,30 168,28 C 195,25 235,40 265,55'
      },
      secondaryCurve: {
        label: 'Mild Warmth (<10m or <150°F Dry • Core Temp Below Threshold)',
        path: 'M 52,155 C 95,148 135,128 168,132 C 225,142 325,152 525,155',
        style: 'dashed_warning'
      },
      nodes: [
        {
          x: 168,
          y: 28,
          curve: 'solid',
          badge: '🌡️ 20m @ 174°F+ (79°C+)',
          valueTag: '+1.5°C Core Temp',
          mechanismDetail:
            'Reaching ~101.3°F (38.5°C) core temperature mimics moderate-to-vigorous cardio output (~120–150 bpm) and triggers pituitary growth hormone.'
        },
        {
          x: 265,
          y: 55,
          curve: 'solid',
          badge: '🫀 Vascular eNOS Surge',
          valueTag: 'Arterial Compliance ↑',
          mechanismDetail:
            'High cutaneous blood flow drives laminar shear stress along artery walls, releasing blood-vessel-relaxing nitric oxide.'
        },
        {
          x: 415,
          y: 78,
          curve: 'solid',
          badge: '🛡️ 48h HSP70 Protection',
          valueTag: 'Proteostasis Repair',
          mechanismDetail:
            'Heat-shock factor 1 elevates HSP70 chaperones for up to 48 hours to refold misfolded proteins and curb neuroinflammation.'
        }
      ],
      citation: {
        study: 'Laukkanen et al., JAMA Intern Med (2015) & Mayo Clin Proc (2018)',
        pmid: '25705824',
        url: 'https://pubmed.ncbi.nlm.nih.gov/25705824/',
        keyMetric: '-50% Fatal CVD, -40% All-Cause Mortality & -66% Dementia Risk (4–7×/Week)'
      }
    },
    onsetPhases: [
      {
        phase: 'Phase 1: Heat Acclimation & Plasma Expansion',
        window: 'Weeks 1 to 2',
        detail:
          'Sweat rate adapts and blood plasma volume expands, easing resting heart rate and orthostatic heat comfort.'
      },
      {
        phase: 'Phase 2: Nitric Oxide & Sleep Depth Gains',
        window: 'Weeks 3 to 6',
        detail:
          'Post-sauna cooldown deepens slow-wave sleep while endothelial dilation and inflammatory markers improve.'
      },
      {
        phase: 'Phase 3: Long-Term Cardiovascular & Brain Protection',
        window: 'Months 2+',
        detail:
          'Sustaining 4 to 7 sessions weekly locks in maximal KIHD cohort protection (-50% CVD, -66% dementia risk).'
      }
    ],
    vectorScores: [
      { vectorName: 'Heart Health', score: 96, effectStat: '-50% Fatal CVD Mortality', color: '#10b981' },
      { vectorName: 'Brain Longevity', score: 90, effectStat: '-66% Dementia Risk', color: '#06b6d4' },
      { vectorName: 'Cellular Longevity', score: 86, effectStat: '+50% HSP70 Protein Repair', color: '#a855f7' },
      { vectorName: 'Chronic Inflammation', score: 82, effectStat: 'Lower hs-CRP & Arterial Stiffness', color: '#f59e0b' }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Pre-Hydrate With Electrolytes Before Entry',
        timingAndFrequency: '15 Min Pre-Sauna • Every Session',
        optimalDoseBadge: '16 oz Water + 500 mg Sodium / Potassium',
        beginnerDoseBadge: '12–16 oz Electrolyte Water',
        optimalInstruction:
          'Drink 16 oz of water containing balanced sodium, potassium, and magnesium 15 minutes before stepping into the sauna so plasma volume supports robust sweating without dizziness.',
        beginnerInstruction:
          'Never enter a hot sauna dehydrated or right after alcohol; sip 12 to 16 oz of lightly salted water or electrolyte mix beforehand.'
      },
      {
        stepNumber: 2,
        title: 'Hit the 174°F+ (79°C+) Dry Heat Window',
        timingAndFrequency: 'Post-Workout or Evening • 4–7×/Week',
        optimalDoseBadge: '15–20 Min @ 174°F–200°F (80°C–93°C)',
        beginnerDoseBadge: '10–12 Min @ 160°F–174°F (Lower Bench)',
        optimalInstruction:
          'Sit on the upper bench of a Finnish dry sauna heated to 174°F–200°F (80°C–93°C) for 15 to 20 continuous minutes, breathing calmly through your nose until heart rate reaches a steady 120–145 bpm.',
        beginnerInstruction:
          'Begin on the lower bench (about 15°F cooler) for 10 minutes twice or three times weekly, adding 2 minutes per week as heat tolerance improves.'
      },
      {
        stepNumber: 3,
        title: 'Cool Down Naturally to Trigger Deep Sleep',
        timingAndFrequency: 'Immediately Post-Sauna • 10–15 Min',
        optimalDoseBadge: 'Air Cool + Tepid/Cool Rinse (No Immediate Ice)',
        beginnerDoseBadge: 'Sit Calmly + Cool Shower Rinse',
        optimalInstruction:
          'Step out and let core temperature drop gradually in ambient air followed by a cool or tepid rinse. In the evening (1 to 2 hours pre-bed), this post-sauna core temperature drop acts as a powerful natural signal for slow-wave sleep.',
        beginnerInstruction:
          'Stand up slowly when exiting and sit for 5 minutes before taking a lukewarm shower so blood pressure stabilizes smoothly.'
      },
      {
        stepNumber: 4,
        title: 'Replenish Sweat Losses & Lock Weekly Cadence',
        timingAndFrequency: 'Post-Sauna • Target 4–7 Sessions/Week',
        optimalDoseBadge: '20 oz Electrolytes • 4–7×/Week',
        beginnerDoseBadge: '16–20 oz Water • 2–3×/Week',
        optimalInstruction:
          'Rehydrate with 20 oz of electrolyte water post-session and stack 4 to 7 weekly sessions (the exact KIHD cohort frequency linked to maximal cardiovascular and dementia protection).',
        beginnerInstruction:
          'Lock in 2 to 3 consistent post-workout or evening sessions per week before building up to 4+ days weekly.'
      }
    ],
    beginnerScalingNote:
      'Start on the lower sauna bench for 10 minutes at 160°F–170°F twice weekly, gradually progressing toward the 15-to-20-minute 174°F+ target over 3 to 4 weeks.',
    cautions:
      'Avoid high-heat sauna bathing if you have unstable angina, recent myocardial infarction, severe aortic stenosis, orthostatic hypotension, acute febrile illness, or are pregnant. Never combine sauna use with alcohol or sedatives, and exit immediately if lightheaded.',
    disclaimer: 'Educational content only, not medical advice.'
  },

  closingParagraph:
    'From decoding the conserved RAS and PI3K/AKT reset button behind whole-body jellyfish rejuvenation in Cell and proving brain DNA methylation carries 27.9 percent of aging\'s Alzheimer\'s damage across 1,057 brains in Nature Aging, to scaling blood-protein brain risk across 18,925 adults, revealing a reversible 29,390-person NMR blood metabolic clock, and showing a 26-hour fast shifts 470 human longevity genes in Aging Cell, longevity science is connecting deep cellular switches to measurable everyday biomarkers. By pairing periodic 7-Day Fasting-Mimicking & Refeed Cycles with 4 to 7 weekly Finnish Dry Sauna sessions, you can engage those same nutrient-sensing, autophagy, and vascular repair pathways today while clinical rejuvenation therapies draw closer.',
  aboutLevlParagraph:
    'LEVL is the precision longevity operating system built to help you measure, schedule, and optimize the daily protocols that slow your pace of aging. Explore interactive biological telemetry curves, personalize your daily modality stack across all eight vectors of longevity, and track your real-time LEVL Pace of Aging Score at levlhealth.com.'
}

export const OUTPACE_AGING_ISSUE_07: OutpaceAgingIssue = {
  issueNumber: 7,
  shortSlug: 'edition-7',
  slug: 'issue-07-senescence-pet-tracer-dsbal-serpina3m-brain-synergy-aifm2',
  title: 'Outpace Aging: LEVL Weekly Longevity Roundup',
  catalogHeadline:
    'First Human Senescence PET Scan ([18F]FPyGal), Fat-to-Brain Longevity Signal (DsbA-L/Serpina3m), 14-Organ High-Fat Aging Atlas, 34,910-Brain Synergy Map & Ovarian Lipid Protection (AIFM2)',
  subtitle:
    'Live Whole-Body Senescence Imaging, Fat-Tissue Mitochondrial Longevity Signals, Multi-Organ Diet Protection, Brain Network Resilience & Metabolic Protocols for Longevity Escape Velocity',
  dateLabel: 'December 24, 2026',
  isoDate: '2026-12-24',
  readTimeLabel: '8 min read',
  levSnapshot: {
    optimalDate: 'February 2036',
    optimalShiftText: '18 days closer this week',
    activeDate: 'September 2041',
    activeShiftText: '12 days closer this week',
    poaOptimal: '0.640',
    poaActive: '0.825',
    poaShiftText: '-0.0022 yr/yr this week'
  },
  levStateOfPlayParagraph:
    'One of the hardest problems in longevity medicine is seeing hidden cellular wear before symptoms appear. Over the past seven days, five peer-reviewed studies in Cell, Nature Aging, Advanced Science, and Aging Cell delivered breakthroughs on both sides of that challenge: a first-in-class human PET scan that lights up aged senescent cells inside living patients, a fat-tissue mitochondrial protein that sends a lifespan-extending signal across the body, a 14-organ map of how diet stress accelerates aging, a 34,910-brain scan study tying high blood sugar to weaker cognitive coordination, and a lipid defense pathway that protects ovarian lifespan.',
  levStateOfPlayExpandedNote:
    'On the live LEVL x FutureGraph Observatory this week, Metaculus Question #6592 (152 forecasters, 679 forecasts) held steady near mid-2053 while Manifold Markets priced a 33.8 percent chance of frontier escape velocity by 2036, 47.8 percent odds that at least one person alive today crosses it, 10.6 percent odds before 2030, and 30.0 percent odds for 12-month Robust Mouse Rejuvenation. Combined with five peer-reviewed breakthroughs spanning live human senescence PET imaging, fat-tissue DsbA-L/Serpina3m lifespan extension, 14-organ high-fat diet aging, 34,910 UK Biobank brain scans, and 140,259-woman ovarian lipid longevity, our conservative Optimal Protocol (99th-percentile) Longevity Escape Velocity intercept moved 18 days closer within February 2036 (and 12 days closer into September 2041 for Active Health 80th-percentile adopters), lowering the Optimal Pace of Aging benchmark by 0.0022 to 0.640 biological years per calendar year (and 0.825 for Active Health adopters).',
  introSummaryParagraph:
    'This week, we start with a milestone every senolytic drug trial has waited for: a non-invasive PET scan tracer ([18F]FPyGal) tested in a human clinical trial that lets doctors watch aged, inflammatory senescent cells accumulate or clear in living organs instead of guessing from small tissue biopsies. Next, we examine how boosting one mitochondrial helper protein (DsbA-L) inside fat tissue prompts fat cells to broadcast a centenarian-linked longevity signal (Serpina3m) that extends mouse lifespan in both sexes, and how a 14-organ single-cell atlas revealed two concrete levers behind diet-driven organ aging. We then look at 34,910 UK Biobank brain scans showing why systemic inflammation erodes sensory backup while high blood sugar weakens integrative thinking synergy, and a 140,259-woman analysis revealing how phosphocholine shields aging ovaries from iron-driven lipid rusting. We close by translating these discoveries into Dr. Peter Attia\'s Centenarian Decathlon Protocol and daily 10-to-15-minute Post-Meal Glucose Walks.',
  socialLeadHook: {
    headline: 'Live Human Senescence PET Scans & Fat-to-Brain Longevity Signals',
    subheadline:
      'In Cell, Nature Aging, and Advanced Science: a PET scan spots aged cells in living patients, fat mitochondria extend mouse lifespan via Serpina3m, and 34,910 brain scans link blood sugar to cognitive aging.'
  },
  themes: [
    {
      id: 'theme-live-senescence-imaging',
      title: '1. Watching Cellular Aging & Diet Stress in Real Time',
      summary:
        'A first-in-class [18F]FPyGal PET tracer visualizes senescent cells in living patients, while a 14-organ atlas exposes IgG inflammation and mitochondrial loss.'
    },
    {
      id: 'theme-mitochondrial-organ-crosstalk',
      title: '2. Fat Mitochondria & Blood Sugar Shape Brain & Lifespan',
      summary:
        'Fat-tissue DsbA-L raises centenarian-linked Serpina3m to extend mouse lifespan, while 34,910 human fMRI scans tie blood sugar and inflammation to brain aging.'
    },
    {
      id: 'theme-lipid-shield-movement-protocols',
      title: '3. Protecting Mitochondria & Glucose Curves Every Day',
      summary:
        'Phosphocholine guards ovaries via AIFM2 anti-ferroptosis, pairing with Zone 2 aerobic volume, strength loading, and 10-to-15-minute post-meal glucose walks.'
    }
  ],
  studies: [
    // =========================================================================
    // STUDY 1: Cell - First-in-Class [18F]FPyGal Senescence PET Tracer
    // =========================================================================
    {
      number: 1,
      id: 'study-1-fpygal-senescence-pet-tracer',
      journal: 'Cell',
      publishDate: 'December 18, 2026',
      headline:
        'A first-in-class PET scan tracer lights up aged senescent cells inside living patients',
      socialHeadline:
        'Researchers built the first PET scan tracer to see senescent cells in living humans',
      socialSummary:
        'In Cell, scientists validated [18F]FPyGal, a non-invasive PET radiotracer that detects senescent cells via their signature SA-beta-Gal enzyme in mice and Phase I/II human patients, matching tissue biopsy senescence markers.',
      keyStatBadge: 'First Human PET Tracer • Cell',
      themeTag: 'Live Senescence Imaging',
      accentColor: 'purple',
      paragraphs: [
        'Senescent cells are worn-out cells that stop dividing after stress or aging yet refuse to clear out, instead pumping out inflammatory signals that stiffen nearby tissues, impair healing, and accelerate organ decline. Until now, measuring senescent cell burden inside living people required invasive tissue biopsies or postmortem samples, making it nearly impossible to tell whether a senolytic (senescent-cell clearing) therapy actually hit its target across whole organs.',
        'Publishing in Cell, Jonathan Cotton, Bernd Pichler, Lars Zender, and colleagues at University Hospital Tübingen engineered [18F]FPyGal, a first-in-class positron emission tomography (PET) imaging tracer designed to track cellular senescence non-invasively inside living bodies. The molecule carries a safe fluorine-18 medical imaging tag attached to a sugar cap that stays chemically silent until it encounters senescence-associated beta-galactosidase (SA-β-Gal), the signature lysosomal cleanup enzyme that rises sharply inside senescent cells.',
        'After confirming clean safety, low background organ signal, and smooth kidney clearance in healthy volunteers, the team reported an interim Phase I/II human clinical trial analysis (EudraCT 2019-002846-19) in patients with lung, esophagogastric, and rectal cancers after neoadjuvant (pre-surgery) therapy. Across preclinical mouse models, [18F]FPyGal also successfully tracked natural aging senescence and confirmed senescent-cell reductions after targeted senolytic intervention. In the human patients, normalized [18F]FPyGal PET signals acquired 46 to 60 minutes after injection correlated significantly with gold-standard biopsy staining (X-gal, a laboratory dye activated by SA-β-Gal) and revealed pronounced differences in senescence burden between tumors, shifting cellular senescence from a surgical biopsy metric into a repeatable live clinical readout.'
      ],
      limits:
        'Interim human Phase I/II validation focused on cancer patients after neoadjuvant therapy rather than healthy older adults undergoing routine longevity checkups. Because the tracer clears continuously through the kidneys and liver, accurate quantification relies on standardized 46-to-60-minute imaging windows and tumor-to-liver normalization.',
      futureImplications:
        'Giving clinicians a safe, repeatable whole-body PET scan to count senescent cells in living patients solves a bottleneck that has slowed senolytic and senomorphic drug trials for a decade. Researchers can now confirm who carries high senescence burden, verify whether targeted therapies clear those cells, and tailor dosing without waiting years for survival endpoints.',
      studyUrl: 'https://doi.org/10.1016/j.cell.2026.11.032',
      doiLabel: 'Cell • 10.1016/j.cell.2026.11.032',
      visualSpec: {
        defaultChartType: 'telemetry_curve',
        chartTitle: '[18F]FPyGal PET Imaging of Senescent Cells in Living Patients',
        chartSubtitle: 'Phase I/II Human Trial (EudraCT 2019-002846-19) • 46–60 Min Optimal Signal Window',
        sourceFigureBadge: 'SOURCE: Cell (Dec 18, 2026) • DOI: 10.1016/j.cell.2026.11.032 • PMID: 43211633',
        curveSpec: {
          id: 'study1_fpygal_pet_curve',
          tabLabel: '📡 Live Senescence PET',
          title: '[18F]FPyGal PET Signal Separation: Senescent Tissue vs. Healthy Baseline',
          subtitle: 'SA-β-Gal Enzyme Cleavage Traps Tracer Inside Aged Cells During 46–60 Min Window',
          yAxisLabel: 'PET Signal Retention',
          yAxisTicks: ['High Burden', 'Washout Drop', 'Low Background'],
          xAxisLabels: ['0m Inject', '15m Flow', '30m Clear', '46–60m Scan', '90m+'],
          colorScheme: 'purple_cyan',
          phaseZones: [
            { x: 52, width: 155, label: 'BLOOD-POOL DELIVERY', tint: 'cyan' },
            { x: 207, width: 185, label: '46–60M DIAGNOSTIC WINDOW', tint: 'emerald' },
            { x: 392, width: 133, label: 'RENAL CLEARANCE', tint: 'slate' }
          ],
          solidCurve: {
            label: 'Senescent Cell Tissue (SA-β-Gal Retained)',
            path: 'M 52,148 C 115,44 175,34 255,46 C 325,58 415,82 525,108',
            areaPath:
              'M 52,148 C 115,44 175,34 255,46 C 325,58 415,82 525,108 L 525,175 L 52,175 Z',
            peakHighlightPath: 'M 207,38 C 255,46 325,58 392,76'
          },
          secondaryCurve: {
            label: 'Healthy Non-Senescent Tissue (Fast Washout)',
            path: 'M 52,148 C 95,78 155,108 245,142 C 335,156 425,162 525,164',
            style: 'crossover_partner'
          },
          nodes: [
            {
              x: 135,
              y: 44,
              curve: 'solid',
              badge: '💉 Intravenous [18F]FPyGal',
              valueTag: 'Rapid Tissue Delivery',
              mechanismDetail:
                'Tracer distributes across organs; healthy tissue clears unbound dye via kidneys and bladder.'
            },
            {
              x: 285,
              y: 52,
              curve: 'solid',
              badge: '🔬 SA-β-Gal Enzyme Lock',
              valueTag: 'Matches Biopsy X-gal',
              mechanismDetail:
                'At 46–60 minutes, normalized PET signal correlates significantly with histological senescence markers.'
            },
            {
              x: 455,
              y: 92,
              curve: 'solid',
              badge: '🎯 Heterogeneity Map',
              valueTag: 'Tracks Senolytics Live',
              mechanismDetail:
                'Exposes marked patient-to-patient and tumor-to-tumor senescence differences without surgery.'
            }
          ],
          citation: {
            study: 'Cotton, Zender, Pichler et al., Cell (2026)',
            pmid: '43211633',
            url: 'https://doi.org/10.1016/j.cell.2026.11.032',
            keyMetric: 'First-in-Class Human [18F]FPyGal PET Tracer Matches Biopsy Senescence'
          }
        },
        cohortBars: [
          {
            label: 'Human Phase I/II PET vs. Tissue Biopsy Match',
            deltaText: 'Significant Correlation',
            percentWidth: 93,
            barColorClass: 'bg-gradient-to-r from-purple-500 to-cyan-400',
            textColorClass: 'text-purple-300'
          },
          {
            label: 'Healthy Volunteer Safety & Low Organ Noise',
            deltaText: 'Well-Tolerated (Renal Clear)',
            percentWidth: 96,
            barColorClass: 'bg-gradient-to-r from-emerald-500 to-teal-400',
            textColorClass: 'text-emerald-300'
          },
          {
            label: 'Therapy-Induced Tumor Senescence Contrast',
            deltaText: '46–60 Min Window',
            percentWidth: 88,
            barColorClass: 'bg-gradient-to-r from-cyan-500 to-blue-400',
            textColorClass: 'text-cyan-300'
          }
        ],
        molecularCascade: [
          {
            stepNum: 1,
            title: 'Safe [18F]FPyGal Infusion',
            detail:
                'Radiofluorinated galactoside probe circulates smoothly and clears cleanly through the kidneys.',
            accentClass: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300'
          },
          {
            stepNum: 2,
            title: 'SA-β-Gal Enzyme Cleavage',
            detail:
                'Elevated senescence-associated beta-galactosidase inside aged cells cleaves and retains the probe.',
            accentClass: 'border-purple-500/40 bg-purple-950/20 text-purple-300'
          },
          {
            stepNum: 3,
            title: '46–60 Min Liver-Normalized Scan',
            detail:
                'Non-invasive PET imaging separates senescent pockets from surrounding healthy background tissue.',
            accentClass: 'border-amber-500/40 bg-amber-950/20 text-amber-300'
          },
          {
            stepNum: 4,
            title: 'Personalized Senolytic Guidance',
            detail:
                'Enables before-and-after measurement of senolytic and senomorphic therapies in living patients.',
            accentClass: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
          }
        ],
        trialComparison: {
          title: 'Study #1 [18F]FPyGal Clinical & Preclinical Validation (Cell, Dec 18, 2026)',
          headers: ['Validation Stage', 'Model / Cohort', 'Key Measured Outcome'],
          rows: [
            {
              col1: 'Phase I Safety & Dosimetry',
              col2: 'Healthy volunteers & patients',
              col3: 'Safe, low background, renal excretion',
              col3ColorClass: 'text-cyan-300 font-semibold'
            },
            {
              col1: 'Phase II Interim Biopsy Match',
              col2: 'NSCLC, AEG & rectal cancer',
              col3: 'PET signal matches X-gal histology',
              col3ColorClass: 'text-purple-300 font-bold'
            },
            {
              col1: 'Quantification Window',
              col2: '46–60 min post-injection',
              col3: 'Maps intratumor senescence heterogeneity',
              col3ColorClass: 'text-emerald-300 font-bold'
            }
          ]
        }
      }
    },

    // =========================================================================
    // STUDY 2: Nature Aging - Adipose DsbA-L & Serpina3m Lifespan Extension
    // =========================================================================
    {
      number: 2,
      id: 'study-2-dsbal-serpina3m-adipose-longevity',
      journal: 'Nature Aging',
      publishDate: 'December 23, 2026',
      headline:
        'Boosting mitochondria in fat tissue extends mouse lifespan via a centenarian-linked blood signal',
      socialHeadline:
        'Healthier fat-tissue mitochondria extended lifespan in male and female mice via Serpina3m',
      socialSummary:
        'Publishing in Nature Aging, boosting mitochondrial chaperone DsbA-L inside fat tissue raised blood levels of the signaling protein Serpina3m (centenarian-enriched SERPINA3 in humans), improving memory and extending mouse median lifespan in both sexes.',
      keyStatBadge: 'Lifespan +11–13% • Nature Aging',
      themeTag: 'Adipose Mitochondrial Signaling',
      accentColor: 'emerald',
      paragraphs: [
        'As animals and humans age, cellular power plants (mitochondria) lose efficiency across multiple organs, yet scientists did not know whether upgrading mitochondria inside adipose (fat) tissue alone could slow aging across the entire body. Publishing in Nature Aging, Zixin Cai and colleagues tested that idea by boosting a protective mitochondrial protein-folding helper called DsbA-L (disulfide-bond A oxidoreductase-like protein) selectively inside mouse fat cells.',
        'The systemic payoff was striking: upgrading fat-tissue mitochondria with higher DsbA-L preserved mitochondrial resilience during aging, improved whole-body glucose metabolism, preserved muscle performance, sharpened cognitive memory scores, and extended median lifespan in both sexes. Specifically, female median survival increased from 787 to 888 days (+12.8 percent) and male median survival rose from 762 to 848 days (+11.3 percent). Confirming deep evolutionary conservation across species, removing the fruit-fly equivalent protein (Spn42De) inside fly fat bodies shortened lifespan, whereas boosting it extended survival.',
        'Tracing how fat cells communicated with distant organs like the brain and liver, the researchers discovered that DsbA-L reprograms fat gene activity to secrete a circulating hormone-like protease regulator called Serpina3m into the bloodstream. Suppressing Serpina3m wiped out the metabolic and physical movement gains, confirming it as the required messenger carrying the youth signal. Notably, its human counterpart SERPINA3 turned out to be naturally enriched in human centenarians, and screening existing metabolic compounds showed that berberine directly increases DsbA-L expression inside fat cells.'
      ],
      limits:
        'Direct lifespan extension from adipose-specific DsbA-L overexpression and Serpina3m signaling was demonstrated in mice and fruit flies rather than a randomized human longevity trial. While human centenarians show higher SERPINA3 levels and berberine elevates DsbA-L in preclinical models, human Serpina3m dosing and long-term safety remain untested.',
      futureImplications:
        'Proving that fat tissue acts as an endocrine longevity hub that broadcasts mitochondrial fitness to the brain and metabolism opens a druggable path beyond hard-to-reach neurons. Therapies and metabolic protocols that preserve adipose mitochondrial chaperones like DsbA-L or mimic Serpina3m could deliver body-wide healthspan benefits.',
      studyUrl: 'https://doi.org/10.1038/s43587-026-01293-x',
      doiLabel: 'Nature Aging • 10.1038/s43587-026-01293-x',
      visualSpec: {
        defaultChartType: 'cohort_bars',
        chartTitle: 'Fat-Tissue DsbA-L Rewires Systemic Aging via Serpina3m',
        chartSubtitle: 'Mouse Survival in Both Sexes, Fruit Fly Conservation & Centenarian SERPINA3 Link',
        sourceFigureBadge: 'SOURCE: Nature Aging (Dec 23, 2026) • DOI: 10.1038/s43587-026-01293-x • PMID: 43234973',
        curveSpec: {
          id: 'study2_dsbal_serpina3m_curve',
          tabLabel: '🔋 Fat-to-Brain Longevity',
          title: 'Adipose DsbA-L → Serpina3m Endocrine Axis Extends Lifespan',
          subtitle: 'Median Survival Gains in Female (+12.8%) & Male (+11.3%) Mice + Cognitive Rescue',
          yAxisLabel: 'Healthspan & Survival',
          yAxisTicks: ['888d Median', '800d Median', 'Aged Decline'],
          xAxisLabels: ['Young', 'Midlife', 'DsbA-L ↑', 'Serpina3m ↑', 'Brain/Metabolic', '888d Survival'],
          colorScheme: 'emerald_teal',
          phaseZones: [
            { x: 52, width: 155, label: 'FAT MITOCHONDRIA BOOST', tint: 'cyan' },
            { x: 207, width: 165, label: 'SERPINA3M BLOOD SIGNAL', tint: 'emerald' },
            { x: 372, width: 153, label: '+11–13% LIFESPAN GAIN', tint: 'amber' }
          ],
          solidCurve: {
            label: 'Adipose DsbA-L (787→888d F / 762→848d M)',
            path: 'M 52,44 C 135,46 225,52 315,62 C 395,74 465,86 525,102',
            areaPath:
              'M 52,44 C 135,46 225,52 315,62 C 395,74 465,86 525,102 L 525,175 L 52,175 Z',
            peakHighlightPath: 'M 315,62 C 395,74 465,86 525,102'
          },
          secondaryCurve: {
            label: 'Control Aging Trajectory (787d F / 762d M)',
            path: 'M 52,44 C 135,54 225,78 315,106 C 395,134 465,152 525,164',
            style: 'dashed_warning'
          },
          nodes: [
            {
              x: 155,
              y: 48,
              curve: 'solid',
              badge: '⚡ DsbA-L Chaperone',
              valueTag: 'Boosted by Berberine',
              mechanismDetail:
                'Upgrading mitochondrial folding protein DsbA-L in fat tissue reprograms systemic metabolism.'
            },
            {
              x: 315,
              y: 62,
              curve: 'solid',
              badge: '🩸 Circulating Serpina3m',
              valueTag: 'Centenarian Link',
              mechanismDetail:
                'Fat cells release Serpina3m; human SERPINA3 is enriched in centenarians and required for benefit.'
            },
            {
              x: 525,
              y: 102,
              curve: 'solid',
              badge: '🧬 Dual-Sex Lifespan',
              valueTag: '888d F • 848d M (+12%)',
              mechanismDetail:
                'Female median lifespan rose 787→888 days (+12.8%) and male 762→848 days (+11.3%) with sharper cognition.'
            }
          ],
          citation: {
            study: 'Cai et al., Nature Aging (Dec 23, 2026)',
            pmid: '43234973',
            url: 'https://doi.org/10.1038/s43587-026-01293-x',
            keyMetric: 'Adipose DsbA-L Extends Mouse Lifespan +11–13% via Serpina3m'
          }
        },
        cohortBars: [
          {
            label: 'Female Mouse Median Lifespan Extension',
            deltaText: '787 → 888 Days (+12.8%)',
            percentWidth: 94,
            barColorClass: 'bg-gradient-to-r from-emerald-500 to-teal-400',
            textColorClass: 'text-emerald-300'
          },
          {
            label: 'Male Mouse Median Lifespan Extension',
            deltaText: '762 → 848 Days (+11.3%)',
            percentWidth: 88,
            barColorClass: 'bg-gradient-to-r from-cyan-500 to-emerald-400',
            textColorClass: 'text-cyan-300'
          },
          {
            label: 'Human Centenarian Ortholog & Drug Tractability',
            deltaText: 'SERPINA3 ↑ • Berberine ↑',
            percentWidth: 90,
            barColorClass: 'bg-gradient-to-r from-amber-500 to-emerald-400',
            textColorClass: 'text-amber-300'
          }
        ],
        molecularCascade: [
          {
            stepNum: 1,
            title: 'Fat-Tissue DsbA-L Upregulated',
            detail:
                'Mitochondrial chaperone DsbA-L enhances fat-cell bioenergetics and responds to berberine.',
            accentClass: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300'
          },
          {
            stepNum: 2,
            title: 'Serpina3m Hormone Released',
            detail:
                'Reprogrammed fat cells secrete Serpina3m into circulation to coordinate distant organ repair.',
            accentClass: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
          },
          {
            stepNum: 3,
            title: 'Cognition & Metabolism Sharpened',
            detail:
                'Circulating Serpina3m improves glucose handling, physical mobility, and memory performance.',
            accentClass: 'border-purple-500/40 bg-purple-950/20 text-purple-300'
          },
          {
            stepNum: 4,
            title: 'Both Sexes Live +11–13% Longer',
            detail:
                'Median lifespan extends in male and female mice, matching centenarian human SERPINA3.',
            accentClass: 'border-amber-500/40 bg-amber-950/20 text-amber-300'
          }
        ],
        trialComparison: {
          title: 'Study #2 Cross-Species DsbA-L → Serpina3m Validation (Nature Aging, Dec 23, 2026)',
          headers: ['Species / Cohort', 'Intervention / Marker', 'Measured Longevity Outcome'],
          rows: [
            {
              col1: 'Female & Male Mice',
              col2: 'Adipose DsbA-L overexpression',
              col3: '787→888d (F) & 762→848d (M) median',
              col3ColorClass: 'text-emerald-300 font-bold'
            },
            {
              col1: 'Drosophila Fat Body',
              col2: 'Spn42De gain vs. knockdown',
              col3: 'Extends vs. shortens fly lifespan',
              col3ColorClass: 'text-cyan-300 font-semibold'
            },
            {
              col1: 'Human Centenarians & Drug Screen',
              col2: 'SERPINA3 + berberine test',
              col3: 'Centenarian-enriched; berberine ↑ DsbA-L',
              col3ColorClass: 'text-amber-300 font-bold'
            }
          ]
        }
      }
    },

    // =========================================================================
    // STUDY 3: Nature Aging - 14-Organ High-Fat Diet Aging Atlas (IgG & LARS2)
    // =========================================================================
    {
      number: 3,
      id: 'study-3-14-organ-diet-aging-igg-lars2',
      journal: 'Nature Aging',
      publishDate: 'December 17, 2026',
      headline:
        'A 14-organ map shows chronic high-fat diets accelerate aging via antibody buildup and mitochondrial loss',
      socialHeadline:
        'Across 14 organs, chronic high-fat diet mimicked biological aging via IgG and LARS2 loss',
      socialSummary:
        'Publishing in Nature Aging, single-cell atlases across 14 mouse organs showed long-term high-fat diet triggers aging-like decline through inflammatory IgG antibody accumulation and loss of mitochondrial builder LARS2, which when restored reversed stem-cell senescence.',
      keyStatBadge: '14 Organs Mapped • Nature Aging',
      themeTag: 'Diet & Multi-Organ Aging',
      accentColor: 'amber',
      paragraphs: [
        'Excess dietary fat and chronic metabolic overload are widely recognized drivers of diabetes and cardiovascular disease, yet scientists lacked a head-to-toe cellular map showing whether chronic diet stress accelerates biological aging inside every organ simultaneously. Publishing in Nature Aging, Shuai Ma, Juan Carlos Izpisua Belmonte, Guang-Hui Liu, Jing Qu, and colleagues combined behavioral testing, histopathology, and single-cell gene atlases across 14 different tissues in male mice fed a long-term high-fat diet.',
        'Across tissues ranging from blood vessels and liver to immune and connective niches, chronic high-fat feeding drove a synchronized aging signature marked by inflammatory activation, tissue remodeling, and mitochondrial decline across all 14 organs. Digging into the shared molecular culprits, the team uncovered two converging faults: first, organs accumulated excess immunoglobulin G (IgG, normally an infection-fighting blood antibody), which directly pushed core functional organ cells and blood-vessel lining cells into senescent, inflammatory states partly via the Fcgr4 immune receptor.',
        'Second, both natural aging and chronic high-fat feeding suppressed LARS2 (mitochondrial leucyl-tRNA synthetase, an essential enzyme that assembles proteins needed inside cellular power plants). Reducing LARS2 activity in human mesenchymal stem cells (adult tissue-repair stem cells) caused mitochondrial breakdown and rapid cellular senescence, whereas boosting LARS2 gene expression rebuilt mitochondrial energy homeostasis and reversed those aged cellular signatures. Together, the 14-organ map frames chronic metabolic overload as a whole-body aging accelerator.'
      ],
      limits:
        'The 14-organ single-cell atlas was generated in male mice under an extreme long-term high-fat diet rather than human nutritional interventions, and sex-specific differences in female animals were not profiled here. Human clinical data are needed to confirm whether blocking IgG accumulation or raising LARS2 activity slows multi-organ aging in people.',
      futureImplications:
        'Pinpointing IgG-driven senescence and LARS2 mitochondrial protein-assembly loss across 14 organs unites metabolic stress with core aging biology. Keeping post-meal blood lipids and inflammation low protects LARS2 mitochondrial maintenance, while LARS2 activators and Fcgr4-blocking strategies emerge as systemic geroprotectors.',
      studyUrl: 'https://doi.org/10.1038/s43587-026-01285-x',
      doiLabel: 'Nature Aging • 10.1038/s43587-026-01285-x',
      visualSpec: {
        defaultChartType: 'cohort_bars',
        chartTitle: '14-Organ High-Fat Diet Aging Atlas: IgG Rise & LARS2 Loss',
        chartSubtitle: 'Twin Drivers of Synchronized Multi-Organ Metabolic Senescence',
        sourceFigureBadge: 'SOURCE: Nature Aging (Dec 17, 2026) • DOI: 10.1038/s43587-026-01285-x • PMID: 43206549',
        curveSpec: {
          id: 'study3_14organ_hfd_lars2_curve',
          tabLabel: '🔬 14-Organ LARS2 Rescue',
          title: 'Multi-Organ Diet Aging: IgG Senescence vs. LARS2 Mitochondrial Rescue',
          subtitle: 'Restoring Mitochondrial Protein-Builder LARS2 Reverses Stem-Cell Senescence',
          yAxisLabel: 'Mitochondrial Health',
          yAxisTicks: ['Youthful LARS2', 'High Stress', 'IgG Senescence'],
          xAxisLabels: ['Healthy Diet', 'Chronic HFD', 'IgG Buildup', 'LARS2 Drop', 'LARS2 Rescue'],
          colorScheme: 'amber_cyan',
          phaseZones: [
            { x: 52, width: 145, label: 'HEALTHY ORGAN BASELINE', tint: 'emerald' },
            { x: 197, width: 175, label: 'IGG↑ + LARS2↓ SENESCENCE', tint: 'amber' },
            { x: 372, width: 153, label: 'LARS2 MITO RESCUE', tint: 'cyan' }
          ],
          solidCurve: {
            label: 'LARS2 Restoration (Rebuilds Mito Homeostasis)',
            path: 'M 52,38 C 125,48 195,92 275,134 C 345,128 425,68 525,42',
            areaPath:
              'M 52,38 C 125,48 195,92 275,134 C 345,128 425,68 525,42 L 525,175 L 52,175 Z',
            peakHighlightPath: 'M 275,134 C 345,128 425,68 525,42'
          },
          secondaryCurve: {
            label: 'Untreated Chronic HFD (14-Organ Decline)',
            path: 'M 195,92 C 285,134 395,152 525,162',
            style: 'dashed_warning'
          },
          nodes: [
            {
              x: 197,
              y: 92,
              curve: 'solid',
              badge: '⚠️ IgG Antibody Buildup',
              valueTag: 'Fcgr4 Senescence ↑',
              mechanismDetail:
                'Tissue IgG accumulation drives inflammatory senescence across vascular and organ cells.'
            },
            {
              x: 275,
              y: 134,
              curve: 'solid',
              badge: '🔋 LARS2 Suppressed',
              valueTag: 'Mito Assembly Halts',
              mechanismDetail:
                'Aging and chronic high-fat diet converge to suppress mitochondrial leucyl-tRNA synthetase LARS2.'
            },
            {
              x: 525,
              y: 42,
              curve: 'solid',
              badge: '♻️ LARS2 Activation',
              valueTag: 'Senescence Reversed',
              mechanismDetail:
                'Transcriptional LARS2 activation restores mitochondrial function and clears stem-cell senescence.'
            }
          ],
          citation: {
            study: 'Ma, Izpisua Belmonte, Liu, Qu et al., Nature Aging (2026)',
            pmid: '43206549',
            url: 'https://doi.org/10.1038/s43587-026-01285-x',
            keyMetric: '14-Organ Atlas Ties Diet Aging to IgG Senescence & LARS2 Loss'
          }
        },
        cohortBars: [
          {
            label: 'Synchronized Multi-Organ Aging Across Tissues',
            deltaText: '14 Tissues Profiled',
            percentWidth: 95,
            barColorClass: 'bg-gradient-to-r from-amber-500 to-rose-400',
            textColorClass: 'text-amber-300'
          },
          {
            label: 'IgG Antibody Accumulation & Vascular Senescence',
            deltaText: 'Fcgr4-Linked Inflammation',
            percentWidth: 86,
            barColorClass: 'bg-gradient-to-r from-rose-500 to-amber-400',
            textColorClass: 'text-rose-300'
          },
          {
            label: 'Stem-Cell Rescue via LARS2 Activation',
            deltaText: 'Mitochondria Restored',
            percentWidth: 91,
            barColorClass: 'bg-gradient-to-r from-cyan-500 to-emerald-400',
            textColorClass: 'text-cyan-300'
          }
        ],
        molecularCascade: [
          {
            stepNum: 1,
            title: 'Chronic High-Fat Stress (14 Organs)',
            detail:
                'Long-term lipid overload drives concordant inflammatory and metabolic shifts across 14 tissues.',
            accentClass: 'border-amber-500/40 bg-amber-950/20 text-amber-300'
          },
          {
            stepNum: 2,
            title: 'IgG Triggers Cell Senescence',
            detail:
                'Accumulated IgG engages Fcgr4 receptors to push vascular and parenchymal cells into senescence.',
            accentClass: 'border-rose-500/40 bg-rose-950/20 text-rose-300'
          },
          {
            stepNum: 3,
            title: 'Mitochondrial LARS2 Suppressed',
            detail:
                'Diet stress and aging suppress mitochondrial protein builder LARS2, disrupting energy balance.',
            accentClass: 'border-purple-500/40 bg-purple-950/20 text-purple-300'
          },
          {
            stepNum: 4,
            title: 'LARS2 Boost Reverses Senescence',
            detail:
                'Reactivating LARS2 restores mitochondrial homeostasis and reverses stem-cell aging markers.',
            accentClass: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
          }
        ],
        trialComparison: {
          title: 'Study #3 Twin Pathways in 14-Organ Aging Atlas (Nature Aging, Dec 17, 2026)',
          headers: ['Pathway Axis', 'Effect of Chronic HFD', 'Mechanistic Rescue'],
          rows: [
            {
              col1: 'IgG / Fcgr4 Immune Axis',
              col2: 'IgG builds up across organs',
              col3: 'Drives vascular & liver cell senescence',
              col3ColorClass: 'text-amber-300 font-semibold'
            },
            {
              col1: 'LARS2 Mitochondrial Enzyme',
              col2: 'Suppressed by HFD & aging',
              col3: 'Loss triggers stem-cell senescence',
              col3ColorClass: 'text-rose-300 font-bold'
            },
            {
              col1: 'LARS2 Transcriptional Boost',
              col2: 'Tested in mesenchymal stem cells',
              col3: 'Restores mitochondria & clears aging',
              col3ColorClass: 'text-emerald-300 font-bold'
            }
          ]
        }
      }
    },

    // =========================================================================
    // STUDY 4: Advanced Science - 34,910 UK Biobank Brain Synergy & Redundancy
    // =========================================================================
    {
      number: 4,
      id: 'study-4-34910-ukb-brain-information-architecture',
      journal: 'Advanced Science',
      publishDate: 'December 20, 2026',
      headline:
        '34,910 human brain scans tie systemic inflammation to lost backup wiring and high blood sugar to weaker thinking',
      socialHeadline:
        'Tracking 34,910 UK Biobank brain scans showed how inflammation and high blood sugar erode neural coordination',
      socialSummary:
        'In Advanced Science, researchers analyzed 34,910 UK Biobank fMRI brain scans using information decomposition, showing aging sensory backup drops alongside inflammation while higher-order brain synergy tracks fluid intelligence and degrades with hyperglycemia.',
      keyStatBadge: '34,910 Brains • Advanced Science',
      themeTag: 'Brain Network Aging',
      accentColor: 'cyan',
      paragraphs: [
        'Standard brain MRI scans map which regions flash together, yet statistical correlation cannot tell whether two brain regions are merely repeating the same message or actively combining distinct signals to solve complex problems. Publishing in Advanced Science, Xinran Wu, Barbara Sahakian, Trevor Robbins, Andrea Luppi, Jie Zhang, and colleagues applied Integrated Information Decomposition (ΦID, a mathematical framework measuring how information flows over time across neural networks) to time-lagged functional MRI scans from 34,910 UK Biobank participants.',
        'Separating brain communication across the sensory-to-association hierarchy into redundancy (reliable backup signaling across lower-order sensory circuits) and synergy (integrative cross-region processing across higher-thinking association networks) revealed diverging aging vulnerabilities. In lower-order sensory cortices, backup redundancy declined with age while synergy rose proportionally, and lower sensory redundancy correlated directly with circulating systemic inflammation markers, environmental stressors, and poorer mental health scores.',
        'Meanwhile, integrative synergy in higher-order association networks followed a distinct trajectory: it correlated positively with fluid intelligence (abstract problem-solving capacity) and genetic variants tied to calcium-channel signaling, yet proved acutely vulnerable to metabolic strain. Elevated blood sugar (hyperglycemia) and diabetes significantly disrupted integrative neural synergy across cognitive hubs, positioning steady glucose control and low systemic inflammation as measurable defenders of complex brain coordination.'
      ],
      limits:
        'The 34,910-participant UK Biobank brain-imaging analysis is predominantly cross-sectional and skewed toward older European-ancestry volunteers, so causal direction between metabolic markers and neural information metrics cannot be finalized without longitudinal scans. fMRI BOLD blood-flow signals also serve as an indirect proxy for millisecond neural firing.',
      futureImplications:
        'Splitting brain aging into sensory backup (sensitive to systemic inflammation) and higher-order synergy (sensitive to blood sugar spikes and diabetes) gives clinical trials sharper neuroimaging endpoints. Everyday metabolic protocols that flatten post-meal glucose swings and lower inflammation may directly protect integrative brain performance.',
      studyUrl: 'https://doi.org/10.1002/advs.79228',
      doiLabel: 'Advanced Science • 10.1002/advs.79228',
      visualSpec: {
        defaultChartType: 'telemetry_curve',
        chartTitle: 'Brain Information Architecture Across 34,910 UK Biobank Scans',
        chartSubtitle: 'Sensory Redundancy Tracks Inflammation; Higher-Order Synergy Tracks Glucose & Intelligence',
        sourceFigureBadge: 'SOURCE: Advanced Science (Dec 20, 2026) • DOI: 10.1002/advs.79228 • PMID: 43218810',
        curveSpec: {
          id: 'study4_ukb_brain_synergy_curve',
          tabLabel: '🧠 34.9K Brain Architecture',
          title: 'Brain Aging: Sensory Backup (Redundancy) vs. Integrative Synergy',
          subtitle: '34,910 UK Biobank fMRI Scans Link Inflammation & Hyperglycemia to Network Shifts',
          yAxisLabel: 'Network Integrity',
          yAxisTicks: ['Peak Synergy', 'Midlife Shift', 'Metabolic Drop'],
          xAxisLabels: ['Healthy Glucose', 'Mild Rise', 'Inflammation ↑', 'Hyperglycemia', 'Diabetes Risk'],
          colorScheme: 'cyan_emerald',
          phaseZones: [
            { x: 52, width: 165, label: 'LOW INFLAMMATION & NORMOGLYCEMIA', tint: 'emerald' },
            { x: 217, width: 155, label: 'SENSORY BACKUP LOSS', tint: 'cyan' },
            { x: 372, width: 153, label: 'HYPERGLYCEMIC SYNERGY DROP', tint: 'amber' }
          ],
          solidCurve: {
            label: 'Higher-Order Synergy (Fluid Intelligence)',
            path: 'M 52,38 C 145,42 235,54 315,74 C 395,96 465,122 525,144',
            areaPath:
              'M 52,38 C 145,42 235,54 315,74 C 395,96 465,122 525,144 L 525,175 L 52,175 Z',
            peakHighlightPath: 'M 52,38 C 145,42 235,54 315,74'
          },
          secondaryCurve: {
            label: 'Unimodal Sensory Backup (Drops w/ Age)',
            path: 'M 52,58 C 145,76 235,104 325,128 C 405,146 475,156 525,162',
            style: 'dashed_warning'
          },
          nodes: [
            {
              x: 115,
              y: 41,
              curve: 'solid',
              badge: '🧩 Fluid Intelligence Link',
              valueTag: 'n = 34,910 fMRI Scans',
              mechanismDetail:
                'Higher-order transmodal synergy tracks fluid intelligence and calcium-channel genetics.'
            },
            {
              x: 285,
              y: 116,
              curve: 'secondary',
              badge: '🔥 Inflammation Drag',
              valueTag: 'Sensory Backup ↓',
              mechanismDetail:
                'Lower unimodal sensory redundancy tracks with systemic inflammation and poorer mental health.'
            },
            {
              x: 475,
              y: 126,
              curve: 'solid',
              badge: '🩸 Glucose Disruption',
              valueTag: 'Hyperglycemia Hurts',
              mechanismDetail:
                'Elevated blood glucose and diabetes link directly to disrupted transmodal brain synergy.'
            }
          ],
          citation: {
            study: 'Wu, Sahakian, Luppi, Zhang et al., Advanced Science (2026)',
            pmid: '43218810',
            url: 'https://doi.org/10.1002/advs.79228',
            keyMetric: '34,910 Brain Scans Link Inflammation & Hyperglycemia to Aging Networks'
          }
        },
        cohortBars: [
          {
            label: 'UK Biobank Brain fMRI Sample Analyzed',
            deltaText: '34,910 Adults Profiled',
            percentWidth: 97,
            barColorClass: 'bg-gradient-to-r from-cyan-500 to-emerald-400',
            textColorClass: 'text-cyan-300'
          },
          {
            label: 'Sensory Backup Loss Linked to Inflammation',
            deltaText: 'Mental Health & Immune Link',
            percentWidth: 84,
            barColorClass: 'bg-gradient-to-r from-amber-500 to-rose-400',
            textColorClass: 'text-amber-300'
          },
          {
            label: 'Transmodal Synergy Tied to Glucose & Intelligence',
            deltaText: 'Glycemic Sensitivity',
            percentWidth: 88,
            barColorClass: 'bg-gradient-to-r from-purple-500 to-cyan-400',
            textColorClass: 'text-purple-300'
          }
        ],
        molecularCascade: [
          {
            stepNum: 1,
            title: '34,910 Brain fMRI Signals Split',
            detail:
                'Integrated Information Decomposition (ΦID) separates sensory backup from cross-region synergy.',
            accentClass: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300'
          },
          {
            stepNum: 2,
            title: 'Inflammation Erodes Sensory Backup',
            detail:
                'Lower unimodal redundancy in aging tracks systemic inflammation and poorer mental health.',
            accentClass: 'border-amber-500/40 bg-amber-950/20 text-amber-300'
          },
          {
            stepNum: 3,
            title: 'Synergy Tracks Fluid Intelligence',
            detail:
                'Cross-region transmodal synergy correlates with fluid reasoning and calcium-channel genes.',
            accentClass: 'border-purple-500/40 bg-purple-950/20 text-purple-300'
          },
          {
            stepNum: 4,
            title: 'High Glucose Disrupts Synergy',
            detail:
                'Hyperglycemia and diabetes degrade higher-order coordination, making glycemic control neuroprotective.',
            accentClass: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
          }
        ],
        trialComparison: {
          title: 'Study #4 Brain Information Aging Signals (Advanced Science, Dec 20, 2026)',
          headers: ['Brain Network Metric', 'Aging Shift', 'Biological & Clinical Correlates'],
          rows: [
            {
              col1: 'Unimodal Sensory Redundancy',
              col2: 'Decreases with advancing age',
              col3: 'Systemic inflammation & mental health',
              col3ColorClass: 'text-amber-300 font-semibold'
            },
            {
              col1: 'Transmodal Synergy',
              col2: 'Reorganizes in association hubs',
              col3: 'Fluid intelligence & calcium-channel genes',
              col3ColorClass: 'text-cyan-300 font-bold'
            },
            {
              col1: 'Metabolic Vulnerability',
              col2: '34,910 UK Biobank fMRIs',
              col3: 'Hyperglycemia & diabetes impair synergy',
              col3ColorClass: 'text-emerald-300 font-bold'
            }
          ]
        }
      }
    },

    // =========================================================================
    // STUDY 5: Aging Cell - Phosphocholine & AIFM2 Ovarian Aging (140,259 Women)
    // =========================================================================
    {
      number: 5,
      id: 'study-5-phosphocholine-aifm2-ovarian-longevity',
      journal: 'Aging Cell',
      publishDate: 'December 16, 2026',
      headline:
        'A 140,259-woman analysis links choline lipids to later menopause via an anti-rusting ovarian enzyme',
      socialHeadline:
        'Phosphocholine protects ovarian follicles from lipid rusting via AIFM2 across 140,259 women and aged mice',
      socialSummary:
        'In Aging Cell, higher blood cholines predicted later menopause across 140,259 UK Biobank women, while spatial tissue scans and animal models showed phosphocholine preserves aging ovaries by activating the anti-ferroptosis enzyme AIFM2.',
      keyStatBadge: '140,259 Women • Aging Cell',
      themeTag: 'Reproductive Longevity',
      accentColor: 'rose',
      paragraphs: [
        'Ovaries age decades faster than most other organs, and earlier loss of ovarian hormone function raises long-term risks for heart disease, bone thinning, and cognitive decline. Publishing in Aging Cell, Ying Chen, Tong Wu, and colleagues combined population blood-lipid tracking across 140,259 women in the UK Biobank with spatial tissue metabolomics across aging human and mouse ovaries.',
        'At the population level, women carrying higher circulating total cholines and phosphatidylcholines (essential cell-membrane building lipids) experienced later natural menopause and a longer reproductive lifespan. Zooming directly inside ovarian tissue, high-resolution spatial mapping revealed that phosphocholine (an obligate lipid precursor needed to construct cell membranes) drops sharply inside aging human ovarian follicles and inside mouse granulosa cells (the hormone-producing helper cells surrounding each developing egg).',
        'Supplementing phosphocholine improved fertility and stress resilience in aging fruit flies while restoring hormone balance, antioxidant tone, and healthy ovarian follicle counts in aged mice. Mechanistically, phosphocholine protected ovarian cells against ferroptosis (an iron-driven form of destructive cell-membrane lipid rusting), and this defense depended directly on AIFM2 (also known as FSP1, a protective enzyme that neutralizes oxidized membrane lipids): knocking down or genetically deleting Aifm2 stripped away the benefit and accelerated ovarian damage.'
      ],
      limits:
        'The 140,259-woman UK Biobank analysis establishes observational associations between blood choline lipids and menopause timing rather than proving oral supplementation delays menopause in women. Direct ovarian follicle preservation and AIFM2 rescue were demonstrated in mice, flies, and primary granulosa cells.',
      futureImplications:
        'Connecting choline lipid status in 140,259 women directly to ovarian AIFM2 ferroptosis defense turns female reproductive aging into a measurable, metabolically targetable pathway. Supporting dietary choline adequacy and developing therapies that stabilize AIFM2 antioxidant defenses could help preserve endocrine healthspan into midlife and beyond.',
      studyUrl: 'https://doi.org/10.1111/acel.70890',
      doiLabel: 'Aging Cell • 10.1111/acel.70890',
      visualSpec: {
        defaultChartType: 'cohort_bars',
        chartTitle: 'Phosphocholine & AIFM2 Ferroptosis Defense in Ovarian Aging',
        chartSubtitle: '140,259 UK Biobank Women + Human Spatial Metabolomics + Mouse & Fly Rescue',
        sourceFigureBadge: 'SOURCE: Aging Cell (Dec 16, 2026) • DOI: 10.1111/acel.70890 • PMID: 43196263',
        curveSpec: {
          id: 'study5_phosphocholine_aifm2_curve',
          tabLabel: '🛡️ Ovarian Anti-Ferroptosis',
          title: 'Phosphocholine Preserves Ovarian Reserves via AIFM2 Defense',
          subtitle: 'Stops Iron-Driven Membrane Rusting (Ferroptosis) in Aging Follicles',
          yAxisLabel: 'Follicle Resilience',
          yAxisTicks: ['Peak Reserve', 'High Oxidation', 'Follicle Loss'],
          xAxisLabels: ['Young Ovary', 'PCho Drop', 'Lipid Rusting', 'PCho + AIFM2', 'Extended Span'],
          colorScheme: 'rose_amber',
          phaseZones: [
            { x: 52, width: 145, label: 'YOUTHFUL CHOLINE POOL', tint: 'emerald' },
            { x: 197, width: 175, label: 'PCHO DEPLETION & FERROPTOSIS', tint: 'amber' },
            { x: 372, width: 153, label: 'AIFM2 LIPID SHIELD', tint: 'cyan' }
          ],
          solidCurve: {
            label: 'Phosphocholine + Intact AIFM2 Shield',
            path: 'M 52,38 C 135,44 205,78 275,92 C 345,76 425,54 525,46',
            areaPath:
              'M 52,38 C 135,44 205,78 275,92 C 345,76 425,54 525,46 L 525,175 L 52,175 Z',
            peakHighlightPath: 'M 275,92 C 345,76 425,54 525,46'
          },
          secondaryCurve: {
            label: 'Low Phosphocholine / Aifm2 Knockout',
            path: 'M 195,78 C 285,122 395,148 525,162',
            style: 'dashed_warning'
          },
          nodes: [
            {
              x: 115,
              y: 42,
              curve: 'solid',
              badge: '👩 UK Biobank (n = 140,259)',
              valueTag: 'Later Natural Menopause',
              mechanismDetail:
                'Higher circulating cholines and phosphatidylcholines correlate with longer reproductive lifespan.'
            },
            {
              x: 275,
              y: 92,
              curve: 'solid',
              badge: '📉 Follicular PCho Drop',
              valueTag: 'Spatial Mapping Loss',
              mechanismDetail:
                'Aging human and mouse ovarian follicles lose phosphocholine and accumulate lipid peroxidation.'
            },
            {
              x: 525,
              y: 46,
              curve: 'solid',
              badge: '🛡️ AIFM2 (FSP1) Rescue',
              valueTag: 'Ferroptosis Blocked',
              mechanismDetail:
                'Phosphocholine restores mouse ovarian reserve and fly fecundity via AIFM2 antioxidant defense.'
            }
          ],
          citation: {
            study: 'Chen, Wu et al., Aging Cell (2026)',
            pmid: '43196263',
            url: 'https://doi.org/10.1111/acel.70890',
            keyMetric: '140,259 Women + AIFM2 Anti-Ferroptosis Shield Protects Ovaries'
          }
        },
        cohortBars: [
          {
            label: 'UK Biobank Choline Lipids & Later Menopause',
            deltaText: '140,259 Women Analyzed',
            percentWidth: 96,
            barColorClass: 'bg-gradient-to-r from-rose-500 to-amber-400',
            textColorClass: 'text-rose-300'
          },
          {
            label: 'Ovarian Follicle Phosphocholine Depletion w/ Age',
            deltaText: 'Human & Mouse Spatial Map',
            percentWidth: 85,
            barColorClass: 'bg-gradient-to-r from-amber-500 to-rose-400',
            textColorClass: 'text-amber-300'
          },
          {
            label: 'PCho Anti-Ferroptosis Rescue via AIFM2 (FSP1)',
            deltaText: 'Follicles & Endocrine ↑',
            percentWidth: 90,
            barColorClass: 'bg-gradient-to-r from-emerald-500 to-teal-400',
            textColorClass: 'text-emerald-300'
          }
        ],
        molecularCascade: [
          {
            stepNum: 1,
            title: 'Blood Cholines Predict Span',
            detail:
                'Across 140,259 women, higher circulating cholines link to later menopause and longer fertility.',
            accentClass: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300'
          },
          {
            stepNum: 2,
            title: 'Ovarian Phosphocholine Declines',
            detail:
                'Spatial metabolomics shows sharp phosphocholine loss inside aged human and mouse ovarian follicles.',
            accentClass: 'border-amber-500/40 bg-amber-950/20 text-amber-300'
          },
          {
            stepNum: 3,
            title: 'AIFM2 Halts Lipid Rusting',
            detail:
                'Phosphocholine engages AIFM2 (FSP1) to suppress iron-driven membrane peroxidation (ferroptosis).',
            accentClass: 'border-rose-500/40 bg-rose-950/20 text-rose-300'
          },
          {
            stepNum: 4,
            title: 'Follicle & Hormone Preservation',
            detail:
                'Restores endocrine and follicular outcomes in aged mice and boosts fecundity in aging flies.',
            accentClass: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
          }
        ],
        trialComparison: {
          title: 'Study #5 Multi-Layer Ovarian Aging Evidence (Aging Cell, Dec 16, 2026)',
          headers: ['Evidence Layer', 'Scale / Model', 'Key Finding'],
          rows: [
            {
              col1: 'UK Biobank Epidemiology',
              col2: 'n = 140,259 women',
              col3: 'Higher cholines → later menopause',
              col3ColorClass: 'text-cyan-300 font-semibold'
            },
            {
              col1: 'Human & Mouse Spatial Maps',
              col2: 'Ovarian cortical & follicle niches',
              col3: 'Phosphocholine declines sharply with age',
              col3ColorClass: 'text-amber-300 font-bold'
            },
            {
              col1: 'AIFM2 Mechanistic Rescue',
              col2: 'Mice, flies & granulosa cells',
              col3: 'Blocks ferroptosis & preserves follicles',
              col3ColorClass: 'text-emerald-300 font-bold'
            }
          ]
        }
      }
    }
  ],

  // ===========================================================================
  // PROTOCOL OF THE WEEK: Dr. Peter Attia Centenarian Decathlon Protocol
  // ===========================================================================
  protocolOfTheWeek: {
    kind: 'protocol',
    id: 'peter_attia_centenarian_decathlon_protocol',
    discoverFamilyKey: 'protocol_attia_centenarian',
    exploreDeepLink:
      '/explore?mode=discover&tab=protocols&item=peter_attia_centenarian_decathlon_protocol&type=protocol',
    name: 'Centenarian Decathlon Protocol',
    badgeText: '5.0× Survival Odds (Top Fitness) • Bridges Studies #2, #3 & #4',
    stepsAndTimeBadge: '5 Steps • Zone 2 + 3× Strength + 4×4 HIIT',
    creatorName: 'Dr. Peter Attia',
    creatorAffiliation: 'Early Medical • Author of Outlive',
    creatorAvatarUrl: '/images/discover/creator_sketch_avatar.jpg',
    heroImageUrl: '/images/discover/hero_protocol_attia_centenarian.jpg',
    hookStats: [
      {
        value: '5.0×',
        label: 'Survival Advantage',
        sublabel: 'Top 2.5% VO2 max cuts all-cause mortality 5-fold (Mandsager et al.)',
        accent: 'emerald'
      },
      {
        value: '180–240m',
        label: 'Weekly Zone 2 Flow',
        sublabel: 'Builds mitochondrial density & fat oxidation across muscle fibers',
        accent: 'cyan'
      },
      {
        value: '3×/Wk',
        label: 'Decathlon Lifting',
        sublabel: 'Preserves grip, bone density & insulin-sensitive muscle mass',
        accent: 'amber'
      }
    ],
    keyBenefits: [
      'Addresses Study #2 and Study #3 directly: Zone 2 aerobic volume and strength training upregulate mitochondrial protein assembly and fat-muscle endocrine health',
      'Protects Study #4\'s brain network synergy by making skeletal muscle a high-capacity glucose sponge that blunts hyperglycemia and lowers systemic inflammation',
      'Targets elite cardiorespiratory fitness (VO2 max, top 2.5% for age), linked to a 5.0-fold mortality reduction across 122,007 adults (PMID 30646252)',
      'Backcasts the strength, balance, grip, and stamina needed to carry groceries, climb stairs, and get off the floor independently in your 80s and 90s'
    ],
    oneLinePromise:
      'Combine 180–240 min/week Zone 2 cardio, 1×/week 4×4 VO2 max intervals, 3×/week compound strength training, 5 g creatine, and 3,000 mg EPA/DHA.',
    whyIncluded:
      'Studies #2 and #3 (Nature Aging) showed that healthy mitochondrial function protects lifespan and guards multiple organs against diet-induced senescence, while Study #4 (Advanced Science, n = 34,910) linked lower inflammation and steady blood glucose to preserved brain network synergy. Dr. Peter Attia\'s Centenarian Decathlon Protocol builds that exact mitochondrial, vascular, and glycemic reserve early so you stay physically independent in your final decade.',
    pubmedLinks: [
      {
        label: 'Mandsager et al., JAMA Network Open (PMID: 30646252)',
        pmid: '30646252',
        url: 'https://pubmed.ncbi.nlm.nih.gov/30646252/'
      },
      {
        label: 'San-Millán & Brooks, Sports Medicine (PMID: 28708630)',
        pmid: '28708630',
        url: 'https://pubmed.ncbi.nlm.nih.gov/28708630/'
      }
    ],
    levlScoreOptimal: '+6.8 LEVL',
    levlScoreBeginner: '+4.4 LEVL',
    curveKey: 'attia_centenarian_marginal_decade',
    curveSpec: {
      id: 'newsletter_protocol_attia_centenarian_curve',
      tabLabel: '🏔️ Centenarian Reserve',
      title: 'Centenarian Decathlon: Top 5% Reserve Through Age 95',
      subtitle: 'Building Mitochondrial & VO2 Max Headroom Above the ~10%/Decade Aging Slope',
      yAxisLabel: 'VO2 Max & Strength',
      yAxisTicks: ['Top 5% (50+)', 'Median (35)', '18 Cutoff'],
      xAxisLabels: ['Age 35', 'Age 45', 'Age 55', 'Age 65', 'Age 75', 'Age 85', 'Age 95'],
      colorScheme: 'cyan_emerald',
      phaseZones: [
        { x: 52, width: 155, label: 'PEAK RESERVE BUILD', tint: 'cyan' },
        { x: 207, width: 165, label: 'MITO & GLYCEMIC BUFFER', tint: 'emerald' },
        { x: 372, width: 153, label: 'MARGINAL DECADE AUTONOMY', tint: 'amber' }
      ],
      solidCurve: {
        label: 'Centenarian Reserve Track (Independent at 95)',
        path: 'M 52,48 C 95,30 135,24 175,26 C 245,32 325,54 415,78 C 465,92 500,104 525,110',
        areaPath:
          'M 52,48 C 95,30 135,24 175,26 C 245,32 325,54 415,78 C 465,92 500,104 525,110 L 525,175 L 52,175 Z',
        peakHighlightPath: 'M 95,30 C 135,24 175,26 245,32'
      },
      secondaryCurve: {
        label: '50th-Pct Average Track (Loses Cutoff ~Age 76)',
        path: 'M 52,78 C 125,86 215,100 315,118 C 365,128 435,146 525,166',
        style: 'dashed_warning'
      },
      nodes: [
        {
          x: 135,
          y: 24,
          curve: 'solid',
          badge: '🏔️ Peak Aerobic & Strength Reserve',
          valueTag: '5.0× Survival Odds',
          mechanismDetail:
            'Reaching top-2.5% VO2 max and grip strength creates decades of mitochondrial and mobility buffer.'
        },
        {
          x: 315,
          y: 54,
          curve: 'solid',
          badge: '🔋 Zone 2 + Muscle Glucose Sink',
          valueTag: '180–240 Min/Wk',
          mechanismDetail:
            'Slow-twitch mitochondrial density clears blood glucose and fatty acids before lipid stress accumulates.'
        },
        {
          x: 525,
          y: 110,
          curve: 'solid',
          badge: '🛡️ Age 95 Autonomy Preserved',
          valueTag: 'Above 18 mL/kg Floor',
          mechanismDetail:
            'Functional strength and oxygen delivery stay above the ~18 mL/kg/min independent-living threshold.'
        }
      ],
      citation: {
        study: 'Mandsager et al., JAMA Netw Open (2018) & Leong et al., Lancet (2015)',
        pmid: '30646252',
        url: 'https://pubmed.ncbi.nlm.nih.gov/30646252/',
        keyMetric: 'Elite VO2 Max Cuts Mortality 5.0× & Protects Late-Life Autonomy'
      }
    },
    onsetPhases: [
      {
        phase: 'Phase 1: Aerobic Base & Movement Mechanics',
        window: 'Weeks 1 to 4',
        detail:
          'Establish 2 to 3 Zone 2 rides or incline walks plus hip-hinge, squat, press, pull, and carry form.'
      },
      {
        phase: 'Phase 2: Mitochondrial & Insulin Sensitivity Rise',
        window: 'Weeks 5 to 12',
        detail:
          'Reach 180+ minutes of weekly Zone 2 alongside one weekly 4×4 interval day and 5 g daily creatine.'
      },
      {
        phase: 'Phase 3: Decathlon Headroom & VO2 Max Gains',
        window: 'Months 3 to 6+',
        detail:
          'VO2 max, grip strength, and Omega-3 Index (>8%) lock in long-term cardiovascular and cognitive reserve.'
      }
    ],
    vectorScores: [
      { vectorName: 'Heart Health', score: 98, effectStat: '5.0× Lower Mortality (Top VO2)', color: '#10b981' },
      { vectorName: 'Metabolic Health', score: 94, effectStat: 'Peak Mitochondrial Fat Oxidation', color: '#06b6d4' },
      { vectorName: 'Bone Density', score: 90, effectStat: 'Heavy Axial & Grip Loading', color: '#f59e0b' },
      { vectorName: 'Brain Longevity', score: 88, effectStat: 'BDNF + 3 g EPA/DHA + Creatine', color: '#a855f7' }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Log 180–240 Min of Weekly Zone 2 Cardio',
        timingAndFrequency: 'Morning • 3–4×/Week',
        optimalDoseBadge: '45–60 Min @ Conversational Pace',
        beginnerDoseBadge: '2× 30-Min Easy Bike or Incline Walk',
        optimalInstruction:
          'Complete 45 to 60 minutes on a stationary bike, rower, or incline treadmill at a pace where you can speak in full sentences but cannot sing (roughly 65–75% max heart rate, lactate <2.0 mmol/L) to multiply muscle mitochondria.',
        beginnerInstruction:
          'Start with two 30-minute brisk nasal-breathing walks or easy cycling sessions per week, adding 5 minutes per session until comfortable at 45 minutes.'
      },
      {
        stepNumber: 2,
        title: 'Train 4 Centenarian Strength Patterns',
        timingAndFrequency: 'Afternoon • 3×/Week',
        optimalDoseBadge: '45–60 Min @ RPE 8 (Hinge/Squat/Push/Carry)',
        beginnerDoseBadge: '2× 30-Min Controlled Compound Lift',
        optimalInstruction:
          'Build around hip hinges (trap-bar deadlift), squats, upper-body pushes/pulls, and loaded farmer carries with slow 3-second lowering reps. Wait at least 4 hours before any cold plunge so muscle-building signals finish.',
        beginnerInstruction:
          'Perform 2 sets of 8–10 smooth bodyweight squats, dumbbell rows, goblet carries, and push-ups twice weekly to strengthen joints and grip.'
      },
      {
        stepNumber: 3,
        title: 'Add 1 Weekly 4×4 VO2 Max Interval Session',
        timingAndFrequency: 'Morning • 1×/Week',
        optimalDoseBadge: '4 × 4 Min @ 90–95% HRmax (3m Easy)',
        beginnerDoseBadge: '4 × 2 Min Brisk Uphill Intervals',
        optimalInstruction:
          'After an 8-minute warmup, perform four 4-minute hard aerobic efforts at 90–95% max heart rate separated by 3 minutes of easy spinning or jogging to expand left-ventricular heart stroke volume.',
        beginnerInstruction:
          'Start with four 2-minute brisk uphill efforts (hard breathing, not all-out sprinting) separated by 3 minutes of flat walking.'
      },
      {
        stepNumber: 4,
        title: 'Anchor Daily 5 g Creatine & 3,000 mg Omega-3',
        timingAndFrequency: 'Morning & Meal • Daily',
        optimalDoseBadge: '5 g Creatine + 2 g EPA / 1 g DHA',
        beginnerDoseBadge: '3–5 g Creatine + 2 g EPA/DHA',
        optimalInstruction:
          'Take 5 g creatine monohydrate daily to buffer brain and muscle ATP energy, plus 2,000 mg EPA and 1,000 mg DHA with a fat-containing meal to push your red blood cell Omega-3 Index above 8%.',
        beginnerInstruction:
          'Pair 3 to 5 g creatine in morning water with a daily purified fish oil capsule at your largest meal.'
      }
    ],
    beginnerScalingNote:
      'Start with two 30-minute Zone 2 sessions and two full-body strength workouts per week for Month 1 before layering in the weekly 4×4 VO2 max interval day.',
    cautions:
      'Get medical clearance before maximal 90–95% heart-rate intervals if you have chest pain, uncontrolled hypertension, recent cardiac events, or orthopedic joint injuries. Consult a clinician before high-dose omega-3s if on anticoagulants.',
    disclaimer: 'Educational content only, not medical advice.'
  },

  // ===========================================================================
  // MODALITY OF THE WEEK: Post-Meal Glucose Walk (10–15 Min)
  // ===========================================================================
  modalityOfTheWeek: {
    kind: 'modality',
    id: 'post_meal_glucose_walk',
    discoverFamilyKey: 'postprandial_glucose_walk',
    exploreDeepLink: '/explore?mode=discover&tab=modalities&item=post_meal_glucose_walk&type=modality',
    name: 'Post-Meal Glucose Walk (10–15 Min)',
    badgeText: '-30% Blood Sugar Spike • Bridges Studies #3 & #4',
    stepsAndTimeBadge: '4 Steps • 10–15 Min Post-Meal',
    creatorName: 'Dr. Andrew Reynolds & Dr. Aidan Buffey',
    creatorAffiliation: 'University of Otago / University of Limerick',
    creatorAvatarUrl: '/images/discover/creator_sketch_avatar.jpg',
    heroImageUrl: '/images/discover/hero_postprandial_glucose_walk.jpg',
    hookStats: [
      {
        value: '-30%',
        label: 'Glucose Spike Drop',
        sublabel: '10-min walks after meals cut blood sugar surges vs. sitting',
        accent: 'emerald'
      },
      {
        value: '0 Extra',
        label: 'Insulin Required',
        sublabel: 'Muscle contraction opens GLUT4 sugar doors via AMPK',
        accent: 'cyan'
      },
      {
        value: '10–15m',
        label: 'Time Investment',
        sublabel: 'Start within 30 minutes of finishing lunch or dinner',
        accent: 'amber'
      }
    ],
    keyBenefits: [
      'Directly counters Study #4 (34,910 UK Biobank scans), where elevated blood sugar and diabetes disrupted higher-order brain thinking synergy',
      'Activates AMPK inside leg muscles to move GLUT4 glucose transporters to the cell surface without forcing extra pancreatic insulin surges',
      'Supports Study #3\'s multi-organ protection by clearing post-meal glucose and lipid overload before inflammatory endothelial stress takes hold',
      'Requires zero equipment and outperforms a single 30-minute walk taken earlier in the day for evening blood sugar stability (PMID 27747394)'
    ],
    oneLinePromise:
      'Walk gently for 10 to 15 minutes within 30 minutes of finishing lunch or dinner so working leg muscles clear blood sugar without extra insulin.',
    whyIncluded:
      'Study #4 (Advanced Science, Dec 20, n = 34,910) showed that high blood sugar and diabetes disrupt higher-order coordination across human brain networks, while Study #3 (Nature Aging, Dec 17) tied chronic metabolic overload to multi-organ mitochondrial loss. Dr. Andrew Reynolds\' randomized trial (Diabetologia 2016) and Dr. Aidan Buffey\'s meta-analysis (Sports Medicine 2022) proved 10 to 15 minutes of relaxed walking right after meals cuts post-meal blood sugar spikes far better than sitting.',
    pubmedLinks: [
      {
        label: 'Reynolds et al., Diabetologia (PMID: 27747394)',
        pmid: '27747394',
        url: 'https://pubmed.ncbi.nlm.nih.gov/27747394/'
      },
      {
        label: 'Buffey et al., Sports Medicine (PMID: 35268055)',
        pmid: '35268055',
        url: 'https://pubmed.ncbi.nlm.nih.gov/35268055/'
      }
    ],
    levlScoreOptimal: '+4.6 LEVL',
    levlScoreBeginner: '+3.2 LEVL',
    curveKey: 'postprandial_glucose_walk',
    curveSpec: {
      id: 'newsletter_modality_postmeal_walk_curve',
      tabLabel: '🚶 Post-Meal Glucose Buffer',
      title: 'Post-Meal Blood Sugar (0–120 Min): Sitting vs. 10–15 Min Walk',
      subtitle: 'Leg Muscle Contraction Activates AMPK → Opens Insulin-Free GLUT4 Sugar Uptake',
      yAxisLabel: 'Blood Glucose',
      yAxisTicks: ['155 mg/dL', '110 mg/dL', '80 mg/dL'],
      xAxisLabels: ['Meal (0m)', '+15m Walk', '+30m', '+45m Peak', '+60m', '+90m', '+120m'],
      colorScheme: 'emerald_teal',
      phaseZones: [
        { x: 52, width: 115, label: 'MEAL ABSORPTION', tint: 'slate' },
        { x: 167, width: 165, label: 'GLUT4 SUGAR BUFFER', tint: 'emerald' },
        { x: 332, width: 193, label: 'STEADY RECOVERY', tint: 'cyan' }
      ],
      solidCurve: {
        label: '10–15m Post-Meal Walk (<110 mg/dL Steady)',
        path: 'M 52,135 C 85,130 115,108 155,92 C 195,78 245,84 305,106 C 365,125 445,132 525,135',
        areaPath:
          'M 52,135 C 85,130 115,108 155,92 C 195,78 245,84 305,106 C 365,125 445,132 525,135 L 525,175 L 52,175 Z',
        peakHighlightPath: 'M 115,108 C 155,92 195,78 245,84'
      },
      secondaryCurve: {
        label: 'Sedentary Sitting (>150 mg/dL Spike)',
        path: 'M 52,135 C 85,115 135,28 185,24 C 235,20 295,125 375,164 C 425,172 475,150 525,138',
        style: 'dashed_warning'
      },
      nodes: [
        {
          x: 115,
          y: 108,
          curve: 'solid',
          badge: '🚶 Start Within 30 Min',
          valueTag: 'GLUT4 Doors Open',
          mechanismDetail:
            'Gentle calf and thigh muscle contractions pull glucose directly out of blood via AMPK.'
        },
        {
          x: 195,
          y: 78,
          curve: 'solid',
          badge: '📉 Peak Spike Blunted',
          valueTag: '-30% Glucose Peak',
          mechanismDetail:
            'Flattens the 45-minute blood sugar surge that otherwise stresses artery linings and brain networks.'
        },
        {
          x: 375,
          y: 125,
          curve: 'solid',
          badge: '⚡ Zero Afternoon Crash',
          valueTag: 'Prevents Reactive Dip',
          mechanismDetail:
            'Avoiding an insulin overshoot prevents the 90-minute blood sugar crash and mid-afternoon fatigue.'
        }
      ],
      citation: {
        study: 'Reynolds et al., Diabetologia (2016) & Buffey et al., Sports Med (2022)',
        pmid: '27747394',
        url: 'https://pubmed.ncbi.nlm.nih.gov/27747394/',
        keyMetric: '10–15 Min Post-Meal Walking Blunts Glucose Spikes Without Extra Insulin'
      }
    },
    onsetPhases: [
      {
        phase: 'Phase 1: Immediate Glycemic Blunting',
        window: 'Day 1 (First Walk)',
        detail:
          'Walking right after your highest-carb meal flattens the post-meal glucose spike on your very first session.'
      },
      {
        phase: 'Phase 2: Steadier Energy & Fewer Cravings',
        window: 'Weeks 1 to 3',
        detail:
          'Smaller insulin swings curb afternoon brain fog and late-evening sweet cravings.'
      },
      {
        phase: 'Phase 3: Lower HbA1c & Vascular Relief',
        window: 'Months 1 to 3+',
        detail:
          'Cumulative daily post-meal glucose control protects glycocalyx vessel linings and brain synergy.'
      }
    ],
    vectorScores: [
      { vectorName: 'Metabolic Health', score: 94, effectStat: '-30% Post-Meal Glucose Spike', color: '#10b981' },
      { vectorName: 'Brain Longevity', score: 84, effectStat: 'Protects Glycemic Brain Synergy', color: '#06b6d4' },
      { vectorName: 'Heart Health', score: 82, effectStat: 'Shields Arterial Endothelium', color: '#38bdf8' },
      { vectorName: 'Chronic Inflammation', score: 78, effectStat: 'Reduces Glycemic Oxidative Stress', color: '#f59e0b' }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Stand Up Within 15–30 Minutes of Eating',
        timingAndFrequency: 'Post-Lunch & Post-Dinner • Daily',
        optimalDoseBadge: 'Start ≤30 Min Post-Meal',
        beginnerDoseBadge: 'After Largest Meal First',
        optimalInstruction:
          'Instead of sinking into the couch or back into a desk chair right after eating, lace up and step outside within 15 to 30 minutes so active muscles intercept incoming meal glucose.',
        beginnerInstruction:
          'Start with just one daily walk after your largest or highest-carbohydrate meal (usually dinner) before expanding to lunch.'
      },
      {
        stepNumber: 2,
        title: 'Walk at an Easy Conversational Pace',
        timingAndFrequency: '10–15 Min • Zone 1 Pace',
        optimalDoseBadge: '10–15 Min @ Zone 1 Nasal Pace',
        beginnerDoseBadge: '5–10 Min Flat Stroll',
        optimalInstruction:
          'Keep effort light and conversational (Zone 1 nasal breathing). Strenuous sprinting slows digestion, whereas easy walking activates muscle GLUT4 glucose uptake while keeping gut blood flow smooth.',
        beginnerInstruction:
          'Even a relaxed 5-to-10-minute stroll around the block or indoor pacing measurably lowers your glucose curve.'
      },
      {
        stepNumber: 3,
        title: 'Add Seated Calf Raises on Desk or Travel Days',
        timingAndFrequency: 'Rainy / Office Days • 10 Min',
        optimalDoseBadge: 'Soleus Pushups / Light Pace',
        beginnerDoseBadge: '2–5 Min Light Standing Breaks',
        optimalInstruction:
          'When stuck on flights or back-to-back calls, perform slow seated heel raises (soleus contractions) or pace indoors for 10 minutes to keep leg-muscle glucose clearance switched on.',
        beginnerInstruction:
          'Use two 3-minute standing and hallway-walking breaks during the first hour after lunch.'
      },
      {
        stepNumber: 4,
        title: 'Verify Your Response via CGM or Energy Check',
        timingAndFrequency: 'Optional 2-Week Check • Weekly',
        optimalDoseBadge: 'Target Peak <110–120 mg/dL',
        beginnerDoseBadge: 'Track Afternoon Focus Score',
        optimalInstruction:
          'If wearing a continuous glucose monitor (CGM), compare a sedentary dinner against a 15-minute post-dinner walk to calibrate your personal timing window.',
        beginnerInstruction:
          'Notice how much steadier your focus and energy feel 90 minutes after lunch when you replace sitting with a 10-minute walk.'
      }
    ],
    beginnerScalingNote:
      'Begin with a single 5-to-10-minute easy stroll after dinner this week; once automatic, add a 10-minute walk after lunch.',
    cautions:
      'If you take rapid-acting mealtime insulin or sulfonylureas, monitor blood glucose closely when introducing post-meal walks to avoid exercise-amplified hypoglycemia.',
    disclaimer: 'Educational content only, not medical advice.'
  },

  closingParagraph:
    'From watching senescent cells light up on human [18F]FPyGal PET scans in Cell and seeing fat-tissue DsbA-L raise centenarian-linked Serpina3m to extend mouse lifespan in Nature Aging, to mapping 14-organ diet aging, tracking 34,910 UK Biobank brains in Advanced Science, and uncovering AIFM2 ovarian lipid defense across 140,259 women in Aging Cell, biological aging is becoming directly observable and measurable inside living human and mammalian tissue. By pairing Dr. Peter Attia\'s Centenarian Decathlon Protocol with simple 10-to-15-minute Post-Meal Glucose Walks every day, you can build mitochondrial reserve, flatten post-meal glycemic spikes, and protect brain network coordination today while targeted senolytics and lipid therapies advance toward the clinic.',
  aboutLevlParagraph:
    'LEVL is the precision longevity operating system built to help you measure, schedule, and optimize the daily protocols that slow your pace of aging. Explore interactive biological telemetry curves, personalize your daily modality stack across all eight vectors of longevity, and track your real-time LEVL Pace of Aging Score at levlhealth.com.'
}

export const OUTPACE_AGING_ISSUES: OutpaceAgingIssue[] = [
  OUTPACE_AGING_ISSUE_07,
  OUTPACE_AGING_ISSUE_06,
  OUTPACE_AGING_ISSUE_05,
  OUTPACE_AGING_ISSUE_04,
  OUTPACE_AGING_ISSUE_03,
  OUTPACE_AGING_ISSUE_02,
  OUTPACE_AGING_ISSUE_01
]

/**
 * Resolves a newsletter issue by shortSlug (`edition-2`, `edition-1`), full slug,
 * numeric ID (`2`, `02`, `1`, `01`), or common variants (`issue-2`, `week-2`, `latest`).
 */
export function getOutpaceAgingIssueBySlug(rawSlug?: string | null): OutpaceAgingIssue | null {
  if (!rawSlug) return OUTPACE_AGING_ISSUES[0]
  const clean = decodeURIComponent(rawSlug).trim().toLowerCase()
  if (clean === 'latest') return OUTPACE_AGING_ISSUES[0]

  for (const issue of OUTPACE_AGING_ISSUES) {
    const num = issue.issueNumber
    const padded = String(num).padStart(2, '0')
    const validAliases = [
      issue.shortSlug.toLowerCase(),
      issue.slug.toLowerCase(),
      `edition-${num}`,
      `edition-${padded}`,
      `issue-${num}`,
      `issue-${padded}`,
      `week-${num}`,
      `week-${padded}`,
      `${num}`,
      `${padded}`
    ]
    if (validAliases.includes(clean) || issue.slug.toLowerCase().includes(clean)) {
      return issue
    }
  }

  return null
}

/**
 * Generates clean HTML & plain-text newsletter copy for 1-click pasting or uploading into Beehiiv.
 * Safe to call from both Server Route Handlers and Client Components.
 */
export function buildBeehiivRichHtmlAndText(issue: OutpaceAgingIssue) {
  const canonicalIssueUrl = `https://levlhealth.com/newsletter/${issue.shortSlug}`
  const levSnap = issue.levSnapshot || {
    optimalDate: 'October 2036',
    optimalShiftText: '26 days closer this week',
    activeDate: 'February 2042',
    activeShiftText: '16 days closer this week',
    poaOptimal: '0.67',
    poaActive: '0.84',
    poaShiftText: '-0.0035 yr/yr this week'
  }
  const htmlParts: string[] = []
  const textParts: string[] = []

  htmlParts.push(`<h1>${issue.title}</h1>`)
  htmlParts.push(
    `<p><strong>${issue.dateLabel} | Edition #${issue.issueNumber}</strong> • <a href="${canonicalIssueUrl}">Read Interactive Web Edition on LEVL →</a></p>`
  )
  htmlParts.push(`<p>${issue.levStateOfPlayParagraph}</p>`)
  htmlParts.push(
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin: 16px 0; border-collapse: separate; border-spacing: 8px;">
      <tr>
        <td width="33%" valign="top" style="padding: 12px 14px; border: 1px solid #10b981; border-radius: 12px; background-color: #0b1322; color: #f8fafc;">
          <div style="font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; color: #34d399;">Estimated LEV Date • Optimal (Top 1%)</div>
          <div style="font-size: 20px; font-weight: 900; margin-top: 6px; color: #ffffff;">${levSnap.optimalDate}</div>
          <div style="font-size: 11px; font-weight: 600; margin-top: 2px; color: #6ee7b7;">${levSnap.optimalShiftText}</div>
        </td>
        <td width="33%" valign="top" style="padding: 12px 14px; border: 1px solid #06b6d4; border-radius: 12px; background-color: #0b1322; color: #f8fafc;">
          <div style="font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; color: #22d3ee;">Estimated LEV Date • Active (Top 20%)</div>
          <div style="font-size: 20px; font-weight: 900; margin-top: 6px; color: #ffffff;">${levSnap.activeDate}</div>
          <div style="font-size: 11px; font-weight: 600; margin-top: 2px; color: #67e8f9;">${levSnap.activeShiftText}</div>
        </td>
        <td width="33%" valign="top" style="padding: 12px 14px; border: 1px solid #a855f7; border-radius: 12px; background-color: #0b1322; color: #f8fafc;">
          <div style="font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; color: #c084fc;">Current Pace of Aging (bio-yrs/yr)</div>
          <div style="font-size: 20px; font-weight: 900; margin-top: 6px; color: #ffffff;">${levSnap.poaOptimal} <span style="font-size: 12px; font-weight: 600; color: #94a3b8;">Optimal vs ${levSnap.poaActive} Active</span></div>
          <div style="font-size: 11px; font-weight: 600; margin-top: 2px; color: #d8b4fe;">${levSnap.poaShiftText}</div>
        </td>
      </tr>
    </table>`
  )
  htmlParts.push(`<p>${issue.introSummaryParagraph}</p>`)
  htmlParts.push(`<hr />`)

  textParts.push(`${issue.title}`)
  textParts.push(
    `${issue.dateLabel} | Edition #${issue.issueNumber} • Interactive Web Edition: ${canonicalIssueUrl}\n`
  )
  textParts.push(`${issue.levStateOfPlayParagraph}\n`)
  textParts.push(
    `• Estimated LEV Date • Optimal (Top 1%): ${levSnap.optimalDate} (${levSnap.optimalShiftText})\n• Estimated LEV Date • Active (Top 20%): ${levSnap.activeDate} (${levSnap.activeShiftText})\n• Current Pace of Aging: ${levSnap.poaOptimal} Optimal vs ${levSnap.poaActive} Active bio-yrs/yr (${levSnap.poaShiftText})\n`
  )
  textParts.push(`${issue.introSummaryParagraph}\n`)
  textParts.push(`------------------------------------------------------------\n`)

  for (const s of issue.studies) {
    htmlParts.push(`<h2>${s.number}. ${s.headline}</h2>`)
    textParts.push(`${s.number}. ${s.headline}\n`)

    for (const p of s.paragraphs) {
      htmlParts.push(`<p>${p}</p>`)
      textParts.push(`${p}\n`)
    }

    const studyCardPngUrl = `https://levlhealth.com/app/api/newsletter/card-png?slug=${encodeURIComponent(issue.shortSlug)}&type=study&num=${s.number}`
    htmlParts.push(
      `<p><a href="${canonicalIssueUrl}#${s.id}"><img src="${studyCardPngUrl}" alt="${s.headline.replace(/"/g, '&quot;')}" style="max-width:100%;height:auto;border-radius:12px;" /></a></p>`
    )
    textParts.push(
      `Interactive study chart: ${canonicalIssueUrl}#${s.id}\n`
    )

    htmlParts.push(`<p><strong>Limits:</strong> ${s.limits}</p>`)
    textParts.push(`Limits: ${s.limits}\n`)

    htmlParts.push(`<p><strong>Future Implications:</strong> ${s.futureImplications}</p>`)
    textParts.push(`Future Implications: ${s.futureImplications}\n`)

    htmlParts.push(`<p>Study link: <a href="${s.studyUrl}">${s.studyUrl}</a></p><hr />`)
    textParts.push(`Study link: ${s.studyUrl}\n------------------------------------------------------------\n`)
  }

  for (const item of [issue.protocolOfTheWeek, issue.modalityOfTheWeek]) {
    const headingPrefix =
      item.kind === 'protocol' ? 'Protocol of the Week' : 'Modality of the Week'
    htmlParts.push(`<h2>${headingPrefix}: ${item.name}</h2>`)
    htmlParts.push(`<p><strong>One-line promise:</strong> ${item.oneLinePromise}</p>`)
    htmlParts.push(
      `<p><strong>Why it is included this week:</strong> ${item.whyIncluded}<br />Source links: ${item.pubmedLinks
        .map(l => `<a href="${l.url}">${l.url}</a>`)
        .join(' and ')}</p>`
    )
    htmlParts.push(`<p><strong>Numbered Steps:</strong></p><ol>`)

    textParts.push(`${headingPrefix}: ${item.name}\n`)
    textParts.push(`One-line promise: ${item.oneLinePromise}\n`)
    textParts.push(
      `Why it is included this week: ${item.whyIncluded}\nSource links: ${item.pubmedLinks
        .map(l => l.url)
        .join(' and ')}\n`
    )
    textParts.push(`Numbered Steps:`)

    for (const step of item.steps) {
      htmlParts.push(
        `<li><strong>${step.title} (${step.timingAndFrequency}):</strong> ${step.optimalInstruction}</li>`
      )
      textParts.push(
        `${step.stepNumber}. ${step.title} (${step.timingAndFrequency}): ${step.optimalInstruction}`
      )
    }
    htmlParts.push(`</ol>`)
    textParts.push(``)

    htmlParts.push(`<p><strong>Beginner Scaling Note:</strong> ${item.beginnerScalingNote}</p>`)
    htmlParts.push(`<p><strong>Cautions:</strong> ${item.cautions}</p>`)
    const itemCardPngUrl = `https://levlhealth.com/app/api/newsletter/card-png?slug=${encodeURIComponent(issue.shortSlug)}&type=${item.kind}`
    htmlParts.push(
      `<p><a href="https://levlhealth.com/app${item.exploreDeepLink}"><img src="${itemCardPngUrl}" alt="${item.name.replace(/"/g, '&quot;')}" style="max-width:100%;height:auto;border-radius:12px;" /></a></p>`
    )
    htmlParts.push(
      `<p><a href="https://levlhealth.com/app${item.exploreDeepLink}"><strong>Try ${item.name} interactively in the LEVL app →</strong></a></p>`
    )
    htmlParts.push(`<p><em>${item.disclaimer}</em></p><hr />`)

    textParts.push(`Beginner Scaling Note: ${item.beginnerScalingNote}\n`)
    textParts.push(`Cautions: ${item.cautions}\n`)
    textParts.push(
      `Try ${item.name} interactively in the LEVL app: https://levlhealth.com/app${item.exploreDeepLink}\n`
    )
    textParts.push(`${item.disclaimer}\n------------------------------------------------------------\n`)
  }

  htmlParts.push(`<h2>Closing</h2>`)
  htmlParts.push(`<p>${issue.closingParagraph}</p>`)
  htmlParts.push(
    `<p><strong>About LEVL:</strong> ${issue.aboutLevlParagraph.replace(
      'levlhealth.com',
      '<a href="https://levlhealth.com">levlhealth.com</a>'
    )}</p>`
  )

  textParts.push(`Closing\n${issue.closingParagraph}\n`)
  textParts.push(`About LEVL: ${issue.aboutLevlParagraph}\n`)

  return {
    html: htmlParts.join('\n'),
    text: textParts.join('\n')
  }
}

