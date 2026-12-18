import React from "react";
import Image from "next/image";

interface SynergyMechanismCard {
  num: string;
  category: string;
  pair: string;
  origin: string;
  headline: string;
  description: string;
  metricBadge: string;
  image: string;
  alt: string;
  visualType: "bioavailability" | "preservation" | "substrate" | "convergence";
}

const SYNERGY_TYPES: SynergyMechanismCard[] = [
  {
    num: "01",
    category: "BIOAVAILABILITY AMPLIFICATION",
    pair: "Curcumin + Piperine",
    origin: "Turmeric × Black Pepper",
    headline: "Unlocking absorption at human doses.",
    description:
      "Curcumin is normally broken down in the gut wall before reaching circulation. Piperine temporarily slows that metabolic bottleneck—amplifying bioavailable curcumin uptake by up to 20×.",
    metricBadge: "Up to 20× Uptake",
    image: "/images/platform/synergy-curcumin-piperine.jpg",
    alt: "Macro close-up of vibrant golden turmeric root and crystalline curcumin paired with black peppercorns",
    visualType: "bioavailability",
  },
  {
    num: "02",
    category: "PATHWAY PRESERVATION",
    pair: "Apigenin + NAD+ Precursors",
    origin: "Chamomile Flavone × NR / NMN",
    headline: "Replenish the pool—and seal the leak.",
    description:
      "With age, the enzyme CD38 accelerates cellular NAD+ breakdown. Pairing an NAD+ precursor with apigenin helps inhibit CD38 degradation so newly synthesized NAD+ lasts longer inside cells.",
    metricBadge: "Defend + Replenish",
    image: "/images/platform/synergy-apigenin-nad.jpg",
    alt: "Macro botanical close-up of translucent chamomile petals cradling shimmering emerald and amber micro-droplets",
    visualType: "preservation",
  },
  {
    num: "03",
    category: "DUAL-SUBSTRATE COMPLETION",
    pair: "Glycine + NAC (GlyNAC)",
    origin: "Complementary Amino Building Blocks",
    headline: "Supplying both rate-limiting halves.",
    description:
      "Synthesizing glutathione—the cell’s master antioxidant—requires both cysteine and glycine. Supplementing one alone stalls when the other runs low with age; combining both restores full synthesis.",
    metricBadge: "Full Glutathione Loop",
    image: "/images/platform/synergy-glynac-crystals.jpg",
    alt: "Cross-polarized macro micrograph of two complementary crystalline amino-acid lattices interlocking",
    visualType: "substrate",
  },
  {
    num: "04",
    category: "MULTI-NODE CONVERGENCE",
    pair: "Urolithin A + CoQ10",
    origin: "Pomegranate Postbiotic × Electron Transport",
    headline: "Clear worn engines, power healthy ones.",
    description:
      "Urolithin A signals mitophagy—recycling aging, inefficient mitochondria—while CoQ10 fuels electron transport in the healthy mitochondria that remain, amplifying clean cellular ATP production.",
    metricBadge: "Clear + Power ATP",
    image: "/images/platform/synergy-urolithin-coq10.jpg",
    alt: "Macro editorial close-up of ruby pomegranate arils beside luminous golden CoQ10 lipid droplets",
    visualType: "convergence",
  },
];

const ENGINE_GATES = [
  {
    num: "01",
    title: "Pathway Complementarity",
    text: "Finds pairings that reinforce shared hallmarks through distinct molecular mechanisms.",
  },
  {
    num: "02",
    title: "Antagonism & Timing Guard",
    text: "Filters competing transporters and separates evening renewal from daytime energy.",
  },
  {
    num: "03",
    title: "Human Dose Feasibility",
    text: "Enforces effective active exposures and capsule-volume reality—zero fairy dusting.",
  },
  {
    num: "04",
    title: "Safety & Responder Fit",
    text: "Screens upper-tolerable safety bounds and models who responds best to each stack.",
  },
];

function SynergyMiniGraphic({
  type,
}: {
  type: SynergyMechanismCard["visualType"];
}) {
  if (type === "bioavailability") {
    return (
      <div className="mt-3 pt-3 border-t border-[#121716]/10 space-y-1.5">
        <div className="flex items-center justify-between text-[10.5px] font-mono text-[#4B5753]">
          <span>Curcumin alone</span>
          <span>1× baseline</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-[#121716]/10 overflow-hidden">
          <div className="h-full w-[7%] rounded-full bg-[#64706B]" />
        </div>
        <div className="flex items-center justify-between text-[10.5px] font-mono text-[#047857] font-medium pt-0.5">
          <span>Curcumin + Piperine</span>
          <span>20× bioavailable (+2,000%)</span>
        </div>
        <div className="h-2 w-full rounded-full bg-[#047857]/12 overflow-hidden">
          <div className="h-full w-[94%] rounded-full bg-gradient-to-r from-[#047857] to-[#10B981]" />
        </div>
      </div>
    );
  }

  if (type === "preservation") {
    return (
      <div className="mt-3 pt-3 border-t border-[#121716]/10">
        <svg
          viewBox="0 0 320 56"
          className="w-full h-14 overflow-visible"
          role="img"
          aria-label="Apigenin blocks CD38 breakdown to sustain elevated cellular NAD+ levels"
        >
          <path
            d="M 8 42 C 58 14, 118 14, 178 14 L 312 14"
            fill="none"
            stroke="#047857"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M 8 42 C 58 20, 110 24, 180 34 C 230 41, 276 44, 312 45"
            fill="none"
            stroke="#64706B"
            strokeWidth="1.75"
            strokeDasharray="4 4"
          />
          <circle cx="155" cy="14" r="3.5" fill="#047857" />
          <text
            x="166"
            y="10"
            fill="#047857"
            fontSize="9.5"
            fontFamily="ui-monospace, monospace"
            fontWeight="600"
          >
            + APIGENIN (CD38 INHIBITED)
          </text>
          <text
            x="174"
            y="55"
            fill="#4B5753"
            fontSize="9"
            fontFamily="ui-monospace, monospace"
          >
            PRECURSOR ALONE (DECAYS)
          </text>
        </svg>
      </div>
    );
  }

  if (type === "substrate") {
    return (
      <div className="mt-3 pt-3 border-t border-[#121716]/10 flex items-center justify-between gap-2 font-mono text-[10px]">
        <span className="px-2.5 py-1 rounded-full bg-white/85 border border-[#121716]/12 text-[#121716]">
          Cysteine (NAC)
        </span>
        <span className="text-[#047857] font-semibold">+</span>
        <span className="px-2.5 py-1 rounded-full bg-white/85 border border-[#121716]/12 text-[#121716]">
          Glycine
        </span>
        <span className="text-[#047857] font-semibold">→</span>
        <span className="px-2.5 py-1 rounded-full bg-[#047857] text-white font-medium">
          Glutathione (GSH)
        </span>
      </div>
    );
  }

  return (
    <div className="mt-3 pt-3 border-t border-[#121716]/10 grid grid-cols-3 gap-2 font-mono text-[9.5px]">
      <div className="rounded-lg bg-white/80 border border-[#121716]/10 px-2.5 py-1.5">
        <div className="text-[#047857] font-semibold">01 · CLEAR</div>
        <div className="text-[#3F4A46] mt-0.5">Mitophagy</div>
      </div>
      <div className="rounded-lg bg-white/80 border border-[#121716]/10 px-2.5 py-1.5">
        <div className="text-[#047857] font-semibold">02 · FUEL</div>
        <div className="text-[#3F4A46] mt-0.5">Electron chain</div>
      </div>
      <div className="rounded-lg bg-[#047857]/12 border border-[#047857]/25 px-2.5 py-1.5">
        <div className="text-[#047857] font-semibold">NET OUTPUT</div>
        <div className="text-[#121716] font-medium mt-0.5">Higher ATP</div>
      </div>
    </div>
  );
}

export function SynergyMechanismsShowcase() {
  return (
    <div className="space-y-8">
      {/* 2x2 Vibrant Macro Photography Grid showcasing the 4 Main Types of Biological Synergy */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {SYNERGY_TYPES.map((item) => (
          <article
            key={item.num}
            className="group relative rounded-[22px] overflow-hidden bg-[#0E1311] min-h-[430px] sm:min-h-[460px] ring-1 ring-[#121716]/10 shadow-[0_18px_46px_rgba(14,22,19,0.08)] flex flex-col justify-between"
          >
            <Image
              src={item.image}
              alt={item.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />

            {/* Balanced vignette keeping macro subjects luminous and jewel-like */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(180deg, rgba(10,14,12,0.42) 0%, rgba(10,14,12,0) 32%, rgba(10,14,12,0.12) 54%, rgba(10,14,12,0.55) 100%)",
              }}
            />

            {/* Top Narrative-Relevant Mechanism Pill */}
            <div className="relative z-10 p-4 sm:p-5 flex items-center justify-between gap-2">
              <span className="platform-specimen-pill inline-flex items-center gap-2 px-3 py-1.5 rounded-full font-mono text-[10px] tracking-[0.11em] text-white/95">
                <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
                {item.num} · {item.category}
              </span>
              <span className="platform-specimen-pill px-3 py-1.5 rounded-full font-mono text-[10px] tracking-[0.06em] text-[#A7F3D0] font-medium">
                {item.metricBadge}
              </span>
            </div>

            {/* Translucent Frosted White Glass Info Box overlaid over vibrant macro photography */}
            <div className="relative z-10 p-4 sm:p-5 pt-0">
              <div className="platform-glass-dock rounded-[16px] p-4 sm:p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                  <h3 className="font-serif text-[23px] sm:text-[25px] leading-tight tracking-[-0.018em] text-[#121716]">
                    {item.pair}
                  </h3>
                  <span className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#047857] font-medium">
                    {item.origin}
                  </span>
                </div>
                <p className="text-[13.5px] leading-[1.55] text-[#2F3A36]">
                  {item.description}
                </p>

                <SynergyMiniGraphic type={item.visualType} />
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Concise 4-Gate Engine Screening Bar */}
      <div className="rounded-[20px] bg-white border border-[#E2E6E2] p-6 sm:p-7">
        <div className="font-mono text-[10px] uppercase tracking-[0.13em] text-[#047857] mb-4">
          HOW THE AI SYNERGY ENGINE SCREENS EVERY CANDIDATE COMBINATION
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ENGINE_GATES.map((g) => (
            <div
              key={g.num}
              className="sm:border-l sm:border-[#E2E6E2] sm:pl-4 first:border-l-0 first:pl-0 space-y-1"
            >
              <div className="font-mono text-[10px] text-[#047857]">{g.num}</div>
              <div className="text-[15px] font-semibold text-[#121716]">
                {g.title}
              </div>
              <p className="text-xs leading-relaxed text-[#4B5753]">{g.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
