"use client";

import React, { useEffect } from "react";
import "./paretoExplorer.css";
import { PARETO_EXPLORER_HTML } from "@/lib/research/paretoExplorerMarkup";
import { mountParetoExplorer } from "@/lib/research/paretoExplorerRuntime";
import paretoDataset from "@/data/pareto_frontier_dataset.json";

const ExplorerMarkupShell = React.memo(function ExplorerMarkupShell() {
  return (
    <div
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: PARETO_EXPLORER_HTML }}
    />
  );
});

export function BiologicalAgeFrontierExplorer() {
  useEffect(() => {
    const cleanup = mountParetoExplorer(paretoDataset);
    return () => {
      cleanup?.();
    };
  }, []);

  return (
    <div
      id="interactive-explorer"
      className="w-full scroll-mt-24"
      data-explorer-version="v4.2"
    >
      <ExplorerMarkupShell />
    </div>
  );
}
