import React, { Suspense } from "react";
import type { Metadata } from "next";
import { BuildProgramClient } from "@/components/business/BuildProgramClient";

export const metadata: Metadata = {
  title: "Build Your Longevity Program | LEVL for Business",
  description:
    "Interactive white-label longevity program configurator. Upload your logo, select brand colors, protocols, and membership tiers, preview your branded app live, and generate a custom pitch deck.",
  alternates: {
    canonical: "/business/build/",
  },
};

export default function BuildProgramPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#05070B]" />}>
      <BuildProgramClient />
    </Suspense>
  );
}
