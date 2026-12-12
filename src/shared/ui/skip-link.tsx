"use client";

import { useT } from "@/shared/i18n";

/** Lien d'évitement clavier : invisible par défaut, visible au premier Tab. */
export function SkipLink() {
  const t = useT();

  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:!fixed focus:top-3 focus:left-4 focus:z-[60] focus:inline-block focus:rounded-none focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground focus:shadow-md focus:outline-2 focus:outline-offset-2 focus:outline-ring"
    >
      {t("common.skipToContent")}
    </a>
  );
}
