import type { Metadata } from "next";
import { CollateralHubClient } from "@/components/business/CollateralHubClient";

export const metadata: Metadata = {
  title: "Sales Collateral, Battlecards & Commercial Roadmap | LEVL for Business",
  description:
    "LEVL B2B sales sheets, 3-minute product demo scripts, discovery guides, Founding Partner proposal templates, 17-competitor matrix, and implementation roadmap.",
  alternates: {
    canonical: "/business/collateral/",
  },
};

export default function BusinessCollateralPage() {
  return <CollateralHubClient />;
}
