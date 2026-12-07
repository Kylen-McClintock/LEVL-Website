"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";
import "./biologicalAgeArticle.css";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { NewsletterCtaCard } from "@/components/newsletter/NewsletterCtaCard";

export type BioAgeTheme = "light" | "dark";

const THEME_STORAGE_KEY = "levl_frontier_theme_v4";
const THEME_EVENT_NAME = "levl-bioage-theme-change";

let memoryThemeFallback: BioAgeTheme = "light";

function readStoredTheme(): BioAgeTheme {
  if (typeof window === "undefined") return "light";
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "dark" || saved === "light") {
      memoryThemeFallback = saved;
      return saved;
    }
  } catch {
    return memoryThemeFallback;
  }
  return "light";
}

function getServerThemeSnapshot(): BioAgeTheme {
  return "light";
}

function subscribeBioAgeTheme(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === THEME_STORAGE_KEY) {
      onStoreChange();
    }
  };
  window.addEventListener("storage", handleStorage);
  window.addEventListener(THEME_EVENT_NAME, onStoreChange);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(THEME_EVENT_NAME, onStoreChange);
  };
}

export function writeBioAgeTheme(next: BioAgeTheme): void {
  const normalized: BioAgeTheme = next === "dark" ? "dark" : "light";
  memoryThemeFallback = normalized;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, normalized);
    } catch {}
    window.dispatchEvent(new Event(THEME_EVENT_NAME));
  }
}

interface BioAgeThemeContextValue {
  theme: BioAgeTheme;
  setTheme: (next: BioAgeTheme) => void;
  toggleTheme: () => void;
}

const BioAgeThemeContext = createContext<BioAgeThemeContextValue>({
  theme: "light",
  setTheme: writeBioAgeTheme,
  toggleTheme: () => {},
});

export function useBioAgeTheme() {
  return useContext(BioAgeThemeContext);
}

const FOUC_SCRIPT = `(function(){try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');if(t==='dark'){var r=document.querySelector('[data-bioage-article-root]');if(r)r.setAttribute('data-bioage-theme','dark');var e=document.getElementById('app-root');if(e)e.setAttribute('data-effective','dark');document.documentElement.style.colorScheme='dark';}else{document.documentElement.style.colorScheme='light';}}catch(_){}})();`;

export function BiologicalAgeFrontierShell({
  fontClassName,
  jsonLdString,
  children,
}: {
  fontClassName?: string;
  jsonLdString: string;
  children: React.ReactNode;
}) {
  // Default strictly to Direction A (Editorial Daylight Quartz) Light Mode;
  // useSyncExternalStore keeps SSR, localStorage, explorer, and other tabs in lockstep.
  const theme = useSyncExternalStore(
    subscribeBioAgeTheme,
    readStoredTheme,
    getServerThemeSnapshot
  );

  const toggleTheme = useCallback(() => {
    const current = readStoredTheme();
    writeBioAgeTheme(current === "dark" ? "light" : "dark");
  }, []);

  // Reflect active theme onto root document color-scheme for viewport scrollbars & native UI
  useEffect(() => {
    const prevColorScheme = document.documentElement.style.colorScheme;
    document.documentElement.style.colorScheme = theme;
    return () => {
      document.documentElement.style.colorScheme = prevColorScheme;
    };
  }, [theme]);

  const contextValue = useMemo(
    () => ({ theme, setTheme: writeBioAgeTheme, toggleTheme }),
    [theme, toggleTheme]
  );

  return (
    <BioAgeThemeContext.Provider value={contextValue}>
      <div
        data-bioage-article-root=""
        data-bioage-theme={theme}
        className={`min-h-screen relative flex flex-col ${fontClassName ?? ""}`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString }}
        />
        <script dangerouslySetInnerHTML={{ __html: FOUC_SCRIPT }} />

        {/* Site Navigation themed cleanly to Direction A Light / Direction B Dark */}
        <div data-bioage-print-hide="">
          <Navbar showCart={true} editorialTheme={theme} />
        </div>

        <main className="flex-grow pt-24 md:pt-28 pb-16">{children}</main>

        <div data-bioage-print-hide="">
          <Footer editorialTheme={theme} />
        </div>
      </div>
    </BioAgeThemeContext.Provider>
  );
}

export function BioAgeThemeToggleButton() {
  const { theme, toggleTheme } = useBioAgeTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      id="bioage-page-theme-toggle"
      onClick={toggleTheme}
      aria-pressed={isDark}
      aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      title={
        isDark
          ? "Switch to Editorial Daylight (Direction A)"
          : "Switch to Precision Obsidian (Direction B)"
      }
      className="bio-ghost-btn"
    >
      {isDark ? (
        <>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2" />
            <path d="M12 20v2" />
            <path d="m4.93 4.93 1.41 1.41" />
            <path d="m17.66 17.66 1.41 1.41" />
            <path d="M2 12h2" />
            <path d="M20 12h2" />
            <path d="m6.34 17.66-1.41 1.41" />
            <path d="m19.07 4.93-1.41 1.41" />
          </svg>
          <span>Light</span>
        </>
      ) : (
        <>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
          </svg>
          <span>Dark</span>
        </>
      )}
    </button>
  );
}

export function BioAgeThemedNewsletterCta() {
  const { theme } = useBioAgeTheme();
  return (
    <NewsletterCtaCard
      editorialTheme={theme}
      source="research_article_biological_age_frontier"
      headingLevel="h2"
      heading="Follow New LEVL Benchmarks Every Thursday"
      description="Outpace Aging distills the week's 5 highest-signal peer-reviewed longevity studies—plus 1 evidence-backed protocol and 1 actionable modality."
    />
  );
}
