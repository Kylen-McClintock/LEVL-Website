"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import { Sun, Moon, FileText } from "lucide-react";
import "./protocolTheme.css";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Container } from "@/components/ui/Container";

export type ProtocolTheme = "dark" | "light";

const THEME_STORAGE_KEY = "levl_protocol_theme_v1";
const THEME_EVENT_NAME = "levl-protocol-theme-change";

let memoryThemeFallback: ProtocolTheme = "dark";

function readStoredTheme(): ProtocolTheme {
  if (typeof window === "undefined") return "dark";
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "light" || saved === "dark") {
      memoryThemeFallback = saved;
      return saved;
    }
  } catch {
    return memoryThemeFallback;
  }
  return "dark";
}

function getServerThemeSnapshot(): ProtocolTheme {
  return "dark";
}

function subscribeProtocolTheme(onStoreChange: () => void): () => void {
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

export function writeProtocolTheme(next: ProtocolTheme): void {
  const normalized: ProtocolTheme = next === "light" ? "light" : "dark";
  memoryThemeFallback = normalized;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, normalized);
    } catch {
      // Ignore private-mode storage restrictions
    }
    window.dispatchEvent(new Event(THEME_EVENT_NAME));
  }
}

interface ProtocolThemeContextValue {
  theme: ProtocolTheme;
  setTheme: (next: ProtocolTheme) => void;
  toggleTheme: () => void;
}

const ProtocolThemeContext = createContext<ProtocolThemeContextValue>({
  theme: "dark",
  setTheme: writeProtocolTheme,
  toggleTheme: () => {},
});

export function useProtocolTheme() {
  return useContext(ProtocolThemeContext);
}

const FOUC_SCRIPT = `(function(){try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');if(t==='light'){var r=document.querySelector('[data-protocol-root]');if(r)r.setAttribute('data-protocol-theme','light');document.documentElement.style.colorScheme='light';}else{document.documentElement.style.colorScheme='dark';}}catch(_){}})();`;

const CHAPTER_LINKS = [
  { id: "overview", label: "Overview" },
  { id: "rlvr", label: "RLVR & LEV" },
  { id: "three-gaps", label: "The 3 Gaps" },
  { id: "verification-layer", label: "Verification Layer" },
  { id: "scale-up", label: "N-of-1 → Field" },
  { id: "incentives-arena", label: "Incentives & Arena" },
  { id: "deep-dives", label: "Deep Dives" },
];

export function ProtocolThemeShell({
  jsonLdString,
  children,
}: {
  jsonLdString: string;
  children: React.ReactNode;
}) {
  const theme = useSyncExternalStore(
    subscribeProtocolTheme,
    readStoredTheme,
    getServerThemeSnapshot
  );

  const [activeChapter, setActiveChapter] = useState<string>("overview");

  useEffect(() => {
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  useEffect(() => {
    const sections = CHAPTER_LINKS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveChapter(visible[0].target.id);
        }
      },
      {
        rootMargin: "-130px 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const setTheme = useCallback((next: ProtocolTheme) => {
    writeProtocolTheme(next);
  }, []);

  const toggleTheme = useCallback(() => {
    writeProtocolTheme(theme === "dark" ? "light" : "dark");
  }, [theme]);

  const contextValue = useMemo(
    () => ({ theme, setTheme, toggleTheme }),
    [theme, setTheme, toggleTheme]
  );

  const isLight = theme === "light";

  const subBar = (
    <div
      className="border-t backdrop-blur-xl transition-colors"
      style={{
        borderColor: isLight ? "rgba(15, 23, 42, 0.08)" : "rgba(255, 255, 255, 0.08)",
        backgroundColor: isLight
          ? "rgba(246, 248, 252, 0.9)"
          : "rgba(5, 7, 11, 0.9)",
      }}
    >
      <Container className="flex items-center justify-between gap-3 h-11 overflow-x-auto hide-scrollbar">
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <span
            className="hidden lg:inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full border mr-2"
            style={{
              color: isLight ? "#0284C7" : "#22D3EE",
              borderColor: isLight ? "rgba(2, 132, 199, 0.28)" : "rgba(34, 211, 238, 0.3)",
              backgroundColor: isLight ? "rgba(2, 132, 199, 0.08)" : "rgba(34, 211, 238, 0.1)",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full proto-live-dot"
              style={{ backgroundColor: isLight ? "#059669" : "#34D399" }}
            />
            LEVL Protocol
          </span>

          {CHAPTER_LINKS.map((item) => {
            const active = activeChapter === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="px-2.5 py-1 rounded-full text-xs font-medium transition-colors whitespace-nowrap"
                style={{
                  backgroundColor: active
                    ? isLight
                      ? "#090F1D"
                      : "#F8FAFC"
                    : "transparent",
                  color: active
                    ? isLight
                      ? "#FFFFFF"
                      : "#05070B"
                    : isLight
                    ? "#586982"
                    : "#94A3B8",
                }}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/whitepaper/"
            className="hidden md:inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border transition-colors"
            style={{
              borderColor: isLight ? "rgba(15,23,42,0.14)" : "rgba(255,255,255,0.14)",
              color: isLight ? "#334155" : "#CBD5E1",
            }}
          >
            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Whitepaper v2.2</span>
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${isLight ? "dark" : "light"} mode`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border cursor-pointer transition-all"
            style={{
              borderColor: isLight ? "rgba(15,23,42,0.18)" : "rgba(255,255,255,0.18)",
              backgroundColor: isLight ? "#FFFFFF" : "#111927",
              color: isLight ? "#090F1D" : "#F8FAFC",
            }}
          >
            {isLight ? (
              <>
                <Moon className="w-3.5 h-3.5 text-[#4F46E5]" aria-hidden="true" />
                <span className="hidden sm:inline">Dark</span>
              </>
            ) : (
              <>
                <Sun className="w-3.5 h-3.5 text-[#22D3EE]" aria-hidden="true" />
                <span className="hidden sm:inline">Light</span>
              </>
            )}
          </button>
        </div>
      </Container>
    </div>
  );

  return (
    <ProtocolThemeContext.Provider value={contextValue}>
      <div
        data-protocol-root
        data-protocol-theme={theme}
        className="min-h-screen flex flex-col relative overflow-x-clip"
      >
        <script dangerouslySetInnerHTML={{ __html: FOUC_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString }}
        />

        {/* Top Spectral Verification Beam */}
        <div
          aria-hidden="true"
          className="fixed top-0 inset-x-0 h-[2px] z-[60] proto-spectral-beam pointer-events-none"
        />

        <Navbar
          showCart={false}
          editorialTheme={theme}
          subBar={subBar}
        />

        <main className="flex-grow relative">{children}</main>

        <Footer editorialTheme={theme} />
      </div>
    </ProtocolThemeContext.Provider>
  );
}
