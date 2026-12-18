import type { Metadata } from "next";
import { PricingClient } from "@/components/business/PricingClient";

export const metadata: Metadata = {
  title: "Pricing & Commercial Models | LEVL for Business",
  description:
    "Configurable commercial models for LEVL for Creators, Coaches, Recovery Studios, Medspas, Gyms, Longevity Clinics, and Headless LEVL API partners.",
  alternates: {
    canonical: "/business/pricing/",
  },
};

export default function BusinessPricingPage() {
  return <PricingClient />;
}
