"use client";

import * as React from "react";
import { profile, socials } from "@/shared/constants/profile";
import { Container } from "@/shared/ui";
import { useLanguage } from "@/shared/i18n";

function formatLocalTime(locale: "fr" | "en"): string {
  return new Intl.DateTimeFormat(locale === "en" ? "en-GB" : "fr-FR", {
    timeZone: "Africa/Casablanca",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

/** Pied de page en colophon, comme à la dernière page d'une revue. */
export function Footer({ email }: { email: string }) {
  const { t, locale } = useLanguage();
  const [localTime, setLocalTime] = React.useState<string>("");

  React.useEffect(() => {
    const update = () => setLocalTime(formatLocalTime(locale));
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, [locale]);

  const links = [
    ...socials.map((s) => ({ label: s.name, href: s.href })),
    ...(email ? [{ label: "Email", href: `mailto:${email}` }] : []),
  ];

  return (
    <footer>
      <Container>
        <p aria-hidden className="pb-10 text-center font-display text-2xl text-primary">
          ⁂
        </p>
        <div className="grid gap-10 border-t-2 border-foreground py-12 md:grid-cols-3 md:items-baseline md:gap-8">
          <p className="font-display text-2xl tracking-tight">{profile.name}</p>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">{t("footer.colophon")}</p>
          <ul className="flex flex-wrap gap-x-8 gap-y-3 label-caps md:justify-end">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="opacity-70 transition-opacity hover:opacity-100"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#hero" className="opacity-70 transition-opacity hover:opacity-100">
                {t("footer.backToTop")}
              </a>
            </li>
          </ul>
        </div>
        <p className="pb-10 label-caps opacity-60">
          © {new Date().getFullYear()} · {t("common.location")}
          {localTime ? ` · ${localTime}` : ""}
        </p>
      </Container>
    </footer>
  );
}
