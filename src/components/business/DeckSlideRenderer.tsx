"use client";

import React from "react";
import type { DeckSlide, PitchDeckSpec } from "@/data/business/types";
import {
  WORLD_TOKENS,
  DECK_PLATE_MEDIA,
  type VisualWorld,
} from "@/data/business/themes";
import { getSegmentBySlug } from "@/data/business/segments";
import { FlywheelDiagram } from "@/components/business/FlywheelDiagram";
import { BrandedPhonePreview } from "@/components/business/BrandedPhonePreview";
import { Check } from "lucide-react";

interface ProspectOverrides {
  brandName: string;
  memberCount: number;
  monthlyPrice: number;
}

interface DeckSlideRendererProps {
  deck: PitchDeckSpec;
  slide: DeckSlide;
  slideIndex: number;
  totalSlides: number;
  world: VisualWorld;
  prospect: ProspectOverrides;
}

function formatUsd(val: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Math.round(val));
}

export function DeckSlideRenderer({
  deck,
  slide,
  slideIndex,
  totalSlides,
  world,
  prospect,
}: DeckSlideRendererProps) {
  const tokens = WORLD_TOKENS[world];
  const slideNum = String(slideIndex + 1).padStart(2, "0");
  const totalNum = String(totalSlides).padStart(2, "0");

  const linkedSegment = deck.segmentSlug
    ? getSegmentBySlug(deck.segmentSlug)
    : undefined;

  const plateMedia = DECK_PLATE_MEDIA[deck.id];

  // Signature Visual Split Layout on Cover & Closing CTA slides across ALL worlds
  // (Real microscopy / nature plate with top specimen pill + translucent frosted rounded info box!)
  const isPlateSplitSlide =
    slide.layout === "cover" || slide.layout === "offer-cta";

  const isCreatorDeck = deck.id === "creators";
  const annualGross = prospect.memberCount * prospect.monthlyPrice * 12;
  const estNetPartner = isCreatorDeck
    ? annualGross * 0.8
    : Math.max(0, annualGross - (249 + prospect.memberCount * 6) * 12);

  const customMockup = linkedSegment
    ? {
        ...linkedSegment.mockup,
        brandName: prospect.brandName || linkedSegment.mockup.brandName,
        primaryColor: tokens.accent,
        accentColor: tokens.accent,
      }
    : {
        brandName: prospect.brandName || "AURELIA LONGEVITY",
        tagline: "Personalized Daily Longevity",
        illustrativeLabel: "Live Prospect Preview",
        aesthetic:
          world === "obsidian"
            ? ("pro-hud" as const)
            : ("ivory-clinical" as const),
        primaryColor: tokens.accent,
        accentColor: tokens.accent,
        memberName: "Claire",
        headlineMetricLabel: "LEVL Pace (Tier 3B Est.)",
        headlineMetricValue: "0.84×",
        headlineMetricDelta: "-0.07× / 90d",
        secondaryMetrics: [
          { label: "Nocturnal HRV", value: "78 ms" },
          { label: "Adherence (28d)", value: "91%" },
        ],
        featuredApplet: {
          name: "Morning Sunlight & Zone 2",
          detail: "Watch HR Lock · NOAA Lux Auto-Sync",
          liveTag: "LIVE APPLET",
          screenshotSlug: "applet-zone2",
        },
        dailyStack: [
          {
            time: "07:15 AM",
            title: "Morning Sunlight Anchoring (10m)",
            meta: "NOAA Lux · V3 Applet",
            verifiedTag: "V3",
          },
          {
            time: "12:30 PM",
            title: "Zone 2 Aerobic Base (45m)",
            meta: "Live Watch HR Lock",
            verifiedTag: "V3",
          },
          {
            time: "09:15 PM",
            title: "Evening Sleep & Cellular Stack",
            meta: "Pre-Flight Spaced",
            verifiedTag: "V2",
          },
        ],
      };

  const slideBg =
    world === "swiss"
      ? "#F8F9F7"
      : world === "luxury"
      ? "#F7F5F0"
      : "#0B100E";

  // Signature Visual Split Editorial Spread (Cover & Offer CTA Slides)
  if (isPlateSplitSlide) {
    return (
      <article
        className="w-full aspect-[16/9] rounded-[20px] border overflow-hidden grid grid-cols-12 shadow-[0_20px_54px_rgba(14,22,19,0.12)]"
        style={{
          backgroundColor: slideBg,
          borderColor: tokens.hairline,
          color: tokens.fg,
        }}
      >
        {/* Left 42% Full-Bleed Real Microscopy / Nature Plate + Frosted Translucent Glass Info Dock */}
        <div className="col-span-5 relative overflow-hidden bg-[#080C0E] m-3 rounded-[16px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={plateMedia.image}
            alt={plateMedia.alt}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(8,12,14,0.40) 0%, rgba(8,12,14,0.05) 35%, rgba(8,12,14,0.48) 100%)",
            }}
          />

          {/* Top Specimen Pill */}
          <div className="absolute top-3 left-3 right-3">
            <span className="platform-specimen-pill inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[8.5px] tracking-[0.1em] uppercase text-white/95">
              <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] shrink-0" />
              <span className="truncate">{plateMedia.specimenPill}</span>
            </span>
          </div>

          {/* Bottom Frosted White Translucent Rounded Info Box */}
          <div className="absolute left-3 right-3 bottom-3">
            <div className="platform-glass-dock--airy rounded-[12px] px-3.5 py-2.5 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="font-serif text-[14px] sm:text-[15px] leading-snug text-[#121716] line-clamp-2">
                  {plateMedia.headline}
                </div>
                <div className="font-mono text-[8px] uppercase tracking-[0.08em] text-[#4B5753] mt-0.5 truncate">
                  {prospect.brandName || deck.audience} · POWERED BY LEVL
                </div>
              </div>
              {plateMedia.badge && (
                <span className="shrink-0 font-mono text-[8.5px] font-medium px-2 py-0.5 rounded-full bg-[#121716] text-white uppercase">
                  {plateMedia.badge}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right 58% Crisp Editorial Typography */}
        <div className="col-span-7 p-6 sm:p-9 lg:p-11 flex flex-col justify-between min-h-0">
          <div className="space-y-3.5 min-h-0">
            <div
              className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.15em]"
              style={{ color: tokens.accent }}
            >
              <span>{slide.kicker}</span>
              <span>
                {slideNum} / {totalNum}
              </span>
            </div>

            {slide.layout === "cover" &&
              prospect.brandName &&
              deck.id !== "investor" && (
                <div
                  className="inline-block text-[10px] font-mono uppercase tracking-[0.14em] px-2.5 py-1 rounded-full"
                  style={{
                    backgroundColor: tokens.accentSoft,
                    color: tokens.accent,
                  }}
                >
                  Prepared for {prospect.brandName}
                </div>
              )}

            <h2
              className={`text-2xl sm:text-3xl lg:text-[38px] leading-[1.06] ${tokens.displayFontClass}`}
              style={{ color: tokens.fg }}
            >
              {slide.title}
            </h2>

            {slide.subtitle && (
              <p
                className="text-xs sm:text-sm leading-relaxed max-w-2xl"
                style={{ color: tokens.body }}
              >
                {slide.subtitle}
              </p>
            )}

            {slide.metrics && slide.metrics.length > 0 && (
              <div className="grid grid-cols-3 gap-2.5 pt-1">
                {slide.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-[12px] border p-3"
                    style={{
                      borderColor: tokens.hairline,
                      backgroundColor: tokens.surfaceBg,
                    }}
                  >
                    <div
                      className="text-[9px] font-mono uppercase tracking-wider"
                      style={{ color: tokens.accent }}
                    >
                      {m.label}
                    </div>
                    <div className="text-base sm:text-lg font-semibold mt-0.5 tabular-nums">
                      {m.value}
                    </div>
                    {m.sublabel && (
                      <div
                        className="text-[10px] leading-tight mt-0.5"
                        style={{ color: tokens.muted }}
                      >
                        {m.sublabel}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {slide.callout && (
              <div
                className="rounded-[12px] border border-l-[3px] px-4 py-2.5 text-xs leading-relaxed"
                style={{
                  borderColor: tokens.hairline,
                  borderLeftColor: tokens.accent,
                  backgroundColor: tokens.surfaceBg,
                  color: tokens.body,
                }}
              >
                <strong style={{ color: tokens.fg }}>
                  {slide.callout.label}:
                </strong>{" "}
                {slide.callout.text}
              </div>
            )}

            {slide.bullets && slide.bullets.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                {slide.bullets.slice(0, 4).map((b) => (
                  <div
                    key={b}
                    className="rounded-[10px] border px-3 py-2 text-[11px] leading-snug flex items-start gap-2"
                    style={{
                      borderColor: tokens.hairline,
                      backgroundColor: tokens.surfaceBg,
                      color: tokens.body,
                    }}
                  >
                    <Check
                      className="w-3.5 h-3.5 shrink-0 mt-0.5"
                      style={{ color: tokens.accent }}
                      aria-hidden="true"
                    />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <footer
            className="pt-3 border-t flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.13em]"
            style={{ borderColor: tokens.hairline, color: tokens.muted }}
          >
            <div className="flex items-center gap-2.5">
              <span
                className="inline-block w-6 h-[2px] rounded-full"
                style={{ backgroundColor: tokens.accent }}
                aria-hidden="true"
              />
              <span>LEVL · Longevity Escape Velocity Labs</span>
            </div>
            <span>
              {prospect.brandName && deck.id !== "investor"
                ? prospect.brandName
                : "levlhealth.com"}
            </span>
          </footer>
        </div>
      </article>
    );
  }

  return (
    <article
      className="w-full aspect-[16/9] rounded-[20px] border overflow-hidden flex flex-col justify-between p-6 sm:p-9 lg:p-10 relative shadow-[0_20px_54px_rgba(14,22,19,0.12)]"
      style={{
        backgroundColor: slideBg,
        borderColor: tokens.hairline,
        color: tokens.fg,
      }}
    >
      {/* Subtle Screen-Blended Diatom SEM on Obsidian Slides */}
      {world === "obsidian" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 w-[340px] h-[340px] opacity-15 mix-blend-screen"
          style={{
            WebkitMaskImage:
              "radial-gradient(circle, black 35%, transparent 70%)",
            maskImage: "radial-gradient(circle, black 35%, transparent 70%)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/platform/diatom-sem.jpg"
            alt=""
            className="w-full h-full object-contain"
          />
        </div>
      )}

      {/* Running Top Header Bar */}
      <header
        className="relative z-10 pb-3 border-b flex items-center justify-between gap-4 text-[10px] font-mono uppercase tracking-[0.15em]"
        style={{ borderColor: tokens.hairlineStrong, color: tokens.muted }}
      >
        <span className="inline-flex items-center gap-2">
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: tokens.accent }}
          />
          LEVL ·{" "}
          {deck.id === "investor" ? "VERIFIABLE LONGEVITY" : deck.title}
        </span>
        <span>
          {slideNum} / {totalNum} · {slide.kicker}
        </span>
      </header>

      {/* Main Slide Body */}
      <div className="relative z-10 flex-grow min-h-0 py-4 flex flex-col justify-center gap-4 overflow-hidden">
        <div className="space-y-1.5 max-w-4xl shrink-0">
          <h2
            className={`${
              slide.layout === "flywheel"
                ? "text-xl sm:text-2xl lg:text-[31px]"
                : "text-2xl sm:text-3xl lg:text-[34px]"
            } leading-[1.08] ${tokens.displayFontClass}`}
            style={{ color: tokens.fg }}
          >
            {slide.title}
          </h2>
          {slide.subtitle && (
            <p
              className="text-xs sm:text-sm leading-relaxed max-w-3xl"
              style={{ color: tokens.muted }}
            >
              {slide.subtitle}
            </p>
          )}
        </div>

        {/* Layout-Specific Visualizations */}
        {slide.layout === "flywheel" ? (
          <div className="min-h-0">
            <FlywheelDiagram
              world={world}
              variant={world === "obsidian" ? "orbital" : "circular"}
              compact
              hideFootnote
            />
          </div>
        ) : slide.layout === "product-preview" ? (
          <div className="grid grid-cols-12 gap-6 items-center">
            <div className="col-span-7 space-y-2.5">
              {slide.bullets?.map((b, i) => (
                <div
                  key={b}
                  className="rounded-[12px] border px-4 py-2.5 flex items-start gap-3 text-xs sm:text-sm"
                  style={{
                    borderColor: tokens.hairline,
                    backgroundColor: tokens.surfaceBg,
                    color: tokens.body,
                  }}
                >
                  <span
                    className="font-mono text-[10.5px] font-semibold px-2 py-0.5 rounded-full shrink-0"
                    style={{
                      backgroundColor: tokens.accentSoft,
                      color: tokens.accent,
                    }}
                  >
                    0{i + 1}
                  </span>
                  <span>{b}</span>
                </div>
              ))}
            </div>
            <div className="col-span-5 flex justify-center">
              <div className="scale-[0.74] origin-center -my-14">
                <BrandedPhonePreview
                  config={customMockup}
                  world={world}
                  backdropImage={plateMedia.image}
                  showWatchCompanion={false}
                  showTabSwitcher={false}
                  compact
                />
              </div>
            </div>
          </div>
        ) : slide.layout === "economics" ? (
          <div className="space-y-4">
            {/* Rounded Prospect Economics Strip */}
            <div className="grid grid-cols-3 gap-3">
              <div
                className="rounded-[14px] border p-4"
                style={{
                  borderColor: tokens.hairline,
                  backgroundColor: tokens.surfaceBg,
                }}
              >
                <div
                  className="text-[10px] font-mono uppercase"
                  style={{ color: tokens.muted }}
                >
                  Modeled Active Members ({prospect.brandName || "Partner"})
                </div>
                <div className="text-xl sm:text-2xl font-mono font-semibold mt-1">
                  {prospect.memberCount.toLocaleString()} @ $
                  {prospect.monthlyPrice}/mo
                </div>
              </div>
              <div
                className="rounded-[14px] border p-4"
                style={{
                  borderColor: tokens.hairline,
                  backgroundColor: tokens.surfaceBg,
                }}
              >
                <div
                  className="text-[10px] font-mono uppercase"
                  style={{ color: tokens.muted }}
                >
                  Hypothetical Annual Gross
                </div>
                <div className="text-xl sm:text-2xl font-mono font-semibold mt-1">
                  {formatUsd(annualGross)}
                </div>
              </div>
              <div
                className="rounded-[14px] border p-4"
                style={{
                  borderColor: tokens.accent,
                  backgroundColor: tokens.accentSoft,
                }}
              >
                <div
                  className="text-[10px] font-mono uppercase font-semibold"
                  style={{ color: tokens.accent }}
                >
                  Est. Annual Partner Net*
                </div>
                <div
                  className="text-xl sm:text-2xl font-mono font-semibold mt-1"
                  style={{ color: tokens.accent }}
                >
                  {formatUsd(estNetPartner)}
                </div>
              </div>
            </div>

            {slide.columns && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {slide.columns.map((col) => (
                  <div
                    key={col.title}
                    className="rounded-[14px] border p-4 space-y-1.5"
                    style={{
                      borderColor: tokens.hairline,
                      backgroundColor: tokens.surfaceBg,
                    }}
                  >
                    {col.badge && (
                      <div
                        className="text-[9.5px] font-mono uppercase"
                        style={{ color: tokens.accent }}
                      >
                        {col.badge}
                      </div>
                    )}
                    <div className="text-sm font-semibold">{col.title}</div>
                    {col.items.map((it) => (
                      <p
                        key={it}
                        className="text-xs leading-snug"
                        style={{ color: tokens.muted }}
                      >
                        {it}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-3.5">
            {slide.metrics && slide.metrics.length > 0 && (
              <div className="grid grid-cols-3 gap-3">
                {slide.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-[14px] border p-3.5"
                    style={{
                      borderColor: tokens.hairline,
                      backgroundColor: tokens.surfaceBg,
                    }}
                  >
                    <div
                      className="text-[9.5px] font-mono uppercase"
                      style={{ color: tokens.accent }}
                    >
                      {m.label}
                    </div>
                    <div
                      className={`text-xl sm:text-2xl mt-0.5 ${tokens.displayFontClass}`}
                    >
                      {m.value}
                    </div>
                    {m.sublabel && (
                      <div
                        className="text-[11px]"
                        style={{ color: tokens.muted }}
                      >
                        {m.sublabel}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {slide.columns && slide.columns.length > 0 && (
              <div
                className={`grid grid-cols-1 ${
                  slide.columns.length === 2
                    ? "sm:grid-cols-2"
                    : "sm:grid-cols-3"
                } gap-3`}
              >
                {slide.columns.map((col) => (
                  <div
                    key={col.title}
                    className="rounded-[14px] border p-4 space-y-2"
                    style={{
                      borderColor: tokens.hairline,
                      backgroundColor: tokens.surfaceBg,
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: tokens.accent }}
                        aria-hidden="true"
                      />
                      <span
                        className="text-[9.5px] font-mono uppercase tracking-[0.12em]"
                        style={{ color: tokens.accent }}
                      >
                        {col.badge || col.title}
                      </span>
                    </div>
                    <h3
                      className="text-sm font-semibold"
                      style={{ color: tokens.fg }}
                    >
                      {col.title}
                    </h3>
                    <ul className="space-y-1.5">
                      {col.items.map((item) => (
                        <li
                          key={item}
                          className="text-xs leading-snug flex items-start gap-2"
                          style={{ color: tokens.body }}
                        >
                          <span style={{ color: tokens.accent }}>·</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {slide.bullets && slide.bullets.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {slide.bullets.slice(0, 6).map((b) => (
                  <div
                    key={b}
                    className="rounded-[12px] border px-3.5 py-2.5 flex items-start gap-2.5 text-xs sm:text-[13px]"
                    style={{
                      borderColor: tokens.hairline,
                      backgroundColor: tokens.surfaceBg,
                      color: tokens.body,
                    }}
                  >
                    <Check
                      className="w-3.5 h-3.5 shrink-0 mt-0.5"
                      style={{ color: tokens.accent }}
                      aria-hidden="true"
                    />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            )}

            {slide.callout && (
              <div
                className="rounded-[12px] border border-l-[3px] px-4 py-2.5 text-xs sm:text-sm leading-relaxed"
                style={{
                  borderColor: tokens.hairline,
                  borderLeftColor: tokens.accent,
                  backgroundColor: tokens.surfaceBg,
                  color: tokens.body,
                }}
              >
                <strong style={{ color: tokens.fg }}>
                  {slide.callout.label}:
                </strong>{" "}
                {slide.callout.text}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Running Bottom Footer Bar */}
      <footer
        className="relative z-10 pt-3 border-t flex items-center justify-between gap-4 text-[10px] font-mono"
        style={{ borderColor: tokens.hairlineStrong, color: tokens.muted }}
      >
        <span className="truncate">
          {slide.footnote || "Longevity Escape Velocity Labs · Confidential"}
        </span>
        <span className="shrink-0">levlhealth.com</span>
      </footer>
    </article>
  );
}
