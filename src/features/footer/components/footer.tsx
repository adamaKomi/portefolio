"use client";

import { profile, socials } from "@/shared/constants/profile";
import { Container } from "@/shared/ui";
import { useT } from "@/shared/i18n";

/** Pied de page sobre : identité, année et liens essentiels. */
export function Footer({ email }: { email: string }) {
  const t = useT();

  const links = [
    ...socials.map((s) => ({ label: s.name, href: s.href })),
    ...(email ? [{ label: "Email", href: `mailto:${email}` }] : []),
  ];

  return (
    <footer>
      <Container>
        <div className="flex flex-col gap-6 border-t-2 border-foreground py-10 sm:flex-row sm:items-baseline sm:justify-between">
          <div className="flex items-baseline gap-4">
            <p className="font-display text-lg font-semibold tracking-tight">{profile.name}</p>
            <p className="font-mono text-xs text-muted-foreground">© {new Date().getFullYear()}</p>
          </div>
          <ul className="flex flex-wrap gap-x-8 gap-y-3 label-caps">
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
      </Container>
    </footer>
  );
}
