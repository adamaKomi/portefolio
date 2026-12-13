"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowUpRight, Lock } from "lucide-react";
import { Container, SectionHead } from "@/shared/ui";
import { useLanguage, useT } from "@/shared/i18n";
import { cn } from "@/lib/utils";
import { isProjectSlug, projects, type Project } from "../data/projects";
import { ProjectArchitecture } from "./project-architecture";

/**
 * Projets sur surface sombre dédiée (bloc marine en clair, surface élevée en sombre)
 * afin d'éviter le flash lumineux en mode sombre tout en gardant un fort contraste.
 */
export function Projects() {
  const t = useT();
  const [openSlug, setOpenSlug] = React.useState<string | null>(projects[0].slug);

  // Un lien du sommaire de couverture (#editalis…) ouvre le projet visé.
  React.useEffect(() => {
    const sync = () => {
      const slug = window.location.hash.slice(1);
      if (isProjectSlug(slug)) setOpenSlug(slug);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <section
      id="projects"
      data-section-id="projects"
      className="bg-[var(--projects-bg)] text-[var(--projects-fg)] [--border:var(--projects-border)] [--primary:var(--projects-accent)] [--spot:var(--projects-accent)] dark:border-y dark:border-[var(--projects-border)]"
    >
      <Container className="py-section">
        <SectionHead label={t("projects.title")} aside="2024 — 2026" />
        <p className="mt-12 max-w-3xl font-display text-lead font-medium tracking-[-0.02em]">
          {t("projects.intro")}
        </p>

        <ol className="mt-16 md:mt-24">
          {projects.map((project, i) => (
            <ProjectRow
              key={project.slug}
              project={project}
              index={i}
              open={openSlug === project.slug}
              onToggle={() => setOpenSlug((current) => (current === project.slug ? null : project.slug))}
            />
          ))}
        </ol>
      </Container>
    </section>
  );
}

interface ProjectRowProps {
  project: Project;
  index: number;
  open: boolean;
  onToggle: () => void;
}

function ProjectRow({ project, index, open, onToggle }: ProjectRowProps) {
  const { t, locale } = useLanguage();
  const detailsId = `${project.slug}-details`;

  return (
    <li id={project.slug} className="scroll-mt-20 border-t border-[var(--projects-border)] last:border-b">
      <div className="group/row -mx-4 px-4 transition-colors hover:bg-[var(--projects-fg)]/[0.04] sm:-mx-6 sm:px-6">
        <h3>
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={open}
            aria-controls={detailsId}
            className="grid w-full cursor-pointer grid-cols-[2rem_1fr_auto] items-baseline gap-x-3 pt-10 pb-6 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary md:grid-cols-[4rem_1fr_auto] md:pt-14 md:pb-8"
          >
            <span className="font-mono text-sm text-primary">{String(index + 1).padStart(2, "0")}</span>
            <span className="font-display text-title font-semibold tracking-[-0.035em] transition-colors group-hover/row:text-primary">
              {project.name}
            </span>
            <span className="inline-flex items-center gap-3 self-center">
              <span className="hidden label-caps opacity-60 transition-all group-hover/row:text-primary group-hover/row:opacity-100 sm:inline">
                {open ? t("projects.close") : t("projects.open")}
              </span>
              <span
                aria-hidden
                className={cn(
                  "font-display text-[clamp(2rem,1.5rem+2vw,3rem)] leading-none transition-all duration-300 group-hover/row:text-primary",
                  open && "rotate-45 text-primary"
                )}
              >
                +
              </span>
            </span>
          </button>
        </h3>

        <div
          onClick={onToggle}
          className="grid cursor-pointer gap-x-3 gap-y-5 pb-10 md:grid-cols-[4rem_1fr] md:pb-14 lg:grid-cols-[4rem_1fr_18rem]"
        >
          <p className="max-w-2xl text-lg leading-relaxed text-pretty md:col-start-2">{t(project.summaryKey)}</p>
          <p className="label-caps leading-relaxed opacity-70 md:col-start-2 lg:col-start-auto lg:text-right">
            {t(project.contextKey)}
            <br />
            {project.period}
          </p>
          <p className="label-caps text-primary sm:hidden">
            {open ? t("projects.close") : t("projects.open")}
          </p>
        </div>
      </div>

      <div
        id={detailsId}
        inert={!open}
        className={cn(
          "grid transition-[grid-template-rows] duration-300 ease-out",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div className="overflow-hidden">
          <div className="grid gap-x-3 pb-14 md:grid-cols-[4rem_1fr] md:pb-16">
            <div className="min-w-0 md:col-start-2">
              <p className="label-caps text-primary">{t("projects.work")}</p>
              <dl className="mt-6 grid gap-x-16 gap-y-10 md:grid-cols-2">
                {project.work.map((item) => (
                  <div key={item.titleKey} className="border-t border-[var(--projects-border)] pt-5">
                    <dt className="font-display text-xl font-medium tracking-[-0.015em]">{t(item.titleKey)}</dt>
                    <dd className="mt-3 leading-relaxed text-pretty opacity-75">{t(item.textKey)}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-12 label-caps text-primary">{t("projects.architecture")}</p>
              <ProjectArchitecture slug={project.slug} locale={locale} />

              {project.previews && project.previews.length > 0 && (
                <div className="mt-12">
                  <p className="label-caps text-primary">{t("projects.distribution")}</p>
                  <div className="mt-5 grid gap-6 md:grid-cols-2">
                    {project.previews.map((preview) => (
                      <a
                        key={preview.src}
                        href={preview.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block overflow-hidden border border-[var(--projects-border)] transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                      >
                        <Image
                          src={preview.src}
                          alt={t(preview.altKey)}
                          width={preview.width}
                          height={preview.height}
                          sizes="(min-width: 768px) 42vw, 92vw"
                          className="block h-auto w-full"
                        />
                        <div className="flex items-center justify-between gap-3 border-t border-[var(--projects-border)] px-3.5 py-2.5 font-mono text-xs leading-snug opacity-85 transition-opacity group-hover:opacity-100">
                          <span>{t(preview.labelKey)}</span>
                          <ArrowUpRight
                            className="size-3.5 shrink-0 text-primary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-10 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-4">
                <div>
                  <p className="label-caps text-primary">{t("projects.access")}</p>
                  <p className="mt-2 flex items-center gap-2 text-sm opacity-80">
                    {!project.links && (
                      <Lock className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
                    )}
                    <span>{t(project.accessKey)}</span>
                  </p>
                </div>
                {project.links ? (
                  <ul className="flex flex-wrap gap-x-6 gap-y-2.5 text-sm font-medium">
                    {project.links.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-spot inline-flex items-center gap-1"
                        >
                          {link.label}
                          <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  project.accessCtaKey && (
                    <a
                      href="#contact"
                      className="link-spot inline-flex items-center gap-1 text-sm font-medium"
                    >
                      {t(project.accessCtaKey)}
                      <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}
