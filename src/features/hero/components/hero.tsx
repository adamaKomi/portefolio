"use client";

import Image from "next/image";
import portraitCutout from "../../../../public/portrait-cutout.webp";
import { fiverrUrl, resumeUrls } from "@/shared/constants/profile";
import { Container } from "@/shared/ui";
import { useLanguage } from "@/shared/i18n";

/**
 * Couverture, composée comme celle d'un magazine : le nom en titre,
 * le portrait détouré au premier plan entre les deux mots, et les
 * « lignes de couverture » de part et d'autre de la silhouette.
 *
 * En grand écran, une grille [texte | portrait | texte] : le portrait
 * remonte dans le titre par une marge négative, et les colonnes de texte
 * ne prennent que la place restante, sans jamais passer dessous.
 */
export function Hero() {
  const { t, locale } = useLanguage();

  return (
    <section id="hero" data-section-id="hero" className="pt-14">
      <Container>
        <div className="lg:border-b-2 lg:border-foreground">
          <h1 className="relative mt-4 flex flex-col font-display text-[18vw] leading-[0.88] font-normal tracking-[-0.045em] sm:text-[16vw] lg:mt-8 lg:flex-row lg:justify-between lg:text-[length:min(14vw,11.5rem)] lg:leading-[0.82]">
            <span>Adama</span>
            <span className="lg:pr-[0.045em]">Komi</span>
          </h1>

          <div className="grid md:grid-cols-2 md:gap-x-10 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-end">
            <div className="relative z-10 border-b-2 border-foreground md:col-span-2 lg:order-2 lg:col-span-1 lg:-mt-[calc(min(14vw,11.5rem)*0.6)] lg:border-b-0">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-[-25%] top-[8%] bottom-0 -z-10 hidden bg-[radial-gradient(ellipse_55%_58%_at_50%_58%,oklch(0.94_0.016_85_/_0.09),transparent_72%)] dark:block"
              />
              <Image
                src={portraitCutout}
                alt={t("hero.portraitAlt")}
                priority
                sizes="(min-width: 1024px) 30vw, 56vw"
                className="mt-3 ml-auto block h-[clamp(13.5rem,31svh,18rem)] w-auto sm:h-[clamp(16rem,36svh,22rem)] lg:m-0 lg:h-[clamp(26rem,calc(100svh-13rem),46rem)] lg:w-auto lg:max-w-none dark:brightness-[1.05] dark:contrast-[1.03]"
              />
            </div>

            <div className="max-w-[22rem] pt-5 md:pt-8 lg:order-1 lg:pt-0 lg:pb-14">
              <p className="label-caps text-primary">{t("hero.role")}</p>
              <p className="mt-2.5 font-display text-deck italic md:mt-4">{t("hero.lead")}</p>
            </div>

            <div className="max-w-[22rem] pt-5 pb-12 md:justify-self-end md:pt-8 md:pb-14 md:text-right lg:order-3 lg:pt-0 lg:pb-14">
              <p className="label-caps">{t("common.location")}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:mt-4">{t("hero.availability")}</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium md:mt-7 md:justify-end">
                <a
                  href="#projects"
                  className="inline-flex h-10 items-center justify-center rounded-none bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  {t("hero.ctaProjects")}
                </a>
                <a href={resumeUrls[locale]} target="_blank" rel="noopener noreferrer" className="link-spot">
                  {t("hero.ctaCv")}
                </a>
                <a href={fiverrUrl} target="_blank" rel="noopener noreferrer" className="link-spot">
                  {t("hero.ctaFiverr")}
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
