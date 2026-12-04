'use client'

import React, { useState, useEffect, useId } from 'react'
import { Activity, ExternalLink, Sparkles, Zap } from 'lucide-react'
import {
  BiologicalCurveSpec,
  BioCurveColorScheme,
  getBiologicalCurvesForModality,
  getBiologicalCurvesForApplet,
  getBiologicalCurvesForProtocol
} from '@/lib/data/biologicalCurves'

interface BiologicalTelemetryCurveCardProps {
  curves?: BiologicalCurveSpec[]
  modalityId?: string | null
  modalityName?: string | null
  category?: string | null
  appletKey?: string | null
  protocolId?: string | null
  protocolName?: string | null
  edgeToEdge?: boolean
  isLightMode?: boolean
  className?: string
}

const COLOR_SCHEMES: Record<
  BioCurveColorScheme,
  {
    gradStart: string
    gradMid: string
    gradEnd: string
    fillStart: string
    nodeStroke: string
    nodeActiveFill: string
    legendText: string
    hudBg: string
    hudBorder: string
    hudBadgeBg: string
    hudBadgeText: string
  }
> = {
  cyan_emerald: {
    gradStart: '#06b6d4',
    gradMid: '#10b981',
    gradEnd: '#3b82f6',
    fillStart: '#10b981',
    nodeStroke: '#22d3ee',
    nodeActiveFill: '#22d3ee',
    legendText: 'text-cyan-300',
    hudBg: 'bg-cyan-950/35',
    hudBorder: 'border-cyan-500/35',
    hudBadgeBg: 'bg-cyan-500/20 border-cyan-400/40',
    hudBadgeText: 'text-cyan-200'
  },
  amber_cyan: {
    gradStart: '#f59e0b',
    gradMid: '#10b981',
    gradEnd: '#06b6d4',
    fillStart: '#f59e0b',
    nodeStroke: '#fbbf24',
    nodeActiveFill: '#fbbf24',
    legendText: 'text-amber-300',
    hudBg: 'bg-amber-950/30',
    hudBorder: 'border-amber-500/35',
    hudBadgeBg: 'bg-amber-500/20 border-amber-400/40',
    hudBadgeText: 'text-amber-200'
  },
  emerald_teal: {
    gradStart: '#10b981',
    gradMid: '#14b8a6',
    gradEnd: '#06b6d4',
    fillStart: '#10b981',
    nodeStroke: '#34d399',
    nodeActiveFill: '#34d399',
    legendText: 'text-emerald-300',
    hudBg: 'bg-emerald-950/30',
    hudBorder: 'border-emerald-500/35',
    hudBadgeBg: 'bg-emerald-500/20 border-emerald-400/40',
    hudBadgeText: 'text-emerald-200'
  },
  purple_cyan: {
    gradStart: '#a855f7',
    gradMid: '#06b6d4',
    gradEnd: '#10b981',
    fillStart: '#a855f7',
    nodeStroke: '#c084fc',
    nodeActiveFill: '#c084fc',
    legendText: 'text-purple-300',
    hudBg: 'bg-purple-950/35',
    hudBorder: 'border-purple-500/35',
    hudBadgeBg: 'bg-purple-500/20 border-purple-400/40',
    hudBadgeText: 'text-purple-200'
  },
  rose_amber: {
    gradStart: '#f43f5e',
    gradMid: '#f59e0b',
    gradEnd: '#10b981',
    fillStart: '#f43f5e',
    nodeStroke: '#fb7185',
    nodeActiveFill: '#fbbf24',
    legendText: 'text-amber-300',
    hudBg: 'bg-rose-950/30',
    hudBorder: 'border-rose-500/35',
    hudBadgeBg: 'bg-rose-500/20 border-rose-400/40',
    hudBadgeText: 'text-rose-200'
  }
}

const ZONE_TINTS: Record<string, { fill: string; text: string }> = {
  slate: { fill: '#334155', text: '#94a3b8' },
  cyan: { fill: '#06b6d4', text: '#67e8f9' },
  emerald: { fill: '#10b981', text: '#6ee7b7' },
  amber: { fill: '#f59e0b', text: '#fcd34d' },
  rose: { fill: '#f43f5e', text: '#fda4af' },
  purple: { fill: '#a855f7', text: '#d8b4fe' }
}

export const BiologicalTelemetryCurveCard: React.FC<BiologicalTelemetryCurveCardProps> = ({
  curves: explicitCurves,
  modalityId,
  modalityName,
  category,
  appletKey,
  protocolId,
  protocolName,
  edgeToEdge = false,
  isLightMode = false,
  className = ''
}) => {
  const uniqueSvgId = useId().replace(/:/g, '')

  const resolvedCurves: BiologicalCurveSpec[] = React.useMemo(() => {
    if (explicitCurves && explicitCurves.length > 0) return explicitCurves
    if (appletKey) return getBiologicalCurvesForApplet(appletKey, modalityName)
    if (protocolId || protocolName) return getBiologicalCurvesForProtocol(protocolId, protocolName)
    return getBiologicalCurvesForModality(modalityId, modalityName, category)
  }, [explicitCurves, appletKey, protocolId, protocolName, modalityId, modalityName, category])

  const [activeCurveIdx, setActiveCurveIdx] = useState(0)
  const [selectedNodeIdx, setSelectedNodeIdx] = useState(0)

  useEffect(() => {
    setActiveCurveIdx(0)
    setSelectedNodeIdx(0)
  }, [modalityId, appletKey, protocolId])

  useEffect(() => {
    setSelectedNodeIdx(0)
  }, [activeCurveIdx])

  if (!resolvedCurves || resolvedCurves.length === 0) return null

  const activeSpec = resolvedCurves[activeCurveIdx] || resolvedCurves[0]
  const theme = COLOR_SCHEMES[activeSpec.colorScheme] || COLOR_SCHEMES.cyan_emerald
  const activeNode = activeSpec.nodes[selectedNodeIdx] || activeSpec.nodes[0]
  const isWarningSecondary = activeSpec.secondaryCurve.style === 'dashed_warning'

  return (
    <div
      className={
        edgeToEdge
          ? `rounded-xl ${
              isLightMode
                ? 'bg-white border border-[#E5E7E3] shadow-[0_1px_2px_rgba(17,24,39,0.03)] text-[#111827]'
                : 'bg-[#070B14] border border-slate-800/90 shadow-[0_10px_35px_rgba(0,0,0,0.65)] keep-white'
            } overflow-hidden text-left ${className}`
          : `rounded-xl ${
              isLightMode
                ? 'bg-white border border-[#E5E7E3] shadow-[0_1px_2px_rgba(17,24,39,0.03)] text-[#111827]'
                : 'bg-[#070B14] border border-cyan-500/30 shadow-[0_10px_35px_rgba(0,0,0,0.65)] keep-white'
            } p-3.5 sm:p-5 space-y-3.5 text-left ${className}`
      }
    >
      {/* Top Bar: Telemetry Badge + Multi-Curve Switcher Tabs */}
      <div
        className={
          edgeToEdge
            ? 'px-3 pt-2.5 pb-2 flex flex-col gap-1.5'
            : 'space-y-3'
        }
      >
        <div
          className={`flex flex-wrap items-center justify-between gap-2 border-b ${
            isLightMode ? 'border-[#E5E7E3] pb-2' : 'border-white/10 pb-1.5'
          }`}
        >
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={
                isLightMode
                  ? 'text-[10px] font-sans font-semibold uppercase tracking-[0.09em] text-[#059669] flex items-center gap-1.5'
                  : 'px-1.5 py-0.5 rounded text-[9px] font-mono font-extrabold uppercase tracking-wider flex items-center gap-1 bg-cyan-500/15 border border-cyan-400/35 text-cyan-300'
              }
            >
              <Activity size={11} className={isLightMode ? 'text-[#059669]' : 'text-cyan-400'} />
              <span>Bio-Telemetry</span>
            </span>

            {isLightMode && <span aria-hidden="true" className="text-[#D1D5DB] text-xs">·</span>}

            <a
              href={activeSpec.citation.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={e => e.stopPropagation()}
              className={`${
                isLightMode
                  ? 'text-[11px] font-sans text-[#6B7280] hover:text-[#111827]'
                  : 'text-[10px] font-mono text-slate-400 hover:text-cyan-300'
              } transition-colors inline-flex items-center gap-1`}
              title={`View PubMed Study: ${activeSpec.citation.study}`}
            >
              <span>{activeSpec.citation.study}</span>
              <span className={isLightMode ? 'text-[#059669] font-medium' : 'text-cyan-400 font-bold'}>
                (PMID: {activeSpec.citation.pmid})
              </span>
              <ExternalLink size={10} className="shrink-0" />
            </a>
          </div>

          {resolvedCurves.length > 1 && (
            <div className={`flex items-center ${isLightMode ? 'gap-4' : 'gap-1'} flex-wrap`}>
              {resolvedCurves.map((c, idx) => {
                const isTabActive = idx === activeCurveIdx
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={e => {
                      e.stopPropagation()
                      setActiveCurveIdx(idx)
                    }}
                    className={
                      isLightMode
                        ? `pb-1 -mb-[9px] text-[11px] font-sans transition-colors cursor-pointer border-b-2 ${
                            isTabActive
                              ? 'text-[#111827] font-semibold border-[#111827]'
                              : 'text-[#6B7280] hover:text-[#111827] font-medium border-transparent'
                          }`
                        : `px-2 py-0.5 rounded-md text-[10px] font-mono font-bold transition-all cursor-pointer ${
                            isTabActive
                              ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-400/50 shadow-[0_0_12px_rgba(6,182,212,0.25)]'
                              : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 border border-transparent'
                          }`
                    }
                  >
                    {c.tabLabel}
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* Title & Dual-Curve Legend — Stacked Vertically so Title/Subtitle Always Span 100% Width */}
        <div className="flex flex-col gap-2">
          <div className="w-full">
            <h4
              className={
                isLightMode
                  ? 'font-serif text-base sm:text-lg font-medium text-[#111827] tracking-[-0.015em] leading-snug'
                  : 'text-sm sm:text-base font-black text-white tracking-tight leading-snug'
              }
            >
              {activeSpec.title}
            </h4>
            {!edgeToEdge && (
              <p
                className={`text-xs ${
                  isLightMode ? 'text-[#6B7280]' : 'text-slate-400'
                } mt-0.5 leading-relaxed`}
              >
                {activeSpec.subtitle}
              </p>
            )}
          </div>

          <div
            className={`flex flex-wrap items-center gap-x-5 gap-y-1.5 ${
              isLightMode ? 'text-[11px] font-sans' : 'text-[10px] sm:text-[11px] font-mono'
            }`}
          >
            <span
              className={`${
                isLightMode ? 'text-[#047857] font-medium' : `${theme.legendText} font-bold`
              } flex items-center gap-1.5`}
            >
              <span
                className={
                  isLightMode
                    ? 'inline-block w-4 h-[2px] rounded-full bg-[#059669] shrink-0'
                    : 'inline-block w-3 h-0.5 rounded-full bg-cyan-500 shadow-[0_0_6px_#22d3ee] shrink-0'
                }
              />
              <span>{activeSpec.solidCurve.label}</span>
            </span>
            <span
              className={`${
                isWarningSecondary
                  ? isLightMode
                    ? 'text-[#9F1239] font-medium'
                    : 'text-rose-400/90'
                  : isLightMode
                    ? 'text-[#6B7280] font-medium'
                    : 'text-sky-300/90'
              } flex items-center gap-1.5`}
            >
              <span
                className={`inline-block shrink-0 ${
                  isLightMode
                    ? isWarningSecondary
                      ? 'w-4 border-b-[1.5px] border-dashed border-[#BE123C]'
                      : 'w-4 border-b-[1.5px] border-dashed border-[#6B7280]'
                    : isWarningSecondary
                      ? 'w-3 border-b-2 border-dashed border-rose-500'
                      : 'w-3 border-b-2 border-dotted border-sky-500'
                }`}
              />
              <span>{activeSpec.secondaryCurve.label}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main SVG Telemetry Canvas */}
      <div
        className={
          edgeToEdge
            ? isLightMode
              ? 'relative w-full bg-[#F8F9F7] border-y border-[#E5E7E3] overflow-hidden'
              : 'relative w-full bg-[#050912] border-y border-slate-800/70 overflow-hidden'
            : isLightMode
              ? 'relative w-full rounded-lg bg-[#F8F9F7] border border-[#E5E7E3] p-2.5 sm:p-3 overflow-hidden'
              : 'relative w-full rounded-xl bg-slate-950/95 border border-white/10 p-2 sm:p-2.5 overflow-hidden'
        }
      >
        <svg
          viewBox={edgeToEdge ? '6 8 532 186' : '0 0 560 202'}
          className={
            edgeToEdge
              ? 'w-full h-[126px] sm:h-[136px] block select-none'
              : 'w-full h-44 sm:h-48 overflow-visible select-none'
          }
          role="img"
          aria-label={activeSpec.title}
        >
          <defs>
            <linearGradient id={`strokeGrad_${uniqueSvgId}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={isLightMode ? '#059669' : theme.gradStart} />
              <stop offset="50%" stopColor={isLightMode ? '#059669' : theme.gradMid} />
              <stop offset="100%" stopColor={isLightMode ? '#047857' : theme.gradEnd} />
            </linearGradient>

            <linearGradient id={`peakCrest_${uniqueSvgId}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={isLightMode ? '#059669' : '#f97316'} />
              <stop offset="35%" stopColor={isLightMode ? '#047857' : '#facc15'} />
              <stop offset="70%" stopColor={isLightMode ? '#059669' : '#34d399'} />
              <stop offset="100%" stopColor={isLightMode ? '#047857' : '#22d3ee'} />
            </linearGradient>

            <linearGradient id={`areaFill_${uniqueSvgId}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop
                offset="0%"
                stopColor={isLightMode ? '#059669' : theme.fillStart}
                stopOpacity={isLightMode ? '0.11' : '0.28'}
              />
              <stop
                offset="85%"
                stopColor={isLightMode ? '#059669' : theme.gradMid}
                stopOpacity={isLightMode ? '0.02' : '0.05'}
              />
              <stop
                offset="100%"
                stopColor={isLightMode ? '#F8F9F7' : '#020617'}
                stopOpacity="0.0"
              />
            </linearGradient>

            {!isLightMode && (
              <filter id={`neonGlow_${uniqueSvgId}`} x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor={theme.nodeStroke} floodOpacity="0.55" />
              </filter>
            )}
          </defs>

          {/* Optional Semantic Phase Zones */}
          {activeSpec.phaseZones?.map((zone, zIdx) => {
            const zColor = ZONE_TINTS[zone.tint] || ZONE_TINTS.slate
            const isLightEmeraldZone = zone.tint === 'emerald'
            return (
              <g key={zIdx}>
                <rect
                  x={zone.x}
                  y={14}
                  width={zone.width}
                  height={161}
                  rx={isLightMode ? 2 : 4}
                  fill={isLightMode ? (isLightEmeraldZone ? '#059669' : '#64748B') : zColor.fill}
                  opacity={isLightMode ? (isLightEmeraldZone ? 0.045 : 0.03) : 0.07}
                />
                <text
                  x={zone.x + zone.width / 2}
                  y={25}
                  fill={isLightMode ? (isLightEmeraldZone ? '#047857' : '#6B7280') : zColor.text}
                  fontSize={isLightMode ? '8.2' : '9'}
                  fontFamily={isLightMode ? 'ui-sans-serif, system-ui, -apple-system, sans-serif' : 'monospace'}
                  fontWeight={isLightMode ? '600' : 'bold'}
                  letterSpacing={isLightMode ? '0.05em' : undefined}
                  textAnchor="middle"
                  opacity={isLightMode ? 0.9 : 0.85}
                >
                  {zone.label}
                </text>
              </g>
            )
          })}

          {/* Horizontal Telemetry Reference Gridlines & Y-Axis Ticks */}
          {[36, 98, 158].map((gridY, gIdx) => (
            <g key={gridY}>
              <line
                x1={52}
                y1={gridY}
                x2={530}
                y2={gridY}
                stroke={isLightMode ? '#E5E7E3' : '#1e293b'}
                strokeWidth="1"
                strokeDasharray={isLightMode ? undefined : '3,3'}
              />
              <text
                x={46}
                y={gridY + 3}
                fill={isLightMode ? '#6B7280' : '#64748b'}
                fontSize="9.5"
                fontFamily={isLightMode ? 'ui-sans-serif, system-ui, -apple-system, sans-serif' : 'monospace'}
                textAnchor="end"
              >
                {activeSpec.yAxisTicks[gIdx]}
              </text>
            </g>
          ))}

          {/* X-Axis Baseline */}
          <line
            x1={52}
            y1={175}
            x2={530}
            y2={175}
            stroke={isLightMode ? '#D1D5DB' : '#334155'}
            strokeWidth={isLightMode ? '1' : '1.5'}
          />

          {/* Optional Calibrated Threshold Line */}
          {activeSpec.thresholdLine && (
            <g>
              <line
                x1={52}
                y1={activeSpec.thresholdLine.y}
                x2={530}
                y2={activeSpec.thresholdLine.y}
                stroke={isLightMode ? '#059669' : activeSpec.thresholdLine.color}
                strokeWidth="1.25"
                strokeDasharray="6,4"
                opacity={isLightMode ? 0.7 : 0.85}
              />
              <rect
                x={58}
                y={activeSpec.thresholdLine.y - 14}
                width={Math.min(activeSpec.thresholdLine.label.length * 5.3 + 12, 340)}
                height={13}
                rx={3}
                fill={isLightMode ? '#FFFFFF' : '#020617'}
                stroke={isLightMode ? '#E5E7E3' : undefined}
                strokeWidth={isLightMode ? '0.8' : undefined}
                opacity={isLightMode ? 0.96 : 0.85}
              />
              <text
                x={62}
                y={activeSpec.thresholdLine.y - 4.5}
                fill={isLightMode ? '#047857' : activeSpec.thresholdLine.color}
                fontSize="9.2"
                fontFamily={isLightMode ? 'ui-sans-serif, system-ui, -apple-system, sans-serif' : 'monospace'}
                fontWeight={isLightMode ? '600' : 'bold'}
              >
                {activeSpec.thresholdLine.label}
              </text>
            </g>
          )}

          {/* Area Fill Under Primary Solid Curve */}
          <path d={activeSpec.solidCurve.areaPath} fill={`url(#areaFill_${uniqueSvgId})`} />

          {/* Secondary Comparison / Crossover Curve */}
          <path
            d={activeSpec.secondaryCurve.path}
            fill="none"
            stroke={
              isLightMode
                ? isWarningSecondary
                  ? '#BE123C'
                  : '#6B7280'
                : isWarningSecondary
                  ? '#fb7185'
                  : '#38bdf8'
            }
            strokeWidth={isLightMode ? '1.75' : isWarningSecondary ? '2.25' : '2.5'}
            strokeDasharray={isLightMode ? '4,4' : isWarningSecondary ? '5,5' : '3,3'}
            strokeLinecap="round"
            opacity={isLightMode ? 0.82 : 0.82}
          />

          {/* Primary Optimal Vector Curve */}
          <path
            d={activeSpec.solidCurve.path}
            fill="none"
            stroke={`url(#strokeGrad_${uniqueSvgId})`}
            strokeWidth={isLightMode ? '2.5' : '3.5'}
            strokeLinecap="round"
            filter={isLightMode ? undefined : `url(#neonGlow_${uniqueSvgId})`}
          />

          {/* Optional Peak Crest Prismatic Highlight */}
          {activeSpec.solidCurve.peakHighlightPath && (
            <path
              d={activeSpec.solidCurve.peakHighlightPath}
              fill="none"
              stroke={`url(#peakCrest_${uniqueSvgId})`}
              strokeWidth={isLightMode ? '3.25' : '4.5'}
              strokeLinecap="round"
              opacity={0.95}
            />
          )}

          {/* Active Node Vertical Hairline Guide */}
          {activeNode && (
            <line
              x1={activeNode.x}
              y1={activeNode.y}
              x2={activeNode.x}
              y2={175}
              stroke={
                isLightMode
                  ? activeNode.curve === 'secondary' && isWarningSecondary
                    ? '#BE123C'
                    : '#059669'
                  : activeNode.curve === 'secondary' && isWarningSecondary
                    ? '#fb7185'
                    : theme.nodeStroke
              }
              strokeWidth="1"
              strokeDasharray="2,3"
              opacity={isLightMode ? 0.45 : 0.6}
            />
          )}

          {/* Interactive Telemetry Nodes on Curve */}
          {activeSpec.nodes.map((node, idx) => {
            const isSelected = idx === selectedNodeIdx
            const isSecWarn = node.curve === 'secondary' && isWarningSecondary
            const strokeColor = isLightMode
              ? isSecWarn
                ? '#BE123C'
                : '#059669'
              : isSecWarn
                ? '#fb7185'
                : theme.nodeStroke
            const fillColor = isLightMode
              ? isSelected
                ? strokeColor
                : '#FFFFFF'
              : isSelected
                ? isSecWarn
                  ? '#fb7185'
                  : theme.nodeActiveFill
                : '#090d16'

            // Keep floating tag inside horizontal bounds
            const pillWidth = Math.max(node.valueTag.length * 6.2 + 16, 68)
            const clampedX = Math.min(Math.max(node.x - pillWidth / 2, 54), 530 - pillWidth)
            const pillY = node.y > 46 ? node.y - 26 : node.y + 10

            return (
              <g
                key={idx}
                className="cursor-pointer"
                onClick={e => {
                  e.stopPropagation()
                  setSelectedNodeIdx(idx)
                }}
              >
                {isSelected && (
                  <>
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isLightMode ? 11 : 12}
                      fill={strokeColor}
                      opacity={isLightMode ? 0.14 : 0.22}
                    />
                    <rect
                      x={clampedX}
                      y={pillY}
                      width={pillWidth}
                      height={17}
                      rx={4}
                      fill={isLightMode ? '#FFFFFF' : '#0f172a'}
                      stroke={isLightMode ? (isSecWarn ? '#FDA4AF' : '#A7F3D0') : strokeColor}
                      strokeWidth={isLightMode ? '1' : '1.2'}
                    />
                    <text
                      x={clampedX + pillWidth / 2}
                      y={pillY + 11.5}
                      fill={isLightMode ? (isSecWarn ? '#9F1239' : '#047857') : '#f8fafc'}
                      fontSize="9.8"
                      fontFamily={isLightMode ? 'ui-sans-serif, system-ui, -apple-system, sans-serif' : 'monospace'}
                      fontWeight={isLightMode ? '700' : 'bold'}
                      textAnchor="middle"
                    >
                      {node.valueTag}
                    </text>
                  </>
                )}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={edgeToEdge ? (isSelected ? 9.5 : 8) : isSelected ? 5.8 : 4.3}
                  fill={fillColor}
                  stroke={isLightMode && isSelected ? '#FFFFFF' : strokeColor}
                  strokeWidth={isLightMode && isSelected ? '2.2' : isLightMode ? '2' : '2.5'}
                />
                {isLightMode && isSelected && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={edgeToEdge ? 10.5 : 7}
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth="1.2"
                    opacity={0.7}
                  />
                )}
                {edgeToEdge && (
                  <text
                    x={node.x}
                    y={node.y + 3.2}
                    fill={
                      isLightMode
                        ? isSelected
                          ? '#FFFFFF'
                          : '#111827'
                        : isSelected
                          ? '#020617'
                          : '#e2e8f0'
                    }
                    fontSize="8.5"
                    fontFamily="monospace"
                    fontWeight="bold"
                    textAnchor="middle"
                  >
                    {idx + 1}
                  </text>
                )}
              </g>
            )
          })}

          {/* X-Axis Labels */}
          {activeSpec.xAxisLabels.map((lbl, idx) => {
            const count = activeSpec.xAxisLabels.length
            const x = 56 + idx * (468 / Math.max(count - 1, 1))
            return (
              <text
                key={idx}
                x={x}
                y={edgeToEdge ? 190 : 193}
                fill={isLightMode ? '#6B7280' : '#94a3b8'}
                fontSize={isLightMode ? '9.5' : '10'}
                fontFamily={isLightMode ? 'ui-sans-serif, system-ui, -apple-system, sans-serif' : 'monospace'}
                textAnchor="middle"
              >
                {lbl}
              </text>
            )
          })}
        </svg>
      </div>

      {/* Interactive Node Selector Pills + Bottom HUD Readout Box */}
      <div className={edgeToEdge ? 'px-3 pb-2.5 pt-1.5 space-y-2' : 'space-y-3'}>
        <div className="flex items-center gap-1.5 flex-wrap">
          <span
            className={`${
              isLightMode
                ? 'text-[10px] font-sans uppercase tracking-[0.07em] text-[#6B7280] font-semibold'
                : 'text-[9px] font-mono uppercase tracking-wider text-slate-400 font-bold'
            } mr-0.5`}
          >
            {edgeToEdge ? 'Tap Node:' : 'Inspect Curve Point:'}
          </span>
          {activeSpec.nodes.map((node, idx) => {
            const isSelected = idx === selectedNodeIdx
            const isSecWarn = node.curve === 'secondary' && isWarningSecondary
            return (
              <button
                key={idx}
                type="button"
                onClick={e => {
                  e.stopPropagation()
                  setSelectedNodeIdx(idx)
                }}
                className={`px-2.5 py-1 rounded-md text-[11px] transition-all cursor-pointer flex items-center gap-1 ${
                  isLightMode ? 'font-sans' : 'font-mono text-[10px]'
                } ${
                  isSelected
                    ? isLightMode
                      ? isSecWarn
                        ? 'bg-[#BE123C] text-white border border-[#BE123C] font-semibold'
                        : 'bg-[#059669] text-white border border-[#059669] font-semibold'
                      : isSecWarn
                        ? 'bg-rose-500/25 text-rose-200 border border-rose-400/50 font-bold shadow-sm'
                        : `${theme.hudBadgeBg} ${theme.hudBadgeText} border font-bold shadow-sm`
                    : isLightMode
                      ? 'bg-white hover:bg-[#F8F9F7] text-[#4B5563] hover:text-[#111827] border border-[#D8DCD6] font-medium'
                      : 'bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 border border-white/10'
                }`}
              >
                <span>{node.badge}</span>
              </button>
            )
          })}
        </div>

        {/* Bottom HUD Readout Box: Active Node Mechanism + Key Citation Takeaway */}
        {activeNode && (
          <div
            className={`${edgeToEdge ? 'p-2.5' : 'p-3.5'} rounded-lg border ${
              isLightMode
                ? activeNode.curve === 'secondary' && isWarningSecondary
                  ? 'bg-[#FFF5F6] border-[#FECDD3]'
                  : 'bg-[#F8F9F7] border-[#E5E7E3]'
                : activeNode.curve === 'secondary' && isWarningSecondary
                  ? 'bg-rose-950/30 border-rose-500/35'
                  : `${theme.hudBg} ${theme.hudBorder}`
            } space-y-2 transition-all duration-150`}
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span
                className={`text-xs font-semibold ${
                  isLightMode ? 'text-[#111827]' : 'text-white font-extrabold text-[11px] sm:text-xs'
                } flex items-center gap-1.5`}
              >
                <Zap
                  size={12}
                  className={
                    activeNode.curve === 'secondary' && isWarningSecondary
                      ? isLightMode
                        ? 'text-[#BE123C]'
                        : 'text-rose-400'
                      : isLightMode
                        ? 'text-[#059669]'
                        : 'text-cyan-400'
                  }
                />
                <span>{activeNode.badge}</span>
              </span>
              <span
                className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold border ${
                  isLightMode
                    ? activeNode.curve === 'secondary' && isWarningSecondary
                      ? 'bg-white border-[#FECDD3] text-[#9F1239]'
                      : 'bg-white border-[#A7F3D0] text-[#047857]'
                    : 'bg-black/50 border-white/10 text-amber-300 font-bold'
                }`}
              >
                {activeNode.valueTag}
              </span>
            </div>
            <p
              className={`text-xs ${
                isLightMode ? 'text-[#4B5563]' : 'text-slate-200'
              } leading-relaxed ${edgeToEdge ? 'line-clamp-2' : ''}`}
            >
              {activeNode.mechanismDetail}
            </p>
            <div
              className={`pt-2 border-t ${
                isLightMode ? 'border-[#E5E7E3] text-[#6B7280] font-sans' : 'border-white/10 text-slate-400 font-mono'
              } flex items-center justify-between gap-2 text-[11px] flex-wrap`}
            >
              <span
                className={`flex items-center gap-1 ${
                  isLightMode ? 'text-[#047857] font-medium' : 'text-emerald-300 font-semibold'
                }`}
              >
                <Sparkles size={11} className={isLightMode ? 'text-[#059669]' : undefined} />
                <span>Key finding: {activeSpec.citation.keyMetric}</span>
              </span>
              <span className={isLightMode ? 'text-[10px] uppercase tracking-wider text-[#6B7280]' : ''}>
                Y-Axis: {activeSpec.yAxisLabel}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default BiologicalTelemetryCurveCard
