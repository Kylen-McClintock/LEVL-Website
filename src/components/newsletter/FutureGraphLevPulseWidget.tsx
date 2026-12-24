'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
    Activity,
    ChevronDown,
    ChevronUp,
    Compass,
    ExternalLink,
    Gauge,
    Sparkles,
    Zap,
} from 'lucide-react';
import type { OutpaceAgingIssue } from '@/lib/data/outpaceAgingIssues';

const FUTUREGRAPH_WEEKLY_PULSE_API = 'https://www.agifutures.org/futuregraph/api/v1/lev/weekly-pulse';
const FUTUREGRAPH_LEV_URL = 'https://www.agifutures.org/futuregraph/lev';
const LEVL_TRAJECTORY_URL = 'https://www.levlhealth.com/LEVTrajectory/';

interface CohortMetricsSnapshot {
    intrinsicPaceOfAging: number;
    biotechRejuvenationOffset: number;
    netEffectivePaceOfAging: number;
    bioMonthsPerYear: number;
    daysGainedPerYear: number;
    levInterceptYear: number;
    levInterceptFormatted: string;
    yearsToLev: number;
    biologicalAgeAtLev: number;
    poaP25?: number;
    poaP75?: number;
}

interface KpiMetricItem {
    id: string;
    name: string;
    shortLabel: string;
    displayValue: string;
    trendMagnitude: string;
    annualVelocityPct: number;
    indexWeight: number;
    weightedContribution: number;
}

interface QuantileDateCone {
    p10Formatted: string;
    p25Formatted: string;
    p50Formatted: string;
    p75Formatted: string;
    p90Formatted: string;
}

interface LiveFutureGraphData {
    aggregate99thFormatted: string;
    aggregate80thFormatted: string;
    marketAggregate99thYear: number;
    expertAggregate99thYear: number;
    trajectoryIntercept99thYear: number;
    cone99th: QuantileDateCone;
    cone80th: QuantileDateCone;
    cohorts: {
        p99: CohortMetricsSnapshot;
        p80: CohortMetricsSnapshot;
    };
    kpiVelocityEngine: {
        weightedAvgVelocityPct: number;
        normalizedAccelerationVector: number;
        totalWeightedVelocity: number;
        totalWeight: number;
        metrics: KpiMetricItem[];
    };
    latestPulse: {
        weekOf: string;
        issueLabel: string;
        newsletterTitle: string;
        newsletterUrl: string;
        predictionMarketsSummary: string;
        expertConsensusSummary: string;
        breakthroughsSummary: string;
        netWeeklyDelta: {
            days99thLevShift: number;
            days80thLevShift: number;
            poa99thShift: number;
            poa80thShift: number;
        };
    };
}

const FALLBACK_BASELINE: LiveFutureGraphData = {
    aggregate99thFormatted: 'February 2036',
    aggregate80thFormatted: 'September 2041',
    marketAggregate99thYear: 2037.57,
    expertAggregate99thYear: 2035.81,
    trajectoryIntercept99thYear: 2035.75,
    cone99th: {
        p10Formatted: 'Oct 2029',
        p25Formatted: 'Sep 2032',
        p50Formatted: 'Feb 2036',
        p75Formatted: 'Apr 2040',
        p90Formatted: 'Sep 2044',
    },
    cone80th: {
        p10Formatted: 'Dec 2034',
        p25Formatted: 'Dec 2037',
        p50Formatted: 'Sep 2041',
        p75Formatted: 'Jun 2046',
        p90Formatted: 'May 2051',
    },
    cohorts: {
        p99: {
            intrinsicPaceOfAging: 0.64,
            biotechRejuvenationOffset: 0.137,
            netEffectivePaceOfAging: 0.503,
            bioMonthsPerYear: 7.7,
            daysGainedPerYear: 132,
            levInterceptYear: 2036.1,
            levInterceptFormatted: 'February 2036',
            yearsToLev: 9.1,
            biologicalAgeAtLev: 32.4,
            poaP25: 0.595,
            poaP75: 0.69,
        },
        p80: {
            intrinsicPaceOfAging: 0.825,
            biotechRejuvenationOffset: 0.045,
            netEffectivePaceOfAging: 0.779,
            bioMonthsPerYear: 9.9,
            daysGainedPerYear: 64,
            levInterceptYear: 2041.75,
            levInterceptFormatted: 'September 2041',
            yearsToLev: 14.8,
            biologicalAgeAtLev: 36,
            poaP25: 0.778,
            poaP75: 0.878,
        },
    },
    kpiVelocityEngine: {
        weightedAvgVelocityPct: 28.87,
        normalizedAccelerationVector: 0.14,
        totalWeightedVelocity: 304.57,
        totalWeight: 10.55,
        metrics: [
            {
                id: 'kpi-cellular-reprogramming',
                name: 'In Vivo Partial Cellular Reprogramming',
                shortLabel: 'Epigenetic Reset (OSK)',
                displayValue: 'OSK + Whole-Body RAS/PI3K Reset',
                trendMagnitude: 'Chromatin remodeling + RAS/PI3K/AKT inhibition drives full tissue rejuvenation (Cell)',
                annualVelocityPct: 36.8,
                indexWeight: 1.0,
                weightedContribution: 36.8,
            },
            {
                id: 'kpi-lev-readiness',
                name: 'LEV Readiness Index (Composite Bridge)',
                shortLabel: 'LEV Velocity Bridge',
                displayValue: '30.0 / 100',
                trendMagnitude: '+0.6 pts WoW (+6.0 pts Nov-Dec Pulse)',
                annualVelocityPct: 32.4,
                indexWeight: 1.0,
                weightedContribution: 32.4,
            },
            {
                id: 'kpi-epigenetic-clock-validation',
                name: 'Epigenetic Clock Surrogate Validation (TranslAGE)',
                shortLabel: 'Biomarker Clock Trials',
                displayValue: '51 RCTs + 1,057 Brains + 29K NMR',
                trendMagnitude: 'Brain DNAm mediates 27.9% AD pathology + 29,390-person blood NMR clock',
                annualVelocityPct: 40.8,
                indexWeight: 0.9,
                weightedContribution: 36.72,
            },
            {
                id: 'kpi-cancer-5yr-survival',
                name: '5-Year All-Cancer Composite Survival Rate',
                shortLabel: 'All-Cancer 5-Yr Survival',
                displayValue: '69.8%',
                trendMagnitude: '+1.2% YoY (ctDNA biopsy + mRNA vaccines)',
                annualVelocityPct: 1.2,
                indexWeight: 0.9,
                weightedContribution: 1.08,
            },
            {
                id: 'kpi-senolytics-clinical',
                name: 'Senolytics & Immune Senescence Clearance',
                shortLabel: 'Senolytic Therapeutics',
                displayValue: 'Phase 1/2 [18F]FPyGal PET + D+Q',
                trendMagnitude: 'First-in-class senescence PET tracer tracks aged cells in humans (Cell)',
                annualVelocityPct: 32.5,
                indexWeight: 0.85,
                weightedContribution: 27.63,
            },
            {
                id: 'kpi-omics-genome-cost',
                name: 'Multi-Omics & Whole-Genome Sequencing Efficiency',
                shortLabel: 'Omics Cost Velocity',
                displayValue: '$100 WGS • $240 Multi-Omic',
                trendMagnitude: '68% annualized cost-throughput improvement',
                annualVelocityPct: 68.0,
                indexWeight: 0.8,
                weightedContribution: 54.4,
            },
            {
                id: 'kpi-neuro-glial-rejuvenation',
                name: 'Glial Autophagy & Microglial Lipid Remodeling',
                shortLabel: 'Neuro-Glial Clearance',
                displayValue: '34.9K Brain Synergy + STING Reset',
                trendMagnitude: '34,910-brain UK Biobank study links inflammation & blood sugar to brain aging',
                annualVelocityPct: 30.5,
                indexWeight: 0.8,
                weightedContribution: 24.4,
            },
            {
                id: 'kpi-nad-salvage-proteostasis',
                name: 'Proteostasis & NAD+ Salvage Enzyme Preservation',
                shortLabel: 'NAMPT / AEP Blockade',
                displayValue: 'DsbA-L/Serpina3m + LARS2 Rescue',
                trendMagnitude: 'Fat-tissue DsbA-L extends mouse lifespan via Serpina3m (Nature Aging)',
                annualVelocityPct: 26.2,
                indexWeight: 0.8,
                weightedContribution: 20.96,
            },
            {
                id: 'kpi-gene-therapies',
                name: 'FDA & EMA Approved Gene & RNA Therapies',
                shortLabel: 'Approved Gene Therapies',
                displayValue: '28 Approved + TALhesin & AAV-Macf1',
                trendMagnitude: 'TALhesin 74.1% egg cohesion + AAV-DSS-Macf1 TERT bone rescue',
                annualVelocityPct: 33.0,
                indexWeight: 0.75,
                weightedContribution: 24.75,
            },
            {
                id: 'kpi-organ-tissue-engineering',
                name: 'Xenotransplantation & Bioengineered Organ Replacement',
                shortLabel: 'Organ Replacement',
                displayValue: 'FDA Phase 1/2 Pig Kidney Trials',
                trendMagnitude: 'Multi-month 69-gene-edited porcine graft survival',
                annualVelocityPct: 21.0,
                indexWeight: 0.7,
                weightedContribution: 14.7,
            },
            {
                id: 'kpi-longevity-clinical-trials',
                name: 'Active Gerotherapeutic & Healthspan Clinical Trials',
                shortLabel: 'Longevity Clinical Trials',
                displayValue: '208 Active Trials',
                trendMagnitude: '+22.4% YoY + human [18F]FPyGal senescence PET imaging',
                annualVelocityPct: 22.4,
                indexWeight: 0.65,
                weightedContribution: 14.56,
            },
            {
                id: 'kpi-cell-therapies',
                name: 'Approved Stem, NK & Engineered Cell Therapies',
                shortLabel: 'Approved Cell Therapies',
                displayValue: '74 Approved Globally',
                trendMagnitude: '+20% YoY regenerative & CAR-T clearances',
                annualVelocityPct: 20.0,
                indexWeight: 0.65,
                weightedContribution: 13.0,
            },
            {
                id: 'kpi-cancer-early-stage-panel',
                name: 'Major Solid Tumor Survival Index (Lung, Breast, Colorectal)',
                shortLabel: 'Solid Tumor Survival',
                displayValue: '74.2% Composite (Lung 28.4%)',
                trendMagnitude: '+2.1% YoY (targeted ADCs & early screening)',
                annualVelocityPct: 2.1,
                indexWeight: 0.5,
                weightedContribution: 1.05,
            },
            {
                id: 'kpi-cryonics-biostasis',
                name: 'Biostasis & Reversible Cryopreservation Readiness',
                shortLabel: 'Biostasis & Cryonics',
                displayValue: '5,420 Members • ~610 Patients',
                trendMagnitude: '+8.5% YoY vitrification & nanowarming R&D',
                annualVelocityPct: 8.5,
                indexWeight: 0.25,
                weightedContribution: 2.125,
            },
        ],
    },
    latestPulse: {
        weekOf: '2026-12-24',
        issueLabel: 'Outpace Aging • Edition #7 (Dec 24, 2026)',
        newsletterTitle:
            'Live Human Senescence PET Scans, Fat-to-Brain Mitochondrial Longevity Signals, and 34,910-Brain Aging Maps',
        newsletterUrl: 'https://www.levlhealth.com/newsletter/edition-7',
        predictionMarketsSummary:
            'Metaculus #6592 (152 forecasters, 679 forecasts) held steady near mid-2053 while Manifold LEV markets priced 33.8% by 2036, 47.8% for a living human, 10.6% before 2030, and 30.0% for 12-month mouse rejuvenation; five peer-reviewed breakthroughs pulled our Optimal Protocol LEV estimate 18 days closer within February 2036 (and 12 days closer into September 2041 for Active Health adopters).',
        expertConsensusSummary:
            'Longevity science this week bridged live whole-body imaging of aged senescent cells in human clinical trials, a newly discovered fat-to-brain mitochondrial longevity hormone (Serpina3m), 14-organ diet-aging maps, 34,910 human brain scans linking blood sugar to lost cognitive synergy, and lipid-rusting defense for ovarian healthspan.',
        breakthroughsSummary:
            'Five peer-reviewed studies advanced live senescence tracking, mitochondrial signaling, and organ-wide human healthspan: Cell unveiled [18F]FPyGal, a first-in-class PET imaging tracer that lights up senescent (worn-out, non-dividing) cells via SA-beta-Gal enzyme activity in Phase I/II cancer patients; Nature Aging showed boosting mitochondrial helper protein DsbA-L in fat tissue releases the longevity hormone Serpina3m (whose human counterpart SERPINA3 is enriched in centenarians), extending female mouse median lifespan from 787 to 888 days and male median lifespan from 762 to 848 days; Nature Aging mapped 14 organs under a long-term high-fat diet, revealing synchronized aging driven by inflammatory IgG antibody buildup and loss of mitochondrial builder LARS2; Advanced Science tracked 34,910 UK Biobank brain fMRI scans, linking systemic inflammation to lost sensory backup and high blood sugar to weaker cross-region thinking synergy; and Aging Cell analyzed 140,259 UK Biobank women, showing higher choline lipids predict later menopause while phosphocholine protects ovarian follicles through AIFM2 anti-ferroptosis.',
        netWeeklyDelta: {
            days99thLevShift: -18,
            days80thLevShift: -12,
            poa99thShift: -0.0022,
            poa80thShift: -0.0016,
        },
    },
};

export function buildWeeklyPulsePayloadFromIssue(issue: OutpaceAgingIssue) {
    const isoDate = issue.isoDate || '2026-11-26';
    return {
        id: `pulse-2026-outpace-0${issue.issueNumber}`,
        weekOf: isoDate,
        issueLabel: `Outpace Aging • Edition #${issue.issueNumber} (${issue.dateLabel})`,
        newsletterTitle: issue.title,
        newsletterUrl: `https://www.levlhealth.com/newsletter/${issue.shortSlug}`,
        authorOrSource: 'Outpace Aging • LEVL Weekly Longevity Roundup',
        predictionMarketsSummary:
            issue.levStateOfPlayExpandedNote || issue.levStateOfPlayParagraph,
        expertConsensusSummary:
            'Peer-reviewed longevity breakthroughs continue accelerating microbiome metabolic rescue, senolytic surveillance, and human brain resilience.',
        breakthroughsSummary: issue.subtitle,
        breakthroughs: issue.studies.map((s, idx) => ({
            id: `bt-outpace-0${issue.issueNumber}-${idx + 1}`,
            title: s.headline,
            category: idx >= 3 ? 'biomarker_clock' : idx === 1 ? 'clinical_trial' : 'ai_biotech',
            summary: s.keyStatBadge,
            sourceUrl: s.studyUrl,
            sourceLabel: `${s.journal} (${s.publishDate})`,
            delta99thLevYears: idx === 0 || idx === 1 ? -0.014 : -0.009,
            deltaPoA99th: -0.0005,
            deltaPoA80th: -0.0004,
        })),
        netWeeklyDelta: {
            days99thLevShift: -20,
            days80thLevShift: -13,
            poa99thShift: -0.0027,
            poa80thShift: -0.0019,
        },
    };
}

/**
 * Renders the P25 / P50 Median / P75 Bayesian Probability Density Curve
 * (shown inside the expanded LEV breakdown).
 */
function ProbabilityDistributionCurve({
    idSuffix,
    p25Label,
    p50Label,
    p75Label,
    tailRangeLabel,
    accentColor,
    isLightMode,
}: {
    idSuffix: string;
    p25Label: string;
    p50Label: string;
    p75Label: string;
    tailRangeLabel?: string;
    accentColor: string;
    isLightMode: boolean;
}) {
    const lightStroke = accentColor === '#06b6d4' ? '#475569' : '#059669';
    const effectiveStroke = isLightMode ? lightStroke : accentColor;

    return (
        <div
            className={`mt-2.5 pt-2 border-t ${
                isLightMode ? 'border-[#E5E7E3]' : 'border-white/10'
            }`}
        >
            <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] font-mono mb-1">
                <span className={isLightMode ? 'text-[#047857]' : 'text-emerald-300'}>
                    P25: <strong>{p25Label}</strong>
                </span>
                <span className={`font-bold ${isLightMode ? 'text-[#111827]' : 'text-white'}`}>
                    P50: {p50Label}
                </span>
                <span className={isLightMode ? 'text-[#6B7280]' : 'text-amber-300'}>
                    P75: <strong>{p75Label}</strong>
                </span>
            </div>
            <svg viewBox="0 0 240 58" className="w-full h-13 overflow-visible">
                <defs>
                    <linearGradient id={`nl-iqr-${idSuffix}`} x1="0" y1="0" x2="0" y2="1">
                        <stop
                            offset="0%"
                            stopColor={effectiveStroke}
                            stopOpacity={isLightMode ? '0.22' : '0.45'}
                        />
                        <stop
                            offset="100%"
                            stopColor={effectiveStroke}
                            stopOpacity={isLightMode ? '0.03' : '0.06'}
                        />
                    </linearGradient>
                    <linearGradient id={`nl-tail-${idSuffix}`} x1="0" y1="0" x2="0" y2="1">
                        <stop
                            offset="0%"
                            stopColor={effectiveStroke}
                            stopOpacity={isLightMode ? '0.08' : '0.16'}
                        />
                        <stop offset="100%" stopColor={effectiveStroke} stopOpacity="0.01" />
                    </linearGradient>
                </defs>

                {/* Baseline axis */}
                <line
                    x1="8"
                    y1="46"
                    x2="232"
                    y2="46"
                    stroke={isLightMode ? '#D8DCD6' : 'rgba(255,255,255,0.18)'}
                    strokeWidth="1"
                />

                {/* Full distribution tail area */}
                <path
                    d="M 8,46 C 34,45 56,37 82,21 C 96,11 106,6 116,6 C 128,6 142,14 158,26 C 182,39 206,45 232,46 Z"
                    fill={`url(#nl-tail-${idSuffix})`}
                />

                {/* Shaded 25th–75th Percentile Interquartile Band (x=84 to x=156) */}
                <path
                    d="M 84,46 L 84,20 C 97,10 107,6 116,6 C 128,6 141,13 156,25 L 156,46 Z"
                    fill={`url(#nl-iqr-${idSuffix})`}
                />

                {/* Smooth probability density curve */}
                <path
                    d="M 8,46 C 34,45 56,37 82,21 C 96,11 106,6 116,6 C 128,6 142,14 158,26 C 182,39 206,45 232,46"
                    fill="none"
                    stroke={effectiveStroke}
                    strokeWidth="1.8"
                />

                {/* P25 Marker */}
                <line
                    x1="84"
                    y1="20"
                    x2="84"
                    y2="46"
                    stroke={isLightMode ? '#059669' : '#10b981'}
                    strokeWidth="1.1"
                    strokeDasharray="2 2"
                />
                <circle
                    cx="84"
                    cy="20"
                    r={isLightMode ? '2.5' : '2.3'}
                    fill={isLightMode ? '#FFFFFF' : '#10b981'}
                    stroke={isLightMode ? '#059669' : 'none'}
                    strokeWidth={isLightMode ? '1.5' : '0'}
                />

                {/* P50 Median Prominent Marker */}
                <line
                    x1="116"
                    y1="6"
                    x2="116"
                    y2="46"
                    stroke={isLightMode ? '#111827' : '#ffffff'}
                    strokeWidth={isLightMode ? '1.4' : '1.8'}
                />
                <circle
                    cx="116"
                    cy="6"
                    r={isLightMode ? '3.6' : '3.4'}
                    fill={isLightMode ? effectiveStroke : '#ffffff'}
                    stroke={isLightMode ? '#FFFFFF' : accentColor}
                    strokeWidth="1.8"
                />

                {/* P75 Marker */}
                <line
                    x1="156"
                    y1="25"
                    x2="156"
                    y2="46"
                    stroke={isLightMode ? '#6B7280' : '#f59e0b'}
                    strokeWidth="1.1"
                    strokeDasharray="2 2"
                />
                <circle
                    cx="156"
                    cy="25"
                    r={isLightMode ? '2.5' : '2.3'}
                    fill={isLightMode ? '#FFFFFF' : '#f59e0b'}
                    stroke={isLightMode ? '#6B7280' : 'none'}
                    strokeWidth={isLightMode ? '1.5' : '0'}
                />

                {/* Labels below axis */}
                <text
                    x="84"
                    y="55"
                    textAnchor="middle"
                    fill={isLightMode ? '#047857' : '#6ee7b7'}
                    fontSize="7.5"
                    className="font-mono"
                >
                    P25
                </text>
                <text
                    x="116"
                    y="55"
                    textAnchor="middle"
                    fill={isLightMode ? '#111827' : '#ffffff'}
                    fontSize="8"
                    fontWeight="bold"
                    className="font-mono"
                >
                    P50 Median
                </text>
                <text
                    x="156"
                    y="55"
                    textAnchor="middle"
                    fill={isLightMode ? '#6B7280' : '#fcd34d'}
                    fontSize="7.5"
                    className="font-mono"
                >
                    P75
                </text>
            </svg>
            {tailRangeLabel && (
                <div
                    className={`text-[10px] font-mono text-center mt-0.5 ${
                        isLightMode ? 'text-[#6B7280]' : 'text-slate-400'
                    }`}
                >
                    {tailRangeLabel}
                </div>
            )}
        </div>
    );
}

interface FutureGraphLevPulseWidgetProps {
    issue?: OutpaceAgingIssue;
    compact?: boolean;
    showPublisherSync?: boolean;
    isLightMode?: boolean;
    embeddedInIntro?: boolean;
    hideExpandControls?: boolean;
}

const DECADE_AGES = [30, 40, 50, 60, 70] as const;

function parseShiftDays(shiftText?: string, fallback = -20): number {
    if (!shiftText) return fallback;
    const m = shiftText.match(/(\d+)\s*days?\s*(closer|further)/i);
    if (!m) return fallback;
    const days = parseInt(m[1], 10);
    return m[2].toLowerCase() === 'further' ? days : -days;
}

function parseShiftPoa(shiftText?: string, fallback = -0.0027): number {
    if (!shiftText) return fallback;
    const m = shiftText.match(/(-?\d+(?:\.\d+)?)/);
    return m ? parseFloat(m[1]) : fallback;
}

function buildInitialDataForIssue(issue?: OutpaceAgingIssue): LiveFutureGraphData {
    const snap = issue?.levSnapshot;
    if (!snap) return FALLBACK_BASELINE;
    const poa99 = parseFloat(snap.poaOptimal);
    const poa80 = parseFloat(snap.poaActive);
    const validPoa99 = Number.isFinite(poa99) ? poa99 : FALLBACK_BASELINE.cohorts.p99.intrinsicPaceOfAging;
    const validPoa80 = Number.isFinite(poa80) ? poa80 : FALLBACK_BASELINE.cohorts.p80.intrinsicPaceOfAging;
    return {
        ...FALLBACK_BASELINE,
        aggregate99thFormatted: snap.optimalDate || FALLBACK_BASELINE.aggregate99thFormatted,
        aggregate80thFormatted: snap.activeDate || FALLBACK_BASELINE.aggregate80thFormatted,
        cohorts: {
            p99: {
                ...FALLBACK_BASELINE.cohorts.p99,
                intrinsicPaceOfAging: validPoa99,
                levInterceptFormatted: snap.optimalDate || FALLBACK_BASELINE.cohorts.p99.levInterceptFormatted,
                poaP25: Math.round((validPoa99 - 0.045) * 1000) / 1000,
                poaP75: Math.round((validPoa99 + 0.05) * 1000) / 1000,
            },
            p80: {
                ...FALLBACK_BASELINE.cohorts.p80,
                intrinsicPaceOfAging: validPoa80,
                levInterceptFormatted: snap.activeDate || FALLBACK_BASELINE.cohorts.p80.levInterceptFormatted,
                poaP25: Math.round((validPoa80 - 0.047) * 1000) / 1000,
                poaP75: Math.round((validPoa80 + 0.053) * 1000) / 1000,
            },
        },
        latestPulse: {
            ...FALLBACK_BASELINE.latestPulse,
            weekOf: issue?.isoDate || FALLBACK_BASELINE.latestPulse.weekOf,
            issueLabel: issue
                ? `Outpace Aging • Edition #${issue.issueNumber} (${issue.dateLabel})`
                : FALLBACK_BASELINE.latestPulse.issueLabel,
            netWeeklyDelta: {
                days99thLevShift: parseShiftDays(snap.optimalShiftText, FALLBACK_BASELINE.latestPulse.netWeeklyDelta.days99thLevShift),
                days80thLevShift: parseShiftDays(snap.activeShiftText, FALLBACK_BASELINE.latestPulse.netWeeklyDelta.days80thLevShift),
                poa99thShift: parseShiftPoa(snap.poaShiftText, FALLBACK_BASELINE.latestPulse.netWeeklyDelta.poa99thShift),
                poa80thShift: FALLBACK_BASELINE.latestPulse.netWeeklyDelta.poa80thShift,
            },
        },
    };
}

export default function FutureGraphLevPulseWidget({
    issue,
    isLightMode = false,
    embeddedInIntro = false,
    hideExpandControls = false,
}: FutureGraphLevPulseWidgetProps) {
    const [age, setAge] = useState<number>(30);
    const [data, setData] = useState<LiveFutureGraphData>(() => buildInitialDataForIssue(issue));
    const [poaCohortToggle, setPoaCohortToggle] = useState<'p99' | 'p80'>('p99');
    // Both detail sections are collapsed by default so only the ultra-compact KPIs show
    const [showPulseDigest, setShowPulseDigest] = useState<boolean>(false);
    const [showVelocityMatrix, setShowVelocityMatrix] = useState<boolean>(false);

    const scopedPulseId = issue
        ? `pulse-${(issue.isoDate || '2026').slice(0, 4)}-outpace-${String(issue.issueNumber).padStart(2, '0')}`
        : undefined;

    const fetchLivePulse = useCallback(async (targetAge: number, pulseId?: string) => {
        try {
            const query = pulseId
                ? `?age=${targetAge}&mode=conservative&pulseId=${encodeURIComponent(pulseId)}`
                : `?age=${targetAge}&mode=conservative`;
            const res = await fetch(
                `${FUTUREGRAPH_WEEKLY_PULSE_API}${query}`,
                { cache: 'no-store' }
            );
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const json = await res.json();
            const comp = json.computation;
            const pulse = json.latestPulse || comp?.latestWeeklyPulse;
            const engine = json.kpiVelocityEngine || comp?.kpiVelocityEngine;

            if (comp && comp.cohorts?.p99 && comp.cohorts?.p80) {
                setData((prev) => ({
                    aggregate99thFormatted: comp.aggregate99thFormatted || prev.aggregate99thFormatted,
                    aggregate80thFormatted: comp.aggregate80thFormatted || prev.aggregate80thFormatted,
                    marketAggregate99thYear: comp.marketAggregate99thYear ?? prev.marketAggregate99thYear,
                    expertAggregate99thYear: comp.expertAggregate99thYear ?? prev.expertAggregate99thYear,
                    trajectoryIntercept99thYear:
                        comp.trajectoryIntercept99thYear ?? prev.trajectoryIntercept99thYear,
                    cone99th: {
                        p10Formatted: comp.cone99th?.p10Formatted || prev.cone99th.p10Formatted,
                        p25Formatted: comp.cone99th?.p25Formatted || prev.cone99th.p25Formatted,
                        p50Formatted: comp.cone99th?.p50Formatted || prev.cone99th.p50Formatted,
                        p75Formatted: comp.cone99th?.p75Formatted || prev.cone99th.p75Formatted,
                        p90Formatted: comp.cone99th?.p90Formatted || prev.cone99th.p90Formatted,
                    },
                    cone80th: {
                        p10Formatted: comp.cone80th?.p10Formatted || prev.cone80th.p10Formatted,
                        p25Formatted: comp.cone80th?.p25Formatted || prev.cone80th.p25Formatted,
                        p50Formatted: comp.cone80th?.p50Formatted || prev.cone80th.p50Formatted,
                        p75Formatted: comp.cone80th?.p75Formatted || prev.cone80th.p75Formatted,
                        p90Formatted: comp.cone80th?.p90Formatted || prev.cone80th.p90Formatted,
                    },
                    cohorts: {
                        p99: {
                            ...comp.cohorts.p99,
                            poaP25:
                                comp.cohorts.p99.poaP25 ??
                                Math.round((comp.cohorts.p99.intrinsicPaceOfAging - 0.045) * 1000) / 1000,
                            poaP75:
                                comp.cohorts.p99.poaP75 ??
                                Math.round((comp.cohorts.p99.intrinsicPaceOfAging + 0.05) * 1000) / 1000,
                        },
                        p80: {
                            ...comp.cohorts.p80,
                            poaP25:
                                comp.cohorts.p80.poaP25 ??
                                Math.round((comp.cohorts.p80.intrinsicPaceOfAging - 0.047) * 1000) / 1000,
                            poaP75:
                                comp.cohorts.p80.poaP75 ??
                                Math.round((comp.cohorts.p80.intrinsicPaceOfAging + 0.053) * 1000) / 1000,
                        },
                    },
                    kpiVelocityEngine: engine?.metrics
                        ? {
                              weightedAvgVelocityPct: engine.weightedAvgVelocityPct,
                              normalizedAccelerationVector: engine.normalizedAccelerationVector,
                              totalWeightedVelocity: engine.totalWeightedVelocity,
                              totalWeight: engine.totalWeight,
                              metrics: engine.metrics,
                          }
                        : prev.kpiVelocityEngine,
                    latestPulse: pulse
                        ? {
                              weekOf: pulse.weekOf || prev.latestPulse.weekOf,
                              issueLabel: pulse.issueLabel || prev.latestPulse.issueLabel,
                              newsletterTitle: pulse.newsletterTitle || prev.latestPulse.newsletterTitle,
                              newsletterUrl: pulse.newsletterUrl || prev.latestPulse.newsletterUrl,
                              predictionMarketsSummary:
                                  pulse.predictionMarketsSummary ||
                                  prev.latestPulse.predictionMarketsSummary,
                              expertConsensusSummary:
                                  pulse.expertConsensusSummary || prev.latestPulse.expertConsensusSummary,
                              breakthroughsSummary:
                                  pulse.breakthroughsSummary || prev.latestPulse.breakthroughsSummary,
                              netWeeklyDelta: {
                                  days99thLevShift:
                                      pulse.netWeeklyDelta?.days99thLevShift ??
                                      prev.latestPulse.netWeeklyDelta.days99thLevShift,
                                  days80thLevShift:
                                      pulse.netWeeklyDelta?.days80thLevShift ??
                                      prev.latestPulse.netWeeklyDelta.days80thLevShift,
                                  poa99thShift:
                                      pulse.netWeeklyDelta?.poa99thShift ??
                                      prev.latestPulse.netWeeklyDelta.poa99thShift,
                                  poa80thShift:
                                      pulse.netWeeklyDelta?.poa80thShift ??
                                      prev.latestPulse.netWeeklyDelta.poa80thShift,
                              },
                          }
                        : prev.latestPulse,
                }));
            }
        } catch {
            // Keep calibrated local snapshot if remote endpoint is unreachable
        }
    }, []);

    useEffect(() => {
        fetchLivePulse(age, scopedPulseId);
    }, [age, scopedPulseId, fetchLivePulse]);

    const days99Shift = data.latestPulse.netWeeklyDelta.days99thLevShift;
    const days80Shift = data.latestPulse.netWeeklyDelta.days80thLevShift;
    const poa99Shift = data.latestPulse.netWeeklyDelta.poa99thShift;

    // Instant deterministic calculation for decades 30, 40, 50, 60, 70
    const displayedBioAge99 = Number(
        (age * 0.92 + data.cohorts.p99.yearsToLev * data.cohorts.p99.netEffectivePaceOfAging).toFixed(1)
    );
    const displayedBioAge80 = Number(
        (age * 0.95 + data.cohorts.p80.yearsToLev * data.cohorts.p80.netEffectivePaceOfAging).toFixed(1)
    );

    const activePoaCohort = poaCohortToggle === 'p99' ? data.cohorts.p99 : data.cohorts.p80;
    const activePoaP25 = (
        activePoaCohort.poaP25 ?? activePoaCohort.intrinsicPaceOfAging - 0.045
    ).toFixed(3);
    const activePoaP50 = activePoaCohort.intrinsicPaceOfAging.toFixed(3);
    const activePoaP75 = (
        activePoaCohort.poaP75 ?? activePoaCohort.intrinsicPaceOfAging + 0.05
    ).toFixed(3);

    return (
        <div
            className={
                embeddedInIntro
                    ? 'space-y-2'
                    : `rounded-2xl border p-4 transition-colors space-y-2.5 ${
                          isLightMode
                              ? 'border-[#E5E7E3] bg-white text-[#111827] shadow-[0_1px_2px_rgba(17,24,39,0.03)]'
                              : 'border-emerald-500/25 bg-[#0B1220] text-slate-100 shadow-lg'
                      }`
            }
        >
            {/* Ultra-Compact 3-Card KPI Strip (Collapsed Default State: Headline Label + Main Number + Weekly Shift Underneath) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                {/* Card 1: Estimated LEV Date (Optimal Protocol) */}
                <div
                    onClick={() => !hideExpandControls && setShowPulseDigest((v) => !v)}
                    className={`rounded-xl border px-3.5 py-2.5 flex flex-col justify-between transition-colors ${
                        !hideExpandControls ? 'cursor-pointer' : ''
                    } ${
                        isLightMode
                            ? 'border-[#E5E7E3] bg-white hover:border-[#059669]/40 shadow-[0_1px_2px_rgba(17,24,39,0.02)]'
                            : 'border-emerald-500/30 bg-slate-950/75 hover:border-emerald-400/50'
                    }`}
                >
                    <div className="flex items-center justify-between gap-1.5">
                        <span
                            className={`text-[10px] font-semibold uppercase tracking-[0.08em] ${
                                isLightMode ? 'text-[#047857]' : 'font-extrabold text-emerald-400'
                            }`}
                        >
                            Estimated LEV Date · Optimal
                        </span>
                        <span
                            className={`px-1.5 py-0.5 rounded text-[9px] font-mono font-semibold border shrink-0 ${
                                isLightMode
                                    ? 'bg-[#059669]/[0.07] text-[#047857] border-[#059669]/20'
                                    : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30 font-bold'
                            }`}
                        >
                            Top 1%
                        </span>
                    </div>

                    <div className="mt-1.5 space-y-0.5">
                        <div
                            className={`text-xl sm:text-2xl leading-tight ${
                                isLightMode
                                    ? 'font-serif font-medium tracking-[-0.02em] text-[#111827]'
                                    : 'font-black tracking-tight text-white'
                            }`}
                        >
                            {data.aggregate99thFormatted}
                        </div>
                        <div
                            className={`text-[11px] font-mono font-medium ${
                                isLightMode ? 'text-[#047857]' : 'font-semibold text-emerald-300'
                            }`}
                        >
                            {days99Shift <= 0
                                ? `${Math.abs(days99Shift)} days closer this week`
                                : `${days99Shift} days further this week`}
                        </div>
                    </div>
                </div>

                {/* Card 2: Estimated LEV Date (Active Health) */}
                <div
                    onClick={() => !hideExpandControls && setShowPulseDigest((v) => !v)}
                    className={`rounded-xl border px-3.5 py-2.5 flex flex-col justify-between transition-colors ${
                        !hideExpandControls ? 'cursor-pointer' : ''
                    } ${
                        isLightMode
                            ? 'border-[#E5E7E3] bg-white hover:border-[#D8DCD6] shadow-[0_1px_2px_rgba(17,24,39,0.02)]'
                            : 'border-cyan-500/30 bg-slate-950/75 hover:border-cyan-400/50'
                    }`}
                >
                    <div className="flex items-center justify-between gap-1.5">
                        <span
                            className={`text-[10px] font-semibold uppercase tracking-[0.08em] ${
                                isLightMode ? 'text-[#6B7280]' : 'font-extrabold text-cyan-400'
                            }`}
                        >
                            Estimated LEV Date · Active
                        </span>
                        <span
                            className={`px-1.5 py-0.5 rounded text-[9px] font-mono font-semibold border shrink-0 ${
                                isLightMode
                                    ? 'bg-[#F8F9F7] text-[#4B5563] border-[#E5E7E3]'
                                    : 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30 font-bold'
                            }`}
                        >
                            Top 20%
                        </span>
                    </div>

                    <div className="mt-1.5 space-y-0.5">
                        <div
                            className={`text-xl sm:text-2xl leading-tight ${
                                isLightMode
                                    ? 'font-serif font-medium tracking-[-0.02em] text-[#111827]'
                                    : 'font-black tracking-tight text-white'
                            }`}
                        >
                            {data.aggregate80thFormatted}
                        </div>
                        <div
                            className={`text-[11px] font-mono font-medium ${
                                isLightMode ? 'text-[#4B5563]' : 'font-semibold text-cyan-300'
                            }`}
                        >
                            {days80Shift <= 0
                                ? `${Math.abs(days80Shift)} days closer this week`
                                : `${days80Shift} days further this week`}
                        </div>
                    </div>
                </div>

                {/* Card 3: Current Pace of Aging */}
                <div
                    onClick={() => !hideExpandControls && setShowPulseDigest((v) => !v)}
                    className={`rounded-xl border px-3.5 py-2.5 flex flex-col justify-between transition-colors ${
                        !hideExpandControls ? 'cursor-pointer' : ''
                    } ${
                        isLightMode
                            ? 'border-[#E5E7E3] bg-white hover:border-[#D8DCD6] shadow-[0_1px_2px_rgba(17,24,39,0.02)]'
                            : 'border-purple-500/30 bg-slate-950/75 hover:border-purple-400/50'
                    }`}
                >
                    <div className="flex items-center justify-between gap-1.5">
                        <span
                            className={`text-[10px] font-semibold uppercase tracking-[0.08em] ${
                                isLightMode ? 'text-[#6B7280]' : 'font-extrabold text-purple-300'
                            }`}
                        >
                            Current Pace of Aging
                        </span>
                        <span
                            className={`px-1.5 py-0.5 rounded text-[9px] font-mono font-semibold border shrink-0 ${
                                isLightMode
                                    ? 'bg-[#F8F9F7] text-[#4B5563] border-[#E5E7E3]'
                                    : 'bg-purple-500/15 text-purple-300 border-purple-500/30 font-bold'
                            }`}
                        >
                            bio-yrs / yr
                        </span>
                    </div>

                    <div className="mt-1.5 space-y-0.5">
                        <div className="flex items-baseline gap-2">
                            <span
                                className={`text-xl sm:text-2xl leading-tight ${
                                    isLightMode
                                        ? 'font-serif font-medium tracking-[-0.02em] text-[#111827] tabular-nums'
                                        : 'font-black tracking-tight font-mono text-white'
                                }`}
                            >
                                {data.cohorts.p99.intrinsicPaceOfAging.toFixed(2)}
                            </span>
                            <span
                                className={`text-xs font-mono ${
                                    isLightMode ? 'text-[#6B7280]' : 'text-slate-400'
                                }`}
                            >
                                Optimal vs{' '}
                                <strong className={isLightMode ? 'text-[#111827]' : 'text-cyan-300'}>
                                    {data.cohorts.p80.intrinsicPaceOfAging.toFixed(2)}
                                </strong>{' '}
                                Active
                            </span>
                        </div>
                        <div
                            className={`text-[11px] font-mono font-medium ${
                                isLightMode ? 'text-[#047857]' : 'font-semibold text-purple-300'
                            }`}
                        >
                            {poa99Shift} yr/yr this week
                        </div>
                    </div>
                </div>
            </div>

            {/* Slim Expandable Controls Strip (Hidden in Simple Email View) */}
            {!hideExpandControls && (
                <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                        <button
                            type="button"
                            onClick={() => setShowPulseDigest((v) => !v)}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-all cursor-pointer ${
                                showPulseDigest
                                    ? isLightMode
                                        ? 'bg-[#059669] text-white border-[#059669]'
                                        : 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40 font-semibold'
                                    : isLightMode
                                      ? 'bg-white hover:bg-[#F8F9F7] text-[#374151] border-[#D8DCD6]'
                                      : 'bg-slate-900/90 hover:bg-slate-800 text-slate-300 border-white/10 font-semibold'
                            }`}
                        >
                            <Sparkles
                                className={`w-3 h-3 ${
                                    showPulseDigest && isLightMode
                                        ? 'text-white'
                                        : isLightMode
                                          ? 'text-[#059669]'
                                          : 'text-emerald-400'
                                }`}
                            />
                            <span>
                                {showPulseDigest
                                    ? 'Hide Probability Curves (P25/P50/P75) & Shift Details'
                                    : 'View P25/P50/P75 Probability Curves, Explanations & Age Calculator'}
                            </span>
                            {showPulseDigest ? (
                                <ChevronUp className="w-3 h-3" />
                            ) : (
                                <ChevronDown className="w-3 h-3" />
                            )}
                        </button>

                        <button
                            type="button"
                            onClick={() => setShowVelocityMatrix((v) => !v)}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium border transition-all cursor-pointer ${
                                showVelocityMatrix
                                    ? isLightMode
                                        ? 'bg-[#111827] text-white border-[#111827]'
                                        : 'bg-purple-500/25 text-purple-200 border-purple-400/50 font-semibold'
                                    : isLightMode
                                      ? 'bg-white hover:bg-[#F8F9F7] text-[#374151] border-[#D8DCD6]'
                                      : 'bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 border-purple-500/30 font-semibold'
                            }`}
                        >
                            <Gauge
                                className={`w-3 h-3 ${
                                    showVelocityMatrix && isLightMode
                                        ? 'text-white'
                                        : isLightMode
                                          ? 'text-[#6B7280]'
                                          : ''
                                }`}
                            />
                            <span>
                                Science Velocity: {data.kpiVelocityEngine.weightedAvgVelocityPct.toFixed(1)}%/yr (
                                {data.kpiVelocityEngine.normalizedAccelerationVector.toFixed(2)}v) ·{' '}
                                <span className="underline">
                                    {showVelocityMatrix ? 'Hide 14 KPIs' : 'View 14 KPIs'}
                                </span>
                            </span>
                            {showVelocityMatrix ? (
                                <ChevronUp className="w-3 h-3" />
                            ) : (
                                <ChevronDown className="w-3 h-3" />
                            )}
                        </button>
                    </div>

                    <a
                        href={FUTUREGRAPH_LEV_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-all ${
                            isLightMode
                                ? 'bg-white hover:bg-[#F8F9F7] text-[#047857] border-[#D8DCD6]'
                                : 'bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border-cyan-500/30 font-semibold'
                        }`}
                    >
                        <span>Live via FutureGraph · Full LEV Observatory</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                </div>
            )}

            {/* Attribution Link in Simple Email View */}
            {hideExpandControls && (
                <div className="flex justify-end pt-0.5">
                    <a
                        href={FUTUREGRAPH_LEV_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1 text-[11px] font-semibold transition-colors ${
                            isLightMode
                                ? 'text-[#047857] hover:text-[#065F46]'
                                : 'text-cyan-300 hover:text-cyan-200'
                        }`}
                    >
                        <span>Live LEV forecasts via FutureGraph (agifutures.org/futuregraph/lev)</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                </div>
            )}

            {/* EXPANDED SECTION 1: Verbalized Shift Note + P25/P50/P75 Probability Curves + Cohort Definitions + Age Calculator + Market Digest */}
            {!hideExpandControls && showPulseDigest && (
                <div
                    className={`rounded-xl border p-3.5 space-y-3.5 ${
                        isLightMode
                            ? 'bg-white border-[#E5E7E3] shadow-[0_1px_2px_rgba(17,24,39,0.02)]'
                            : 'bg-slate-950/90 border-white/10'
                    }`}
                >
                    {/* Verbalized Weekly Shift Note (Only shown when expanded) */}
                    {issue?.levStateOfPlayExpandedNote && (
                        <p
                            className={`text-xs sm:text-sm leading-relaxed ${
                                isLightMode ? 'text-[#4B5563]' : 'text-slate-300'
                            }`}
                        >
                            {issue.levStateOfPlayExpandedNote}
                        </p>
                    )}

                    {/* 3-Card Bayesian Probability Distribution (P25 / P50 Median / P75) & Cohort Explanations */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {/* Expanded Card 1: Top 1% Optimal Protocol Probability Curve */}
                        <div
                            className={`rounded-xl border p-3 flex flex-col justify-between ${
                                isLightMode
                                    ? 'bg-[#F8F9F7] border-[#E5E7E3]'
                                    : 'bg-slate-900/80 border-emerald-500/30'
                            }`}
                        >
                            <div>
                                <div className="flex items-center justify-between gap-1.5">
                                    <span
                                        className={`text-[10px] font-semibold uppercase tracking-[0.08em] ${
                                            isLightMode ? 'text-[#047857]' : 'font-bold text-emerald-300'
                                        }`}
                                    >
                                        Optimal Protocol (Top 1%)
                                    </span>
                                    <span
                                        className={`text-[10px] font-mono font-semibold ${
                                            isLightMode ? 'text-[#047857]' : 'font-bold text-emerald-400'
                                        }`}
                                    >
                                        ~{data.cohorts.p99.yearsToLev.toFixed(1)} yrs away
                                    </span>
                                </div>
                                <p
                                    className={`text-xs mt-1 leading-relaxed ${
                                        isLightMode ? 'text-[#4B5563]' : 'text-slate-300'
                                    }`}
                                >
                                    For adults following a comprehensive biomarker-guided protocol &amp; early clinical therapeutics.
                                </p>
                            </div>

                            <ProbabilityDistributionCurve
                                idSuffix="opt-p99"
                                p25Label={data.cone99th.p25Formatted}
                                p50Label={data.cone99th.p50Formatted}
                                p75Label={data.cone99th.p75Formatted}
                                tailRangeLabel={`80% CI (P10–P90): ${data.cone99th.p10Formatted} – ${data.cone99th.p90Formatted}`}
                                accentColor="#10b981"
                                isLightMode={isLightMode}
                            />
                        </div>

                        {/* Expanded Card 2: Top 20% Active Health Probability Curve */}
                        <div
                            className={`rounded-xl border p-3 flex flex-col justify-between ${
                                isLightMode
                                    ? 'bg-[#F8F9F7] border-[#E5E7E3]'
                                    : 'bg-slate-900/80 border-cyan-500/30'
                            }`}
                        >
                            <div>
                                <div className="flex items-center justify-between gap-1.5">
                                    <span
                                        className={`text-[10px] font-semibold uppercase tracking-[0.08em] ${
                                            isLightMode ? 'text-[#111827]' : 'font-bold text-cyan-300'
                                        }`}
                                    >
                                        Active Health (Top 20%)
                                    </span>
                                    <span
                                        className={`text-[10px] font-mono font-semibold ${
                                            isLightMode ? 'text-[#4B5563]' : 'font-bold text-cyan-400'
                                        }`}
                                    >
                                        ~{data.cohorts.p80.yearsToLev.toFixed(1)} yrs away
                                    </span>
                                </div>
                                <p
                                    className={`text-xs mt-1 leading-relaxed ${
                                        isLightMode ? 'text-[#4B5563]' : 'text-slate-300'
                                    }`}
                                >
                                    For health-conscious adults practicing regular Zone 2/HIIT, circadian fasting &amp; core preventive care.
                                </p>
                            </div>

                            <ProbabilityDistributionCurve
                                idSuffix="act-p80"
                                p25Label={data.cone80th.p25Formatted}
                                p50Label={data.cone80th.p50Formatted}
                                p75Label={data.cone80th.p75Formatted}
                                tailRangeLabel={`80% CI (P10–P90): ${data.cone80th.p10Formatted} – ${data.cone80th.p90Formatted}`}
                                accentColor="#06b6d4"
                                isLightMode={isLightMode}
                            />
                        </div>

                        {/* Expanded Card 3: Pace of Aging Probability Distribution with Top 1% / Top 20% Toggle */}
                        <div
                            className={`rounded-xl border p-3 flex flex-col justify-between ${
                                isLightMode
                                    ? 'bg-[#F8F9F7] border-[#E5E7E3]'
                                    : 'bg-slate-900/80 border-purple-500/30'
                            }`}
                        >
                            <div>
                                <div className="flex items-center justify-between gap-1.5">
                                    <span
                                        className={`text-[10px] font-semibold uppercase tracking-[0.08em] ${
                                            isLightMode ? 'text-[#111827]' : 'font-bold text-purple-300'
                                        }`}
                                    >
                                        Pace of Aging Distribution
                                    </span>
                                    <div
                                        className={`inline-flex items-center rounded-md border p-0.5 font-mono text-[9px] ${
                                            isLightMode
                                                ? 'bg-white border-[#E5E7E3]'
                                                : 'bg-slate-950 border-white/10'
                                        }`}
                                    >
                                        <button
                                            type="button"
                                            onClick={() => setPoaCohortToggle('p99')}
                                            className={`px-1.5 py-0.5 rounded cursor-pointer transition-colors ${
                                                poaCohortToggle === 'p99'
                                                    ? isLightMode
                                                        ? 'bg-[#059669] text-white font-semibold'
                                                        : 'bg-purple-600 text-white font-bold'
                                                    : isLightMode
                                                      ? 'text-[#6B7280] hover:text-[#111827]'
                                                      : 'text-slate-400 hover:text-white'
                                            }`}
                                        >
                                            Top 1%
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setPoaCohortToggle('p80')}
                                            className={`px-1.5 py-0.5 rounded cursor-pointer transition-colors ${
                                                poaCohortToggle === 'p80'
                                                    ? isLightMode
                                                        ? 'bg-[#111827] text-white font-semibold'
                                                        : 'bg-cyan-600 text-white font-bold'
                                                    : isLightMode
                                                      ? 'text-[#6B7280] hover:text-[#111827]'
                                                      : 'text-slate-400 hover:text-white'
                                            }`}
                                        >
                                            Top 20%
                                        </button>
                                    </div>
                                </div>
                                <p
                                    className={`text-xs mt-1 leading-relaxed ${
                                        isLightMode ? 'text-[#4B5563]' : 'text-slate-300'
                                    }`}
                                >
                                    Biological years aged per calendar year (1.00 = population avg ·{' '}
                                    {activePoaCohort.bioMonthsPerYear} bio-mo/yr).
                                </p>
                            </div>

                            <ProbabilityDistributionCurve
                                idSuffix={`poa-${poaCohortToggle}`}
                                p25Label={activePoaP25}
                                p50Label={activePoaP50}
                                p75Label={activePoaP75}
                                tailRangeLabel={
                                    poaCohortToggle === 'p99'
                                        ? `Top 1% Optimal · ~${data.cohorts.p99.bioMonthsPerYear} bio-months aged/yr`
                                        : `Top 20% Active · ~${data.cohorts.p80.bioMonthsPerYear} bio-months aged/yr`
                                }
                                accentColor={poaCohortToggle === 'p99' ? '#a855f7' : '#06b6d4'}
                                isLightMode={isLightMode}
                            />
                        </div>
                    </div>

                    {/* Subtle Decade Age Selector (30 to 70) + Bio-Age at LEV Readout */}
                    <div
                        className={`flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-lg border text-xs ${
                            isLightMode
                                ? 'bg-[#F8F9F7] border-[#E5E7E3]'
                                : 'bg-slate-900/90 border-slate-800'
                        }`}
                    >
                        <div className="flex flex-wrap items-center gap-1.5">
                            <span
                                className={`text-[11px] font-semibold ${
                                    isLightMode ? 'text-[#4B5563]' : 'text-slate-400'
                                }`}
                            >
                                Your Current Age:
                            </span>
                            {DECADE_AGES.map((a) => (
                                <button
                                    key={a}
                                    type="button"
                                    onClick={() => setAge(a)}
                                    className={`px-2 py-0.5 rounded text-[11px] font-mono font-semibold transition-all cursor-pointer ${
                                        age === a
                                            ? isLightMode
                                                ? 'bg-[#059669] text-white'
                                                : 'bg-emerald-500/25 text-emerald-300 border border-emerald-500/40 font-bold'
                                            : isLightMode
                                              ? 'text-[#6B7280] hover:text-[#111827] hover:bg-[#ECEEE9]'
                                              : 'text-slate-400 hover:text-white hover:bg-white/5 font-bold'
                                    }`}
                                >
                                    {a}
                                </button>
                            ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
                            <span>
                                <span className={isLightMode ? 'text-[#6B7280]' : 'text-slate-400'}>
                                    Bio-Age at LEV (Optimal):{' '}
                                </span>
                                <strong className={isLightMode ? 'text-[#047857]' : 'text-emerald-300'}>
                                    ~{displayedBioAge99} yrs
                                </strong>
                            </span>
                            <span>
                                <span className={isLightMode ? 'text-[#6B7280]' : 'text-slate-400'}>
                                    Bio-Age at LEV (Active):{' '}
                                </span>
                                <strong className={isLightMode ? 'text-[#111827]' : 'text-cyan-300'}>
                                    ~{displayedBioAge80} yrs
                                </strong>
                            </span>
                        </div>
                    </div>

                    {/* 3-Card Digest */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                        <div
                            className={`rounded-lg border p-3 ${
                                isLightMode
                                    ? 'bg-[#F8F9F7] border-[#E5E7E3]'
                                    : 'bg-slate-900/70 border-slate-800/90'
                            }`}
                        >
                            <div
                                className={`text-[10px] font-semibold uppercase tracking-[0.08em] mb-1 flex items-center gap-1.5 ${
                                    isLightMode ? 'text-[#047857]' : 'font-bold text-emerald-400'
                                }`}
                            >
                                <Compass className="w-3 h-3" /> Prediction Markets (40%)
                            </div>
                            <p
                                className={`text-xs leading-relaxed ${
                                    isLightMode ? 'text-[#4B5563]' : 'text-slate-300'
                                }`}
                            >
                                {data.latestPulse.predictionMarketsSummary}
                            </p>
                        </div>
                        <div
                            className={`rounded-lg border p-3 ${
                                isLightMode
                                    ? 'bg-[#F8F9F7] border-[#E5E7E3]'
                                    : 'bg-slate-900/70 border-slate-800/90'
                            }`}
                        >
                            <div
                                className={`text-[10px] font-semibold uppercase tracking-[0.08em] mb-1 flex items-center gap-1.5 ${
                                    isLightMode ? 'text-[#111827]' : 'font-bold text-cyan-400'
                                }`}
                            >
                                <Zap className="w-3 h-3" /> Expert Consensus (35%)
                            </div>
                            <p
                                className={`text-xs leading-relaxed ${
                                    isLightMode ? 'text-[#4B5563]' : 'text-slate-300'
                                }`}
                            >
                                {data.latestPulse.expertConsensusSummary}
                            </p>
                        </div>
                        <div
                            className={`rounded-lg border p-3 ${
                                isLightMode
                                    ? 'bg-[#F8F9F7] border-[#E5E7E3]'
                                    : 'bg-slate-900/70 border-slate-800/90'
                            }`}
                        >
                            <div
                                className={`text-[10px] font-semibold uppercase tracking-[0.08em] mb-1 flex items-center gap-1.5 ${
                                    isLightMode ? 'text-[#111827]' : 'font-bold text-purple-400'
                                }`}
                            >
                                <Activity className="w-3 h-3" /> Weekly Breakthroughs (25%)
                            </div>
                            <p
                                className={`text-xs leading-relaxed ${
                                    isLightMode ? 'text-[#4B5563]' : 'text-slate-300'
                                }`}
                            >
                                {data.latestPulse.breakthroughsSummary}
                            </p>
                        </div>
                    </div>

                    {/* Footer Links: FutureGraph Full Observatory + Personal LEV Trajectory Calculator */}
                    <div
                        className={`flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t text-xs ${
                            isLightMode ? 'border-[#E5E7E3]' : 'border-white/10'
                        }`}
                    >
                        <a
                            href={FUTUREGRAPH_LEV_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center gap-1.5 font-semibold transition-colors ${
                                isLightMode
                                    ? 'text-[#047857] hover:text-[#065F46]'
                                    : 'text-cyan-300 hover:text-cyan-200'
                            }`}
                        >
                            <span>Explore Full Interactive LEV Observatory on FutureGraph</span>
                            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        </a>
                        <a
                            href={LEVL_TRAJECTORY_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center gap-1.5 font-semibold transition-colors ${
                                isLightMode
                                    ? 'text-[#047857] hover:text-[#065F46]'
                                    : 'text-emerald-300 hover:text-emerald-200'
                            }`}
                        >
                            <span>Model Your Personal LEV Trajectory</span>
                            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        </a>
                    </div>
                </div>
            )}

            {/* EXPANDED SECTION 2: 14-KPI Science Velocity Breakdown Table */}
            {!hideExpandControls && showVelocityMatrix && (
                <div
                    className={`rounded-xl border p-3.5 ${
                        isLightMode
                            ? 'bg-white border-[#E5E7E3] shadow-[0_1px_2px_rgba(17,24,39,0.02)]'
                            : 'bg-slate-950/90 border-slate-800'
                    }`}
                >
                    <div
                        className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 mb-2.5 border-b ${
                            isLightMode ? 'border-[#E5E7E3]' : 'border-slate-800'
                        }`}
                    >
                        <div>
                            <div
                                className={`text-xs font-semibold uppercase tracking-[0.08em] ${
                                    isLightMode ? 'text-[#111827]' : 'font-bold text-purple-300'
                                }`}
                            >
                                14-Metric Longevity Science Velocity Breakdown (V × W)
                            </div>
                            <p className={`text-[11px] ${isLightMode ? 'text-[#6B7280]' : 'text-slate-400'}`}>
                                Weighted annualized progress across cellular reprogramming, clinical trials, epigenetic clocks, senolytics, and multi-omics.
                            </p>
                        </div>
                        <div className="flex items-center gap-2 font-mono text-xs">
                            <span
                                className={`px-2 py-0.5 rounded border font-semibold ${
                                    isLightMode
                                        ? 'bg-[#F8F9F7] border-[#E5E7E3] text-[#111827]'
                                        : 'bg-purple-500/15 border-purple-500/30 text-purple-300 font-bold'
                                }`}
                            >
                                Avg: {data.kpiVelocityEngine.weightedAvgVelocityPct.toFixed(1)}%/yr
                            </span>
                            <span
                                className={`px-2 py-0.5 rounded border font-semibold ${
                                    isLightMode
                                        ? 'bg-[#059669]/[0.07] border-[#059669]/20 text-[#047857]'
                                        : 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300 font-bold'
                                }`}
                            >
                                Vector: {data.kpiVelocityEngine.normalizedAccelerationVector.toFixed(2)}v
                            </span>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse text-xs">
                            <thead>
                                <tr
                                    className={`border-b text-[10px] font-mono uppercase ${
                                        isLightMode
                                            ? 'border-[#E5E7E3] text-[#6B7280]'
                                            : 'border-slate-800 text-slate-400'
                                    }`}
                                >
                                    <th className="py-1.5 pr-3">Longevity KPI Metric</th>
                                    <th className="py-1.5 px-3">Current Benchmark</th>
                                    <th className="py-1.5 px-3 text-right">Vel (V)</th>
                                    <th className="py-1.5 px-3 text-right">Weight (W)</th>
                                    <th className="py-1.5 pl-3 text-right">V × W</th>
                                </tr>
                            </thead>
                            <tbody
                                className={`divide-y font-mono ${
                                    isLightMode ? 'divide-[#ECEEE9]' : 'divide-slate-800/60'
                                }`}
                            >
                                {data.kpiVelocityEngine.metrics.map((m) => (
                                    <tr
                                        key={m.id}
                                        className={
                                            isLightMode ? 'hover:bg-[#F8F9F7]' : 'hover:bg-slate-900/50'
                                        }
                                    >
                                        <td
                                            className={`py-1.5 pr-3 font-sans font-medium ${
                                                isLightMode ? 'text-[#111827]' : 'text-slate-200'
                                            }`}
                                        >
                                            <div>{m.name}</div>
                                            <div
                                                className={`text-[10px] ${
                                                    isLightMode ? 'text-[#6B7280]' : 'text-slate-500'
                                                }`}
                                            >
                                                {m.trendMagnitude}
                                            </div>
                                        </td>
                                        <td
                                            className={`py-1.5 px-3 ${
                                                isLightMode ? 'text-[#047857] font-semibold' : 'text-cyan-300'
                                            }`}
                                        >
                                            {m.displayValue}
                                        </td>
                                        <td
                                            className={`py-1.5 px-3 text-right ${
                                                isLightMode ? 'text-[#374151]' : 'text-slate-300'
                                            }`}
                                        >
                                            {m.annualVelocityPct.toFixed(1)}%
                                        </td>
                                        <td
                                            className={`py-1.5 px-3 text-right ${
                                                isLightMode ? 'text-[#6B7280]' : 'text-slate-400'
                                            }`}
                                        >
                                            {m.indexWeight.toFixed(2)}
                                        </td>
                                        <td
                                            className={`py-1.5 pl-3 text-right font-semibold ${
                                                isLightMode ? 'text-[#111827]' : 'font-bold text-purple-300'
                                            }`}
                                        >
                                            {m.weightedContribution.toFixed(1)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}
