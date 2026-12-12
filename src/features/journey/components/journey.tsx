"use client";

import { Container, SectionHead } from "@/shared/ui";
import { useT, type TranslationKey } from "@/shared/i18n";

interface Entry {
  dateKey: TranslationKey;
  titleKey: TranslationKey;
  placeKey: TranslationKey;
  descKey?: TranslationKey;
}

const experience: Entry[] = [
  {
    dateKey: "journey.exp1.date",
    titleKey: "journey.exp1.role",
    placeKey: "journey.exp1.org",
    descKey: "journey.exp1.desc",
  },
  {
    dateKey: "journey.exp2.date",
    titleKey: "journey.exp2.role",
    placeKey: "journey.exp2.org",
    descKey: "journey.exp2.desc",
  },
];

const education: Entry[] = [
  { dateKey: "journey.edu1.date", titleKey: "journey.edu1.degree", placeKey: "journey.edu1.school" },
  { dateKey: "journey.edu2.date", titleKey: "journey.edu2.degree", placeKey: "journey.edu2.school" },
  { dateKey: "journey.edu3.date", titleKey: "journey.edu3.degree", placeKey: "journey.edu3.school" },
];

/** Registre chronologique sur filets 1px, aligné sur l'axe éditorial de 13rem. */
export function Journey() {
  const t = useT();

  return (
    <section id="journey" data-section-id="journey">
      <Container className="py-section">
        <SectionHead label={t("journey.title")} />
        <div className="mt-12 space-y-16 md:mt-16 md:space-y-20">
          <Group heading={t("journey.experience")} entries={experience} />
          <Group heading={t("journey.education")} entries={education} />
        </div>
      </Container>
    </section>
  );
}

function Group({ heading, entries }: { heading: string; entries: Entry[] }) {
  const t = useT();

  return (
    <div>
      <h3 className="font-display text-2xl italic sm:text-3xl">{heading}</h3>
      <ol className="group/list mt-6">
        {entries.map((entry) => (
          <li
            key={entry.titleKey}
            className="grid gap-x-8 gap-y-2 border-t border-border py-7 transition-opacity duration-200 last:border-b md:grid-cols-[13rem_minmax(0,1fr)] md:items-baseline md:group-hover/list:opacity-50 md:hover:!opacity-100"
          >
            <p className="font-mono text-xs text-primary">{t(entry.dateKey)}</p>
            <div className="min-w-0">
              <p className="font-display text-xl leading-snug sm:text-2xl">{t(entry.titleKey)}</p>
              <p className="mt-1.5 label-caps leading-relaxed opacity-70">{t(entry.placeKey)}</p>
              {entry.descKey && (
                <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground text-pretty">
                  {t(entry.descKey)}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
