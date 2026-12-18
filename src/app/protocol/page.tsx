import React from "react";
import type { Metadata } from "next";
import { ProtocolThemeShell } from "@/components/protocol/ProtocolThemeShell";
import { ProtocolStorySections } from "@/components/protocol/ProtocolStorySections";
import { ProtocolDeepDiveModules } from "@/components/protocol/ProtocolDeepDiveModules";

const PAGE_TITLE =
  "The LEVL Protocol | The Open Verification Layer for Human Longevity";
const PAGE_DESCRIPTION =
  "The open standard turning intelligence into measurable human longevity—connecting everyday health apps, clinics, AI discovery, and independent product trials into verifiable Proof of Longevity.";
const PAGE_URL = "https://www.levlhealth.com/protocol/";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: "/protocol/",
  },
  openGraph: {
    type: "website",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: "LEVL Health",
    images: [
      {
        url: "https://www.levlhealth.com/images/og-biological-age-frontier.jpg",
        width: 1376,
        height: 768,
        alt: "The LEVL Protocol — The Open Verification Layer for Human Longevity",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ["https://www.levlhealth.com/images/og-biological-age-frontier.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TechArticle",
  headline: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  url: PAGE_URL,
  datePublished: "2026-12-17",
  dateModified: "2026-12-17",
  author: {
    "@type": "Organization",
    name: "Longevity Escape Velocity Labs (LEVL)",
    url: "https://www.levlhealth.com",
  },
  publisher: {
    "@type": "Organization",
    name: "LEVL Health",
    url: "https://www.levlhealth.com",
  },
  about: [
    "Verifiable Longevity",
    "Proof of Longevity",
    "Reinforcement Learning with Verifiable Rewards (RLVR)",
    "Pace of Aging",
    "LEVLBench",
  ],
};

export default function ProtocolPage() {
  return (
    <ProtocolThemeShell jsonLdString={JSON.stringify(jsonLd)}>
      <ProtocolStorySections />
      <ProtocolDeepDiveModules />
    </ProtocolThemeShell>
  );
}
