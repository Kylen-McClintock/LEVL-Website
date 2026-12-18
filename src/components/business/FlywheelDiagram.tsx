import React from "react";
import { WORLD_TOKENS, type VisualWorld } from "@/data/business/themes";

interface FlywheelDiagramProps {
  world?: VisualWorld;
  variant?: "auto" | "circular" | "orbital";
  compact?: boolean;
  hideFootnote?: boolean;
}

const LAYERS = [
  {
    code: "LAYER 01 — EXECUTION",
    title: "Recurring white-label SaaS & creator rev-share",
    detail:
      "Capital-efficient distribution through existing audiences, studios, medspas, and clinics.",
  },
  {
    code: "LAYER 02 — MEASUREMENT",
    title: "BioSync wearables, LOINC labs & prospective diagnostics",
    detail:
      "Higher-resolution longitudinal observations spanning functional health and Pace of Aging.",
  },
  {
    code: "LAYER 03 — VERIFICATION",
    title: "Neutral LEVLBench & causal longevity proof",
    detail:
      "Compounding scientific evaluation and RLVR infrastructure for AI and human biology.",
  },
];

const FLYWHEEL_NODES = [
  { num: "01", line1: "Partners Launch", line2: "", angle: -90 },
  { num: "02", line1: "Daily", line2: "Execution", angle: -30 },
  { num: "03", line1: "Recurring SaaS", line2: "Revenue", angle: 30 },
  { num: "04", line1: "Verified BioTraces", line2: "", angle: 90 },
  { num: "05", line1: "Model", line2: "Calibration", angle: 150 },
  { num: "06", line1: "Superior Partner", line2: "Retention", angle: 210 },
];

export function FlywheelDiagram({
  world = "swiss",
  variant = "auto",
  compact = false,
  hideFootnote = false,
}: FlywheelDiagramProps) {
  const tokens = WORLD_TOKENS[world];
  const resolvedVariant =
    variant === "auto"
      ? world === "obsidian"
        ? "orbital"
        : "circular"
      : variant;

  return (
    <div className={compact ? "space-y-3" : "space-y-8"}>
      <div
        className={`grid grid-cols-1 lg:grid-cols-12 items-center ${
          compact ? "gap-6" : "gap-8 lg:gap-12 py-2"
        }`}
      >
        {/* Left/Visual Graphic Column */}
        <div className="lg:col-span-6 flex items-center justify-center">
          {resolvedVariant === "circular" ? (
            /* Swiss Clinical Precision Circular Flywheel SVG — generous 560x350 viewBox preventing any edge clipping */
            <svg
              viewBox="0 0 560 350"
              className={`w-full h-auto ${compact ? "max-w-[400px]" : "max-w-[520px]"}`}
              role="img"
              aria-label="Continuous compounding B2B2C longevity verification flywheel"
            >
              {/* Main circular orbit split into Ink + Forest Emerald segments */}
              <circle
                cx="280"
                cy="175"
                r="98"
                fill="none"
                stroke={tokens.fg}
                strokeWidth="1.25"
                strokeDasharray="154 462"
                strokeDashoffset="0"
                transform="rotate(-90 280 175)"
              />
              <circle
                cx="280"
                cy="175"
                r="98"
                fill="none"
                stroke={tokens.accent}
                strokeWidth="1.5"
                strokeDasharray="154 462"
                strokeDashoffset="-154"
                transform="rotate(-90 280 175)"
              />
              <circle
                cx="280"
                cy="175"
                r="98"
                fill="none"
                stroke={tokens.fg}
                strokeWidth="1.25"
                strokeDasharray="154 462"
                strokeDashoffset="-308"
                transform="rotate(-90 280 175)"
              />
              <circle
                cx="280"
                cy="175"
                r="98"
                fill="none"
                stroke={tokens.accent}
                strokeWidth="1.5"
                strokeDasharray="154 462"
                strokeDashoffset="-462"
                transform="rotate(-90 280 175)"
              />

              {/* Subtle inner calibration hairline ring */}
              <circle
                cx="280"
                cy="175"
                r="74"
                fill="none"
                stroke={tokens.hairline}
                strokeWidth="1"
                strokeDasharray="3 5"
              />

              {/* Center Legend */}
              <text
                x="280"
                y="170"
                textAnchor="middle"
                fill={tokens.muted}
                fontSize="9.5"
                fontFamily="ui-monospace, monospace"
                letterSpacing="1.8"
              >
                CONTINUOUS
              </text>
              <text
                x="280"
                y="186"
                textAnchor="middle"
                fill={tokens.muted}
                fontSize="9.5"
                fontFamily="ui-monospace, monospace"
                letterSpacing="1.8"
              >
                COMPOUNDING
              </text>

              {/* 6 Precision Nodes */}
              {FLYWHEEL_NODES.map((n, idx) => {
                const rad = (n.angle * Math.PI) / 180;
                const cx = 280 + 98 * Math.cos(rad);
                const cy = 175 + 98 * Math.sin(rad);
                const isTop = n.angle === -90;
                const isBottom = n.angle === 90;
                const isRight = n.angle > -90 && n.angle < 90;

                const tx = isTop || isBottom ? cx : isRight ? cx + 18 : cx - 18;
                const ty = isTop ? cy - 28 : isBottom ? cy + 24 : cy - 8;
                const anchor = isTop || isBottom ? "middle" : isRight ? "start" : "end";
                const nodeStroke = idx % 2 === 0 ? tokens.fg : tokens.accent;

                return (
                  <g key={n.num}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r="5"
                      fill={tokens.pageBg}
                      stroke={nodeStroke}
                      strokeWidth="1.6"
                    />
                    <text
                      x={tx}
                      y={ty}
                      textAnchor={anchor}
                      fill={tokens.muted}
                      fontSize="10"
                      fontFamily="ui-monospace, monospace"
                      fontWeight="700"
                    >
                      {n.num}
                    </text>
                    <text
                      x={tx}
                      y={ty + 14}
                      textAnchor={anchor}
                      fill={tokens.fg}
                      fontSize="12"
                      fontWeight="500"
                    >
                      {n.line1}
                    </text>
                    {n.line2 && (
                      <text
                        x={tx}
                        y={ty + 28}
                        textAnchor={anchor}
                        fill={tokens.fg}
                        fontSize="12"
                        fontWeight="500"
                      >
                        {n.line2}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          ) : (
            /* Obsidian Instrument Precision Optical Curve SVG */
            <svg
              viewBox="0 0 480 360"
              className="w-full max-w-[480px] h-auto"
              role="img"
              aria-label="Precision optical verification curve comparing AI hypothesis throughput against LEVL B2B2C human verification network"
            >
              <defs>
                <linearGradient id="levlGapFill" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#10B981" stopOpacity="0.02" />
                  <stop offset="70%" stopColor="#10B981" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#10B981" stopOpacity="0.28" />
                </linearGradient>
                <filter id="emeraldGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Concentric Optical Reticle Rings */}
              <circle cx="245" cy="180" r="152" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
              <circle cx="245" cy="180" r="118" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="2 6" />
              <circle cx="245" cy="180" r="78" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
              <line x1="65" y1="180" x2="425" y2="180" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
              <line x1="245" y1="22" x2="245" y2="338" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

              {/* Shaded Verification Lift Band */}
              <path
                d="M 85 288 C 195 286, 290 278, 398 92 L 398 258 C 295 276, 195 287, 85 292 Z"
                fill="url(#levlGapFill)"
              />

              {/* Curve 1: Exponential AI Hypothesis Throughput (Silver) */}
              <path
                d="M 85 278 C 190 264, 275 188, 326 48"
                fill="none"
                stroke="#E5E7EB"
                strokeWidth="2.2"
                strokeLinecap="round"
              />

              {/* Curve 2: Unbridged Clinical Silo Baseline (Muted) */}
              <path
                d="M 85 292 C 195 288, 300 274, 398 256"
                fill="none"
                stroke="rgba(255,255,255,0.32)"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />

              {/* Curve 3: LEVL B2B2C BioTrace Network (Surgical Emerald) */}
              <path
                d="M 85 288 C 195 286, 300 266, 400 92"
                fill="none"
                stroke="#10B981"
                strokeWidth="2.5"
                strokeLinecap="round"
                filter="url(#emeraldGlow)"
              />

              {/* Precision Labels */}
              <text x="334" y="64" fill="#FFFFFF" fontSize="11" fontWeight="600">
                AI Hypothesis
              </text>
              <text x="334" y="78" fill="#9CA3AF" fontSize="10.5">
                Throughput
              </text>

              <text x="355" y="196" fill="#FFFFFF" fontSize="11" fontWeight="700">
                LEVL B2B2C
              </text>
              <text x="355" y="210" fill="#10B981" fontSize="10.5">
                BioTrace Network
              </text>

              <text x="230" y="250" textAnchor="middle" fill="#9CA3AF" fontSize="10" fontFamily="ui-monospace, monospace">
                Verification Gap Bridged
              </text>
              <text x="245" y="330" textAnchor="middle" fill="#6B7280" fontSize="9.5" fontFamily="ui-monospace, monospace" letterSpacing="1.5">
                AI CAPABILITY &amp; TIME →
              </text>
            </svg>
          )}
        </div>

        {/* Right: 3-Layer Rounded Info Stack */}
        <div className="lg:col-span-6 space-y-3">
          {LAYERS.map((layer) => (
            <div
              key={layer.code}
              className={`rounded-[16px] border ${
                compact ? "p-3.5 space-y-1" : "p-5 space-y-1.5"
              }`}
              style={{
                borderColor: tokens.hairline,
                backgroundColor: tokens.isDark
                  ? "rgba(255,255,255,0.045)"
                  : tokens.surfaceBg,
              }}
            >
              <div className="flex items-center gap-2">
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ backgroundColor: tokens.accent }}
                  aria-hidden="true"
                />
                <span
                  className="text-[10.5px] font-mono font-semibold uppercase tracking-[0.14em]"
                  style={{ color: tokens.accent }}
                >
                  {layer.code}
                </span>
              </div>
              <div
                className="text-[15px] sm:text-base font-semibold leading-snug"
                style={{ color: tokens.fg }}
              >
                {layer.title}
              </div>
              <p
                className="text-xs sm:text-[13px] leading-relaxed"
                style={{ color: tokens.muted }}
              >
                {layer.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Quiet Governance Footnote */}
      {!hideFootnote && (
        <div
          className="pt-4 border-t text-xs leading-relaxed flex flex-col sm:flex-row sm:items-center justify-between gap-2"
          style={{ borderColor: tokens.hairline, color: tokens.muted }}
        >
          <span>
            <strong style={{ color: tokens.fg }}>Consent &amp; Governance Boundary:</strong>{" "}
            Operational partner software delivery is strictly separated from optional opt-in research participation. LEVL never monetizes by selling personal health information.
          </span>
        </div>
      )}
    </div>
  );
}
