"use client";

import React, { useCallback, useId, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronDown, ShieldCheck, Sparkles } from "lucide-react";

type Polarity = "activate" | "inhibit";

interface HallmarkSpec {
  idx: number;
  num: string;
  id: string;
  label: string;
  short: string;
  img: string;
  imgAlt: string;
  zoomClass: string;
  posClass: string;
  note: string;
  modality: string;
}

interface CompoundNode {
  id: string;
  pairId: string;
  name: string;
  sub: string;
  polarity: Polarity;
  roleTag: string;
}

interface PathwayNode {
  id: "act0" | "act1" | "inh0" | "inh1";
  mode: Polarity;
  badge: string;
  title: string;
  desc: string;
}

interface CircuitEdge {
  from: number | "act0" | "act1" | "inh0" | "inh1";
  to: "act0" | "act1" | "inh0" | "inh1" | number;
  mode: Polarity;
  badgeT?: number;
}

interface SynergyPairSpec {
  id: string;
  shortLabel: string;
  pairIndices: [number, number];
  activated: [PathwayNode, PathwayNode];
  inhibited: [PathwayNode, PathwayNode];
  edgesCompToPw: CircuitEdge[];
  edgesPwToHm: CircuitEdge[];
  engagedHallmarks: Record<number, { status: string; mode: Polarity }>;
  domains: string;
  citationLabel: string;
  citationUrl: string;
}

const HALLMARKS_OF_AGING: HallmarkSpec[] = [
  {
    idx: 0,
    num: "01",
    id: "genomic_instability",
    label: "Genomic Instability",
    short: "Genomic",
    img: "/images/platform/hallmarks/01-genomic.jpg",
    imgAlt: "3D-SIM super-resolution fluorescence microscopy of prophase chromosomes and nuclear envelope",
    zoomClass: "scale-[1.18]",
    posClass: "object-top",
    note: "DNA integrity & nuclear repair",
    modality: "3D-SIM Super-Resolution",
  },
  {
    idx: 1,
    num: "02",
    id: "telomere_attrition",
    label: "Telomere Attrition",
    short: "Telomeres",
    img: "/images/platform/hallmarks/02-telomere.jpg",
    imgAlt: "Nikon Confocal A1R fluorescence 3D cellular reconstruction",
    zoomClass: "scale-[1.06]",
    posClass: "object-center",
    note: "Chromosomal end-cap preservation",
    modality: "Nikon Confocal A1R",
  },
  {
    idx: 2,
    num: "03",
    id: "epigenetic_alterations",
    label: "Epigenetic Alterations",
    short: "Epigenetics",
    img: "/images/platform/hallmarks/03-epigenetic.jpg",
    imgAlt: "Fluorescence microscopy of human induced pluripotent stem cells",
    zoomClass: "scale-[1.06]",
    posClass: "object-center",
    note: "Youthful gene expression patterns",
    modality: "Fluorescence Microscopy",
  },
  {
    idx: 3,
    num: "04",
    id: "loss_of_proteostasis",
    label: "Loss of Proteostasis",
    short: "Proteostasis",
    img: "/images/platform/hallmarks/04-proteostasis.jpg",
    imgAlt: "Fluorescence microscopy of actin cytoskeleton filaments in neuroblastoma cells",
    zoomClass: "scale-[1.10]",
    posClass: "object-center",
    note: "Protein folding & cytoskeletal quality",
    modality: "Fluorescence Microscopy",
  },
  {
    idx: 4,
    num: "05",
    id: "disabled_macroautophagy",
    label: "Disabled Macroautophagy",
    short: "Autophagy",
    img: "/images/platform/hallmarks/05-autophagy.jpg",
    imgAlt: "Multicolor live confocal microscopy of intracellular vesicle networks in a living PC-12 cell",
    zoomClass: "scale-[1.20]",
    posClass: "object-[center_52%]",
    note: "Cellular cleanup & organelle recycling",
    modality: "Live Multicolor Confocal",
  },
  {
    idx: 5,
    num: "06",
    id: "deregulated_nutrient_sensing",
    label: "Nutrient Sensing",
    short: "Nutrient Sensing",
    img: "/images/platform/hallmarks/06-nutrient.jpg",
    imgAlt: "ZEISS Alexa Fluor confocal microscopy of metabolic renal tubular epithelium",
    zoomClass: "scale-[1.16]",
    posClass: "object-left-top",
    note: "AMPK, mTOR & metabolic signaling",
    modality: "ZEISS Alexa Fluor Confocal",
  },
  {
    idx: 6,
    num: "07",
    id: "mitochondrial_dysfunction",
    label: "Mitochondrial Dysfunction",
    short: "Mitochondria",
    img: "/images/platform/hallmarks/07-mitochondria.jpg",
    imgAlt: "NIH fluorescence microscopy of human fibroblast mitochondrial networks",
    zoomClass: "scale-[1.08]",
    posClass: "object-center",
    note: "ATP output & mitochondrial renewal",
    modality: "NIH Fluorescence Microscopy",
  },
  {
    idx: 7,
    num: "08",
    id: "cellular_senescence",
    label: "Cellular Senescence",
    short: "Senescence",
    img: "/images/platform/hallmarks/08-senescence.jpg",
    imgAlt: "Dual-channel immunofluorescence microscopy of human HEK-293 cellular matrix",
    zoomClass: "scale-[1.08]",
    posClass: "object-center",
    note: "Clearance of lingering aged cells",
    modality: "Immunofluorescence",
  },
  {
    idx: 8,
    num: "09",
    id: "stem_cell_exhaustion",
    label: "Stem Cell Exhaustion",
    short: "Stem Cells",
    img: "/images/platform/hallmarks/09-stem-cell.jpg",
    imgAlt: "Fluorescence microscopy of GFP-labeled neural progenitor networks",
    zoomClass: "scale-[1.08]",
    posClass: "object-center",
    note: "Regenerative progenitor vitality",
    modality: "GFP Fluorescence",
  },
  {
    idx: 9,
    num: "10",
    id: "altered_communication",
    label: "Intercellular Signaling",
    short: "Signaling",
    img: "/images/platform/hallmarks/10-signaling.jpg",
    imgAlt: "Confocal microscopy of Purkinje neuron dendritic arborization",
    zoomClass: "scale-[1.06]",
    posClass: "object-center",
    note: "Neural & systemic tissue crosstalk",
    modality: "Confocal Microscopy",
  },
  {
    idx: 10,
    num: "11",
    id: "chronic_inflammation",
    label: "Chronic Inflammation",
    short: "Inflammation",
    img: "/images/platform/hallmarks/11-inflammation.jpg",
    imgAlt: "False-colored Leo 1550 scanning electron micrograph of an activated immune neutrophil",
    zoomClass: "scale-[1.16]",
    posClass: "object-right-top",
    note: "Calming inflammaging cascades",
    modality: "Leo 1550 Scanning Electron",
  },
  {
    idx: 11,
    num: "12",
    id: "dysbiosis",
    label: "Gut Dysbiosis",
    short: "Microbiome",
    img: "/images/platform/hallmarks/12-dysbiosis.jpg",
    imgAlt: "High-magnification optical microscopy of intestinal mucosal villi architecture",
    zoomClass: "scale-[1.38]",
    posClass: "object-center",
    note: "Mucosal barrier & metabolite axis",
    modality: "Optical Histology",
  },
];

const INDIVIDUAL_COMPOUNDS: CompoundNode[] = [
  {
    id: "apigenin",
    pairId: "apigenin_nad",
    name: "Apigenin",
    sub: "Chamomile Flavonoid",
    polarity: "inhibit",
    roleTag: "CD38 BLOCKER",
  },
  {
    id: "nr_nmn",
    pairId: "apigenin_nad",
    name: "NR / NMN",
    sub: "NAD+ Precursor",
    polarity: "activate",
    roleTag: "NAD+ FUEL",
  },
  {
    id: "curcumin",
    pairId: "curcumin_piperine",
    name: "Curcumin",
    sub: "Turmeric Polyphenol",
    polarity: "activate",
    roleTag: "ACTIVE AGENT",
  },
  {
    id: "piperine",
    pairId: "curcumin_piperine",
    name: "Piperine",
    sub: "Black Pepper Alkaloid",
    polarity: "inhibit",
    roleTag: "ENZYME BRAKE",
  },
  {
    id: "urolithin_a",
    pairId: "urolithin_coq10",
    name: "Urolithin A",
    sub: "Mitophagy Metabolite",
    polarity: "activate",
    roleTag: "MITOPHAGY",
  },
  {
    id: "coq10",
    pairId: "urolithin_coq10",
    name: "CoQ10",
    sub: "Ubiquinol Coenzyme",
    polarity: "activate",
    roleTag: "ATP CARRIER",
  },
  {
    id: "fisetin",
    pairId: "fisetin_quercetin",
    name: "Fisetin",
    sub: "Senolytic Flavonol",
    polarity: "inhibit",
    roleTag: "SCAP BLOCKER",
  },
  {
    id: "quercetin",
    pairId: "fisetin_quercetin",
    name: "Quercetin",
    sub: "Bioactive Flavonoid",
    polarity: "activate",
    roleTag: "CO-FACTOR",
  },
];

const SYNERGY_PAIRS: SynergyPairSpec[] = [
  {
    id: "apigenin_nad",
    shortLabel: "Apigenin + NR/NMN",
    pairIndices: [0, 1],
    activated: [
      {
        id: "act0",
        mode: "activate",
        badge: "↑ FUELED",
        title: "NAD+ Salvage Pool",
        desc: "NR / NMN replenishes cellular NAD+ reserves now shielded from rapid enzyme drain.",
      },
      {
        id: "act1",
        mode: "activate",
        badge: "↑ ACTIVATED",
        title: "SIRT1 & Autophagy Drive",
        desc: "Sustained NAD+ powers sirtuins, accelerating protein maintenance and cellular cleanup.",
      },
    ],
    inhibited: [
      {
        id: "inh0",
        mode: "inhibit",
        badge: "⊣ STOPPED",
        title: "CD38 Enzyme Drain",
        desc: "Apigenin inhibits CD38, stopping the primary enzyme that breaks down NAD+ with age.",
      },
      {
        id: "inh1",
        mode: "inhibit",
        badge: "⊣ SLOWED",
        title: "NF-κB Cytokine Cascade",
        desc: "Dampens chronic inflammatory signaling for calmer overnight cellular restoration.",
      },
    ],
    edgesCompToPw: [
      { from: 1, to: "act0", mode: "activate" },
      { from: 1, to: "act1", mode: "activate" },
      { from: 0, to: "inh0", mode: "inhibit", badgeT: 0.45 },
      { from: 0, to: "inh1", mode: "inhibit", badgeT: 0.62 },
    ],
    edgesPwToHm: [
      { from: "act0", to: 6, mode: "activate" },
      { from: "act1", to: 3, mode: "activate" },
      { from: "act1", to: 4, mode: "activate" },
      { from: "inh0", to: 6, mode: "inhibit", badgeT: 0.44 },
      { from: "inh1", to: 10, mode: "inhibit", badgeT: 0.56 },
    ],
    engagedHallmarks: {
      3: { status: "↑ ENGAGED", mode: "activate" },
      4: { status: "↑ ENGAGED", mode: "activate" },
      6: { status: "↑ ENGAGED", mode: "activate" },
      10: { status: "⊣ CALMED", mode: "inhibit" },
    },
    domains: "Sleep · Energy · Cellular Repair",
    citationLabel: "Apigenin & NAD+ Aging Prior — NIH PMC",
    citationUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10929570/",
  },
  {
    id: "curcumin_piperine",
    shortLabel: "Curcumin + Piperine",
    pairIndices: [2, 3],
    activated: [
      {
        id: "act0",
        mode: "activate",
        badge: "↑ AMPLIFIED",
        title: "Bioactive Uptake ×20",
        desc: "Shielded from early breakdown, plasma curcumin climbs up to 2,000% higher.",
      },
      {
        id: "act1",
        mode: "activate",
        badge: "↑ ACTIVATED",
        title: "Nrf2 Antioxidant Defense",
        desc: "Activates master cellular stress-response pathways for mitochondrial resilience.",
      },
    ],
    inhibited: [
      {
        id: "inh0",
        mode: "inhibit",
        badge: "⊣ SLOWED",
        title: "CYP3A4 / UGT Breakdown",
        desc: "Piperine puts a molecular brake on intestinal & liver glucuronidation enzymes.",
      },
      {
        id: "inh1",
        mode: "inhibit",
        badge: "⊣ BLOCKED",
        title: "NF-κB / COX-2 Inflammation",
        desc: "High-bioavailability curcumin quiets persistent inflammatory cascades across tissues.",
      },
    ],
    edgesCompToPw: [
      { from: 2, to: "act0", mode: "activate" },
      { from: 2, to: "act1", mode: "activate" },
      { from: 3, to: "act0", mode: "activate" },
      { from: 3, to: "inh0", mode: "inhibit", badgeT: 0.46 },
      { from: 2, to: "inh1", mode: "inhibit", badgeT: 0.62 },
    ],
    edgesPwToHm: [
      { from: "act0", to: 11, mode: "activate" },
      { from: "act1", to: 4, mode: "activate" },
      { from: "act1", to: 6, mode: "activate" },
      { from: "inh0", to: 11, mode: "inhibit", badgeT: 0.36 },
      { from: "inh1", to: 10, mode: "inhibit", badgeT: 0.58 },
    ],
    engagedHallmarks: {
      4: { status: "↑ ENGAGED", mode: "activate" },
      6: { status: "↑ ENGAGED", mode: "activate" },
      10: { status: "⊣ CALMED", mode: "inhibit" },
      11: { status: "⊣ PROTECTED", mode: "inhibit" },
    },
    domains: "Recovery · Immunity · Gut Axis",
    citationLabel: "Curcumin Longevity Review — NIH PMC",
    citationUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11009219/",
  },
  {
    id: "urolithin_coq10",
    shortLabel: "Urolithin A + CoQ10",
    pairIndices: [4, 5],
    activated: [
      {
        id: "act0",
        mode: "activate",
        badge: "↑ ACTIVATED",
        title: "PINK1 / Parkin Mitophagy",
        desc: "Urolithin A tags and recycles worn, leaky mitochondria so fresh ones take over.",
      },
      {
        id: "act1",
        mode: "activate",
        badge: "↑ AMPLIFIED",
        title: "ATP Electron Transport",
        desc: "CoQ10 ferries electrons cleanly inside renewed mitochondria for sustained cellular energy.",
      },
    ],
    inhibited: [
      {
        id: "inh0",
        mode: "inhibit",
        badge: "⊣ SLOWED",
        title: "Mitochondrial ROS Exhaust",
        desc: "Cuts oxidative free-radical leakage that corrodes cellular proteins and membranes.",
      },
      {
        id: "inh1",
        mode: "inhibit",
        badge: "⊣ BLOCKED",
        title: "Bioenergetic Stalling",
        desc: "Prevents ATP collapse that pushes stressed tissue cells toward premature senescence.",
      },
    ],
    edgesCompToPw: [
      { from: 4, to: "act0", mode: "activate" },
      { from: 5, to: "act1", mode: "activate" },
      { from: 5, to: "inh0", mode: "inhibit", badgeT: 0.45 },
      { from: 4, to: "inh1", mode: "inhibit", badgeT: 0.6 },
    ],
    edgesPwToHm: [
      { from: "act0", to: 4, mode: "activate" },
      { from: "act0", to: 6, mode: "activate" },
      { from: "act1", to: 6, mode: "activate" },
      { from: "inh0", to: 3, mode: "inhibit", badgeT: 0.42 },
      { from: "inh1", to: 7, mode: "inhibit", badgeT: 0.56 },
    ],
    engagedHallmarks: {
      3: { status: "↑ ENGAGED", mode: "activate" },
      4: { status: "↑ ENGAGED", mode: "activate" },
      6: { status: "↑ ENGAGED", mode: "activate" },
      7: { status: "⊣ SLOWED", mode: "inhibit" },
    },
    domains: "Energy · Muscular Recovery",
    citationLabel: "Urolithin A Mitophagy Study — Taylor & Francis",
    citationUrl: "https://www.tandfonline.com/doi/full/10.1080/15548627.2025.2561073",
  },
  {
    id: "fisetin_quercetin",
    shortLabel: "Fisetin + Quercetin",
    pairIndices: [6, 7],
    activated: [
      {
        id: "act0",
        mode: "activate",
        badge: "↑ TRIGGERED",
        title: "Selective Senescent Clearance",
        desc: "Dual pathway inhibition restores clean, natural clearance of lingering aged cells.",
      },
      {
        id: "act1",
        mode: "activate",
        badge: "↑ ACTIVATED",
        title: "Tissue Renewal & Proteostasis",
        desc: "Frees local stem cell niches and supports youthful protein quality control.",
      },
    ],
    inhibited: [
      {
        id: "inh0",
        mode: "inhibit",
        badge: "⊣ BLOCKED",
        title: "PI3K / AKT Survival Shield",
        desc: "Fisetin blocks anti-apoptotic survival defenses inside lingering senescent cells.",
      },
      {
        id: "inh1",
        mode: "inhibit",
        badge: "⊣ SILENCED",
        title: "SASP Inflammatory Signal",
        desc: "Quercetin dampens toxic inflammatory cytokines secreted into neighboring tissue.",
      },
    ],
    edgesCompToPw: [
      { from: 7, to: "act0", mode: "activate" },
      { from: 7, to: "act1", mode: "activate" },
      { from: 6, to: "inh0", mode: "inhibit", badgeT: 0.44 },
      { from: 7, to: "inh1", mode: "inhibit", badgeT: 0.6 },
    ],
    edgesPwToHm: [
      { from: "act0", to: 7, mode: "activate" },
      { from: "act1", to: 3, mode: "activate" },
      { from: "act1", to: 8, mode: "activate" },
      { from: "inh0", to: 7, mode: "inhibit", badgeT: 0.42 },
      { from: "inh1", to: 10, mode: "inhibit", badgeT: 0.56 },
    ],
    engagedHallmarks: {
      3: { status: "↑ ENGAGED", mode: "activate" },
      7: { status: "⊣ CLEARED", mode: "inhibit" },
      8: { status: "↑ ENGAGED", mode: "activate" },
      10: { status: "⊣ SILENCED", mode: "inhibit" },
    },
    domains: "Recovery · Immunity · Stem Vitality",
    citationLabel: "Fisetin Senotherapeutic Blueprint — NIH PMC",
    citationUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11914956/",
  },
];

interface StageGeometry {
  height: number;
  compYs: number[];
  pwYs: Record<"act0" | "act1" | "inh0" | "inh1", number>;
  hmYs: number[];
  bracketTop: number;
  bracketHeight: number;
}

const DEFAULT_GEOMETRY: StageGeometry = {
  height: 700,
  compYs: [38, 126, 214, 302, 390, 478, 566, 654],
  pwYs: { act0: 118, act1: 256, inh0: 454, inh1: 592 },
  hmYs: [16, 51, 86, 152, 260, 326, 392, 458, 493, 528, 594, 660],
  bracketTop: 38,
  bracketHeight: 88,
};

function cubicPoint(
  t: number,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  x3: number,
  y3: number
) {
  const mt = 1 - t;
  const x =
    mt * mt * mt * x0 +
    3 * mt * mt * t * x1 +
    3 * mt * t * t * x2 +
    t * t * t * x3;
  const y =
    mt * mt * mt * y0 +
    3 * mt * mt * t * y1 +
    3 * mt * t * t * y2 +
    t * t * t * y3;
  return { x, y };
}

function renderHorizontalEdge(
  key: string,
  y1: number,
  y2: number,
  mode: Polarity | "ghost",
  gradId: string,
  badgeT?: number
) {
  const W = 116;
  const cx1 = W * 0.48;
  const cx2 = W * 0.52;

  if (mode === "ghost") {
    return (
      <path
        key={key}
        d={`M 0 ${y1.toFixed(1)} C ${cx1.toFixed(1)} ${y1.toFixed(1)}, ${cx2.toFixed(1)} ${y2.toFixed(1)}, ${W} ${y2.toFixed(1)}`}
        fill="none"
        stroke="rgba(18,23,22,0.065)"
        strokeWidth="1.15"
      />
    );
  }

  if (mode === "inhibit") {
    const endX = W - 6;
    const d = `M 0 ${y1.toFixed(1)} C ${cx1.toFixed(1)} ${y1.toFixed(1)}, ${cx2.toFixed(1)} ${y2.toFixed(1)}, ${endX} ${y2.toFixed(1)}`;
    const pt =
      badgeT !== undefined
        ? cubicPoint(badgeT, 0, y1, cx1, y1, cx2, y2, endX, y2)
        : null;

    return (
      <g key={key}>
        <path
          d={d}
          fill="none"
          stroke="rgba(234,88,12,0.14)"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <path
          d={d}
          fill="none"
          stroke="#C2410C"
          strokeWidth="2.3"
          strokeDasharray="6 4"
        />
        <line
          x1={endX + 1}
          y1={y2 - 8}
          x2={endX + 1}
          y2={y2 + 8}
          stroke="#C2410C"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx={3} cy={y1} r={3.4} fill="#C2410C" />
        {pt && (
          <g>
            <circle
              cx={pt.x}
              cy={pt.y}
              r={8.5}
              fill="#FFF7ED"
              stroke="#C2410C"
              strokeWidth="1.5"
            />
            <line
              x1={pt.x - 3.8}
              y1={pt.y}
              x2={pt.x + 2.3}
              y2={pt.y}
              stroke="#C2410C"
              strokeWidth="1.5"
            />
            <line
              x1={pt.x + 2.3}
              y1={pt.y - 3.4}
              x2={pt.x + 2.3}
              y2={pt.y + 3.4}
              stroke="#C2410C"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>
        )}
      </g>
    );
  }

  // Activate: solid luminous emerald path + arrowhead
  const endX = W - 9;
  const d = `M 0 ${y1.toFixed(1)} C ${cx1.toFixed(1)} ${y1.toFixed(1)}, ${cx2.toFixed(1)} ${y2.toFixed(1)}, ${endX} ${y2.toFixed(1)}`;
  return (
    <g key={key}>
      <path
        d={d}
        fill="none"
        stroke="rgba(16,185,129,0.20)"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <path
        d={d}
        fill="none"
        stroke={`url(#${gradId})`}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <polygon
        points={`${endX - 1},${(y2 - 4.8).toFixed(1)} ${W - 1},${y2.toFixed(1)} ${endX - 1},${(y2 + 4.8).toFixed(1)}`}
        fill="#047857"
      />
      <circle cx={3} cy={y1} r={3.4} fill="#047857" />
    </g>
  );
}

export function SynergyGraphExplorer() {
  const [activePairId, setActivePairId] = useState<string>("apigenin_nad");
  const [inspectedNeutralIdx, setInspectedNeutralIdx] = useState<number | null>(
    null
  );
  const [geom, setGeom] = useState<StageGeometry>(DEFAULT_GEOMETRY);

  const gradId = useId().replace(/:/g, "");
  const stageRef = useRef<HTMLDivElement | null>(null);
  const compRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pwRefs = useRef<Record<"act0" | "act1" | "inh0" | "inh1", HTMLDivElement | null>>({
    act0: null,
    act1: null,
    inh0: null,
    inh1: null,
  });
  const hmRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activePair =
    SYNERGY_PAIRS.find((p) => p.id === activePairId) ?? SYNERGY_PAIRS[0];
  const [pairIdxA, pairIdxB] = activePair.pairIndices;
  const compA = INDIVIDUAL_COMPOUNDS[pairIdxA];
  const compB = INDIVIDUAL_COMPOUNDS[pairIdxB];

  const selectPair = useCallback((pairId: string) => {
    setActivePairId(pairId);
    setInspectedNeutralIdx(null);
  }, []);

  const handleHallmarkClick = useCallback(
    (hmIdx: number) => {
      // If engaged in current pair, nothing to switch; if engaged in another pair, switch to it!
      if (activePair.engagedHallmarks[hmIdx]) {
        setInspectedNeutralIdx(null);
        return;
      }
      const matchingPair = SYNERGY_PAIRS.find(
        (p) => p.id !== activePair.id && Boolean(p.engagedHallmarks[hmIdx])
      );
      if (matchingPair) {
        setActivePairId(matchingPair.id);
        setInspectedNeutralIdx(null);
        return;
      }
      // Otherwise let the user inspect this neutral Hallmark's real micrograph inline
      setInspectedNeutralIdx((prev) => (prev === hmIdx ? null : hmIdx));
    },
    [activePair]
  );

  // Measure exact vertical centers of all Desktop stage cards so SVG connectors attach with 0px drift
  const measureGeometry = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const stageRect = stage.getBoundingClientRect();
    if (stageRect.width === 0 || stageRect.height === 0) return;

    const compYs = INDIVIDUAL_COMPOUNDS.map((_, i) => {
      const el = compRefs.current[i];
      if (!el) return DEFAULT_GEOMETRY.compYs[i];
      const r = el.getBoundingClientRect();
      return r.top + r.height / 2 - stageRect.top;
    });

    const pwKeys: Array<"act0" | "act1" | "inh0" | "inh1"> = [
      "act0",
      "act1",
      "inh0",
      "inh1",
    ];
    const pwYs = { ...DEFAULT_GEOMETRY.pwYs };
    pwKeys.forEach((k) => {
      const el = pwRefs.current[k];
      if (el) {
        const r = el.getBoundingClientRect();
        pwYs[k] = r.top + r.height / 2 - stageRect.top;
      }
    });

    const hmYs = HALLMARKS_OF_AGING.map((_, i) => {
      const el = hmRefs.current[i];
      if (!el) return DEFAULT_GEOMETRY.hmYs[i];
      const r = el.getBoundingClientRect();
      return r.top + r.height / 2 - stageRect.top;
    });

    const bracketTop = compYs[pairIdxA];
    const bracketHeight = Math.max(40, compYs[pairIdxB] - compYs[pairIdxA]);

    setGeom({
      height: stageRect.height,
      compYs,
      pwYs,
      hmYs,
      bracketTop,
      bracketHeight,
    });
  }, [pairIdxA, pairIdxB]);

  useLayoutEffect(() => {
    measureGeometry();
    const raf = window.requestAnimationFrame(measureGeometry);
    const stage = stageRef.current;
    if (!stage || typeof ResizeObserver === "undefined") {
      return () => window.cancelAnimationFrame(raf);
    }
    const ro = new ResizeObserver(() => measureGeometry());
    ro.observe(stage);
    return () => {
      window.cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [measureGeometry, activePairId, inspectedNeutralIdx]);

  const engagedList = HALLMARKS_OF_AGING.filter(
    (h) => Boolean(activePair.engagedHallmarks[h.idx])
  );
  const neutralList = HALLMARKS_OF_AGING.filter(
    (h) => !activePair.engagedHallmarks[h.idx]
  );

  // Subtle dormant neural background threads for inactive compounds
  const ghostCompEdges: Array<[number, "act0" | "act1" | "inh0" | "inh1"]> =
    INDIVIDUAL_COMPOUNDS.map((_, i) => i)
      .filter((i) => i !== pairIdxA && i !== pairIdxB)
      .map((i, idx) => [
        i,
        (["act0", "act1", "inh0", "inh1"] as const)[idx % 4],
      ]);

  const ghostHmEdges: Array<["act0" | "act1" | "inh0" | "inh1", number]> =
    neutralList
      .slice(0, 5)
      .map((h, idx) => [
        (["act0", "act1", "inh0", "inh1"] as const)[idx % 4],
        h.idx,
      ]);

  return (
    <div className="space-y-10">
      {/* Concept C Signature Gallery Triptych: Rounded Boxes + Generous White Negative Space + Translucent Frosted Glass Info Docks */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Main Wide Plate (7 cols): Real Depth-Coded Confocal Cytoskeleton + Transparent 4-Column Glass Info Dock */}
        <article className="lg:col-span-7 relative rounded-[20px] overflow-hidden bg-[#070B09] min-h-[420px] sm:min-h-[470px] ring-1 ring-[#121716]/10 shadow-[0_18px_46px_rgba(14,22,19,0.08)] group">
          <Image
            src="/images/platform/confocal-cytoskeleton.jpg"
            alt="Depth-coded confocal fluorescence microscopy of phalloidin-stained actin cytoskeleton filaments"
            fill
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover object-right-top scale-[1.16] origin-top-right transition-transform duration-700 ease-out group-hover:scale-[1.2]"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(6,12,10,0.38) 0%, rgba(6,12,10,0) 28%, rgba(6,12,10,0.08) 58%, rgba(5,10,8,0.52) 100%)",
            }}
          />

          <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
            <span className="platform-specimen-pill inline-flex items-center gap-2 px-3 py-1.5 rounded-full font-mono text-[10px] tracking-[0.11em] uppercase text-white/95">
              <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
              CELLULAR ARCHITECTURE · 12 HALLMARKS OF AGING
            </span>
            <span className="platform-specimen-pill px-3 py-1.5 rounded-full font-mono text-[10px] tracking-[0.09em] uppercase text-white/85">
              LIVING LONGEVITY GRAPH
            </span>
          </div>

          <div className="absolute left-4 right-4 bottom-4">
            <div className="platform-glass-dock rounded-[16px] px-4 py-4 sm:px-6 sm:py-4 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5">
              <div className="sm:border-r sm:border-[#121716]/12 sm:pr-4">
                <div className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#4B5753] mb-1">
                  Knowledge Graph
                </div>
                <div className="text-[22px] sm:text-[24px] font-semibold tracking-[-0.025em] text-[#121716] leading-none">
                  180+
                </div>
                <div className="text-[11px] text-[#3F4A46] mt-1">
                  Canonical modalities
                </div>
              </div>

              <div className="sm:border-r sm:border-[#121716]/12 sm:pr-4">
                <div className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#4B5753] mb-1">
                  Biological Space
                </div>
                <div className="text-[22px] sm:text-[24px] font-semibold tracking-[-0.025em] text-[#121716] leading-none">
                  12 × 8
                </div>
                <div className="text-[11px] text-[#3F4A46] mt-1">
                  Hallmarks of Aging &amp; pathways
                </div>
              </div>

              <div className="sm:border-r sm:border-[#121716]/12 sm:pr-4">
                <div className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#4B5753] mb-1">
                  Evidence Priors
                </div>
                <div className="text-[22px] sm:text-[24px] font-semibold tracking-[-0.025em] text-[#121716] leading-none">
                  360+
                </div>
                <div className="text-[11px] text-[#3F4A46] mt-1">
                  Verified PubMed PMIDs
                </div>
              </div>

              <div>
                <div className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#4B5753] mb-1">
                  Human Proof Loop
                </div>
                <div className="text-[22px] sm:text-[24px] font-semibold tracking-[-0.025em] text-[#047857] leading-none">
                  Closed-Loop
                </div>
                <div className="text-[11px] text-[#3F4A46] mt-1">
                  LEVL Protocol Outcomes
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Right Stacked Unique Real Microscopy Plates (5 cols) */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
          <article className="relative rounded-[20px] overflow-hidden bg-[#080B10] min-h-[225px] ring-1 ring-[#121716]/10 shadow-[0_14px_36px_rgba(14,22,19,0.08)] group">
            <Image
              src="/images/platform/zeiss-neurons.jpg"
              alt="Fluorescence z-stack microscopy of primary cortical neural networks"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-left-top scale-[1.12] origin-top-left transition-transform duration-700 ease-out group-hover:scale-[1.16]"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(180deg, rgba(8,11,16,0.34) 0%, rgba(8,11,16,0) 35%, rgba(8,11,16,0.45) 100%)",
              }}
            />
            <span className="platform-specimen-pill absolute top-3.5 left-3.5 inline-flex items-center gap-2 px-3 py-1 rounded-full font-mono text-[9.5px] tracking-[0.11em] uppercase text-white/95">
              <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
              NEURAL &amp; CELLULAR SIGNALING
            </span>

            <div className="absolute left-3.5 right-3.5 bottom-3.5">
              <div className="platform-glass-dock--airy rounded-[13px] px-4 py-3">
                <div className="font-serif text-[19px] leading-snug text-[#121716]">
                  Mapping how compounds protect living networks.
                </div>
                <div className="font-mono text-[9.5px] uppercase tracking-[0.09em] text-[#4B5753] mt-0.5">
                  MECHANISMS LINKED TO SLEEP, COGNITION &amp; CELLULAR REPAIR
                </div>
              </div>
            </div>
          </article>

          <article className="relative rounded-[20px] overflow-hidden bg-[#0F1B12] min-h-[225px] ring-1 ring-[#121716]/10 shadow-[0_14px_36px_rgba(14,22,19,0.08)] group">
            <Image
              src="/images/platform/moss-chloroplasts.jpg"
              alt="Live microscopic view of luminous emerald plant leaf cells and chloroplasts"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(180deg, rgba(10,18,12,0.34) 0%, rgba(10,18,12,0) 35%, rgba(10,18,12,0.42) 100%)",
              }}
            />
            <span className="platform-specimen-pill absolute top-3.5 left-3.5 inline-flex items-center gap-2 px-3 py-1 rounded-full font-mono text-[9.5px] tracking-[0.11em] uppercase text-white/95">
              <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
              BOTANICAL BIOACTIVES · CELLULAR ENERGY
            </span>

            <div className="absolute left-3.5 right-3.5 bottom-3.5">
              <div className="platform-glass-dock--airy rounded-[13px] px-4 py-3 flex items-center justify-between gap-3">
                <div>
                  <div className="font-serif text-[19px] leading-snug text-[#121716]">
                    Nature’s defense molecules, scored for humans.
                  </div>
                  <div className="font-mono text-[9.5px] uppercase tracking-[0.09em] text-[#4B5753] mt-0.5">
                    EXPLICIT NEUTRAL PATHWAY DISCIPLINE · UPDATED BY HUMAN DATA
                  </div>
                </div>
                <span className="shrink-0 font-mono text-[10px] font-medium px-2.5 py-1 rounded-full bg-[#121716] text-white tracking-[0.06em]">
                  LIVE
                </span>
              </div>
            </div>
          </article>
        </div>
      </div>

      {/* ================================================================== */}
      {/* INTERACTIVE 3-STAGE BIOLOGICAL CIRCUIT (VARIANT A + C HYBRID)      */}
      {/* Individual Compounds -> Grouped Polarity Pathways -> 12 Hallmarks of Aging */}
      {/* ================================================================== */}
      <div className="rounded-[22px] bg-[#F8F9F7] border border-[#E2E6E2] p-4 sm:p-7 lg:p-8 shadow-[0_14px_38px_rgba(14,22,19,0.04)]">
        {/* Top Header + Biochemical Signaling Legend */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4 pb-5 border-b border-[#121716]/10">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.13em] text-[#047857] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              INTERACTIVE SYNERGY CIRCUIT · LIVING LONGEVITY GRAPH
            </div>
            <h3 className="font-serif text-[28px] sm:text-[36px] font-light leading-[1.06] tracking-[-0.025em] text-[#121716]">
              Compounds → Pathways →{" "}
              <em className="italic text-[#047857]">Hallmarks of Aging.</em>
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div
              className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-start gap-2.5 sm:gap-3.5 rounded-full bg-white border border-[#E2E6E2] px-3 sm:px-3.5 py-1.5 sm:py-2 font-mono text-[8.5px] sm:text-[9.5px] tracking-[0.05em] whitespace-nowrap"
              aria-label="Biological pathway signaling legend"
            >
              <span className="inline-flex items-center gap-1.5 sm:gap-2 text-[#047857] font-medium">
                <svg
                  width="22"
                  height="10"
                  viewBox="0 0 26 10"
                  aria-hidden="true"
                >
                  <line
                    x1="0"
                    y1="5"
                    x2="19"
                    y2="5"
                    stroke="#047857"
                    strokeWidth="2.2"
                  />
                  <polygon points="18,1.5 25.5,5 18,8.5" fill="#047857" />
                </svg>
                ACTIVATES / FUELS
              </span>
              <span className="w-px h-3 bg-[#121716]/12" />
              <span className="inline-flex items-center gap-1.5 sm:gap-2 text-[#C2410C] font-medium">
                <svg
                  width="22"
                  height="12"
                  viewBox="0 0 26 12"
                  aria-hidden="true"
                >
                  <line
                    x1="0"
                    y1="6"
                    x2="21"
                    y2="6"
                    stroke="#C2410C"
                    strokeWidth="2.2"
                    strokeDasharray="4 3"
                  />
                  <line
                    x1="22"
                    y1="1.5"
                    x2="22"
                    y2="10.5"
                    stroke="#C2410C"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                </svg>
                STOPS / SLOWS (⊣)
              </span>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* DESKTOP VIEW (lg+): 3-COLUMN LIVE SVG BIOLOGICAL CIRCUIT       */}
        {/* ============================================================== */}
        <div className="hidden lg:block pt-5">
          {/* Aligned Column Headers */}
          <div className="grid grid-cols-[224px_minmax(72px,106px)_292px_minmax(72px,106px)_minmax(0,1fr)] items-center mb-3">
            <div className="font-mono text-[9.5px] tracking-[0.12em] uppercase text-[#64706B]">
              <span className="text-[#047857] font-semibold mr-1.5">01</span>
              INDIVIDUAL COMPOUNDS
            </div>
            <div />
            <div className="font-mono text-[9.5px] tracking-[0.12em] uppercase text-[#64706B]">
              <span className="text-[#047857] font-semibold mr-1.5">02</span>
              BIOLOGICAL PATHWAYS
            </div>
            <div />
            <div className="font-mono text-[9.5px] tracking-[0.12em] uppercase text-[#64706B] flex items-center justify-between">
              <span>
                <span className="text-[#047857] font-semibold mr-1.5">03</span>
                12 HALLMARKS OF AGING
              </span>
              <span className="text-[9px] text-[#7A8681] font-normal">
                CLICK ANY HALLMARK TO INSPECT
              </span>
            </div>
          </div>

          {/* Measured 5-Track Circuit Stage */}
          <div
            ref={stageRef}
            className="grid grid-cols-[224px_minmax(72px,106px)_292px_minmax(72px,106px)_minmax(0,1fr)] items-stretch"
          >
            {/* COLUMN 1: 8 Individual Compounds + Dynamic Synergy Bracket */}
            <div className="relative flex flex-col justify-between gap-2.5 pl-4">
              {/* Dynamic vertical '+' synergy bracket joining the 2 active individual compounds */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1 w-2.5 border-l-2 border-t-2 border-b-2 border-[#047857] rounded-l-[6px] transition-all duration-300"
                style={{
                  top: `${geom.bracketTop}px`,
                  height: `${geom.bracketHeight}px`,
                }}
              >
                <span className="absolute -left-[11px] top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-[#047857] text-white font-mono text-[12px] font-semibold flex items-center justify-center shadow-[0_4px_12px_rgba(4,120,87,0.32)]">
                  +
                </span>
              </div>

              {INDIVIDUAL_COMPOUNDS.map((comp, idx) => {
                const isActive = comp.pairId === activePair.id;
                const isInhibit = comp.polarity === "inhibit";
                return (
                  <button
                    key={comp.id}
                    ref={(el) => {
                      compRefs.current[idx] = el;
                    }}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => selectPair(comp.pairId)}
                    className={`w-full text-left rounded-[13px] px-3.5 py-2.5 min-h-[72px] flex flex-col justify-center transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#047857] ${
                      isActive
                        ? isInhibit
                          ? "bg-white border-[1.5px] border-[#C2410C] shadow-[0_10px_24px_rgba(194,65,12,0.11)]"
                          : "bg-white border-[1.5px] border-[#047857] shadow-[0_10px_24px_rgba(4,120,87,0.12)]"
                        : "bg-white/75 border border-[#E2E6E2] opacity-70 hover:opacity-100 hover:border-[#047857]/40"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="text-[14px] font-semibold text-[#121716] leading-tight">
                        {comp.name}
                      </span>
                      {isActive && (
                        <span
                          className={`font-mono text-[8px] font-semibold tracking-[0.07em] px-2 py-0.5 rounded-full shrink-0 ${
                            isInhibit
                              ? "bg-[#C2410C]/10 text-[#C2410C]"
                              : "bg-[#047857]/10 text-[#047857]"
                          }`}
                        >
                          {comp.roleTag}
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-[#5B6863] mt-0.5 leading-snug">
                      {comp.sub}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* SVG CONNECTOR 1: Individual Compounds -> Grouped Biological Pathways */}
            <div className="relative" aria-hidden="true">
              <svg
                viewBox={`0 0 116 ${Math.max(100, geom.height)}`}
                preserveAspectRatio="none"
                className="w-full h-full block overflow-visible"
              >
                <defs>
                  <linearGradient
                    id={`${gradId}-1`}
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="0"
                  >
                    <stop offset="0%" stopColor="#047857" />
                    <stop offset="100%" stopColor="#10B981" />
                  </linearGradient>
                </defs>
                {ghostCompEdges.map(([cIdx, pwId], idx) =>
                  renderHorizontalEdge(
                    `g1-${idx}`,
                    geom.compYs[cIdx],
                    geom.pwYs[pwId],
                    "ghost",
                    `${gradId}-1`
                  )
                )}
                {activePair.edgesCompToPw.map((edge, idx) =>
                  renderHorizontalEdge(
                    `e1-${activePair.id}-${idx}`,
                    geom.compYs[edge.from as number],
                    geom.pwYs[edge.to as "act0" | "act1" | "inh0" | "inh1"],
                    edge.mode,
                    `${gradId}-1`,
                    edge.badgeT
                  )
                )}
              </svg>
            </div>

            {/* COLUMN 2: Grouped Biological Pathways (C's Polarity Zones + A's Individually Labelled Cards) */}
            <div className="flex flex-col justify-between gap-4">
              {/* Top Zone: Activated / Fueled (Emerald Stream) */}
              <div className="flex-1 rounded-[18px] bg-gradient-to-b from-[#047857]/[0.06] to-[#10B981]/[0.025] border border-[#047857]/24 p-3.5 flex flex-col gap-2.5">
                <div className="flex items-center justify-between font-mono text-[9px] font-semibold tracking-[0.1em] text-[#047857] px-0.5">
                  <span>▲ ACTIVATED / FUELED</span>
                  <span className="text-[#047857]/70 font-normal">
                    EMERALD STREAM
                  </span>
                </div>
                <div className="flex-1 flex flex-col justify-between gap-2.5">
                  {activePair.activated.map((pw) => (
                    <div
                      key={pw.id}
                      ref={(el) => {
                        pwRefs.current[pw.id] = el;
                      }}
                      className="flex-1 rounded-[13px] bg-white border border-[#047857]/28 p-3.5 shadow-[0_6px_16px_rgba(4,120,87,0.06)] flex flex-col justify-center"
                    >
                      <span className="inline-flex self-start font-mono text-[8.5px] font-semibold tracking-[0.09em] px-2 py-0.5 rounded-full bg-[#047857]/10 text-[#047857] mb-1.5">
                        {pw.badge}
                      </span>
                      <div className="font-serif text-[18px] text-[#121716] leading-tight">
                        {pw.title}
                      </div>
                      <p className="text-[11.5px] leading-[1.42] text-[#4B5753] mt-1">
                        {pw.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Zone: Stopped / Slowed (Copper Brake Stream) */}
              <div className="flex-1 rounded-[18px] bg-gradient-to-b from-[#C2410C]/[0.06] to-[#EA580C]/[0.025] border border-dashed border-[#C2410C]/40 p-3.5 flex flex-col gap-2.5">
                <div className="flex items-center justify-between font-mono text-[9px] font-semibold tracking-[0.1em] text-[#C2410C] px-0.5">
                  <span>⊘ STOPPED / SLOWED (⊣)</span>
                  <span className="text-[#C2410C]/70 font-normal">
                    BRAKE STREAM
                  </span>
                </div>
                <div className="flex-1 flex flex-col justify-between gap-2.5">
                  {activePair.inhibited.map((pw) => (
                    <div
                      key={pw.id}
                      ref={(el) => {
                        pwRefs.current[pw.id] = el;
                      }}
                      className="flex-1 rounded-[13px] bg-white border border-[#C2410C]/28 p-3.5 shadow-[0_6px_16px_rgba(194,65,12,0.05)] flex flex-col justify-center"
                    >
                      <span className="inline-flex self-start font-mono text-[8.5px] font-semibold tracking-[0.09em] px-2 py-0.5 rounded-full bg-[#C2410C]/10 text-[#C2410C] mb-1.5">
                        {pw.badge}
                      </span>
                      <div className="font-serif text-[18px] text-[#121716] leading-tight">
                        {pw.title}
                      </div>
                      <p className="text-[11.5px] leading-[1.42] text-[#4B5753] mt-1">
                        {pw.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* SVG CONNECTOR 2: Grouped Biological Pathways -> 12 Hallmarks of Aging */}
            <div className="relative" aria-hidden="true">
              <svg
                viewBox={`0 0 116 ${Math.max(100, geom.height)}`}
                preserveAspectRatio="none"
                className="w-full h-full block overflow-visible"
              >
                <defs>
                  <linearGradient
                    id={`${gradId}-2`}
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="0"
                  >
                    <stop offset="0%" stopColor="#047857" />
                    <stop offset="100%" stopColor="#10B981" />
                  </linearGradient>
                </defs>
                {ghostHmEdges.map(([pwId, hIdx], idx) =>
                  renderHorizontalEdge(
                    `g2-${idx}`,
                    geom.pwYs[pwId],
                    geom.hmYs[hIdx],
                    "ghost",
                    `${gradId}-2`
                  )
                )}
                {activePair.edgesPwToHm.map((edge, idx) =>
                  renderHorizontalEdge(
                    `e2-${activePair.id}-${idx}`,
                    geom.pwYs[edge.from as "act0" | "act1" | "inh0" | "inh1"],
                    geom.hmYs[edge.to as number],
                    edge.mode,
                    `${gradId}-2`,
                    edge.badgeT
                  )
                )}
              </svg>
            </div>

            {/* COLUMN 3: All 12 Hallmarks of Aging (Engaged Expand into Vibrant Real Microscopy Cards with More-Transparent Glass!) */}
            <div className="flex flex-col justify-between gap-1.5">
              {HALLMARKS_OF_AGING.map((h) => {
                const engaged = activePair.engagedHallmarks[h.idx];
                const isInspectedNeutral = inspectedNeutralIdx === h.idx;
                const isExpanded = Boolean(engaged) || isInspectedNeutral;
                const isCalmed = engaged?.mode === "inhibit";

                if (isExpanded) {
                  return (
                    <button
                      key={h.id}
                      ref={(el) => {
                        hmRefs.current[h.idx] = el;
                      }}
                      type="button"
                      onClick={() => handleHallmarkClick(h.idx)}
                      className={`group relative w-full text-left h-[106px] rounded-[15px] overflow-hidden bg-[#070C0A] transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#047857] ${
                        isInspectedNeutral
                          ? "border-2 border-[#121716]/45 shadow-[0_12px_26px_rgba(18,23,22,0.14)]"
                          : isCalmed
                            ? "border-2 border-[#C2410C] shadow-[0_12px_28px_rgba(194,65,12,0.16)]"
                            : "border-2 border-[#047857] shadow-[0_12px_28px_rgba(4,120,87,0.18)]"
                      }`}
                    >
                      <Image
                        src={h.img}
                        alt={h.imgAlt}
                        fill
                        sizes="(max-width: 1440px) 38vw, 520px"
                        className={`object-cover ${h.posClass} ${h.zoomClass} transition-transform duration-500 group-hover:scale-[1.24]`}
                      />
                      {/* Subtle dark vignette strictly at top/bottom corners for clean optical framing */}
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(6,10,8,0.22) 0%, rgba(6,10,8,0) 40%, rgba(6,10,8,0.24) 100%)",
                        }}
                      />

                      <span
                        className={`absolute top-2 right-2.5 z-10 font-mono text-[8.5px] font-semibold tracking-[0.09em] px-2.5 py-0.5 rounded-full bg-[#080E0C]/65 backdrop-blur-md border border-white/20 ${
                          isInspectedNeutral
                            ? "text-white/85"
                            : isCalmed
                              ? "text-[#FDBA74]"
                              : "text-[#A7F3D0]"
                        }`}
                      >
                        {isInspectedNeutral
                          ? "NEUTRAL SPECIMEN"
                          : engaged?.status}
                      </span>

                      {/* More-transparent frosted white glass dock so fluorescence shines through */}
                      <div className="absolute left-2.5 right-2.5 bottom-2 z-10 platform-hallmark-glass rounded-[10px] px-3 py-1.5 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <div className="text-[13.5px] font-semibold text-[#0E1412] leading-tight truncate">
                            <span
                              className={`font-mono text-[10px] mr-1.5 ${
                                isInspectedNeutral
                                  ? "text-[#3F4A46]"
                                  : isCalmed
                                    ? "text-[#C2410C]"
                                    : "text-[#047857]"
                              }`}
                            >
                              {h.num}
                            </span>
                            {h.label}
                          </div>
                          <div className="text-[10.5px] text-[#1D2724] leading-tight truncate mt-0.5">
                            {h.note}
                          </div>
                        </div>
                        <span className="font-mono text-[8.5px] uppercase tracking-[0.06em] text-[#283531] shrink-0 hidden xl:inline">
                          {h.modality}
                        </span>
                      </div>
                    </button>
                  );
                }

                return (
                  <button
                    key={h.id}
                    ref={(el) => {
                      hmRefs.current[h.idx] = el;
                    }}
                    type="button"
                    onClick={() => handleHallmarkClick(h.idx)}
                    className="w-full h-[30px] flex items-center gap-2.5 pl-1 pr-3 rounded-full bg-white/65 border border-[#E4E8E5] text-left opacity-70 hover:opacity-100 hover:bg-white hover:border-[#047857]/35 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#047857]"
                  >
                    <span className="relative w-5 h-5 rounded-full overflow-hidden shrink-0 ring-1 ring-black/10">
                      <Image
                        src={h.img}
                        alt=""
                        fill
                        sizes="24px"
                        className={`object-cover ${h.posClass} ${h.zoomClass}`}
                      />
                    </span>
                    <span className="text-[11.5px] text-[#3F4A46] flex-1 truncate">
                      <span className="font-mono text-[9px] text-[#7A8681] mr-1.5">
                        {h.num}
                      </span>
                      {h.label}
                    </span>
                    <span className="font-mono text-[8.5px] tracking-[0.08em] text-[#7A8681] uppercase">
                      NEUTRAL
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* MOBILE & TABLET VIEW (< lg): VERTICAL CASCADE + 2-WIDE HALLMARKS GRID */}
        {/* ============================================================== */}
        <div className="lg:hidden pt-4 space-y-3.5">
          {/* Step 01: Synergy Pair Switcher + Active Paired Individual Compounds */}
          <div>
            <div className="font-mono text-[9px] tracking-[0.12em] uppercase text-[#64706B] mb-2">
              <span className="text-[#047857] font-semibold mr-1.5">01</span>
              INDIVIDUAL COMPOUNDS (TAP TO SWITCH)
            </div>

            {/* Pair switcher pills */}
            <div className="flex gap-1.5 overflow-x-auto pb-2 -mx-1 px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {SYNERGY_PAIRS.map((pair) => {
                const isSelected = pair.id === activePair.id;
                return (
                  <button
                    key={pair.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => selectPair(pair.id)}
                    className={`shrink-0 px-3 py-1.5 rounded-full text-[11.5px] font-medium transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#121716] text-white shadow-sm"
                        : "bg-white border border-[#DCE2DD] text-[#4B5753]"
                    }`}
                  >
                    {pair.shortLabel}
                  </button>
                );
              })}
            </div>

            {/* Active two individual compounds connected by '+' */}
            <div className="grid grid-cols-[1fr_24px_1fr] items-center gap-1.5 mt-1">
              {[compA, compB].map((comp, idx) => {
                const isInhibit = comp.polarity === "inhibit";
                return (
                  <React.Fragment key={comp.id}>
                    <div
                      className={`rounded-[13px] bg-white px-3 py-2.5 ${
                        isInhibit
                          ? "border-[1.5px] border-[#C2410C] shadow-[0_6px_16px_rgba(194,65,12,0.09)]"
                          : "border-[1.5px] border-[#047857] shadow-[0_6px_16px_rgba(4,120,87,0.10)]"
                      }`}
                    >
                      <div className="text-[13.5px] font-semibold text-[#121716] leading-tight">
                        {comp.name}
                      </div>
                      <div
                        className={`font-mono text-[8.5px] font-semibold tracking-[0.06em] mt-1 ${
                          isInhibit ? "text-[#C2410C]" : "text-[#047857]"
                        }`}
                      >
                        {isInhibit ? `⊣ ${comp.roleTag}` : `↑ ${comp.roleTag}`}
                      </div>
                    </div>
                    {idx === 0 && (
                      <div
                        aria-hidden="true"
                        className="w-6 h-6 rounded-full bg-[#047857] text-white font-mono text-xs font-semibold flex items-center justify-center shadow-sm"
                      >
                        +
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* Crisp Vertical SVG Connector matching active compound polarities */}
          <svg
            viewBox="0 0 360 28"
            className="w-full h-7 block"
            aria-hidden="true"
          >
            {[
              { x: 90, polarity: compA.polarity },
              { x: 270, polarity: compB.polarity },
            ].map(({ x, polarity }) =>
              polarity === "inhibit" ? (
                <g key={x}>
                  <line
                    x1={x}
                    y1="0"
                    x2={x}
                    y2="22"
                    stroke="#C2410C"
                    strokeWidth="2.2"
                    strokeDasharray="4 3"
                  />
                  <line
                    x1={x - 8}
                    y1="23"
                    x2={x + 8}
                    y2="23"
                    stroke="#C2410C"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                </g>
              ) : (
                <g key={x}>
                  <line
                    x1={x}
                    y1="0"
                    x2={x}
                    y2="20"
                    stroke="#047857"
                    strokeWidth="2.2"
                  />
                  <polygon
                    points={`${x - 5},19 ${x},27 ${x + 5},19`}
                    fill="#047857"
                  />
                </g>
              )
            )}
          </svg>

          {/* Step 02: Grouped Polarity Zones (Side-by-Side Activated vs Stopped/Slowed) with Individually Labelled Cards */}
          <div>
            <div className="font-mono text-[9px] tracking-[0.12em] uppercase text-[#64706B] mb-2">
              <span className="text-[#047857] font-semibold mr-1.5">02</span>
              BIOLOGICAL PATHWAYS (GROUPED)
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {/* Emerald Zone */}
              <div className="rounded-[15px] bg-[#047857]/[0.06] border border-[#047857]/24 p-2.5 space-y-2">
                <div className="font-mono text-[8.5px] font-semibold tracking-[0.09em] text-[#047857] px-0.5">
                  ▲ ACTIVATED / FUELED
                </div>
                {activePair.activated.map((pw) => (
                  <div
                    key={pw.id}
                    className="rounded-[11px] bg-white border border-[#047857]/22 p-2.5"
                  >
                    <span className="inline-block font-mono text-[8px] font-semibold tracking-[0.08em] px-1.5 py-0.5 rounded-full bg-[#047857]/10 text-[#047857]">
                      {pw.badge}
                    </span>
                    <div className="font-serif text-[15px] text-[#121716] leading-snug mt-1">
                      {pw.title}
                    </div>
                    <p className="text-[11px] leading-[1.38] text-[#4B5753] mt-0.5">
                      {pw.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* Copper Brake Zone */}
              <div className="rounded-[15px] bg-[#C2410C]/[0.06] border border-dashed border-[#C2410C]/38 p-2.5 space-y-2">
                <div className="font-mono text-[8.5px] font-semibold tracking-[0.09em] text-[#C2410C] px-0.5">
                  ⊘ STOPPED / SLOWED (⊣)
                </div>
                {activePair.inhibited.map((pw) => (
                  <div
                    key={pw.id}
                    className="rounded-[11px] bg-white border border-[#C2410C]/22 p-2.5"
                  >
                    <span className="inline-block font-mono text-[8px] font-semibold tracking-[0.08em] px-1.5 py-0.5 rounded-full bg-[#C2410C]/10 text-[#C2410C]">
                      {pw.badge}
                    </span>
                    <div className="font-serif text-[15px] text-[#121716] leading-snug mt-1">
                      {pw.title}
                    </div>
                    <p className="text-[11px] leading-[1.38] text-[#4B5753] mt-0.5">
                      {pw.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Step 03: 2-WIDE MICROSCOPY GRID FOR ENGAGED HALLMARKS OF AGING */}
          <div>
            <div className="font-mono text-[9px] tracking-[0.12em] uppercase text-[#64706B] mb-2">
              <span className="text-[#047857] font-semibold mr-1.5">03</span>
              {engagedList.length} ENGAGED HALLMARKS OF AGING
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {engagedList.map((h) => {
                const eng = activePair.engagedHallmarks[h.idx];
                const isCalmed = eng?.mode === "inhibit";
                return (
                  <article
                    key={h.id}
                    className={`relative rounded-[14px] overflow-hidden bg-[#070C0A] min-h-[172px] sm:min-h-[195px] ${
                      isCalmed
                        ? "border-2 border-[#C2410C] shadow-[0_8px_20px_rgba(194,65,12,0.14)]"
                        : "border-2 border-[#047857] shadow-[0_8px_20px_rgba(4,120,87,0.16)]"
                    }`}
                  >
                    <Image
                      src={h.img}
                      alt={h.imgAlt}
                      fill
                      sizes="(max-width: 1024px) 48vw, 300px"
                      className={`object-cover ${h.posClass} ${h.zoomClass}`}
                    />
                    <span
                      className={`absolute top-2 right-2 z-10 font-mono text-[8px] font-semibold tracking-[0.07em] px-2 py-0.5 rounded-full bg-[#080E0C]/68 backdrop-blur-md border border-white/20 ${
                        isCalmed ? "text-[#FDBA74]" : "text-[#A7F3D0]"
                      }`}
                    >
                      {eng?.status}
                    </span>

                    {/* More-transparent frosted white glass dock */}
                    <div className="absolute left-2 right-2 bottom-2 z-10 platform-hallmark-glass rounded-[10px] px-2.5 py-2">
                      <div
                        className={`font-mono text-[8px] font-semibold tracking-[0.08em] ${
                          isCalmed ? "text-[#C2410C]" : "text-[#047857]"
                        }`}
                      >
                        HALLMARK {h.num}
                      </div>
                      <div className="text-[12.5px] font-semibold text-[#0E1412] leading-tight mt-0.5">
                        {h.label}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Native <details> Disclosure for the 8 Neutral Hallmarks of Aging (2-wide grid inside!) */}
          <details className="platform-neutral-disclosure rounded-[14px] bg-white border border-[#E2E6E2]">
            <summary className="px-3.5 py-3 flex items-center justify-between gap-2 cursor-pointer select-none font-mono text-[9px] tracking-[0.07em] uppercase text-[#4B5753]">
              <span>
                + {neutralList.length} NEUTRAL HALLMARKS OF AGING
              </span>
              <span className="inline-flex items-center gap-1 text-[#047857] font-medium whitespace-nowrap shrink-0">
                VIEW ALL 12
                <ChevronDown className="w-3.5 h-3.5" />
              </span>
            </summary>
            <div className="px-3 pb-3 pt-2 grid grid-cols-2 gap-2 border-t border-[#E2E6E2]">
              {neutralList.map((h) => (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => handleHallmarkClick(h.idx)}
                  className="relative rounded-[11px] overflow-hidden bg-[#080C0A] h-[102px] text-left border border-[#121716]/12 cursor-pointer"
                >
                  <Image
                    src={h.img}
                    alt={h.imgAlt}
                    fill
                    sizes="(max-width: 1024px) 46vw, 240px"
                    className={`object-cover ${h.posClass} ${h.zoomClass} opacity-85`}
                  />
                  <div className="absolute left-1.5 right-1.5 bottom-1.5 z-10 platform-hallmark-glass rounded-[8px] px-2 py-1.5">
                    <div className="text-[10.5px] font-medium text-[#0E1412] leading-[1.2]">
                      <span className="font-mono text-[8.5px] text-[#3F4A46] mr-1">
                        {h.num}
                      </span>
                      {h.label}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </details>
        </div>

        {/* Bottom Provenance & Literature Citation Bar (Shared Desktop & Mobile) */}
        <div className="mt-6 pt-4 border-t border-[#121716]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#4B5753]">
          <div className="flex items-start sm:items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#047857] shrink-0 mt-0.5 sm:mt-0" />
            <span>
              Non-targeted Hallmarks of Aging are explicitly marked{" "}
              <strong className="font-medium text-[#121716]">Neutral</strong> ·{" "}
              Active domains:{" "}
              <strong className="font-medium text-[#121716]">
                {activePair.domains}
              </strong>
            </span>
          </div>
          <a
            href={activePair.citationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.07em] text-[#047857] hover:text-[#065F46] font-medium shrink-0"
          >
            {activePair.citationLabel}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
