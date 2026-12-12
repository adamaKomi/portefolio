"use client";

import { useLanguage } from "@/shared/i18n";
import { cn } from "@/lib/utils";

/** Sélecteur de langue éditorial segmenté FR / EN. */
export function LanguageToggle() {
  const { locale, setLocale, t } = useLanguage();
  const next = locale === "fr" ? "en" : "fr";

  return (
    <button
      type="button"
      onClick={() => setLocale(next)}
      aria-label={t("nav.langSwitch")}
      className="inline-flex h-9 cursor-pointer items-center gap-1 px-2 font-mono text-[11px] tracking-[0.1em] uppercase transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <span
        className={cn(
          "transition-colors",
          locale === "fr"
            ? "font-medium text-foreground underline decoration-primary decoration-2 underline-offset-4"
            : "text-muted-foreground opacity-60 hover:opacity-100"
        )}
      >
        FR
      </span>
      <span aria-hidden="true" className="text-muted-foreground/40">
        /
      </span>
      <span
        className={cn(
          "transition-colors",
          locale === "en"
            ? "font-medium text-foreground underline decoration-primary decoration-2 underline-offset-4"
            : "text-muted-foreground opacity-60 hover:opacity-100"
        )}
      >
        EN
      </span>
    </button>
  );
}
