import { SEGMENTS_PART_1 } from "./segmentsPart1";
import { SEGMENTS_PART_2 } from "./segmentsPart2";
import type { SegmentConfig, SegmentSlug } from "./types";

export const BUSINESS_SEGMENTS: SegmentConfig[] = [
  ...SEGMENTS_PART_1,
  ...SEGMENTS_PART_2,
];

export const SEGMENT_MAP: Record<SegmentSlug, SegmentConfig> = BUSINESS_SEGMENTS.reduce(
  (acc, seg) => {
    acc[seg.slug] = seg;
    return acc;
  },
  {} as Record<SegmentSlug, SegmentConfig>
);

export const PRIORITY_SEGMENT_SLUGS: SegmentSlug[] = [
  "creators",
  "medspas",
  "gyms",
  "coaches",
  "clinics",
  "recovery",
];

export function getSegmentBySlug(slug: string): SegmentConfig | undefined {
  return SEGMENT_MAP[slug as SegmentSlug];
}
