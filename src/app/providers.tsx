"use client";

import * as React from "react";
import { SectionObserverProvider } from "@/shared/hooks/use-section-observer";

export function Providers({ children }: { children: React.ReactNode }) {
  return <SectionObserverProvider>{children}</SectionObserverProvider>;
}
