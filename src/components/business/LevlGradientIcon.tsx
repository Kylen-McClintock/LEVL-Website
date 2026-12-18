import React from "react";
import {
  Watch,
  Wand2,
  CalendarClock,
  Layers,
  Microscope,
  ShieldCheck,
  Activity,
  Globe,
  Sparkles,
  HeartPulse,
  Flame,
  Snowflake,
  Sun,
  Users,
  TrendingUp,
  Repeat,
  FileText,
  Cpu,
  Stethoscope,
  Dumbbell,
  Utensils,
  Pill,
  Code2,
  Compass,
} from "lucide-react";

export type LevlIconName =
  | "watch"
  | "wand"
  | "schedule"
  | "layers"
  | "microscope"
  | "shield"
  | "activity"
  | "globe"
  | "sparkles"
  | "heart"
  | "flame"
  | "snowflake"
  | "sun"
  | "users"
  | "trending"
  | "repeat"
  | "file"
  | "cpu"
  | "stethoscope"
  | "dumbbell"
  | "utensils"
  | "pill"
  | "code"
  | "compass";

export type LevlGradientKey =
  | "emerald-cyan"
  | "violet-fuchsia"
  | "amber-rose"
  | "sky-indigo"
  | "teal-lime"
  | "cyan-emerald"
  | "rose-amber"
  | "indigo-cyan"
  | "activate-solar"
  | "deepcell-prism";

const GRADIENT_STYLES: Record<
  LevlGradientKey,
  { background: string; shadow: string }
> = {
  "emerald-cyan": {
    background: "linear-gradient(135deg, #10B981 0%, #06B6D4 55%, #0284C7 100%)",
    shadow: "0 10px 22px -6px rgba(6, 182, 212, 0.45)",
  },
  "violet-fuchsia": {
    background: "linear-gradient(135deg, #6366F1 0%, #A855F7 52%, #EC4899 100%)",
    shadow: "0 10px 22px -6px rgba(168, 85, 247, 0.45)",
  },
  "amber-rose": {
    background: "linear-gradient(135deg, #F59E0B 0%, #F97316 52%, #F43F5E 100%)",
    shadow: "0 10px 22px -6px rgba(249, 115, 22, 0.45)",
  },
  "sky-indigo": {
    background: "linear-gradient(135deg, #38BDF8 0%, #3B82F6 50%, #4F46E5 100%)",
    shadow: "0 10px 22px -6px rgba(59, 130, 246, 0.45)",
  },
  "teal-lime": {
    background: "linear-gradient(135deg, #0D9488 0%, #10B981 55%, #84CC16 100%)",
    shadow: "0 10px 22px -6px rgba(16, 185, 129, 0.42)",
  },
  "cyan-emerald": {
    background: "linear-gradient(135deg, #0EA5E9 0%, #14B8A6 52%, #34D399 100%)",
    shadow: "0 10px 22px -6px rgba(20, 184, 166, 0.45)",
  },
  "rose-amber": {
    background: "linear-gradient(135deg, #EC4899 0%, #F43F5E 50%, #F59E0B 100%)",
    shadow: "0 10px 22px -6px rgba(244, 63, 94, 0.45)",
  },
  "indigo-cyan": {
    background: "linear-gradient(135deg, #4F46E5 0%, #0EA5E9 55%, #10B981 100%)",
    shadow: "0 10px 22px -6px rgba(14, 165, 233, 0.45)",
  },
  "activate-solar": {
    background:
      "linear-gradient(135deg, #DD4D0E 0%, #F69520 38%, #6395D0 74%, #3382C7 100%)",
    shadow: "0 10px 22px -6px rgba(246, 149, 32, 0.45)",
  },
  "deepcell-prism": {
    background: "linear-gradient(135deg, #06B6D4 0%, #8B5CF6 52%, #EC4899 100%)",
    shadow: "0 10px 22px -6px rgba(139, 92, 246, 0.45)",
  },
};

const ICON_MAP: Record<LevlIconName, React.ComponentType<{ className?: string }>> = {
  watch: Watch,
  wand: Wand2,
  schedule: CalendarClock,
  layers: Layers,
  microscope: Microscope,
  shield: ShieldCheck,
  activity: Activity,
  globe: Globe,
  sparkles: Sparkles,
  heart: HeartPulse,
  flame: Flame,
  snowflake: Snowflake,
  sun: Sun,
  users: Users,
  trending: TrendingUp,
  repeat: Repeat,
  file: FileText,
  cpu: Cpu,
  stethoscope: Stethoscope,
  dumbbell: Dumbbell,
  utensils: Utensils,
  pill: Pill,
  code: Code2,
  compass: Compass,
};

export const GRADIENT_CYCLE: LevlGradientKey[] = [
  "emerald-cyan",
  "violet-fuchsia",
  "amber-rose",
  "sky-indigo",
  "teal-lime",
  "rose-amber",
  "activate-solar",
  "deepcell-prism",
];

interface LevlGradientIconProps {
  icon: LevlIconName;
  gradient: LevlGradientKey;
  size?: "sm" | "md" | "lg";
}

/**
 * Signature LEVL multi-stop luminous gradient squircle icon badge
 * with crisp specular glass highlight and pure-white Lucide icon.
 */
export function LevlGradientIcon({
  icon,
  gradient,
  size = "md",
}: LevlGradientIconProps) {
  const IconComp = ICON_MAP[icon] || Sparkles;
  const style = GRADIENT_STYLES[gradient] || GRADIENT_STYLES["emerald-cyan"];

  const boxSize =
    size === "sm"
      ? "w-9 h-9 rounded-[11px]"
      : size === "lg"
      ? "w-12 h-12 rounded-[15px]"
      : "w-11 h-11 rounded-[14px]";

  const iconSize =
    size === "sm" ? "w-4 h-4" : size === "lg" ? "w-6 h-6" : "w-5 h-5";

  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex items-center justify-center shrink-0 text-white ${boxSize}`}
      style={{
        background: style.background,
        boxShadow: `${style.shadow}, inset 0 1px 0 rgba(255,255,255,0.42)`,
      }}
    >
      <IconComp className={`${iconSize} relative z-10 stroke-[2]`} />
    </span>
  );
}
