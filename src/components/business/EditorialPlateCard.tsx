import React from "react";
import Image from "next/image";
import type { EditorialPlateMedia } from "@/data/business/themes";

export interface PlateMetricItem {
  label: string;
  value: string;
  sublabel: string;
  highlight?: boolean;
}

interface EditorialPlateCardProps {
  plate: EditorialPlateMedia;
  minHeightClass?: string;
  compact?: boolean;
  priority?: boolean;
  className?: string;
}

/**
 * Clean Rounded Photography Plate:
 * Unobstructed real-world or scientific photography inside a rounded-[20px] frame
 * with a translucent frosted white rounded info box floating over the lower edge.
 */
export function EditorialPlateCard({
  plate,
  minHeightClass = "min-h-[250px]",
  compact = false,
  priority = false,
  className = "",
}: EditorialPlateCardProps) {
  return (
    <article
      className={`relative rounded-[20px] overflow-hidden bg-[#080C0E] ring-1 ring-[#121716]/12 shadow-[0_16px_42px_rgba(14,22,19,0.10)] group ${minHeightClass} ${className}`}
    >
      <Image
        src={plate.image}
        alt={plate.alt}
        fill
        priority={priority}
        sizes="(max-width: 1024px) 100vw, 48vw"
        className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
          plate.objectPosition || "object-center"
        }`}
      />
      {/* Gentle bottom scrim preserving full photographic vibrancy */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(8,12,14,0.08) 0%, rgba(8,12,14,0) 45%, rgba(8,12,14,0.36) 100%)",
        }}
      />

      {/* Bottom Translucent Frosted White Rounded Info Dock */}
      <div className="absolute left-3.5 right-3.5 bottom-3.5 z-10">
        <div
          className={`platform-glass-dock--airy rounded-[14px] ${
            compact ? "px-3.5 py-2.5" : "px-4 py-3.5"
          } flex items-center justify-between gap-3 transition-colors duration-300 group-hover:bg-white/78`}
        >
          <div className="min-w-0">
            <div
              className={`font-serif leading-snug text-[#121716] ${
                compact ? "text-[16px]" : "text-[19px] sm:text-[21px]"
              }`}
            >
              {plate.headline}
            </div>
            <div className="font-mono text-[9.5px] uppercase tracking-[0.09em] text-[#4B5753] mt-0.5 leading-snug">
              {plate.subline}
            </div>
          </div>
          {plate.badge && (
            <span className="shrink-0 font-mono text-[10px] font-medium px-2.5 py-1 rounded-full bg-[#121716] text-white tracking-[0.06em] uppercase">
              {plate.badge}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

interface EditorialMetricPlateProps {
  image: string;
  alt: string;
  metrics: PlateMetricItem[];
  minHeightClass?: string;
  objectPosition?: string;
  priority?: boolean;
  className?: string;
}

/**
 * Wide Hero/Gallery Plate with Translucent Frosted White Multi-Metric Dock
 * and completely unobstructed photography above.
 */
export function EditorialMetricPlate({
  image,
  alt,
  metrics,
  minHeightClass = "min-h-[420px] sm:min-h-[470px]",
  objectPosition = "object-center",
  priority = false,
  className = "",
}: EditorialMetricPlateProps) {
  const colsClass =
    metrics.length === 3
      ? "grid-cols-1 sm:grid-cols-3"
      : "grid-cols-2 sm:grid-cols-4";

  return (
    <article
      className={`relative rounded-[20px] overflow-hidden bg-[#070B09] ring-1 ring-[#121716]/12 shadow-[0_18px_46px_rgba(14,22,19,0.10)] group ${minHeightClass} ${className}`}
    >
      <Image
        src={image}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 1024px) 100vw, 58vw"
        className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${objectPosition}`}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,12,10,0.08) 0%, rgba(6,12,10,0) 48%, rgba(5,10,8,0.44) 100%)",
        }}
      />

      {/* Signature Frosted White Rounded Multi-Metric Info Dock */}
      <div className="absolute left-4 right-4 bottom-4 z-10">
        <div
          className={`platform-glass-dock rounded-[16px] px-4 py-4 sm:px-6 sm:py-4 grid ${colsClass} gap-4 sm:gap-5`}
        >
          {metrics.map((m, idx) => (
            <div
              key={m.label}
              className={
                idx < metrics.length - 1
                  ? "sm:border-r sm:border-[#121716]/12 sm:pr-4"
                  : ""
              }
            >
              <div className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#4B5753] mb-1">
                {m.label}
              </div>
              <div
                className={`text-[21px] sm:text-[23px] font-semibold tracking-[-0.025em] leading-none tabular-nums ${
                  m.highlight ? "text-[#047857]" : "text-[#121716]"
                }`}
              >
                {m.value}
              </div>
              <div className="text-[11px] text-[#3F4A46] mt-1 leading-snug">
                {m.sublabel}
              </div>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
