import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BUSINESS_SEGMENTS, getSegmentBySlug } from "@/data/business/segments";
import { SegmentLandingClient } from "@/components/business/SegmentLandingClient";

export function generateStaticParams() {
  return BUSINESS_SEGMENTS.map((seg) => ({
    segment: seg.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ segment: string }>;
}): Promise<Metadata> {
  const { segment: slug } = await params;
  const seg = getSegmentBySlug(slug);
  if (!seg) {
    return { title: "LEVL for Business" };
  }
  return {
    title: `${seg.name} | LEVL for Business`,
    description: seg.heroSubheadline,
    alternates: {
      canonical: `/business/${seg.slug}/`,
    },
  };
}

export default async function SegmentPage({
  params,
}: {
  params: Promise<{ segment: string }>;
}) {
  const { segment: slug } = await params;
  const seg = getSegmentBySlug(slug);
  if (!seg) {
    notFound();
  }

  return <SegmentLandingClient segment={seg} />;
}
