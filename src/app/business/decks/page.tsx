import React, { Suspense } from "react";
import type { Metadata } from "next";
import { PitchDeckStudioClient } from "@/components/business/PitchDeckStudioClient";

export const metadata: Metadata = {
  title: "Pitch Decks & Prospect Customizer | LEVL for Business",
  description:
    "All 11 modular LEVL partnership and investor pitch decks with live prospect branding customization, 3 curated visual worlds, fullscreen presentation mode, and 16:9 PDF export.",
  alternates: {
    canonical: "/business/decks/",
  },
};

export default function BusinessDecksPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F5F4F0]" />}>
      <PitchDeckStudioClient />
    </Suspense>
  );
}
