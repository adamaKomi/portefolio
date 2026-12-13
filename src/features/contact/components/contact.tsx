"use client";

import * as React from "react";
import { Check, Copy, FileText } from "lucide-react";
import { Container, SectionHead } from "@/shared/ui";
import { useLanguage } from "@/shared/i18n";
import { resumeUrls, socials } from "@/shared/constants/profile";
import { ContactForm } from "./contact-form";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export function Contact({ email }: { email: string }) {
  const { t, locale } = useLanguage();
  const [copied, setCopied] = React.useState(false);

  const links = [
    ...socials.map((s) => ({
      label: s.name,
      title: s.handle,
      href: s.href,
      icon: s.name === "GitHub" ? GitHubIcon : LinkedInIcon,
    })),
    {
      label: locale === "fr" ? "CV (PDF)" : "Resume (PDF)",
      title: locale === "fr" ? "Télécharger le CV (FR)" : "Download resume (EN)",
      href: resumeUrls[locale],
      icon: FileText,
    },
  ];

  const handleCopyEmail = async () => {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* presse-papiers indisponible */
    }
  };

  return (
    <section id="contact" data-section-id="contact">
      <Container className="py-section">
        <SectionHead label={t("contact.title")} />

        <p className="mt-12 font-display text-shout font-semibold tracking-[-0.03em] md:mt-16">
          {t("contact.headline")}
        </p>

        <div className="mt-14 grid gap-16 md:mt-20 lg:grid-cols-12 lg:gap-x-12">
          <div className="lg:col-span-5">
            <p className="text-lg leading-relaxed">{t("contact.lead")}</p>
            {email && (
              <div className="mt-4 flex items-center gap-3">
                <a
                  href={`mailto:${email}`}
                  className="link-spot inline-block font-display text-statement break-all"
                >
                  {email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={copied ? t("contact.copiedEmail") : t("contact.copyEmail")}
                  title={copied ? t("contact.copiedEmail") : t("contact.copyEmail")}
                  className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center text-muted-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {copied ? (
                    <Check className="size-4 text-primary" aria-hidden="true" />
                  ) : (
                    <Copy className="size-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            )}
            <ul className="mt-10 flex flex-wrap gap-3">
              {links.map((link) => {
                const Icon = link.icon;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={link.title}
                      className="group inline-flex h-10 items-center gap-2.5 rounded-none border border-border px-4 text-sm font-medium text-foreground transition-colors hover:border-foreground hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                    >
                      <Icon className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
                      <span>{link.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <p className="label-caps">{t("contact.formTitle")}</p>
            <ContactForm className="mt-8" />
          </div>
        </div>
      </Container>
    </section>
  );
}
