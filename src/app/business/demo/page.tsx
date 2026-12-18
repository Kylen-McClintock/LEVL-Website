import React from "react";
import type { Metadata } from "next";
import { DemoHubClient } from "@/components/business/DemoHubClient";

export const metadata: Metadata = {
  title: "Interactive Product Demo & Founding Partner Pilot | LEVL for Business",
  description:
    "Test-drive LEVL's Content-to-Protocol Compiler, Aurelia Clinic interface, facility-to-wearable verification, medspa membership studio, and Headless LEVL APIs.",
  alternates: {
    canonical: "/business/demo/",
  },
};

export default function BusinessDemoPage() {
  return <DemoHubClient />;
}
