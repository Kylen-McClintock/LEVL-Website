export type ParetoExplorerTheme = "light" | "dark";

export interface ParetoExplorerOptions {
  initialTheme?: ParetoExplorerTheme;
  onThemeChange?: (nextTheme: ParetoExplorerTheme) => void;
}

export interface ParetoExplorerHandle {
  setTheme: (nextTheme: ParetoExplorerTheme) => void;
  cleanup: () => void;
}

export function mountParetoExplorer(
  DATA: unknown,
  options?: ParetoExplorerOptions
): ParetoExplorerHandle;
