"use client";

import * as React from "react";
import { navSections } from "@/shared/constants/profile";

export interface SectionContextValue {
  active: string | null;
  setActive: (id: string | null) => void;
}

const SectionContext = React.createContext<SectionContextValue | null>(null);

const NAV_IDS = navSections.map((s) => s.id);

export function SectionObserverProvider({ children }: { children: React.ReactNode }) {
  const [active, setActive] = React.useState<string | null>(null);

  React.useEffect(() => {
    let rafId: number | null = null;

    const computeActive = () => {
      rafId = null;

      if (window.scrollY < 80) {
        setActive("hero");
        return;
      }

      const nearBottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24;
      if (nearBottom) {
        setActive(NAV_IDS[NAV_IDS.length - 1] ?? null);
        return;
      }

      const triggerY = Math.min(window.innerHeight * 0.35, 280);
      let current: string | null = "hero";

      for (const id of NAV_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerY) {
          current = id;
        }
      }

      setActive(current);
    };

    const schedule = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(computeActive);
    };

    computeActive();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return <SectionContext.Provider value={{ active, setActive }}>{children}</SectionContext.Provider>;
}

export function useActiveSection() {
  const ctx = React.useContext(SectionContext);
  return ctx?.active ?? null;
}
