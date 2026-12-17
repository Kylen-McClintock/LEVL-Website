import fs from 'fs'
import path from 'path'
import React from 'react'
import { ImageResponse } from 'next/og'
import { NextRequest } from 'next/server'
import {
  getOutpaceAgingIssueBySlug,
  OUTPACE_AGING_ISSUES,
  OutpaceAgingIssue,
  NewsletterActionableItem
} from '@/lib/data/outpaceAgingIssues'
import { BiologicalCurveSpec } from '@/lib/data/biologicalCurves'
import { buildMultiPagePdfFromPngs } from '@/lib/utils/pngToPdf'

export const runtime = 'nodejs'

const SLIDE_W = 800
const SLIDE_H = 1000

// Direction A — Editorial Publication Light Mode Tokens
const PAPER = '#F8F9F7'
const SHEET = '#FFFFFF'
const HAIRLINE = '#E5E7E3'
const HAIRLINE_SOFT = '#ECEEE9'
const INK = '#111827'
const BODY = '#374151'
const SUBBODY = '#4B5563'
const MUTED = '#6B7280'
const EMERALD = '#059669'
const EMERALD_DARK = '#047857'
const EMERALD_TINT = 'rgba(5, 150, 105, 0.08)'
const EMERALD_BORDER = 'rgba(5, 150, 105, 0.25)'
const CRIMSON = '#BE123C'
const CRIMSON_DARK = '#9F1239'

type SatoriFont = {
  name: string
  data: Buffer
  weight: 400 | 500 | 600 | 700
  style: 'normal'
}

let cachedFonts: SatoriFont[] | null = null

function loadSlideFonts(): SatoriFont[] {
  if (cachedFonts) return cachedFonts
  const fontsDir = path.join(process.cwd(), 'public', 'fonts')
  const specs: Array<{ file: string; name: string; weight: 400 | 500 | 600 | 700 }> = [
    { file: 'Newsreader-Regular.ttf', name: 'Newsreader', weight: 400 },
    { file: 'Newsreader-Medium.ttf', name: 'Newsreader', weight: 500 },
    { file: 'Inter-Regular.ttf', name: 'Inter', weight: 400 },
    { file: 'Inter-SemiBold.ttf', name: 'Inter', weight: 600 },
    { file: 'Inter-Bold.ttf', name: 'Inter', weight: 700 }
  ]
  const loaded: SatoriFont[] = []
  for (const s of specs) {
    try {
      const fullPath = path.join(fontsDir, s.file)
      if (fs.existsSync(fullPath)) {
        loaded.push({
          name: s.name,
          data: fs.readFileSync(fullPath),
          weight: s.weight,
          style: 'normal'
        })
      }
    } catch {
      // Fallback safely to Satori default font if missing
    }
  }
  cachedFonts = loaded
  return loaded
}

function readPublicImageAsDataUrl(relPath: string): string | null {
  try {
    const cleanRel = relPath.replace(/^\/app\//, '').replace(/^\//, '')
    const fullPath = path.join(process.cwd(), 'public', cleanRel)
    const buf = fs.readFileSync(fullPath)
    const ext = path.extname(fullPath).toLowerCase()
    const mime =
      ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg'
    return `data:${mime};base64,${buf.toString('base64')}`
  } catch {
    return null
  }
}

const NON_SENTENCE_ABBREV_RE =
  /(?:\b(?:Dr|Mr|Mrs|Ms|Prof|Sr|Jr|vs|etc|al|Fig|Eq|No|St|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec|U\.S|U\.K|e\.g|i\.e)|\b[A-Z])$/i

function trimCopy(text: string, maxChars: number): string {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (clean.length <= maxChars) return clean
  const slice = clean.slice(0, maxChars - 1)
  let searchFrom = slice.length
  while (searchFrom > 0) {
    const idx = slice.lastIndexOf('. ', searchFrom - 1)
    if (idx === -1) break
    if (idx > maxChars * 0.5) {
      const beforeDot = slice.slice(0, idx)
      if (!NON_SENTENCE_ABBREV_RE.test(beforeDot)) {
        return slice.slice(0, idx + 1)
      }
    }
    searchFrom = idx
  }
  const lastSpace = slice.lastIndexOf(' ')
  return `${slice.slice(0, lastSpace > 0 ? lastSpace : maxChars - 1)}...`
}

function stripLeadingEmoji(label: string): string {
  return label.replace(/^[^\w\d~+-]+\s*/u, '').trim()
}

function stripParensForLabel(label: string): string {
  return label.replace(/\s*\([^)]*\)/g, '').replace(/\s+/g, ' ').trim()
}

function formatCitationVenue(studyStr: string): string {
  const afterEtAl = studyStr.split(/et al\.,?\s*/i)[1]
  if (afterEtAl) return trimCopy(afterEtAl.trim(), 30)
  const parts = studyStr.split(',')
  return trimCopy(parts[parts.length - 1].trim(), 30)
}

function SlideTopBar({
  leftText,
  slideNum,
  totalSlides,
  logoDataUrl
}: {
  leftText: string
  slideNum: number
  totalSlides: number
  logoDataUrl: string | null
}) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        paddingBottom: '14px',
        borderBottom: `1px solid ${HAIRLINE}`
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}
      >
        <div
          style={{
            display: 'flex',
            width: '7px',
            height: '7px',
            borderRadius: '999px',
            backgroundColor: EMERALD
          }}
        />
        <span
          style={{
            fontFamily: 'Inter',
            fontSize: '12px',
            fontWeight: 600,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: MUTED
          }}
        >
          {leftText}
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        <span
          style={{
            fontFamily: 'Inter',
            fontSize: '12px',
            fontWeight: 600,
            color: MUTED
          }}
        >
          {slideNum} / {totalSlides}
        </span>
        {logoDataUrl ? (
          <img
            src={logoDataUrl}
            alt="LEVL"
            height={20}
            style={{ height: '20px', objectFit: 'contain' }}
          />
        ) : (
          <span
            style={{
              fontFamily: 'Inter',
              fontSize: '16px',
              fontWeight: 700,
              letterSpacing: '0.12em',
              color: INK
            }}
          >
            LEVL
          </span>
        )}
      </div>
    </div>
  )
}

/**
 * Editorial Light-Mode SVG Telemetry Curve Card for LinkedIn Carousel Slides.
 * Matches Direction A (Warm Daylight Quartz plot canvas, 1px hairline gridlines,
 * solid #059669 botanical emerald curve, dashed comparison curve, white-ringed dots).
 *
 * Uses pure geometric SVG paths/circles + HTML Satori text overlays so all axis ticks,
 * x-axis labels, and floating node badges render cleanly in loaded Inter TTF across Linux/Vercel.
 */
function EditorialLightCurveBlock({
  curveSpec,
  compact = false
}: {
  curveSpec: BiologicalCurveSpec
  compact?: boolean
}) {
  const isWarningSecondary = curveSpec.secondaryCurve.style === 'dashed_warning'
  const secondaryStroke = isWarningSecondary ? CRIMSON : MUTED
  const svgW = 556
  const plotH = compact ? 144 : 176
  const vbMinX = 42
  const vbMinY = 10
  const vbW = 496
  const vbH = 172

  const toPxX = (x: number) => ((x - vbMinX) / vbW) * svgW
  const toPxY = (y: number) => ((y - vbMinY) / vbH) * plotH

  // Highlight the final node plus any non-overlapping earlier nodes for instant scanability
  const highlightIdx = Math.max(0, curveSpec.nodes.length - 1)
  const highlightNode = curveSpec.nodes[highlightIdx]

  const placedPills: Array<{ idx: number; left: number; top: number; text: string; isWarn: boolean }> = []
  const priorityOrder = [
    highlightIdx,
    0,
    ...curveSpec.nodes.map((_, i) => i).filter(i => i !== highlightIdx && i !== 0)
  ]
  const seen = new Set<number>()
  for (const idx of priorityOrder) {
    if (seen.has(idx) || idx < 0 || idx >= curveSpec.nodes.length) continue
    seen.add(idx)
    const node = curveSpec.nodes[idx]
    const tagText = trimCopy(stripLeadingEmoji(node.valueTag), 24)
    const estW = Math.max(tagText.length * 6.3 + 18, 86)
    const cx = toPxX(node.x)
    const cy = toPxY(node.y)
    const rawLeft = cx - estW / 2
    const left = Math.min(Math.max(rawLeft, 4), svgW - estW - 4)
    const top = cy > 34 ? cy - 28 : cy + 12

    const collides = placedPills.some(
      p => Math.abs(p.left - left) < estW * 0.85 && Math.abs(p.top - top) < 28
    )
    if (!collides) {
      placedPills.push({
        idx,
        left,
        top,
        text: tagText,
        isWarn: node.curve === 'secondary' && isWarningSecondary
      })
    }
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: compact ? '8px' : '10px',
        width: '100%',
        padding: compact ? '14px 18px' : '18px 20px',
        borderRadius: '16px',
        backgroundColor: SHEET,
        border: `1px solid ${HAIRLINE}`
      }}
    >
      {!compact && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          <span
            style={{
              fontFamily: 'Newsreader',
              fontSize: '18px',
              fontWeight: 500,
              color: INK,
              letterSpacing: '-0.01em'
            }}
          >
            {trimCopy(curveSpec.title, 74)}
          </span>
          <span style={{ fontFamily: 'Inter', fontSize: '12px', fontWeight: 400, color: MUTED }}>
            {trimCopy(curveSpec.subtitle, 92)}
          </span>
        </div>
      )}

      {/* Compact Dual-Curve Legend */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
          width: '100%'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              display: 'flex',
              width: '18px',
              height: '3px',
              borderRadius: '999px',
              backgroundColor: EMERALD
            }}
          />
          <span style={{ fontFamily: 'Inter', fontSize: '11px', fontWeight: 600, color: EMERALD_DARK }}>
            {trimCopy(stripParensForLabel(curveSpec.solidCurve.label), 48)}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              display: 'flex',
              width: '18px',
              height: '0px',
              borderBottom: `2px dashed ${secondaryStroke}`
            }}
          />
          <span
            style={{
              fontFamily: 'Inter',
              fontSize: '11px',
              fontWeight: 600,
              color: isWarningSecondary ? CRIMSON_DARK : MUTED
            }}
          >
            {trimCopy(stripParensForLabel(curveSpec.secondaryCurve.label), 46)}
          </span>
        </div>
      </div>

      {/* Warm Quartz Plot Area (Pure SVG Geometry + Crisp HTML Satori Labels) */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          borderRadius: '10px',
          backgroundColor: PAPER,
          border: `1px solid ${HAIRLINE}`,
          padding: '10px 10px 8px 8px'
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'stretch', width: '100%' }}>
          {/* HTML Y-Axis Tick Column */}
          <div
            style={{
              position: 'relative',
              display: 'flex',
              width: '96px',
              height: `${plotH}px`,
              paddingRight: '8px'
            }}
          >
            {[36, 98, 158].map((gridY, gIdx) => (
              <span
                key={gridY}
                style={{
                  position: 'absolute',
                  right: '8px',
                  top: `${Math.round(toPxY(gridY) - 6)}px`,
                  fontFamily: 'Inter',
                  fontSize: '10px',
                  fontWeight: 600,
                  color: MUTED,
                  textAlign: 'right'
                }}
              >
                {trimCopy(curveSpec.yAxisTicks[gIdx] || '', 14)}
              </span>
            ))}
          </div>

          {/* Plot Geometry + Absolute HTML Node Callout Pills */}
          <div
            style={{
              position: 'relative',
              display: 'flex',
              width: `${svgW}px`,
              height: `${plotH}px`
            }}
          >
            <svg
              width={svgW}
              height={plotH}
              viewBox={`${vbMinX} ${vbMinY} ${vbW} ${vbH}`}
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Subtle Phase Zone Tints */}
              {curveSpec.phaseZones?.map((zone, zIdx) => {
                const isEm = zone.tint === 'emerald'
                return (
                  <rect
                    key={zIdx}
                    x={zone.x}
                    y={14}
                    width={zone.width}
                    height={161}
                    rx={2}
                    fill={isEm ? EMERALD : '#64748B'}
                    fillOpacity={isEm ? '0.05' : '0.025'}
                  />
                )
              })}

              {/* Horizontal 1px Hairline Gridlines */}
              {[36, 98, 158].map(gridY => (
                <line
                  key={gridY}
                  x1={48}
                  y1={gridY}
                  x2={532}
                  y2={gridY}
                  stroke={HAIRLINE}
                  strokeWidth="1"
                />
              ))}

              {/* X-Axis Baseline */}
              <line x1={48} y1={175} x2={532} y2={175} stroke="#D8DCD6" strokeWidth="1" />

              {/* Area Fill Under Frontier Curve */}
              <path d={curveSpec.solidCurve.areaPath} fill={EMERALD} fillOpacity="0.08" />

              {/* Secondary Dashed Comparison Curve */}
              <path
                d={curveSpec.secondaryCurve.path}
                fill="none"
                stroke={secondaryStroke}
                strokeWidth="2.2"
                strokeDasharray="6 5"
                strokeLinecap="round"
                opacity="0.85"
              />

              {/* Primary Frontier Solid Curve */}
              <path
                d={curveSpec.solidCurve.path}
                fill="none"
                stroke={EMERALD}
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Vertical Hairline Drop Guide on Highlight Node */}
              {highlightNode && (
                <line
                  x1={highlightNode.x}
                  y1={highlightNode.y}
                  x2={highlightNode.x}
                  y2={175}
                  stroke={EMERALD}
                  strokeWidth="1"
                  strokeDasharray="2 3"
                  opacity="0.45"
                />
              )}

              {/* Data Nodes (Pure SVG Circles) */}
              {curveSpec.nodes.map((node, idx) => {
                const isSelected = idx === highlightIdx
                const isSecWarn = node.curve === 'secondary' && isWarningSecondary
                const strokeColor = isSecWarn ? CRIMSON : EMERALD

                return (
                  <g key={idx}>
                    {isSelected && (
                      <circle cx={node.x} cy={node.y} r="11" fill={strokeColor} fillOpacity="0.15" />
                    )}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isSelected ? '5.6' : '4.5'}
                      fill={isSelected ? strokeColor : SHEET}
                      stroke={isSelected ? SHEET : strokeColor}
                      strokeWidth={isSelected ? '2.2' : '2.2'}
                    />
                    {isSelected && (
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r="7"
                        fill="none"
                        stroke={strokeColor}
                        strokeWidth="1.2"
                        opacity="0.72"
                      />
                    )}
                  </g>
                )
              })}
            </svg>

            {/* Crisp Satori HTML Floating Value Pills */}
            {placedPills.map(pill => (
              <div
                key={pill.idx}
                style={{
                  position: 'absolute',
                  left: `${Math.round(pill.left)}px`,
                  top: `${Math.round(pill.top)}px`,
                  display: 'flex',
                  padding: '2px 7px',
                  borderRadius: '5px',
                  backgroundColor: SHEET,
                  border: `1px solid ${pill.isWarn ? '#FDA4AF' : '#A7F3D0'}`,
                  fontFamily: 'Inter',
                  fontSize: '10px',
                  fontWeight: 700,
                  color: pill.isWarn ? CRIMSON_DARK : EMERALD_DARK
                }}
              >
                {pill.text}
              </div>
            ))}
          </div>
        </div>

        {/* HTML X-Axis Tick Row */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
            width: '100%',
            paddingLeft: '96px',
            paddingRight: '4px',
            paddingTop: '5px'
          }}
        >
          {curveSpec.xAxisLabels.map((lbl, idx) => (
            <span
              key={idx}
              style={{
                fontFamily: 'Inter',
                fontSize: '9px',
                fontWeight: 600,
                color: MUTED
              }}
            >
              {trimCopy(lbl, 19)}
            </span>
          ))}
        </div>
      </div>

      {/* Editorial Key Finding Footer Readout */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
          paddingTop: '6px',
          borderTop: `1px solid ${HAIRLINE_SOFT}`,
          fontSize: '11.5px',
          fontFamily: 'Inter'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <span style={{ fontWeight: 700, color: INK }}>Key finding:</span>
          <span style={{ fontWeight: 400, color: SUBBODY }}>
            {trimCopy(curveSpec.citation.keyMetric, 78)}
          </span>
        </div>
        <span style={{ fontWeight: 600, color: EMERALD_DARK, fontSize: '11px' }}>
          {formatCitationVenue(curveSpec.citation.study)}
        </span>
      </div>
    </div>
  )
}

function buildEditionSlides(
  issue: OutpaceAgingIssue,
  logoDataUrl: string | null
): React.ReactElement[] {
  const totalSlides = 2 + issue.studies.length // Slide 1 Cover (Lead Study + Graph) + 5 Studies + Slide 7 Protocols & LEV State of Play = 7
  const levSnap = issue.levSnapshot || {
    optimalDate: 'March 2036',
    optimalShiftText: '22 days closer this week',
    activeDate: 'November 2041',
    activeShiftText: '14 days closer this week',
    poaOptimal: '0.648',
    poaActive: '0.83',
    poaShiftText: '-0.0026 yr/yr this week'
  }
  const leadStudy = issue.studies[0]
  const leadHeadline = issue.socialLeadHook?.headline || leadStudy.socialHeadline || leadStudy.headline
  const leadSubheadline =
    issue.socialLeadHook?.subheadline ||
    leadStudy.socialSummary ||
    trimCopy(leadStudy.paragraphs[1] || leadStudy.paragraphs[2], 195)

  const barColorsLight = [EMERALD, '#374151', '#6B7280', '#9CA3AF']

  const slides: React.ReactElement[] = []

  // =========================================================================
  // SLIDE 1: EDITORIAL LIGHT-MODE COVER (LEAD STUDY + GRAPH, NO LEV AT TOP)
  // =========================================================================
  slides.push(
    <div
      style={{
        width: `${SLIDE_W}px`,
        height: `${SLIDE_H}px`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: PAPER,
        padding: '38px 44px',
        fontFamily: 'Inter',
        color: INK
      }}
    >
      <SlideTopBar
        leftText={`OUTPACE AGING · EDITION #${issue.issueNumber} · ${issue.dateLabel}`}
        slideNum={1}
        totalSlides={totalSlides}
        logoDataUrl={logoDataUrl}
      />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%' }}>
        {/* Lead Study Eyebrow + Botanical Emerald Stat Pill */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%'
          }}
        >
          <span
            style={{
              fontFamily: 'Inter',
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: EMERALD_DARK
            }}
          >
            LEAD BREAKTHROUGH · {leadStudy.journal}
          </span>
          <div
            style={{
              display: 'flex',
              padding: '5px 12px',
              borderRadius: '999px',
              backgroundColor: EMERALD_TINT,
              border: `1px solid ${EMERALD_BORDER}`,
              color: EMERALD_DARK,
              fontSize: '12px',
              fontWeight: 700
            }}
          >
            {leadStudy.keyStatBadge}
          </div>
        </div>

        {/* Approachable Editorial Serif Headline */}
        <div
          style={{
            display: 'flex',
            fontFamily: 'Newsreader',
            fontSize: '42px',
            fontWeight: 500,
            lineHeight: 1.09,
            letterSpacing: '-0.025em',
            color: INK
          }}
        >
          {leadHeadline}
        </div>

        {/* Approachable Plain-English Subheadline */}
        <div
          style={{
            display: 'flex',
            fontFamily: 'Inter',
            fontSize: '16px',
            fontWeight: 400,
            lineHeight: 1.46,
            color: SUBBODY
          }}
        >
          {trimCopy(leadSubheadline, 215)}
        </div>

        {/* Real Editorial Light-Mode Telemetry Graph of the Lead Study */}
        <EditorialLightCurveBlock curveSpec={leadStudy.visualSpec.curveSpec} compact={true} />

        {/* Remaining 4 Studies Compact Editorial Index Sheet */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            width: '100%',
            borderRadius: '14px',
            backgroundColor: SHEET,
            border: `1px solid ${HAIRLINE}`,
            padding: '12px 18px',
            gap: '6px'
          }}
        >
          <span
            style={{
              fontFamily: 'Inter',
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.09em',
              textTransform: 'uppercase',
              color: MUTED,
              paddingBottom: '4px'
            }}
          >
            ALSO INSIDE THIS WEEK&apos;S ROUNDUP (4 MORE STUDIES + 2 PROTOCOLS)
          </span>
          {issue.studies.slice(1).map((s, idx) => (
            <div
              key={s.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                width: '100%',
                paddingTop: idx === 0 ? '4px' : '7px',
                borderTop: `1px solid ${HAIRLINE_SOFT}`
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <span style={{ fontSize: '13.5px', fontWeight: 600, color: INK }}>
                  0{s.number}. {s.themeTag}
                </span>
                <span style={{ fontSize: '13px', fontWeight: 400, color: MUTED }}>
                  · {s.journal}
                </span>
              </div>
              <span style={{ fontSize: '12.5px', fontWeight: 700, color: EMERALD_DARK }}>
                {trimCopy(s.keyStatBadge, 38)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Swipe Cue */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          paddingTop: '14px',
          borderTop: `1px solid ${HAIRLINE}`
        }}
      >
        <span style={{ fontSize: '13.5px', fontWeight: 600, color: MUTED }}>
          levlhealth.com/newsletter/{issue.shortSlug}
        </span>
        <span style={{ fontSize: '14.5px', fontWeight: 700, color: EMERALD }}>
          Swipe for all 5 studies →
        </span>
      </div>
    </div>
  )

  // =========================================================================
  // SLIDES 2..6: ONE EDITORIAL LIGHT-MODE SLIDE PER STUDY (GRAPH OR BARS)
  // =========================================================================
  issue.studies.forEach((study, idx) => {
    // Slide 1 Cover already showcases Study #1's SVG curve, so Slide 2 displays Study #1's cohort breakdown for visual variety
    const useCurve = idx > 0 && study.visualSpec.defaultChartType === 'telemetry_curve'
    const displayHeadline = study.socialHeadline || study.headline
    const displaySummary = study.socialSummary || trimCopy(study.paragraphs[2], 270)

    slides.push(
      <div
        style={{
          width: `${SLIDE_W}px`,
          height: `${SLIDE_H}px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: PAPER,
          padding: '38px 44px',
          fontFamily: 'Inter',
          color: INK
        }}
      >
        <SlideTopBar
          leftText={`STUDY #${study.number} OF ${issue.studies.length} · ${study.journal} (${study.publishDate})`}
          slideNum={idx + 2}
          totalSlides={totalSlides}
          logoDataUrl={logoDataUrl}
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%' }}>
          {/* Botanical Emerald Key Stat Pill */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
            <div
              style={{
                display: 'flex',
                padding: '6px 14px',
                borderRadius: '999px',
                backgroundColor: EMERALD_TINT,
                border: `1px solid ${EMERALD_BORDER}`,
                color: EMERALD_DARK,
                fontSize: '13px',
                fontWeight: 700
              }}
            >
              {study.keyStatBadge}
            </div>
            <span
              style={{
                fontSize: '12px',
                fontWeight: 600,
                letterSpacing: '0.07em',
                textTransform: 'uppercase',
                color: MUTED
              }}
            >
              {study.themeTag}
            </span>
          </div>

          {/* Editorial Serif Study Headline */}
          <div
            style={{
              display: 'flex',
              fontFamily: 'Newsreader',
              fontSize: '32px',
              fontWeight: 500,
              lineHeight: 1.16,
              letterSpacing: '-0.02em',
              color: INK
            }}
          >
            {study.number}. {displayHeadline}
          </div>

          {/* Approachable Plain-English Takeaway */}
          <div
            style={{
              display: 'flex',
              fontFamily: 'Inter',
              fontSize: '16.5px',
              fontWeight: 400,
              lineHeight: 1.48,
              color: BODY
            }}
          >
            {trimCopy(displaySummary, 290)}
          </div>

          {/* Editorial Light-Mode Visual: Real SVG Telemetry Curve OR Clean Cohort Bars */}
          {useCurve ? (
            <EditorialLightCurveBlock curveSpec={study.visualSpec.curveSpec} compact={false} />
          ) : (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                width: '100%',
                padding: '20px 22px',
                borderRadius: '16px',
                backgroundColor: SHEET,
                border: `1px solid ${HAIRLINE}`
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <span
                  style={{
                    fontFamily: 'Inter',
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '0.09em',
                    textTransform: 'uppercase',
                    color: EMERALD_DARK
                  }}
                >
                  QUANTIFIED CLINICAL &amp; EXPERIMENTAL SIGNAL
                </span>
                <span
                  style={{
                    fontFamily: 'Newsreader',
                    fontSize: '18.5px',
                    fontWeight: 500,
                    color: INK
                  }}
                >
                  {trimCopy(study.visualSpec.chartTitle, 84)}
                </span>
              </div>

              {study.visualSpec.cohortBars.slice(0, 3).map((bar, bIdx) => {
                const color = barColorsLight[bIdx % barColorsLight.length]
                return (
                  <div
                    key={bIdx}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '6px',
                      width: '100%'
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        width: '100%',
                        fontSize: '13.5px'
                      }}
                    >
                      <span style={{ fontWeight: 600, color: INK }}>
                        {trimCopy(stripParensForLabel(bar.label), 54)}
                      </span>
                      <span
                        style={{
                          color: bIdx === 0 ? EMERALD_DARK : BODY,
                          fontWeight: 700
                        }}
                      >
                        {trimCopy(bar.deltaText, 30)}
                      </span>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        width: '100%',
                        height: '12px',
                        borderRadius: '999px',
                        backgroundColor: HAIRLINE_SOFT,
                        overflow: 'hidden'
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          width: `${Math.max(14, Math.min(100, bar.percentWidth))}%`,
                          height: '100%',
                          borderRadius: '999px',
                          backgroundColor: color
                        }}
                      />
                    </div>
                  </div>
                )
              })}

              <div
                style={{
                  display: 'flex',
                  paddingTop: '8px',
                  borderTop: `1px solid ${HAIRLINE_SOFT}`,
                  fontSize: '12px',
                  color: SUBBODY,
                  gap: '4px'
                }}
              >
                <span style={{ fontWeight: 700, color: INK }}>Key finding:</span>
                <span>{trimCopy(study.visualSpec.curveSpec.citation.keyMetric, 74)}</span>
              </div>
            </div>
          )}

          {/* Bottom "Why It Matters" Editorial Strip */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
              padding: '14px 18px',
              borderRadius: '12px',
              backgroundColor: SHEET,
              border: `1px solid ${HAIRLINE}`,
              borderLeft: `3px solid ${EMERALD}`
            }}
          >
            <span
              style={{
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: EMERALD_DARK
              }}
            >
              WHY IT MATTERS
            </span>
            <span style={{ fontSize: '14.5px', lineHeight: 1.44, color: BODY }}>
              {trimCopy(study.futureImplications, 290)}
            </span>
          </div>
        </div>

        {/* Slide Footer */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            paddingTop: '14px',
            borderTop: `1px solid ${HAIRLINE}`
          }}
        >
          <span style={{ fontSize: '12.5px', fontWeight: 400, color: MUTED }}>
            {study.doiLabel}
          </span>
          <span style={{ fontSize: '14px', fontWeight: 700, color: EMERALD }}>
            {idx === issue.studies.length - 1 ? 'Daily protocols & LEV update →' : 'Next study →'}
          </span>
        </div>
      </div>
    )
  })

  // =========================================================================
  // SLIDE 7: DAILY PROTOCOLS + LEV STATE OF PLAY (AT THE BOTTOM!) + FREE CTA
  // =========================================================================
  const proto = issue.protocolOfTheWeek
  const mod = issue.modalityOfTheWeek

  slides.push(
    <div
      style={{
        width: `${SLIDE_W}px`,
        height: `${SLIDE_H}px`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: PAPER,
        padding: '38px 44px',
        fontFamily: 'Inter',
        color: INK
      }}
    >
      <SlideTopBar
        leftText={`APPLY THE SCIENCE & LEV UPDATE · EDITION #${issue.issueNumber}`}
        slideNum={totalSlides}
        totalSlides={totalSlides}
        logoDataUrl={logoDataUrl}
      />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', width: '100%' }}>
        <div
          style={{
            display: 'flex',
            fontFamily: 'Newsreader',
            fontSize: '36px',
            fontWeight: 500,
            lineHeight: 1.12,
            letterSpacing: '-0.02em',
            color: INK
          }}
        >
          Put This Week&apos;s Science Into Practice
        </div>

        {/* Protocol + Modality Crisp Editorial Sheets */}
        <div style={{ display: 'flex', flexDirection: 'row', gap: '14px', width: '100%' }}>
          {[proto, mod].map(item => {
            const isProto = item.kind === 'protocol'
            return (
              <div
                key={item.id}
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '12px',
                  padding: '18px 20px',
                  borderRadius: '16px',
                  backgroundColor: SHEET,
                  border: `1px solid ${HAIRLINE}`
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      width: '100%'
                    }}
                  >
                    <span
                      style={{
                        fontSize: '10.5px',
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        color: EMERALD_DARK
                      }}
                    >
                      {isProto ? 'PROTOCOL OF THE WEEK' : 'MODALITY OF THE WEEK'}
                    </span>
                    <span
                      style={{
                        fontSize: '12px',
                        fontWeight: 700,
                        color: EMERALD_DARK,
                        padding: '3px 8px',
                        borderRadius: '999px',
                        backgroundColor: EMERALD_TINT,
                        border: `1px solid ${EMERALD_BORDER}`
                      }}
                    >
                      {item.levlScoreOptimal}
                    </span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      fontFamily: 'Newsreader',
                      fontSize: '21px',
                      fontWeight: 500,
                      lineHeight: 1.18,
                      color: INK
                    }}
                  >
                    {item.name}
                  </div>
                  <span style={{ fontSize: '13px', lineHeight: 1.42, color: SUBBODY }}>
                    {trimCopy(item.oneLinePromise, 220)}
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'row', gap: '8px', width: '100%' }}>
                  {item.hookStats.slice(0, 2).map((st, sIdx) => (
                    <div
                      key={sIdx}
                      style={{
                        flex: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        padding: '10px 10px',
                        borderRadius: '10px',
                        backgroundColor: PAPER,
                        border: `1px solid ${HAIRLINE}`
                      }}
                    >
                      <span style={{ fontSize: '18px', fontWeight: 700, color: EMERALD_DARK }}>
                        {st.value}
                      </span>
                      <span style={{ fontSize: '11px', fontWeight: 600, color: BODY, marginTop: '2px' }}>
                        {trimCopy(st.label, 24)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* LEV Observatory State of Play — Positioned Cleanly at the End */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            padding: '18px 22px',
            borderRadius: '16px',
            backgroundColor: SHEET,
            border: `1px solid ${HAIRLINE}`
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%'
            }}
          >
            <span
              style={{
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '0.09em',
                textTransform: 'uppercase',
                color: EMERALD_DARK
              }}
            >
              LONGEVITY ESCAPE VELOCITY (LEV) STATE OF PLAY
            </span>
            <span style={{ fontSize: '11px', fontWeight: 600, color: MUTED }}>
              Live via FutureGraph · Conservative Model
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'row', gap: '16px', width: '100%' }}>
            <div
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                paddingRight: '12px',
                borderRight: `1px solid ${HAIRLINE}`
              }}
            >
              <span style={{ fontSize: '11px', fontWeight: 600, color: MUTED, textTransform: 'uppercase' }}>
                Optimal LEV · Top 1%
              </span>
              <span
                style={{
                  fontFamily: 'Newsreader',
                  fontSize: '26px',
                  fontWeight: 500,
                  color: INK,
                  marginTop: '4px'
                }}
              >
                {levSnap.optimalDate}
              </span>
              <span style={{ fontSize: '12.5px', fontWeight: 600, color: EMERALD_DARK, marginTop: '2px' }}>
                {levSnap.optimalShiftText}
              </span>
            </div>

            <div
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                paddingRight: '12px',
                borderRight: `1px solid ${HAIRLINE}`
              }}
            >
              <span style={{ fontSize: '11px', fontWeight: 600, color: MUTED, textTransform: 'uppercase' }}>
                Active LEV · Top 20%
              </span>
              <span
                style={{
                  fontFamily: 'Newsreader',
                  fontSize: '26px',
                  fontWeight: 500,
                  color: INK,
                  marginTop: '4px'
                }}
              >
                {levSnap.activeDate}
              </span>
              <span style={{ fontSize: '12.5px', fontWeight: 600, color: SUBBODY, marginTop: '2px' }}>
                {levSnap.activeShiftText}
              </span>
            </div>

            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '11px', fontWeight: 600, color: MUTED, textTransform: 'uppercase' }}>
                Optimal Pace of Aging
              </span>
              <span
                style={{
                  fontFamily: 'Newsreader',
                  fontSize: '26px',
                  fontWeight: 500,
                  color: INK,
                  marginTop: '4px'
                }}
              >
                {levSnap.poaOptimal} yr/yr
              </span>
              <span style={{ fontSize: '12.5px', fontWeight: 600, color: EMERALD_DARK, marginTop: '2px' }}>
                {levSnap.poaShiftText}
              </span>
            </div>
          </div>
        </div>

        {/* Botanical Emerald Web Edition CTA Banner */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
            padding: '22px 26px',
            borderRadius: '16px',
            backgroundColor: EMERALD
          }}
        >
          <span
            style={{
              fontFamily: 'Newsreader',
              fontSize: '26px',
              fontWeight: 500,
              color: '#FFFFFF'
            }}
          >
            Read Full Interactive Edition #{issue.issueNumber} (Free)
          </span>
          <span style={{ fontSize: '14.5px', fontWeight: 400, color: '#ECFDF5' }}>
            Clickable 4-tab telemetry curves · Primary DOIs · Beginner vs. Optimal dosing steps
          </span>
          <span style={{ fontSize: '18px', fontWeight: 700, color: '#FFFFFF', marginTop: '4px' }}>
            levlhealth.com/newsletter/{issue.shortSlug}
          </span>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          paddingTop: '14px',
          borderTop: `1px solid ${HAIRLINE}`
        }}
      >
        <span style={{ fontSize: '13px', fontWeight: 400, color: MUTED }}>
          Save this deck &amp; subscribe free every Thursday
        </span>
        <span style={{ fontSize: '13.5px', fontWeight: 700, color: EMERALD_DARK }}>
          OUTPACE AGING · LEVL
        </span>
      </div>
    </div>
  )

  return slides
}

function buildActionableSlides(
  issue: OutpaceAgingIssue,
  item: NewsletterActionableItem,
  logoDataUrl: string | null
): React.ReactElement[] {
  const isProtocol = item.kind === 'protocol'
  const heroDataUrl = readPublicImageAsDataUrl(item.heroImageUrl)
  const avatarDataUrl = readPublicImageAsDataUrl(
    item.creatorAvatarUrl || '/images/discover/creator_sketch_avatar.jpg'
  )
  const scoreNumber = item.levlScoreOptimal.replace(/\s*LEVL/i, '').trim()
  const stepsBadge = item.stepsAndTimeBadge || `${item.steps.length} Steps`
  const creatorName = item.creatorName || 'LEVL Science Team'
  const creatorAffiliation = item.creatorAffiliation || 'Peer-Reviewed Clinical Protocol'
  const totalSlides = 5

  return [
    // SLIDE 1: EDITORIAL PHOTO HERO COVER (800 x 1000)
    <div
      key="s1"
      style={{
        width: `${SLIDE_W}px`,
        height: `${SLIDE_H}px`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        backgroundColor: '#0B111C',
        overflow: 'hidden',
        fontFamily: 'Inter',
        color: '#FFFFFF'
      }}
    >
      {heroDataUrl && (
        <img
          src={heroDataUrl}
          alt={item.name}
          width={SLIDE_W}
          height={SLIDE_H}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: `${SLIDE_W}px`,
            height: `${SLIDE_H}px`,
            objectFit: 'cover'
          }}
        />
      )}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: `${SLIDE_W}px`,
          height: `${SLIDE_H}px`,
          display: 'flex',
          background:
            'linear-gradient(180deg, rgba(11,17,28,0.72) 0%, rgba(11,17,28,0.12) 28%, rgba(11,17,28,0.34) 48%, rgba(11,17,28,0.92) 68%, rgba(11,17,28,0.98) 100%)'
        }}
      />

      {/* Top Corner Row */}
      <div
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          padding: '36px 36px 0 36px'
        }}
      >
        <div
          style={{
            display: 'flex',
            padding: '8px 16px',
            borderRadius: '999px',
            backgroundColor: 'rgba(255, 255, 255, 0.94)',
            border: `1px solid ${HAIRLINE}`
          }}
        >
          <span
            style={{
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '0.07em',
              textTransform: 'uppercase',
              color: INK
            }}
          >
            {isProtocol ? 'PROTOCOL' : 'MODALITY'} · {stepsBadge}
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '8px 14px',
            borderRadius: '12px',
            backgroundColor: 'rgba(255, 255, 255, 0.94)'
          }}
        >
          <span style={{ fontSize: '26px', fontWeight: 700, color: EMERALD_DARK }}>
            {scoreNumber}
          </span>
          {logoDataUrl ? (
            <img src={logoDataUrl} alt="LEVL" height={20} style={{ height: '20px', objectFit: 'contain' }} />
          ) : (
            <span style={{ fontSize: '18px', fontWeight: 700, color: INK }}>LEVL</span>
          )}
        </div>
      </div>

      {/* Bottom Hero Overlay Stack */}
      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          width: '100%',
          padding: '0 36px 38px 36px'
        }}
      >
        <div
          style={{
            display: 'flex',
            fontFamily: 'Newsreader',
            fontSize: '42px',
            fontWeight: 500,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            color: '#FFFFFF'
          }}
        >
          {item.name}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {avatarDataUrl && (
            <img
              src={avatarDataUrl}
              alt={creatorName}
              width={34}
              height={34}
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '999px',
                objectFit: 'cover',
                border: '2px solid rgba(52, 211, 153, 0.75)'
              }}
            />
          )}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '15px', fontWeight: 700, color: '#6EE7B7' }}>
              {creatorName}
            </span>
            <span style={{ fontSize: '13px', fontWeight: 400, color: '#E5E7EB' }}>
              {creatorAffiliation}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', fontSize: '17px', lineHeight: 1.44, color: '#F3F4F6' }}>
          {item.oneLinePromise}
        </div>

        <div style={{ display: 'flex', flexDirection: 'row', gap: '12px', width: '100%' }}>
          {item.hookStats.map((st, idx) => (
            <div
              key={idx}
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                padding: '15px 16px',
                borderRadius: '14px',
                backgroundColor: 'rgba(255, 255, 255, 0.96)',
                border: `1px solid ${HAIRLINE}`
              }}
            >
              <span style={{ fontSize: '24px', fontWeight: 700, color: EMERALD_DARK }}>
                {st.value}
              </span>
              <span style={{ fontSize: '13.5px', fontWeight: 700, color: INK, marginTop: '4px' }}>
                {st.label}
              </span>
              <span style={{ fontSize: '11.5px', color: SUBBODY, marginTop: '4px', lineHeight: 1.32 }}>
                {trimCopy(st.sublabel, 72)}
              </span>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '6px' }}>
          <span style={{ fontSize: '13.5px', fontWeight: 600, color: '#D1D5DB' }}>
            Outpace Aging · Edition #{issue.issueNumber}
          </span>
          <span style={{ fontSize: '14.5px', fontWeight: 700, color: '#6EE7B7' }}>
            Swipe for step-by-step protocol →
          </span>
        </div>
      </div>
    </div>,

    // SLIDE 2: WHY INCLUDED + KEY BENEFITS (EDITORIAL LIGHT MODE)
    <div
      key="s2"
      style={{
        width: `${SLIDE_W}px`,
        height: `${SLIDE_H}px`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: PAPER,
        padding: '38px 44px',
        fontFamily: 'Inter',
        color: INK
      }}
    >
      <SlideTopBar
        leftText={`WHY THIS MATTERS NOW · ${trimCopy(item.name, 28)}`}
        slideNum={2}
        totalSlides={totalSlides}
        logoDataUrl={logoDataUrl}
      />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%' }}>
        <div
          style={{
            display: 'flex',
            fontFamily: 'Newsreader',
            fontSize: '36px',
            fontWeight: 500,
            color: INK,
            lineHeight: 1.14,
            letterSpacing: '-0.02em'
          }}
        >
          Bridging This Week&apos;s Science Into Daily Practice
        </div>

        <div
          style={{
            display: 'flex',
            padding: '20px 22px',
            borderRadius: '16px',
            backgroundColor: SHEET,
            border: `1px solid ${HAIRLINE}`,
            borderLeft: `3px solid ${EMERALD}`,
            fontSize: '17px',
            lineHeight: 1.5,
            color: BODY
          }}
        >
          {trimCopy(item.whyIncluded, 560)}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%' }}>
          <span
            style={{
              fontSize: '11.5px',
              fontWeight: 700,
              letterSpacing: '0.09em',
              color: EMERALD_DARK
            }}
          >
            KEY LONGEVITY &amp; PERFORMANCE BENEFITS
          </span>
          {item.keyBenefits.slice(0, 4).map((b, bIdx) => (
            <div
              key={bIdx}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
                padding: '14px 18px',
                borderRadius: '12px',
                backgroundColor: SHEET,
                border: `1px solid ${HAIRLINE}`,
                fontSize: '15.5px',
                fontWeight: 600,
                lineHeight: 1.38,
                color: INK
              }}
            >
              <span style={{ color: EMERALD, fontWeight: 700 }}>✓</span>
              <span>{b}</span>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          paddingTop: '14px',
          borderTop: `1px solid ${HAIRLINE}`
        }}
      >
        <span style={{ fontSize: '12.5px', color: MUTED }}>
          PubMed Verified · {item.pubmedLinks[0]?.label || 'Clinical Trials'}
        </span>
        <span style={{ fontSize: '14px', fontWeight: 700, color: EMERALD }}>
          Swipe for numbered steps →
        </span>
      </div>
    </div>,

    // SLIDE 3: NUMBERED STEPS (OPTIMAL DOSING — EDITORIAL LIGHT MODE)
    <div
      key="s3"
      style={{
        width: `${SLIDE_W}px`,
        height: `${SLIDE_H}px`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: PAPER,
        padding: '38px 44px',
        fontFamily: 'Inter',
        color: INK
      }}
    >
      <SlideTopBar
        leftText={`STEP-BY-STEP EXECUTION · ${stepsBadge}`}
        slideNum={3}
        totalSlides={totalSlides}
        logoDataUrl={logoDataUrl}
      />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%' }}>
        <div
          style={{
            display: 'flex',
            fontFamily: 'Newsreader',
            fontSize: '34px',
            fontWeight: 500,
            color: INK,
            letterSpacing: '-0.02em'
          }}
        >
          Clinical Optimal Protocol Steps
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '11px', width: '100%' }}>
          {item.steps.slice(0, 5).map(step => (
            <div
              key={step.stepNumber}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
                padding: '15px 18px',
                borderRadius: '14px',
                backgroundColor: SHEET,
                border: `1px solid ${HAIRLINE}`
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: '100%'
                }}
              >
                <span style={{ fontSize: '16.5px', fontWeight: 700, color: INK }}>
                  {step.stepNumber}. {step.title}
                </span>
                <span
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    color: EMERALD_DARK,
                    padding: '4px 10px',
                    borderRadius: '999px',
                    backgroundColor: EMERALD_TINT,
                    border: `1px solid ${EMERALD_BORDER}`
                  }}
                >
                  {step.optimalDoseBadge}
                </span>
              </div>
              <span style={{ fontSize: '14.5px', lineHeight: 1.4, color: SUBBODY }}>
                {trimCopy(step.optimalInstruction, 165)}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          paddingTop: '14px',
          borderTop: `1px solid ${HAIRLINE}`
        }}
      >
        <span style={{ fontSize: '12.5px', color: MUTED }}>
          Beginner scaling available interactively on LEVL
        </span>
        <span style={{ fontSize: '14px', fontWeight: 700, color: EMERALD }}>
          Swipe for longevity vectors →
        </span>
      </div>
    </div>,

    // SLIDE 4: TARGETED VECTORS & ONSET TIMELINE (EDITORIAL LIGHT MODE)
    <div
      key="s4"
      style={{
        width: `${SLIDE_W}px`,
        height: `${SLIDE_H}px`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: PAPER,
        padding: '38px 44px',
        fontFamily: 'Inter',
        color: INK
      }}
    >
      <SlideTopBar
        leftText="BIOLOGICAL IMPACT & ONSET TIMELINE"
        slideNum={4}
        totalSlides={totalSlides}
        logoDataUrl={logoDataUrl}
      />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%' }}>
        <div
          style={{
            display: 'flex',
            fontFamily: 'Newsreader',
            fontSize: '34px',
            fontWeight: 500,
            color: INK,
            letterSpacing: '-0.02em'
          }}
        >
          Targeted Longevity Vectors (0–100 Rubric)
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            padding: '20px 22px',
            borderRadius: '16px',
            backgroundColor: SHEET,
            border: `1px solid ${HAIRLINE}`
          }}
        >
          {item.vectorScores.slice(0, 4).map((vec, vIdx) => (
            <div key={vIdx} style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  width: '100%',
                  fontSize: '15px'
                }}
              >
                <span style={{ fontWeight: 600, color: INK }}>{vec.vectorName}</span>
                <span style={{ fontWeight: 700, color: EMERALD_DARK }}>
                  {vec.score}/100 · {trimCopy(vec.effectStat, 34)}
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  width: '100%',
                  height: '12px',
                  borderRadius: '999px',
                  backgroundColor: HAIRLINE_SOFT,
                  overflow: 'hidden'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    width: `${Math.max(12, Math.min(100, vec.score))}%`,
                    height: '100%',
                    borderRadius: '999px',
                    backgroundColor: EMERALD
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%' }}>
          <span style={{ fontSize: '11.5px', fontWeight: 700, letterSpacing: '0.09em', color: MUTED }}>
            EXPECTED PHYSIOLOGICAL ONSET TIMELINE
          </span>
          {item.onsetPhases.map((p, pIdx) => (
            <div
              key={pIdx}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
                padding: '14px 18px',
                borderRadius: '12px',
                backgroundColor: SHEET,
                border: `1px solid ${HAIRLINE}`
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                <span style={{ fontSize: '14.5px', fontWeight: 700, color: INK }}>{p.phase}</span>
                <span style={{ fontSize: '12.5px', fontWeight: 700, color: EMERALD_DARK }}>{p.window}</span>
              </div>
              <span style={{ fontSize: '13.5px', color: SUBBODY, lineHeight: 1.38 }}>
                {trimCopy(p.detail, 140)}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          paddingTop: '14px',
          borderTop: `1px solid ${HAIRLINE}`
        }}
      >
        <span style={{ fontSize: '12.5px', color: MUTED }}>Calibrated across all 8 LEVL longevity vectors</span>
        <span style={{ fontSize: '14px', fontWeight: 700, color: EMERALD }}>
          Final slide: Scaling &amp; link →
        </span>
      </div>
    </div>,

    // SLIDE 5: BEGINNER SCALING, CAUTIONS & CTA (EDITORIAL LIGHT MODE)
    <div
      key="s5"
      style={{
        width: `${SLIDE_W}px`,
        height: `${SLIDE_H}px`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: PAPER,
        padding: '38px 44px',
        fontFamily: 'Inter',
        color: INK
      }}
    >
      <SlideTopBar
        leftText={`START SAFELY · OUTPACE AGING EDITION #${issue.issueNumber}`}
        slideNum={5}
        totalSlides={totalSlides}
        logoDataUrl={logoDataUrl}
      />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', width: '100%' }}>
        <div
          style={{
            display: 'flex',
            fontFamily: 'Newsreader',
            fontSize: '36px',
            fontWeight: 500,
            color: INK,
            lineHeight: 1.14,
            letterSpacing: '-0.02em'
          }}
        >
          Beginner Ramp-Up &amp; Clinical Guardrails
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            padding: '20px 22px',
            borderRadius: '16px',
            backgroundColor: SHEET,
            border: `1px solid ${HAIRLINE}`,
            borderLeft: `3px solid ${EMERALD}`
          }}
        >
          <span style={{ fontSize: '12px', fontWeight: 700, color: EMERALD_DARK, letterSpacing: '0.08em' }}>
            BEGINNER ENTRY SCALING ({item.levlScoreBeginner})
          </span>
          <span style={{ fontSize: '16.5px', lineHeight: 1.48, color: BODY }}>
            {item.beginnerScalingNote}
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            padding: '20px 22px',
            borderRadius: '16px',
            backgroundColor: SHEET,
            border: `1px solid ${HAIRLINE}`,
            borderLeft: `3px solid ${CRIMSON}`
          }}
        >
          <span style={{ fontSize: '12px', fontWeight: 700, color: CRIMSON_DARK, letterSpacing: '0.08em' }}>
            SAFETY &amp; CLINICAL CAUTIONS
          </span>
          <span style={{ fontSize: '15.5px', lineHeight: 1.46, color: BODY }}>
            {item.cautions}
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
            padding: '22px 26px',
            borderRadius: '16px',
            backgroundColor: EMERALD
          }}
        >
          <span style={{ fontFamily: 'Newsreader', fontSize: '25px', fontWeight: 500, color: '#FFFFFF' }}>
            Open Interactively in LEVL &amp; Read Edition #{issue.issueNumber}
          </span>
          <span style={{ fontSize: '14.5px', color: '#ECFDF5' }}>
            Toggle Beginner vs. Optimal dosing, explore 24h telemetry curves &amp; save to your daily timeline.
          </span>
          <span style={{ fontSize: '18px', fontWeight: 700, color: '#FFFFFF', marginTop: '4px' }}>
            levlhealth.com/newsletter/{issue.shortSlug}
          </span>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          paddingTop: '14px',
          borderTop: `1px solid ${HAIRLINE}`
        }}
      >
        <span style={{ fontSize: '11.5px', color: MUTED }}>{trimCopy(item.disclaimer, 72)}</span>
        <span style={{ fontSize: '13.5px', fontWeight: 700, color: EMERALD_DARK }}>
          Save for later · LEVL
        </span>
      </div>
    </div>
  ]
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const slug = searchParams.get('slug') || OUTPACE_AGING_ISSUES[0].shortSlug
    const deck = (searchParams.get('deck') || 'edition').toLowerCase()
    const slideParam = searchParams.get('slide')

    const issue = getOutpaceAgingIssueBySlug(slug) || OUTPACE_AGING_ISSUES[0]
    const logoDataUrl = readPublicImageAsDataUrl('/images/discover/levl_logo_official.png')
    const fonts = loadSlideFonts()

    let slideElements: React.ReactElement[]
    if (deck === 'protocol') {
      slideElements = buildActionableSlides(issue, issue.protocolOfTheWeek, logoDataUrl)
    } else if (deck === 'modality') {
      slideElements = buildActionableSlides(issue, issue.modalityOfTheWeek, logoDataUrl)
    } else {
      slideElements = buildEditionSlides(issue, logoDataUrl)
    }

    const imgOptions = {
      width: SLIDE_W,
      height: SLIDE_H,
      ...(fonts.length > 0 ? { fonts } : {})
    }

    // If `?slide=1` (1-indexed) is requested, return that single slide as a crisp PNG (used as Buffer thumbnailUrl!)
    if (slideParam) {
      const idx = Math.max(0, Math.min(slideElements.length - 1, parseInt(slideParam, 10) - 1 || 0))
      return new ImageResponse(slideElements[idx], imgOptions)
    }

    // Render all slides to PNG buffers in parallel, then assemble into a single multi-page PDF
    const pngBuffers = await Promise.all(
      slideElements.map(async el => {
        const res = new ImageResponse(el, imgOptions)
        const ab = await res.arrayBuffer()
        return Buffer.from(ab)
      })
    )

    const pdfBuffer = buildMultiPagePdfFromPngs(pngBuffers)
    const filename = `outpace-aging-${issue.shortSlug}-${deck}-carousel.pdf`

    return new Response(new Uint8Array(pdfBuffer), {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `inline; filename="${filename}"`,
        'Cache-Control': 'public, max-age=3600, s-maxage=3600',
        'Content-Length': String(pdfBuffer.length)
      }
    })
  } catch (err) {
    console.error('Error generating LinkedIn carousel PDF:', err)
    return new Response('Failed to generate LinkedIn carousel PDF', { status: 500 })
  }
}
