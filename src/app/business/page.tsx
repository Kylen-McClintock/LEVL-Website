import type { Metadata } from "next";
import { MasterBusinessClient } from "@/components/business/MasterBusinessClient";

export const metadata: Metadata = {
  title: "LEVL for Business | Launch Your Own Branded Longevity Program",
  description:
    "The infrastructure powering the longevity economy. Enable health creators, medspas, gyms, recovery studios, coaches, and longevity clinics to launch branded daily protocols, wearable BioSync, and biological age insights—Powered by LEVL.",
  alternates: {
    canonical: "/business/",
  },
};

export default function BusinessMasterPage() {
  return <MasterBusinessClient />;
}
