"use client";

import React, { useEffect, useRef } from "react";
import "./paretoExplorer.css";
import { PARETO_EXPLORER_HTML } from "@/lib/research/paretoExplorerMarkup";
import {
  mountParetoExplorer,
  type ParetoExplorerHandle,
} from "@/lib/research/paretoExplorerRuntime";
import paretoDataset from "@/data/pareto_frontier_dataset.json";
import {
  useBioAgeTheme,
  writeBioAgeTheme,
} from "./BiologicalAgeFrontierShell";

const ExplorerMarkupShell = React.memo(function ExplorerMarkupShell() {
  return (
    <div
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: PARETO_EXPLORER_HTML }}
    />
  );
});

export function BiologicalAgeFrontierExplorer() {
  const { theme } = useBioAgeTheme();
  const handleRef = useRef<ParetoExplorerHandle | null>(null);

  useEffect(() => {
    let initialTheme: "light" | "dark" = "light";
    try {
      if (localStorage.getItem("levl_frontier_theme_v4") === "dark") {
        initialTheme = "dark";
      }
    } catch {}

    const handle = mountParetoExplorer(paretoDataset, {
      initialTheme,
      onThemeChange: writeBioAgeTheme,
    });
    handleRef.current = handle;

    return () => {
      handle?.cleanup();
      handleRef.current = null;
    };
  }, []);

  // Push page-level theme toggles immediately into the explorer + SVG chart
  useEffect(() => {
    handleRef.current?.setTheme(theme);
  }, [theme]);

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
