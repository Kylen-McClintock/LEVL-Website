'use client'

import React, { useState, useMemo, useCallback, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  Sparkles,
  Search,
  Globe,
  Mail,
  Activity,
  Microscope,
  Compass,
  ExternalLink,
  Copy,
  Check,
  BookOpen,
  Zap,
  Clock,
  Sun,
  Moon,
  CheckCircle2,
  ChevronDown,
  ChevronUp
} from 'lucide-react'
import { OUTPACE_AGING_ISSUES } from '@/lib/data/outpaceAgingIssues'
import FutureGraphLevPulseWidget from '@/components/newsletter/FutureGraphLevPulseWidget'
import NewsletterSignupBanner, {
  NewsletterHeaderSubscribeButton
} from '@/components/newsletter/NewsletterSignupWidget'

type CatalogTab = 'editions' | 'studies' | 'protocols'

type FrontierDomainId =
  | 'all'
  | 'brain_sleep'
  | 'senolytics_immune'
  | 'reprogramming_cellular'
  | 'organ_metabolic'
  | 'clocks_trials'

const FRONTIER_DOMAINS: { id: FrontierDomainId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'brain_sleep', label: 'Brain & Sleep' },
  { id: 'senolytics_immune', label: 'Senolytics & Immune' },
  { id: 'reprogramming_cellular', label: 'Reprogramming & Cellular' },
  { id: 'organ_metabolic', label: 'Organ & Metabolic' },
  { id: 'clocks_trials', label: 'Clocks & Clinical Trials' }
]

function matchDomain(text: string): Exclude<FrontierDomainId, 'all'> | null {
  const s = text.toLowerCase()
  if (/clock|endpoint|trial|biomarker/.test(s)) return 'clocks_trials'
  if (/senolyt|senolysis|immune|immunotherap|cancer|chromatin|macrophage|nanovaccine/.test(s)) {
    return 'senolytics_immune'
  }
  if (/brain|sleep|glial|cognit|circadian|neuro|dementia|hypothalam|csf/.test(s)) {
    return 'brain_sleep'
  }
  if (/reprogramm|epigenetic|nad\+|proteostasis|telomere|cellular|stem cell/.test(s)) {
    return 'reprogramming_cellular'
  }
  if (/cardiac|heart|microbiome|exercise|metabolic|reproduct|muscle|organ|liver|kidney|gut/.test(s)) {
    return 'organ_metabolic'
  }
  return null
}

function classifyStudyDomain(study: {
  themeTag: string
  headline: string
}): Exclude<FrontierDomainId, 'all'> {
  return matchDomain(study.themeTag) || matchDomain(study.headline) || 'organ_metabolic'
}

export default function OutpaceAgingCatalogPage() {
  const [activeTab, setActiveTab] = useState<CatalogTab>('editions')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedTheme, setSelectedTheme] = useState<FrontierDomainId>('all')
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null)
  const [isLightMode, setIsLightMode] = useState<boolean>(false)
  const [expandedEditions, setExpandedEditions] = useState<Record<string, boolean>>(() => {
    const latest = OUTPACE_AGING_ISSUES[0]
    return latest ? { [latest.slug]: true } : {}
  })

  const toggleEditionExpanded = useCallback((slug: string) => {
    setExpandedEditions(prev => ({
      ...prev,
      [slug]: !prev[slug]
    }))
  }, [])

  useEffect(() => {
    try {
      const saved = localStorage.getItem('levl_newsletter_theme')
      if (saved === 'light') {
        setIsLightMode(true)
        document.documentElement.style.colorScheme = 'light'
      } else {
        document.documentElement.style.colorScheme = 'dark'
      }
    } catch {}
  }, [])

  const handleToggleTheme = useCallback(() => {
    setIsLightMode(prev => {
      const next = !prev
      try {
        localStorage.setItem('levl_newsletter_theme', next ? 'light' : 'dark')
        document.documentElement.style.colorScheme = next ? 'light' : 'dark'
      } catch {}
      return next
    })
  }, [])

  const totalStudiesCount = useMemo(
    () => OUTPACE_AGING_ISSUES.reduce((acc, issue) => acc + issue.studies.length, 0),
    []
  )

  const domainCounts = useMemo(() => {
    const counts: Record<FrontierDomainId, number> = {
      all: 0,
      brain_sleep: 0,
      senolytics_immune: 0,
      reprogramming_cellular: 0,
      organ_metabolic: 0,
      clocks_trials: 0
    }
    OUTPACE_AGING_ISSUES.forEach(issue => {
      issue.studies.forEach(s => {
        counts.all += 1
        counts[classifyStudyDomain(s)] += 1
      })
    })
    return counts
  }, [])

  const filteredIssues = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return OUTPACE_AGING_ISSUES.filter(issue => {
      const matchesTheme =
        selectedTheme === 'all' ||
        issue.studies.some(s => classifyStudyDomain(s) === selectedTheme)
      if (!matchesTheme) return false
      if (!q) return true
      const hay = [
        issue.title,
        issue.subtitle,
        issue.dateLabel,
        issue.levStateOfPlayParagraph,
        issue.introSummaryParagraph,
        issue.protocolOfTheWeek.name,
        issue.modalityOfTheWeek.name,
        ...issue.studies.map(s => `${s.headline} ${s.journal} ${s.themeTag} ${s.keyStatBadge}`)
      ]
        .join(' ')
        .toLowerCase()
      return hay.includes(q)
    })
  }, [searchQuery, selectedTheme])

  const allStudiesFlattened = useMemo(() => {
    const list: {
      issueNumber: number
      issueShortSlug: string
      issueDate: string
      study: (typeof OUTPACE_AGING_ISSUES)[0]['studies'][0]
    }[] = []
    OUTPACE_AGING_ISSUES.forEach(issue => {
      issue.studies.forEach(study => {
        const matchesTheme =
          selectedTheme === 'all' || classifyStudyDomain(study) === selectedTheme
        const q = searchQuery.trim().toLowerCase()
        const matchesQuery =
          !q ||
          `${study.headline} ${study.journal} ${study.themeTag} ${study.keyStatBadge} ${study.paragraphs.join(' ')}`
            .toLowerCase()
            .includes(q)
        if (matchesTheme && matchesQuery) {
          list.push({
            issueNumber: issue.issueNumber,
            issueShortSlug: issue.shortSlug,
            issueDate: issue.dateLabel,
            study
          })
        }
      })
    })
    return list
  }, [searchQuery, selectedTheme])

  const handleCopyUrl = useCallback(async (shortSlug: string) => {
    const url = `https://levlhealth.com/newsletter/${shortSlug}`
    try {
      await navigator.clipboard.writeText(url)
      setCopiedSlug(shortSlug)
      setTimeout(() => setCopiedSlug(null), 2500)
    } catch {}
  }, [])

  return (
    <div
      style={{ colorScheme: isLightMode ? 'light' : 'dark' }}
      className={`min-h-screen pb-28 transition-colors ${
        isLightMode
          ? 'bg-[#F8F9F7] text-[#111827]'
          : 'bg-[#060913] text-slate-100'
      }`}
    >
      {/* Top Sticky Bar */}
      <header
        className={`sticky top-0 z-40 backdrop-blur-xl border-b transition-colors ${
          isLightMode
            ? 'bg-[#F8F9F7]/92 border-[#E5E7E3]'
            : 'bg-slate-950/85 border-white/10'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              aria-label="LEVL Health Home"
              className="inline-flex items-center shrink-0 hover:opacity-85 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-levl-cyan)] rounded"
            >
              <Image
                src="/images/levl-logo.png"
                alt="LEVL"
                width={88}
                height={24}
                className="h-5 sm:h-6 w-auto object-contain"
                priority
              />
            </Link>
            <span
              aria-hidden="true"
              className={`h-4 w-px shrink-0 ${
                isLightMode ? 'bg-[#D8DCD6]' : 'bg-white/15'
              }`}
            />
            <div className="flex items-center gap-2">
              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] uppercase tracking-[0.08em] border ${
                  isLightMode
                    ? 'bg-[#059669]/[0.07] text-[#047857] border-[#059669]/20 font-semibold'
                    : 'font-extrabold tracking-wider bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 text-emerald-300 border-emerald-400/30'
                }`}
              >
                Outpace Aging Catalog
              </span>
              <span
                className={`text-xs hidden sm:inline ${
                  isLightMode ? 'text-[#6B7280]' : 'text-slate-400'
                }`}
              >
                levlhealth.com/newsletter
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Light / Dark Mode Toggle (Symbol Only, h-8) */}
            <button
              type="button"
              onClick={handleToggleTheme}
              aria-pressed={isLightMode}
              aria-label={isLightMode ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
              title={isLightMode ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
              className={`h-8 w-8 inline-flex items-center justify-center rounded-lg border shrink-0 transition-colors cursor-pointer ${
                isLightMode
                  ? 'bg-white hover:bg-[#F8F9F7] text-[#374151] border-[#D8DCD6]'
                  : 'bg-white/5 hover:bg-white/10 text-slate-200 border-white/10'
              }`}
            >
              {isLightMode ? (
                <Moon className="w-4 h-4 text-[#374151]" />
              ) : (
                <Sun className="w-4 h-4 text-amber-300" />
              )}
            </button>

            <NewsletterHeaderSubscribeButton isLightMode={isLightMode} />

            <Link
              href={`/newsletter/${OUTPACE_AGING_ISSUES[0].shortSlug}`}
              className={`h-8 inline-flex items-center gap-1.5 px-2.5 rounded-lg text-xs border whitespace-nowrap transition-colors ${
                isLightMode
                  ? 'bg-white text-[#047857] border-[#D8DCD6] hover:bg-[#F8F9F7] font-semibold'
                  : 'font-bold bg-emerald-500/15 text-emerald-300 border-emerald-400/35 hover:bg-emerald-500/25'
              }`}
            >
              <Globe className="w-3.5 h-3.5 shrink-0" />
              <span>Latest Issue (#{OUTPACE_AGING_ISSUES[0].issueNumber})</span>
            </Link>
            <Link
              href={`/newsletter/${OUTPACE_AGING_ISSUES[0].shortSlug}?mode=email`}
              className={`h-8 inline-flex items-center gap-1.5 px-2.5 rounded-lg text-xs border whitespace-nowrap transition-colors ${
                isLightMode
                  ? 'bg-white text-[#374151] hover:text-[#111827] border-[#D8DCD6] hover:bg-[#F8F9F7] font-medium'
                  : 'font-bold bg-white/5 text-slate-200 border-white/10 hover:bg-white/10'
              }`}
            >
              <Mail className="w-3.5 h-3.5 shrink-0" />
              <span>Simple</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 space-y-8">
        {/* Catalog Hero Masthead */}
        <section
          className={`relative overflow-hidden rounded-3xl border p-6 sm:p-10 transition-colors ${
            isLightMode
              ? 'border-[#E5E7E3] bg-white shadow-[0_1px_2px_rgba(17,24,39,0.03)]'
              : 'border-white/15 bg-gradient-to-br from-slate-900 via-slate-950 to-[#071120] shadow-xl'
          }`}
        >
          <div className="max-w-3xl space-y-4">
            {isLightMode ? (
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B7280]">
                <Sparkles className="w-3.5 h-3.5 text-[#059669]" />
                LEVL Weekly Longevity Roundup · Interactive Archive
              </div>
            ) : (
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border bg-emerald-500/15 text-emerald-300 border-emerald-400/30">
                <Sparkles className="w-3.5 h-3.5" />
                LEVL Weekly Longevity Roundup • Interactive Archive
              </div>
            )}
            <h1
              className={
                isLightMode
                  ? 'font-serif font-normal text-4xl sm:text-5xl tracking-[-0.025em] leading-[1.08] text-[#111827]'
                  : 'text-3xl sm:text-5xl font-black tracking-tight leading-[1.1] text-white'
              }
            >
              Outpace Aging
            </h1>
            <p
              className={`text-base sm:text-lg leading-relaxed ${
                isLightMode ? 'text-[#4B5563]' : 'text-slate-300'
              }`}
            >
              Every week, we distill the five most important primary-source breakthroughs in longevity science into interactive biological telemetry curves, plain-English mechanisms, and one Protocol + one Modality you can launch directly in the LEVL app to slow your pace of aging and reach longevity escape velocity.
            </p>
          </div>

          {/* Inline Newsletter Signup Bar (Auto-hides if reader is already subscribed) */}
          <div className="mt-6 max-w-2xl">
            <NewsletterSignupBanner
              isLightMode={isLightMode}
              variant="hero"
              source="newsletter_catalog_hero"
            />
          </div>

          {/* 4 Archive Pillar Badges */}
          <div
            className={`grid grid-cols-2 lg:grid-cols-4 gap-3 mt-6 pt-6 border-t ${
              isLightMode ? 'border-[#E5E7E3]' : 'border-white/10'
            }`}
          >
            <div
              className={`p-3.5 rounded-2xl border ${
                isLightMode
                  ? 'bg-[#F8F9F7] border-[#E5E7E3]'
                  : 'bg-slate-900/80 border-white/10'
              }`}
            >
              <div
                className={`text-xs ${
                  isLightMode ? 'font-semibold text-[#047857]' : 'font-extrabold text-emerald-300'
                }`}
              >
                5 Breakthroughs / Week
              </div>
              <div
                className={`text-[11px] mt-0.5 ${
                  isLightMode ? 'text-[#6B7280]' : 'text-slate-400'
                }`}
              >
                100% primary-source verified with direct DOIs &amp; plain-fact limits
              </div>
            </div>
            <div
              className={`p-3.5 rounded-2xl border ${
                isLightMode
                  ? 'bg-[#F8F9F7] border-[#E5E7E3]'
                  : 'bg-slate-900/80 border-white/10'
              }`}
            >
              <div
                className={`text-xs ${
                  isLightMode ? 'font-semibold text-[#111827]' : 'font-extrabold text-cyan-300'
                }`}
              >
                Interactive LEVL Telemetry
              </div>
              <div
                className={`text-[11px] mt-0.5 ${
                  isLightMode ? 'text-[#6B7280]' : 'text-slate-400'
                }`}
              >
                Toggle between plain-English curves, Geek Mode cascades &amp; trial data
              </div>
            </div>
            <div
              className={`p-3.5 rounded-2xl border ${
                isLightMode
                  ? 'bg-[#F8F9F7] border-[#E5E7E3]'
                  : 'bg-slate-900/80 border-white/10'
              }`}
            >
              <div
                className={`text-xs ${
                  isLightMode ? 'font-semibold text-[#111827]' : 'font-extrabold text-purple-300'
                }`}
              >
                1 Protocol + 1 Modality
              </div>
              <div
                className={`text-[11px] mt-0.5 ${
                  isLightMode ? 'text-[#6B7280]' : 'text-slate-400'
                }`}
              >
                Hero visuals, hook stats &amp; Beginner vs. Optimal dosing in every issue
              </div>
            </div>
            <div
              className={`p-3.5 rounded-2xl border ${
                isLightMode
                  ? 'bg-[#F8F9F7] border-[#E5E7E3]'
                  : 'bg-slate-900/80 border-white/10'
              }`}
            >
              <div
                className={`text-xs ${
                  isLightMode ? 'font-semibold text-[#111827]' : 'font-extrabold text-amber-300'
                }`}
              >
                Unique Weekly URLs
              </div>
              <div
                className={`text-[11px] mt-0.5 ${
                  isLightMode ? 'text-[#6B7280]' : 'text-slate-400'
                }`}
              >
                Clean permanent links (/newsletter/{OUTPACE_AGING_ISSUES[0].shortSlug}) + Simple Email View
              </div>
            </div>
          </div>
        </section>

        {/* Live LEV & Pace of Aging Tracker */}
        <FutureGraphLevPulseWidget
          issue={OUTPACE_AGING_ISSUES[0]}
          compact={true}
          isLightMode={isLightMode}
        />

        {/* Catalog Controls: View Tabs + Search + Theme Filter */}
        <section
          className={`rounded-2xl border p-4 sm:px-5 space-y-4 transition-colors ${
            isLightMode
              ? 'border-[#E5E7E3] bg-white shadow-[0_1px_2px_rgba(17,24,39,0.03)]'
              : 'border-white/10 bg-slate-900/80'
          }`}
        >
          <div
            className={`flex flex-col lg:flex-row lg:items-center justify-between gap-3 ${
              isLightMode ? 'border-b border-[#E5E7E3] pb-0' : ''
            }`}
          >
            {/* 3 Catalog Lenses */}
            <div
              role="tablist"
              aria-label="Catalog views"
              className={
                isLightMode
                  ? 'flex flex-wrap items-center gap-6 shrink-0'
                  : 'inline-flex flex-wrap rounded-xl p-1 border self-start shrink-0 bg-slate-950 border-white/10'
              }
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'editions'}
                onClick={() => setActiveTab('editions')}
                className={
                  isLightMode
                    ? `inline-flex items-center gap-1.5 pb-3 -mb-px text-xs sm:text-sm border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
                        activeTab === 'editions'
                          ? 'border-[#111827] text-[#111827] font-semibold'
                          : 'border-transparent text-[#6B7280] hover:text-[#111827] font-medium'
                      }`
                    : `inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                        activeTab === 'editions'
                          ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 shadow'
                          : 'text-slate-300 hover:text-white'
                      }`
                }
              >
                <BookOpen className="w-3.5 h-3.5" />
                Editions ({OUTPACE_AGING_ISSUES.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'studies'}
                onClick={() => setActiveTab('studies')}
                className={
                  isLightMode
                    ? `inline-flex items-center gap-1.5 pb-3 -mb-px text-xs sm:text-sm border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
                        activeTab === 'studies'
                          ? 'border-[#111827] text-[#111827] font-semibold'
                          : 'border-transparent text-[#6B7280] hover:text-[#111827] font-medium'
                      }`
                    : `inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                        activeTab === 'studies'
                          ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 shadow'
                          : 'text-slate-300 hover:text-white'
                      }`
                }
              >
                <Microscope className="w-3.5 h-3.5" />
                Studies Vault ({totalStudiesCount})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'protocols'}
                onClick={() => setActiveTab('protocols')}
                className={
                  isLightMode
                    ? `inline-flex items-center gap-1.5 pb-3 -mb-px text-xs sm:text-sm border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
                        activeTab === 'protocols'
                          ? 'border-[#111827] text-[#111827] font-semibold'
                          : 'border-transparent text-[#6B7280] hover:text-[#111827] font-medium'
                      }`
                    : `inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                        activeTab === 'protocols'
                          ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 shadow'
                          : 'text-slate-300 hover:text-white'
                      }`
                }
              >
                <Zap className="w-3.5 h-3.5" />
                Protocols &amp; Modalities ({OUTPACE_AGING_ISSUES.length * 2})
              </button>
            </div>

            {/* Search Input */}
            <div className={`relative w-full lg:w-80 xl:w-96 ${isLightMode ? 'pb-2.5' : ''}`}>
              <Search
                className={`w-4 h-4 absolute left-3.5 ${
                  isLightMode ? 'text-[#9CA3AF] top-[calc(50%-5px)]' : 'text-slate-400 top-1/2'
                } -translate-y-1/2`}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search studies, molecules, or protocols..."
                className={`w-full pl-9 pr-4 py-2 rounded-xl border text-xs sm:text-sm focus:outline-none transition-colors ${
                  isLightMode
                    ? 'bg-[#F8F9F7] border-[#D8DCD6] text-[#111827] placeholder:text-[#9CA3AF] focus:bg-white focus:border-[#059669]'
                    : 'bg-slate-950 border-white/10 text-white placeholder:text-slate-500 focus:border-cyan-400/50'
                }`}
              />
            </div>
          </div>

          {/* Canonical 5-Pillar Topic Filter (Always Stays 1 Clean Row) */}
          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
            <span
              className={`text-[11px] font-semibold uppercase tracking-[0.08em] mr-1 ${
                isLightMode ? 'text-[#6B7280]' : 'text-slate-400 tracking-wider'
              }`}
            >
              Topic:
            </span>
            {FRONTIER_DOMAINS.map(domain => {
              const count = domainCounts[domain.id]
              const isSelected = selectedTheme === domain.id
              return (
                <button
                  key={domain.id}
                  type="button"
                  onClick={() => setSelectedTheme(domain.id)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs transition-all cursor-pointer ${
                    isSelected
                      ? isLightMode
                        ? 'bg-[#059669] text-white border border-[#059669] font-semibold'
                        : 'bg-cyan-500/25 text-cyan-200 border border-cyan-400/50 font-semibold'
                      : isLightMode
                        ? 'bg-[#F8F9F7] text-[#4B5563] hover:text-[#111827] hover:bg-[#ECEEE9] border border-[#E5E7E3] font-medium'
                        : 'bg-slate-950/70 text-slate-400 hover:text-slate-200 border border-white/10 font-semibold'
                  }`}
                >
                  <span>{domain.label}</span>
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.2 rounded ${
                      isSelected
                        ? isLightMode
                          ? 'bg-white/20 text-white'
                          : 'bg-cyan-400/20 text-cyan-100'
                        : isLightMode
                          ? 'bg-slate-200/70 text-slate-600'
                          : 'bg-white/5 text-slate-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>
        </section>

        {/* =====================================================================
            TAB 1: WEEKLY EDITIONS ARCHIVE
           ===================================================================== */}
        {activeTab === 'editions' && (
          <div className="space-y-5">
            {filteredIssues.map(issue => {
              const isLatest = issue.issueNumber === OUTPACE_AGING_ISSUES[0].issueNumber
              const isExpanded = !!expandedEditions[issue.slug]
              return (
                <div
                  key={issue.slug}
                  className={`rounded-3xl border transition-all ${
                    isExpanded ? 'p-6 sm:p-8 space-y-6' : 'p-5 sm:p-6 space-y-4'
                  } ${
                    isLightMode
                      ? isLatest
                        ? 'border-[#059669]/35 bg-white shadow-[0_1px_2px_rgba(17,24,39,0.03)]'
                        : 'border-[#E5E7E3] hover:border-[#D8DCD6] bg-white shadow-[0_1px_2px_rgba(17,24,39,0.03)]'
                      : isLatest
                        ? 'border-emerald-500/35 bg-gradient-to-b from-slate-900/95 via-slate-950 to-slate-950 shadow-xl'
                        : 'border-white/15 hover:border-cyan-400/35 bg-gradient-to-b from-slate-900/80 via-slate-950 to-slate-950 shadow-xl'
                  }`}
                >
                  {/* Edition Top Header */}
                  <div
                    className={`flex flex-wrap items-center justify-between gap-3 ${
                      isExpanded
                        ? `pb-4 border-b ${isLightMode ? 'border-[#E5E7E3]' : 'border-white/10'}`
                        : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`px-3 py-1 rounded-full text-xs uppercase tracking-[0.06em] ${
                          isLatest
                            ? isLightMode
                              ? 'bg-[#059669] text-white font-semibold'
                              : 'bg-emerald-500 text-slate-950 font-black tracking-wider'
                            : isLightMode
                              ? 'bg-[#111827] text-white font-semibold'
                              : 'bg-white/10 text-slate-100 border border-white/15 font-black tracking-wider'
                        }`}
                      >
                        Edition #{issue.issueNumber}
                        {isLatest ? ' · Latest Release' : ''}
                      </span>
                      <span
                        className={`text-xs sm:text-sm font-medium flex items-center gap-1.5 ${
                          isLightMode ? 'text-[#4B5563]' : 'font-semibold text-slate-300'
                        }`}
                      >
                        <Clock className={`w-3.5 h-3.5 ${isLightMode ? 'text-[#059669]' : 'text-cyan-400'}`} />
                        {issue.dateLabel} · {issue.readTimeLabel}
                      </span>
                      {isExpanded && (
                        <code
                          className={`text-xs font-mono px-2.5 py-1 rounded-lg border ${
                            isLightMode
                              ? 'text-[#4B5563] bg-[#F8F9F7] border-[#E5E7E3]'
                              : 'text-cyan-300 bg-slate-900 border-white/10'
                          }`}
                        >
                          levlhealth.com/newsletter/{issue.shortSlug}
                        </code>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopyUrl(issue.shortSlug)}
                        title="Copy Edition URL"
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-xl text-xs border transition-colors cursor-pointer ${
                          isLightMode
                            ? 'bg-white hover:bg-[#F8F9F7] text-[#374151] hover:text-[#111827] border-[#D8DCD6] font-medium'
                            : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-white/10 font-semibold'
                        }`}
                      >
                        {copiedSlug === issue.shortSlug ? (
                          <Check className={`w-3.5 h-3.5 ${isLightMode ? 'text-[#059669]' : 'text-emerald-500'}`} />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span className={isExpanded ? '' : 'hidden sm:inline'}>
                          {copiedSlug === issue.shortSlug ? 'Copied!' : isExpanded ? 'Copy Edition URL' : 'Copy'}
                        </span>
                      </button>
                      <Link
                        href={`/newsletter/${issue.shortSlug}?mode=email`}
                        title="Simple Email View"
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-xl text-xs border transition-colors ${
                          isLightMode
                            ? 'bg-white hover:bg-[#F8F9F7] text-[#374151] hover:text-[#111827] border-[#D8DCD6] font-medium'
                            : 'bg-white/5 hover:bg-white/10 text-slate-200 border-white/10 font-bold'
                        }`}
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span className={isExpanded ? '' : 'hidden sm:inline'}>
                          {isExpanded ? 'Simple Email View' : 'Email View'}
                        </span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleEditionExpanded(issue.slug)}
                        aria-expanded={isExpanded}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 sm:py-2 rounded-xl text-xs border transition-colors cursor-pointer ${
                          isExpanded
                            ? isLightMode
                              ? 'bg-white hover:bg-[#F8F9F7] text-[#4B5563] border-[#D8DCD6] font-medium'
                              : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/15 font-bold'
                            : isLightMode
                              ? 'bg-white hover:bg-[#F8F9F7] text-[#047857] border-[#D8DCD6] font-semibold'
                              : 'bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-200 border-cyan-400/35 font-bold'
                        }`}
                      >
                        {isExpanded ? (
                          <>
                            <span>Collapse Preview</span>
                            <ChevronUp className="w-3.5 h-3.5" />
                          </>
                        ) : (
                          <>
                            <span>Expand Preview</span>
                            <ChevronDown className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>
                      <Link
                        href={`/newsletter/${issue.shortSlug}`}
                        className={`inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm transition-colors ${
                          isLightMode
                            ? 'bg-[#059669] hover:bg-[#047857] text-white font-semibold shadow-[0_1px_2px_rgba(17,24,39,0.08)]'
                            : 'font-extrabold bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 hover:opacity-95 shadow-lg'
                        }`}
                      >
                        {isExpanded ? `Read Interactive Edition #${issue.issueNumber}` : `Read Edition #${issue.issueNumber}`}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>

                  {/* Edition Headline & Summary */}
                  <div className={isExpanded ? 'space-y-3' : 'space-y-2'}>
                    <Link href={`/newsletter/${issue.shortSlug}`} className="group block">
                      <h2
                        className={`transition-colors leading-snug ${
                          isExpanded
                            ? isLightMode
                              ? 'font-serif text-2xl sm:text-3xl font-medium tracking-[-0.015em]'
                              : 'text-2xl sm:text-3xl font-extrabold'
                            : isLightMode
                              ? 'font-serif text-xl sm:text-2xl font-medium tracking-[-0.015em]'
                              : 'text-xl sm:text-2xl font-extrabold'
                        } ${
                          isLightMode
                            ? 'text-[#111827] group-hover:text-[#047857]'
                            : 'text-white group-hover:text-cyan-300'
                        }`}
                      >
                        Edition #{issue.issueNumber}: {issue.catalogHeadline || issue.subtitle}
                      </h2>
                    </Link>
                    <p
                      className={`text-sm leading-relaxed ${
                        isExpanded ? 'sm:text-base' : 'line-clamp-2'
                      } ${
                        isLightMode ? 'text-[#4B5563]' : 'text-slate-300'
                      }`}
                    >
                      {issue.introSummaryParagraph}
                    </p>
                  </div>

                  {/* COMPACT PREVIEW MODE: 5 Clickable Study Highlight Chips + Stack/LEV Footer Bar */}
                  {!isExpanded && (
                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-2">
                        {issue.studies.map(s => (
                          <Link
                            key={s.id}
                            href={`/newsletter/${issue.shortSlug}#${s.id}`}
                            title={s.headline}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs transition-all ${
                              isLightMode
                                ? 'bg-[#F8F9F7] border-[#E5E7E3] hover:border-[#059669]/40 hover:bg-white text-[#374151]'
                                : 'bg-slate-900/90 border-white/10 hover:border-cyan-400/50 text-slate-200'
                            }`}
                          >
                            <span
                              className={`font-mono text-[10px] font-bold ${
                                isLightMode ? 'text-[#9CA3AF]' : 'text-slate-500'
                              }`}
                            >
                              #{s.number}
                            </span>
                            <span
                              className={`font-semibold ${
                                isLightMode ? 'text-[#047857]' : 'font-extrabold text-emerald-300'
                              }`}
                            >
                              {s.keyStatBadge}
                            </span>
                            <span
                              className={`text-[11px] font-medium ${
                                isLightMode ? 'text-[#6B7280]' : 'text-slate-400'
                              }`}
                            >
                              · {s.journal.split(' (')[0]}
                            </span>
                          </Link>
                        ))}
                      </div>

                      <div
                        className={`flex flex-wrap items-center justify-between gap-2.5 pt-3 border-t text-xs ${
                          isLightMode ? 'border-[#E5E7E3]' : 'border-white/10'
                        }`}
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <Link
                            href={`/newsletter/${issue.shortSlug}#${issue.protocolOfTheWeek.id}`}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border font-medium transition-colors ${
                              isLightMode
                                ? 'bg-[#F8F9F7] text-[#111827] border-[#E5E7E3] hover:bg-[#ECEEE9]'
                                : 'bg-purple-500/15 text-purple-200 border-purple-400/30 hover:bg-purple-500/25 font-semibold'
                            }`}
                          >
                            <span>
                              {isLightMode
                                ? `Protocol: ${issue.protocolOfTheWeek.name}`
                                : `🧬 Protocol: ${issue.protocolOfTheWeek.name}`}
                            </span>
                          </Link>
                          <Link
                            href={`/newsletter/${issue.shortSlug}#${issue.modalityOfTheWeek.id}`}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border font-medium transition-colors ${
                              isLightMode
                                ? 'bg-[#F8F9F7] text-[#111827] border-[#E5E7E3] hover:bg-[#ECEEE9]'
                                : 'bg-emerald-500/15 text-emerald-200 border-emerald-400/30 hover:bg-emerald-500/25 font-semibold'
                            }`}
                          >
                            <span>
                              {isLightMode
                                ? `Modality: ${issue.modalityOfTheWeek.name}`
                                : `⚡ Modality: ${issue.modalityOfTheWeek.name}`}
                            </span>
                          </Link>
                          {issue.levSnapshot && (
                            <span
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border font-mono text-[11px] font-semibold ${
                                isLightMode
                                  ? 'bg-[#059669]/[0.07] text-[#047857] border-[#059669]/20'
                                  : 'bg-cyan-500/10 text-cyan-300 border-cyan-500/25'
                              }`}
                            >
                              LEV: {issue.levSnapshot.optimalDate} ({issue.levSnapshot.optimalShiftText.replace(' this week', '')})
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleEditionExpanded(issue.slug)}
                          className={`inline-flex items-center gap-1 text-xs font-semibold transition-colors cursor-pointer ${
                            isLightMode
                              ? 'text-[#047857] hover:text-[#065F46]'
                              : 'font-bold text-cyan-300 hover:text-cyan-200'
                          }`}
                        >
                          <span>Show all 5 studies &amp; blueprint previews</span>
                          <ChevronDown className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* EXPANDED PREVIEW MODE: Full 5 Breakthrough Studies Grid + Rich Protocol & Modality Cards */}
                  {isExpanded && (
                    <>
                      {/* 5 Breakthrough Studies Grid inside the Edition Card */}
                      <div className="space-y-2.5">
                        <div
                          className={`text-[11px] uppercase ${
                            isLightMode
                              ? 'font-semibold tracking-[0.09em] text-[#6B7280]'
                              : 'text-xs font-bold tracking-wider text-cyan-300'
                          }`}
                        >
                          5 Primary-Source Study Briefings in This Edition (Click Any Study to Open Its Interactive Graph):
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          {issue.studies.map(s => (
                            <Link
                              key={s.id}
                              href={`/newsletter/${issue.shortSlug}#${s.id}`}
                              className={`group p-4 rounded-2xl border transition-all flex flex-col justify-between gap-3 ${
                                isLightMode
                                  ? 'bg-[#F8F9F7] border-[#E5E7E3] hover:border-[#059669]/40 hover:bg-white'
                                  : 'bg-slate-900/90 border-white/10 hover:border-cyan-400/50'
                              }`}
                            >
                              <div className="space-y-2">
                                <div className="flex items-center justify-between gap-2">
                                  <span
                                    className={`px-2 py-0.5 rounded-md text-[11px] font-medium border ${
                                      isLightMode
                                        ? 'bg-white text-[#4B5563] border-[#E5E7E3]'
                                        : 'bg-white/5 text-slate-300 border-white/10 font-bold'
                                    }`}
                                  >
                                    Study #{s.number} · {s.journal}
                                  </span>
                                  <span
                                    className={`text-[11px] font-semibold ${
                                      isLightMode ? 'text-[#047857]' : 'font-bold text-emerald-300'
                                    }`}
                                  >
                                    {s.keyStatBadge}
                                  </span>
                                </div>
                                <h3
                                  className={`transition-colors leading-snug ${
                                    isLightMode
                                      ? 'font-serif text-sm sm:text-base font-medium text-[#111827] group-hover:text-[#047857]'
                                      : 'text-xs sm:text-sm font-bold text-white group-hover:text-cyan-300'
                                  }`}
                                >
                                  {s.headline}
                                </h3>
                              </div>
                              <div
                                className={`flex items-center justify-between text-[11px] font-semibold pt-2 border-t ${
                                  isLightMode
                                    ? 'text-[#047857] border-[#E5E7E3]'
                                    : 'text-cyan-400 border-white/5'
                                }`}
                              >
                                <span className={isLightMode ? 'text-[#6B7280] font-medium' : ''}>{s.themeTag}</span>
                                <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                                  View Graph <ArrowRight className="w-3 h-3" />
                                </span>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>

                      {/* Featured Protocol of the Week & Modality of the Week Pair with Hero Images & Hook Stats */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                        {[issue.protocolOfTheWeek, issue.modalityOfTheWeek].map(item => {
                          const isProtocol = item.kind === 'protocol'
                          return (
                            <div
                              key={item.id}
                              className={`rounded-2xl border overflow-hidden flex flex-col justify-between ${
                                isLightMode
                                  ? 'border-[#E5E7E3] bg-[#F8F9F7]'
                                  : isProtocol
                                    ? 'border-purple-500/35 bg-gradient-to-br from-purple-950/35 via-slate-900 to-slate-950 shadow-lg'
                                    : 'border-emerald-500/35 bg-gradient-to-br from-emerald-950/35 via-slate-900 to-slate-950 shadow-lg'
                              }`}
                            >
                              <div>
                                {/* Hero Image Banner */}
                                <div className="relative h-44 w-full bg-slate-950 overflow-hidden">
                                  <img
                                    src={item.heroImageUrl}
                                    alt={item.name}
                                    className="w-full h-full object-cover object-center opacity-85"
                                  />
                                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
                                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                                    <span
                                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider border backdrop-blur-md ${
                                        isProtocol
                                          ? 'bg-purple-500/30 text-purple-100 border-purple-400/50'
                                          : 'bg-emerald-500/30 text-emerald-100 border-emerald-400/50'
                                      }`}
                                    >
                                      {isProtocol ? '🧬 Protocol of the Week' : '⚡ Modality of the Week'}
                                    </span>
                                    <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-emerald-500 text-slate-950">
                                      {item.levlScoreOptimal}
                                    </span>
                                  </div>
                                  <div className="absolute bottom-3 left-3 right-3">
                                    <h3
                                      className={`text-lg text-white leading-tight drop-shadow ${
                                        isLightMode ? 'font-serif font-medium' : 'font-black'
                                      }`}
                                    >
                                      {item.name}
                                    </h3>
                                  </div>
                                </div>

                                {/* 3 Hook Stats Strip */}
                                <div className="p-4 space-y-3">
                                  <div className="grid grid-cols-3 gap-2">
                                    {item.hookStats.map((st, sIdx) => (
                                      <div
                                        key={sIdx}
                                        className={`p-2 rounded-xl border text-center ${
                                          isLightMode
                                            ? 'bg-white border-[#E5E7E3]'
                                            : 'bg-slate-950/75 border-white/10'
                                        }`}
                                      >
                                        <div
                                          className={`text-sm sm:text-base font-mono ${
                                            isLightMode ? 'font-semibold text-[#047857]' : 'font-black text-emerald-300'
                                          }`}
                                        >
                                          {st.value}
                                        </div>
                                        <div
                                          className={`text-[10px] leading-tight mt-0.5 ${
                                            isLightMode ? 'font-medium text-[#4B5563]' : 'font-bold text-slate-300'
                                          }`}
                                        >
                                          {st.label}
                                        </div>
                                      </div>
                                    ))}
                                  </div>

                                  <p
                                    className={`text-xs sm:text-sm leading-relaxed ${
                                      isLightMode ? 'text-[#4B5563]' : 'text-slate-300'
                                    }`}
                                  >
                                    {item.oneLinePromise}
                                  </p>
                                </div>
                              </div>

                              <div
                                className={`px-4 py-3 border-t flex flex-wrap items-center gap-2 ${
                                  isLightMode ? 'border-[#E5E7E3] bg-white' : 'border-white/10'
                                }`}
                              >
                                <Link
                                  href={`/newsletter/${issue.shortSlug}#${item.id}`}
                                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs transition-colors ${
                                    isLightMode
                                      ? 'bg-[#059669] hover:bg-[#047857] text-white font-semibold'
                                      : isProtocol
                                        ? 'bg-purple-500 text-white hover:bg-purple-400 font-bold'
                                        : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400 font-bold'
                                  }`}
                                >
                                  View Full Blueprint in Issue #{issue.issueNumber} →
                                </Link>
                                <a
                                  href={`/app${item.exploreDeepLink}`}
                                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs border transition-colors ${
                                    isLightMode
                                      ? 'bg-white text-[#374151] hover:bg-[#F8F9F7] hover:text-[#111827] border-[#D8DCD6] font-medium'
                                      : 'bg-slate-800 text-cyan-300 hover:bg-slate-700 border-cyan-500/30 font-semibold'
                                  }`}
                                >
                                  <Compass className={`w-3.5 h-3.5 ${isLightMode ? 'text-[#059669]' : ''}`} />
                                  Open in LEVL Discovery
                                </a>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </>
                  )}
                </div>
              )
            })}
          </div>
        )}

        {/* =====================================================================
            TAB 2: BREAKTHROUGH STUDIES VAULT
           ===================================================================== */}
        {activeTab === 'studies' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {allStudiesFlattened.map(({ issueNumber, issueShortSlug, study }) => (
              <div
                key={`${issueShortSlug}-${study.id}`}
                className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-all ${
                  isLightMode
                    ? 'border-[#E5E7E3] bg-white hover:border-[#059669]/40 shadow-[0_1px_2px_rgba(17,24,39,0.03)]'
                    : 'border-white/15 bg-slate-900/90 hover:border-cyan-400/40'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] border ${
                        isLightMode
                          ? 'bg-[#F8F9F7] text-[#4B5563] border-[#E5E7E3] font-medium'
                          : 'bg-cyan-500/15 text-cyan-300 border-cyan-400/30 font-bold'
                      }`}
                    >
                      Edition #{issueNumber} · Study #{study.number}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] border ${
                        isLightMode
                          ? 'bg-[#059669]/[0.07] text-[#047857] border-[#059669]/20 font-semibold'
                          : 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30 font-extrabold'
                      }`}
                    >
                      {study.keyStatBadge}
                    </span>
                  </div>
                  <div
                    className={`text-xs font-medium ${
                      isLightMode ? 'text-[#6B7280]' : 'font-semibold text-slate-400'
                    }`}
                  >
                    {study.journal} · {study.publishDate} · {study.themeTag}
                  </div>
                  <h3
                    className={
                      isLightMode
                        ? 'font-serif text-lg sm:text-xl font-medium tracking-[-0.015em] leading-snug text-[#111827]'
                        : 'text-base sm:text-lg font-extrabold leading-snug text-white'
                    }
                  >
                    {study.headline}
                  </h3>
                  <p
                    className={`text-xs sm:text-sm line-clamp-3 leading-relaxed ${
                      isLightMode ? 'text-[#4B5563]' : 'text-slate-300'
                    }`}
                  >
                    {study.paragraphs[2]}
                  </p>
                </div>

                <div
                  className={`pt-3 border-t flex flex-wrap items-center justify-between gap-2 ${
                    isLightMode ? 'border-[#E5E7E3]' : 'border-white/10'
                  }`}
                >
                  <Link
                    href={`/newsletter/${issueShortSlug}#${study.id}`}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs transition-colors ${
                      isLightMode
                        ? 'bg-[#059669] hover:bg-[#047857] text-white font-semibold'
                        : 'font-bold bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950'
                    }`}
                  >
                    <Activity className="w-3.5 h-3.5" />
                    Open Interactive LEVL Graph →
                  </Link>
                  <a
                    href={study.studyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1 text-xs font-semibold ${
                      isLightMode
                        ? 'text-[#4B5563] hover:text-[#047857]'
                        : 'text-slate-400 hover:text-cyan-300'
                    }`}
                  >
                    Primary Paper <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* =====================================================================
            TAB 3: FEATURED PROTOCOLS & MODALITIES VAULT
           ===================================================================== */}
        {activeTab === 'protocols' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {OUTPACE_AGING_ISSUES.flatMap(issue => [
              { issue, item: issue.protocolOfTheWeek },
              { issue, item: issue.modalityOfTheWeek }
            ]).map(({ issue, item }) => (
              <div
                key={`${issue.shortSlug}-${item.id}`}
                className={`rounded-3xl border overflow-hidden flex flex-col justify-between ${
                  isLightMode
                    ? 'border-[#E5E7E3] bg-white shadow-[0_1px_2px_rgba(17,24,39,0.03)]'
                    : 'border-white/15 bg-slate-900/90 shadow-xl'
                }`}
              >
                <div>
                  <div className="relative h-52 w-full bg-slate-950 overflow-hidden">
                    <img
                      src={item.heroImageUrl}
                      alt={item.name}
                      className="w-full h-full object-cover object-center opacity-85"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-500/30 text-purple-100 border border-purple-400/40 backdrop-blur-md">
                        Edition #{issue.issueNumber} ·{' '}
                        {item.kind === 'protocol' ? 'Protocol of the Week' : 'Modality of the Week'}
                      </span>
                      <span className="px-3 py-1 rounded-full text-xs font-black bg-emerald-500 text-slate-950">
                        {item.levlScoreOptimal} Optimal
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3
                        className={`text-xl text-white drop-shadow ${
                          isLightMode ? 'font-serif font-medium' : 'font-black'
                        }`}
                      >
                        {item.name}
                      </h3>
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="grid grid-cols-3 gap-2">
                      {item.hookStats.map((st, idx) => (
                        <div
                          key={idx}
                          className={`p-2.5 rounded-xl border text-center ${
                            isLightMode
                              ? 'bg-[#F8F9F7] border-[#E5E7E3]'
                              : 'bg-slate-950/80 border-white/10'
                          }`}
                        >
                          <div
                            className={`text-base font-mono ${
                              isLightMode ? 'font-semibold text-[#047857]' : 'font-black text-emerald-300'
                            }`}
                          >
                            {st.value}
                          </div>
                          <div
                            className={`text-[11px] mt-0.5 ${
                              isLightMode ? 'font-medium text-[#4B5563]' : 'font-bold text-slate-200'
                            }`}
                          >
                            {st.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${
                        isLightMode ? 'text-[#374151]' : 'font-medium text-cyan-200'
                      }`}
                    >
                      {item.oneLinePromise}
                    </p>

                    <div className="space-y-1.5">
                      {item.keyBenefits.slice(0, 3).map((b, bIdx) => (
                        <div
                          key={bIdx}
                          className={`flex items-start gap-2 text-xs ${
                            isLightMode ? 'text-[#4B5563]' : 'text-slate-300'
                          }`}
                        >
                          <CheckCircle2
                            className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                              isLightMode ? 'text-[#059669]' : 'text-emerald-400'
                            }`}
                          />
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div
                  className={`px-6 py-4 border-t flex flex-wrap items-center justify-between gap-2 ${
                    isLightMode ? 'border-[#E5E7E3] bg-[#F8F9F7]' : 'border-white/10'
                  }`}
                >
                  <Link
                    href={`/newsletter/${issue.shortSlug}#${item.id}`}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs transition-colors ${
                      isLightMode
                        ? 'bg-[#059669] hover:bg-[#047857] text-white font-semibold'
                        : 'font-bold bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950'
                    }`}
                  >
                    Interactive Dosing &amp; Telemetry →
                  </Link>
                  <a
                    href={`/app${item.exploreDeepLink}`}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs border transition-colors ${
                      isLightMode
                        ? 'bg-white text-[#374151] hover:bg-[#F8F9F7] hover:text-[#111827] border-[#D8DCD6] font-medium'
                        : 'bg-slate-800 text-cyan-300 hover:bg-slate-700 border-cyan-500/30 font-semibold'
                    }`}
                  >
                    <Compass className={`w-3.5 h-3.5 ${isLightMode ? 'text-[#059669]' : ''}`} />
                    Try in LEVL Discovery
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
