"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { BusinessShell } from "@/components/business/BusinessShell";
import { DeckSlideRenderer } from "@/components/business/DeckSlideRenderer";
import { ALL_PITCH_DECKS, getPitchDeckById } from "@/data/business/decks";
import {
  DECK_WORLD_MAP,
  WORLD_TOKENS,
  type VisualWorld,
} from "@/data/business/themes";
import type { DeckId } from "@/data/business/types";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Printer,
  SlidersHorizontal,
} from "lucide-react";

export function PitchDeckStudioClient() {
  const searchParams = useSearchParams();
  const initialDeckId = (searchParams.get("deck") as DeckId) || "investor";
  const initialDeck = getPitchDeckById(initialDeckId) || ALL_PITCH_DECKS[0];

  const [deckId, setDeckId] = useState<DeckId>(initialDeck.id);
  const [slideIndex, setSlideIndex] = useState(0);
  const [worldOverride, setWorldOverride] = useState<VisualWorld | null>(
    (searchParams.get("world") as VisualWorld) || null
  );
  const [presentMode, setPresentMode] = useState(false);
  const [customizerOpen, setCustomizerOpen] = useState(
    Boolean(searchParams.get("brand"))
  );

  const [brandName, setBrandName] = useState(
    searchParams.get("brand") || initialDeck.defaultBrandPreview?.brandName || "AURELIA LONGEVITY"
  );
  const [memberCount, setMemberCount] = useState(
    Number(searchParams.get("members")) ||
      initialDeck.defaultBrandPreview?.memberCount ||
      250
  );
  const [monthlyPrice, setMonthlyPrice] = useState(
    Number(searchParams.get("price")) ||
      initialDeck.defaultBrandPreview?.monthlyPrice ||
      99
  );

  const activeDeck = getPitchDeckById(deckId) || ALL_PITCH_DECKS[0];
  const activeWorld: VisualWorld = worldOverride || DECK_WORLD_MAP[activeDeck.id];
  const tokens = WORLD_TOKENS[activeWorld];
  const activeSlide =
    activeDeck.slides[Math.min(slideIndex, activeDeck.slides.length - 1)] ||
    activeDeck.slides[0];

  const handleSelectDeck = (nextId: DeckId) => {
    const next = getPitchDeckById(nextId);
    if (!next) return;
    setDeckId(next.id);
    setSlideIndex(0);
    setWorldOverride(null);
    if (next.defaultBrandPreview) {
      setBrandName(next.defaultBrandPreview.brandName);
      setMemberCount(next.defaultBrandPreview.memberCount);
      setMonthlyPrice(next.defaultBrandPreview.monthlyPrice);
    }
  };

  // Keyboard navigation for seamless executive presenting
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT")
      ) {
        return;
      }
      if (e.key === "ArrowRight" || e.key === " ") {
        if (presentMode || e.key === "ArrowRight") {
          e.preventDefault();
          setSlideIndex((i) => Math.min(i + 1, activeDeck.slides.length - 1));
        }
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setSlideIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === "Escape" && presentMode) {
        setPresentMode(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeDeck.slides.length, presentMode]);

  const prospect = { brandName, memberCount, monthlyPrice };

  // Fullscreen Presentation Overlay
  if (presentMode) {
    return (
      <div
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center p-4 sm:p-8"
        style={{ backgroundColor: activeWorld === "obsidian" ? "#020305" : "#111211" }}
      >
        <div className="w-full max-w-[1360px]">
          <DeckSlideRenderer
            deck={activeDeck}
            slide={activeSlide}
            slideIndex={slideIndex}
            totalSlides={activeDeck.slides.length}
            world={activeWorld}
            prospect={prospect}
          />
        </div>

        {/* Minimal Floating Presenter Controls */}
        <div className="mt-5 flex items-center gap-4 text-xs font-mono text-white/80">
          <button
            type="button"
            onClick={() => setSlideIndex((i) => Math.max(0, i - 1))}
            disabled={slideIndex === 0}
            className="px-3 py-1.5 border border-white/20 hover:bg-white/10 disabled:opacity-30 cursor-pointer inline-flex items-center gap-1"
          >
            <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Prev</span>
          </button>
          <span>
            {slideIndex + 1} / {activeDeck.slides.length}
          </span>
          <button
            type="button"
            onClick={() =>
              setSlideIndex((i) => Math.min(activeDeck.slides.length - 1, i + 1))
            }
            disabled={slideIndex === activeDeck.slides.length - 1}
            className="px-3 py-1.5 border border-white/20 hover:bg-white/10 disabled:opacity-30 cursor-pointer inline-flex items-center gap-1"
          >
            <span>Next</span>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setPresentMode(false)}
            className="px-3 py-1.5 border border-white/25 bg-white text-black font-semibold cursor-pointer inline-flex items-center gap-1.5 ml-2"
          >
            <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Exit (Esc)</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <BusinessShell world={activeWorld}>
      {/* Interactive Screen UI (Hidden on Print) */}
      <div className="print:hidden">
        {/* Top Deck Selector & Controls Header */}
        <section
          className="border-b py-10 sm:py-14"
          style={{ borderColor: tokens.hairline }}
        >
          <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-2 max-w-3xl">
                <div
                  className="text-[11px] font-mono uppercase tracking-[0.16em]"
                  style={{ color: tokens.accent }}
                >
                  Modular Pitch Deck Studio · All 11 Decks · Live Prospect Personalization
                </div>
                <h1 className={`text-3xl sm:text-5xl leading-[1.06] ${tokens.displayFontClass}`}>
                  {activeDeck.title}
                </h1>
                <p className="text-sm sm:text-base leading-relaxed" style={{ color: tokens.muted }}>
                  {activeDeck.summary}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setCustomizerOpen((o) => !o)}
                  className="px-4 py-2.5 rounded-full border text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                  style={{
                    borderColor: tokens.hairlineStrong,
                    backgroundColor: customizerOpen ? tokens.subtleBg : tokens.surfaceBg,
                    color: tokens.fg,
                  }}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Customize Prospect</span>
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-4 py-2.5 rounded-full border text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                  style={{
                    borderColor: tokens.hairlineStrong,
                    backgroundColor: tokens.surfaceBg,
                    color: tokens.fg,
                  }}
                >
                  <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Export 16:9 PDF</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPresentMode(true)}
                  className="px-5 py-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer shadow-[0_8px_20px_rgba(14,22,19,0.14)]"
                  style={{
                    backgroundColor: tokens.primaryBtnBg,
                    color: tokens.primaryBtnFg,
                  }}
                >
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Present Fullscreen</span>
                </button>
              </div>
            </div>

            {/* 11-Deck Selector Grid */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.14em]" style={{ color: tokens.muted }}>
                <span>Select Presentation ({ALL_PITCH_DECKS.length} Modular Decks)</span>
                <div className="flex items-center gap-2">
                  <span>Visual World:</span>
                  {(
                    [
                      { id: "swiss", label: "Swiss Clinical" },
                      { id: "obsidian", label: "Obsidian" },
                      { id: "luxury", label: "Warm Luxury" },
                    ] as const
                  ).map((w) => (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => setWorldOverride(w.id)}
                      className="px-3 py-1 rounded-full border text-[10.5px] cursor-pointer"
                      style={{
                        borderColor:
                          activeWorld === w.id ? tokens.fg : tokens.hairline,
                        backgroundColor:
                          activeWorld === w.id ? tokens.fg : "transparent",
                        color:
                          activeWorld === w.id ? tokens.pageBg : tokens.muted,
                      }}
                    >
                      {w.label}
                    </button>
                  ))}
                </div>
              </div>

              <div
                className="flex items-center gap-2 overflow-x-auto pb-1 hide-scrollbar"
                role="tablist"
                aria-label="Available pitch decks"
              >
                {ALL_PITCH_DECKS.map((d) => {
                  const selected = d.id === activeDeck.id;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => handleSelectDeck(d.id)}
                      className="px-4 py-2 rounded-full border text-xs font-medium whitespace-nowrap cursor-pointer transition-colors shrink-0"
                      style={{
                        borderColor: selected ? tokens.fg : tokens.hairline,
                        backgroundColor: selected ? tokens.fg : tokens.surfaceBg,
                        color: selected ? tokens.pageBg : tokens.fg,
                      }}
                    >
                      {d.id === "investor"
                        ? "★ Updated Investor Deck"
                        : d.id === "master-business"
                        ? "Master Platform Deck"
                        : d.audience.split(" ")[0] === "Health,"
                        ? "Creators & Influencers"
                        : d.audience.split("&")[0].trim()}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Expandable Prospect Customizer Drawer */}
            {customizerOpen && (
              <div
                className="rounded-[18px] border p-5 grid grid-cols-1 sm:grid-cols-3 gap-4"
                style={{
                  borderColor: tokens.hairlineStrong,
                  backgroundColor: tokens.surfaceBg,
                }}
              >
                <div className="space-y-1">
                  <label
                    htmlFor="deck-prospect-name"
                    className="text-[10.5px] font-mono uppercase tracking-wider"
                    style={{ color: tokens.muted }}
                  >
                    Prospect Brand / Clinic Name
                  </label>
                  <input
                    id="deck-prospect-name"
                    type="text"
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    className="min-h-[42px] w-full border px-3 text-sm"
                    style={{
                      backgroundColor: tokens.pageBg,
                      borderColor: tokens.hairlineStrong,
                      color: tokens.fg,
                    }}
                  />
                </div>
                <div className="space-y-1">
                  <label
                    htmlFor="deck-prospect-members"
                    className="text-[10.5px] font-mono uppercase tracking-wider"
                    style={{ color: tokens.muted }}
                  >
                    Modeled Paying Members
                  </label>
                  <input
                    id="deck-prospect-members"
                    type="number"
                    min={10}
                    max={50000}
                    value={memberCount}
                    onChange={(e) => setMemberCount(Number(e.target.value) || 0)}
                    className="min-h-[42px] w-full border px-3 text-sm font-mono"
                    style={{
                      backgroundColor: tokens.pageBg,
                      borderColor: tokens.hairlineStrong,
                      color: tokens.fg,
                    }}
                  />
                </div>
                <div className="space-y-1">
                  <label
                    htmlFor="deck-prospect-price"
                    className="text-[10.5px] font-mono uppercase tracking-wider"
                    style={{ color: tokens.muted }}
                  >
                    Monthly Membership Price ($)
                  </label>
                  <input
                    id="deck-prospect-price"
                    type="number"
                    min={9}
                    max={2500}
                    value={monthlyPrice}
                    onChange={(e) => setMonthlyPrice(Number(e.target.value) || 0)}
                    className="min-h-[42px] w-full border px-3 text-sm font-mono"
                    style={{
                      backgroundColor: tokens.pageBg,
                      borderColor: tokens.hairlineStrong,
                      color: tokens.fg,
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Active 16:9 Slide Stage + Filmstrip Navigator */}
        <section className="py-10 sm:py-12">
          <div className="max-w-[1260px] mx-auto px-5 sm:px-8 space-y-6">
            <DeckSlideRenderer
              deck={activeDeck}
              slide={activeSlide}
              slideIndex={slideIndex}
              totalSlides={activeDeck.slides.length}
              world={activeWorld}
              prospect={prospect}
            />

            {/* Slide Stepper Bar */}
            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setSlideIndex((i) => Math.max(0, i - 1))}
                disabled={slideIndex === 0}
                className="px-4 py-2 rounded-full border text-xs font-mono uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-35"
                style={{ borderColor: tokens.hairlineStrong, color: tokens.fg }}
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Previous Slide</span>
              </button>

              <div className="text-xs font-mono" style={{ color: tokens.muted }}>
                Slide {slideIndex + 1} of {activeDeck.slides.length} · Use ← / → arrow keys
              </div>

              <button
                type="button"
                onClick={() =>
                  setSlideIndex((i) =>
                    Math.min(activeDeck.slides.length - 1, i + 1)
                  )
                }
                disabled={slideIndex === activeDeck.slides.length - 1}
                className="px-4 py-2 rounded-full border text-xs font-mono uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-35"
                style={{ borderColor: tokens.hairlineStrong, color: tokens.fg }}
              >
                <span>Next Slide</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Rounded Slide Filmstrip Index */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
              {activeDeck.slides.map((s, idx) => {
                const isCurrent = idx === slideIndex;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSlideIndex(idx)}
                    className="p-3.5 rounded-[14px] border text-left cursor-pointer transition-all space-y-1"
                    style={{
                      borderColor: isCurrent ? tokens.accent : tokens.hairline,
                      backgroundColor: isCurrent ? tokens.subtleBg : tokens.surfaceBg,
                    }}
                  >
                    <div
                      className="text-[10px] font-mono"
                      style={{ color: isCurrent ? tokens.accent : tokens.muted }}
                    >
                      {String(idx + 1).padStart(2, "0")} · {s.kicker.split("·")[0].trim()}
                    </div>
                    <div
                      className="text-xs font-semibold line-clamp-2 leading-snug"
                      style={{ color: tokens.fg }}
                    >
                      {s.title}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      {/* Print-Only Full Deck (All Slides Paginated 1-per-Page 16:9 Landscape) */}
      <div className="hidden print:block space-y-0">
        {activeDeck.slides.map((s, idx) => (
          <div key={s.id} className="print-slide-page w-full">
            <DeckSlideRenderer
              deck={activeDeck}
              slide={s}
              slideIndex={idx}
              totalSlides={activeDeck.slides.length}
              world={activeWorld}
              prospect={prospect}
            />
          </div>
        ))}
      </div>
    </BusinessShell>
  );
}
