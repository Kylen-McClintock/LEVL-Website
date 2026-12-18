"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { BUSINESS_SEGMENTS } from "@/data/business/segments";
import {
  WORLD_TOKENS,
  SEGMENT_WORLD_MAP,
  SEGMENT_HERO_IMAGE,
  BUSINESS_PHOTO_CREDITS,
  type VisualWorld,
} from "@/data/business/themes";
import { ChevronDown, Menu, X, ArrowUpRight, ArrowRight } from "lucide-react";

interface BusinessShellProps {
  children: React.ReactNode;
  world?: VisualWorld;
  hideFooter?: boolean;
}

const NAV_LINKS = [
  { label: "Platform", href: "/business/" },
  { label: "Build Program", href: "/business/build/" },
  { label: "Pricing", href: "/business/pricing/" },
  { label: "Decks", href: "/business/decks/" },
  { label: "Sales Kit", href: "/business/collateral/" },
  { label: "Whitepaper", href: "/whitepaper/" },
];

export function BusinessShell({
  children,
  world = "swiss",
  hideFooter = false,
}: BusinessShellProps) {
  const tokens = WORLD_TOKENS[world];
  const pathname = usePathname() || "";
  const normalizedPath = pathname.endsWith("/") ? pathname : `${pathname}/`;

  const [industriesOpen, setIndustriesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeSegment = BUSINESS_SEGMENTS.find(
    (s) => normalizedPath === `/business/${s.slug}/`
  );

  return (
    <div
      data-business-world={world}
      className="min-h-screen flex flex-col relative selection:bg-emerald-500/20"
      style={
        {
          backgroundColor: tokens.pageBg,
          color: tokens.fg,
          "--biz-bg": tokens.pageBg,
          "--biz-surface": tokens.surfaceBg,
          "--biz-subtle": tokens.subtleBg,
          "--biz-hairline": tokens.hairline,
          "--biz-hairline-strong": tokens.hairlineStrong,
          "--biz-fg": tokens.fg,
          "--biz-body": tokens.body,
          "--biz-muted": tokens.muted,
          "--biz-accent": tokens.accent,
        } as React.CSSProperties
      }
    >
      {/* Clean Editorial Header Matching Consumer LEVL Platform */}
      <header
        className="sticky top-0 z-50 border-b backdrop-blur-xl transition-colors print:hidden"
        style={{
          backgroundColor: tokens.isDark
            ? "rgba(10, 15, 13, 0.88)"
            : world === "luxury"
            ? "rgba(247, 245, 240, 0.92)"
            : "rgba(248, 249, 247, 0.92)",
          borderColor: tokens.hairline,
        }}
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-6">
          {/* Left: Official LEVL Logo + For Business Badge */}
          <div className="flex items-center gap-3.5 shrink-0">
            <Link
              href="/business/"
              className="flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <Image
                src="/images/levl-logo.png"
                alt="LEVL"
                width={106}
                height={34}
                className="h-6 md:h-7 w-auto object-contain"
                priority
              />
              <span
                className="hidden sm:inline-block h-4 w-px"
                style={{ backgroundColor: tokens.hairlineStrong }}
                aria-hidden="true"
              />
              <span
                className="hidden sm:inline-flex items-center gap-1.5 text-[10.5px] font-mono uppercase tracking-[0.13em] px-2.5 py-1 rounded-full border"
                style={{
                  color: tokens.accent,
                  borderColor: tokens.isDark
                    ? "rgba(52, 211, 153, 0.28)"
                    : "rgba(4, 120, 87, 0.22)",
                  backgroundColor: tokens.accentSoft,
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: tokens.accent }}
                />
                For Business
              </span>
            </Link>
          </div>

          {/* Center: Clean Spaced Nav */}
          <nav
            aria-label="LEVL for Business navigation"
            className="hidden lg:flex items-center gap-7"
          >
            <Link
              href="/business/"
              className="text-[13.5px] transition-colors hover:opacity-100"
              style={{
                color:
                  normalizedPath === "/business/" ? tokens.fg : tokens.muted,
                fontWeight: normalizedPath === "/business/" ? 600 : 400,
              }}
            >
              Platform
            </Link>

            <button
              type="button"
              onClick={() => setIndustriesOpen((o) => !o)}
              aria-expanded={industriesOpen}
              className="inline-flex items-center gap-1 text-[13.5px] cursor-pointer transition-colors hover:opacity-100"
              style={{
                color: activeSegment || industriesOpen ? tokens.fg : tokens.muted,
                fontWeight: activeSegment || industriesOpen ? 600 : 400,
              }}
            >
              <span>
                {activeSegment ? activeSegment.shortName : "Industries"}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${
                  industriesOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {NAV_LINKS.slice(1).map((item) => {
              const isCurrent = normalizedPath === item.href;
              if (item.href === "/whitepaper/") {
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className="text-[13.5px] transition-colors hover:opacity-100"
                    style={{ color: tokens.muted, fontWeight: 400 }}
                  >
                    {item.label}
                  </a>
                );
              }
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-[13.5px] transition-colors hover:opacity-100"
                  style={{
                    color: isCurrent ? tokens.fg : tokens.muted,
                    fontWeight: isCurrent ? 600 : 400,
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Pill CTA + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="hidden xl:inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider transition-opacity hover:opacity-100"
              style={{ color: tokens.muted }}
            >
              <span>Consumer</span>
              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </Link>

            <Link
              href="/business/demo/#apply"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold tracking-tight transition-opacity hover:opacity-90 shadow-[0_6px_18px_rgba(14,22,19,0.14)]"
              style={{
                backgroundColor: tokens.primaryBtnBg,
                color: tokens.primaryBtnFg,
              }}
            >
              <span>Launch Program</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((m) => !m)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="lg:hidden p-2 rounded-full cursor-pointer"
              style={{ color: tokens.fg }}
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Rounded Visual Industries Drawer */}
        {industriesOpen && (
          <div
            className="border-t shadow-2xl"
            style={{
              backgroundColor: tokens.surfaceBg,
              borderColor: tokens.hairline,
            }}
          >
            <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-6">
              <div className="flex items-center justify-between mb-4">
                <span
                  className="text-[10.5px] font-mono uppercase tracking-[0.14em]"
                  style={{ color: tokens.muted }}
                >
                  Ten Tailored Longevity Verticals · Scientific &amp; Botanical Plates
                </span>
                <button
                  type="button"
                  onClick={() => setIndustriesOpen(false)}
                  className="text-xs font-mono px-3 py-1 rounded-full border cursor-pointer hover:opacity-100 opacity-80"
                  style={{ color: tokens.fg, borderColor: tokens.hairlineStrong }}
                >
                  Close
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {BUSINESS_SEGMENTS.map((seg) => {
                  const isCurrent = normalizedPath === `/business/${seg.slug}/`;
                  const segWorld = SEGMENT_WORLD_MAP[seg.slug];
                  const thumb = SEGMENT_HERO_IMAGE[seg.slug];
                  return (
                    <Link
                      key={seg.slug}
                      href={`/business/${seg.slug}/`}
                      onClick={() => setIndustriesOpen(false)}
                      className="group rounded-[14px] overflow-hidden border transition-all flex flex-col"
                      style={{
                        borderColor: isCurrent ? tokens.accent : tokens.hairline,
                        backgroundColor: isCurrent
                          ? tokens.subtleBg
                          : tokens.pageBg,
                      }}
                    >
                      <div className="relative h-16 w-full overflow-hidden bg-[#0A100E]">
                        <Image
                          src={thumb}
                          alt=""
                          fill
                          sizes="240px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
                        <span className="absolute bottom-1.5 left-2 font-mono text-[8.5px] uppercase tracking-wider text-white/90 px-2 py-0.5 rounded-full bg-black/45 backdrop-blur-sm">
                          {segWorld}
                        </span>
                      </div>
                      <div className="p-3 space-y-1">
                        <div
                          className="text-xs font-semibold"
                          style={{ color: tokens.fg }}
                        >
                          {seg.shortName}
                        </div>
                        <span
                          className="text-[11px] leading-snug line-clamp-2 block"
                          style={{ color: tokens.muted }}
                        >
                          {seg.heroHeadline}
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Mobile Menu */}
        {mobileOpen && (
          <div
            className="lg:hidden border-t px-5 py-5 space-y-5 max-h-[82vh] overflow-y-auto"
            style={{
              backgroundColor: tokens.surfaceBg,
              borderColor: tokens.hairline,
            }}
          >
            <div className="flex flex-col divide-y" style={{ borderColor: tokens.hairline }}>
              {NAV_LINKS.map((item) =>
                item.href === "/whitepaper/" ? (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="py-3 text-sm font-medium"
                    style={{ color: tokens.fg, borderColor: tokens.hairline }}
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="py-3 text-sm font-medium"
                    style={{ color: tokens.fg, borderColor: tokens.hairline }}
                  >
                    {item.label}
                  </Link>
                )
              )}
            </div>
            <div>
              <div
                className="text-[10.5px] font-mono uppercase tracking-[0.14em] mb-2.5"
                style={{ color: tokens.muted }}
              >
                Industries (10)
              </div>
              <div className="grid grid-cols-2 gap-2">
                {BUSINESS_SEGMENTS.map((seg) => (
                  <Link
                    key={seg.slug}
                    href={`/business/${seg.slug}/`}
                    onClick={() => setMobileOpen(false)}
                    className="py-2 px-3 rounded-[10px] border text-xs font-medium"
                    style={{
                      borderColor: tokens.hairline,
                      color: tokens.fg,
                    }}
                  >
                    {seg.shortName}
                  </Link>
                ))}
              </div>
            </div>
            <Link
              href="/business/demo/#apply"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center py-3 rounded-full text-xs font-semibold tracking-wide"
              style={{
                backgroundColor: tokens.primaryBtnBg,
                color: tokens.primaryBtnFg,
              }}
            >
              Launch Your Program
            </Link>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-grow">{children}</main>

      {/* Editorial Footer + Discreet Microscopy Attribution */}
      {!hideFooter && (
        <footer
          className="relative z-10 border-t print:hidden"
          style={{
            borderColor: tokens.hairline,
            backgroundColor: tokens.surfaceBg,
            color: tokens.fg,
          }}
        >
          <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-14 space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
              <div className="md:col-span-4 space-y-3">
                <Image
                  src="/images/levl-logo.png"
                  alt="LEVL"
                  width={100}
                  height={32}
                  className="h-6 w-auto object-contain"
                />
                <p
                  className="text-sm leading-relaxed max-w-sm"
                  style={{ color: tokens.muted }}
                >
                  Longevity Escape Velocity Labs. The open protocol and white-label
                  infrastructure powering the longevity economy.
                </p>
                <div
                  className="text-xs font-mono pt-1"
                  style={{ color: tokens.muted }}
                >
                  Kylen@LEVLHealth.com · levlhealth.com
                </div>
              </div>

              <div className="md:col-span-3 space-y-2.5">
                <div
                  className="text-[11px] font-mono uppercase tracking-[0.14em]"
                  style={{ color: tokens.muted }}
                >
                  Platform &amp; Tools
                </div>
                <ul className="space-y-2 text-sm">
                  {[
                    { label: "Platform Overview", href: "/business/" },
                    { label: "Build Your Program", href: "/business/build/" },
                    { label: "Interactive Demo Hub", href: "/business/demo/" },
                    { label: "Commercial Pricing", href: "/business/pricing/" },
                    { label: "11-Deck Pitch Studio", href: "/business/decks/" },
                    { label: "Sales Collateral & Battlecards", href: "/business/collateral/" },
                  ].map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="hover:underline underline-offset-4"
                        style={{ color: tokens.body }}
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-3 space-y-2.5">
                <div
                  className="text-[11px] font-mono uppercase tracking-[0.14em]"
                  style={{ color: tokens.muted }}
                >
                  Priority Industries
                </div>
                <ul className="space-y-2 text-sm">
                  {BUSINESS_SEGMENTS.slice(0, 6).map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/business/${s.slug}/`}
                        className="hover:underline underline-offset-4"
                        style={{ color: tokens.body }}
                      >
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-2 space-y-2.5">
                <div
                  className="text-[11px] font-mono uppercase tracking-[0.14em]"
                  style={{ color: tokens.muted }}
                >
                  LEVL Ecosystem
                </div>
                <ul className="space-y-2 text-sm">
                  {[
                    { label: "Consumer App", href: "/app/", external: false },
                    { label: "Whitepaper v2.2", href: "/whitepaper/", external: true },
                    { label: "AI Discovery Platform", href: "/platform/", external: false },
                    { label: "Biological Age Research", href: "/research/biological-age-frontier/", external: false },
                    { label: "DeepCell Storefront", href: "/", external: false },
                  ].map((l) => (
                    <li key={l.href}>
                      {l.external ? (
                        <a
                          href={l.href}
                          className="hover:underline underline-offset-4"
                          style={{ color: tokens.body }}
                        >
                          {l.label}
                        </a>
                      ) : (
                        <Link
                          href={l.href}
                          className="hover:underline underline-offset-4"
                          style={{ color: tokens.body }}
                        >
                          {l.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Discreet Open-License Scientific Microscopy & Nature Photography Attribution */}
            <details
              className="rounded-[14px] border px-5 py-3 text-xs"
              style={{
                borderColor: tokens.hairline,
                backgroundColor: tokens.pageBg,
                color: tokens.muted,
              }}
            >
              <summary className="cursor-pointer font-mono text-[10px] uppercase tracking-[0.11em] select-none">
                Scientific Microscopy &amp; Nature Photography Credits (Open-License Plates)
              </summary>
              <ul
                className="mt-3 pt-3 border-t grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1.5 text-[11px] leading-relaxed"
                style={{ borderColor: tokens.hairline }}
              >
                {BUSINESS_PHOTO_CREDITS.map((credit) => (
                  <li key={credit}>{credit}</li>
                ))}
              </ul>
            </details>

            <div
              className="pt-6 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[11.5px] leading-relaxed"
              style={{ borderColor: tokens.hairline, color: tokens.muted }}
            >
              <p className="max-w-3xl">
                LEVL provides general and advanced wellness protocol software and
                educational longevity infrastructure. It does not independently
                diagnose, treat, cure, or prevent disease, and does not represent
                itself as HIPAA-compliant or FDA-cleared software. Clinical
                services remain solely under independently licensed healthcare
                professionals.
              </p>
              <span className="font-mono shrink-0">© 2026 LEVL, Inc.</span>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
