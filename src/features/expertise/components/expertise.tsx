"use client";

import Link from "next/link";
import { Container, SectionHead } from "@/shared/ui";
import { useT, type TranslationKey } from "@/shared/i18n";

interface ProofLink {
  label: string;
  href: string;
  internalRoute?: boolean;
}

interface SkillRow {
  labelKey: TranslationKey;
  items: string;
  proofs: ProofLink[];
}

const skills: SkillRow[] = [
  {
    labelKey: "skills.backend",
    items: "Node.js (NestJS, Express), Python (FastAPI), Java (Spring Boot)",
    proofs: [
      { label: "Editalis", href: "#editalis" },
      { label: "Parkour", href: "#parkour" },
      { label: "QueueClock", href: "#queueclock" },
    ],
  },
  {
    labelKey: "skills.frontend",
    items: "React, Next.js, TypeScript, Tailwind CSS",
    proofs: [
      { label: "Editalis", href: "#editalis" },
      { label: "QueueClock", href: "#queueclock" },
    ],
  },
  {
    labelKey: "skills.mobile",
    items: "React Native, Expo",
    proofs: [
      { label: "Parkour", href: "#parkour" },
      { label: "QueueClock", href: "#queueclock" },
    ],
  },
  {
    labelKey: "skills.data",
    items: "PostgreSQL (Prisma, TypeORM), Redis, Qdrant",
    proofs: [
      { label: "Editalis", href: "#editalis" },
      { label: "Parkour", href: "#parkour" },
      { label: "QueueClock", href: "#queueclock" },
    ],
  },
  {
    labelKey: "skills.async",
    items: "Socket.io, BullMQ, Celery",
    proofs: [
      { label: "Editalis", href: "#editalis" },
      { label: "Parkour", href: "#parkour" },
      { label: "QueueClock", href: "#queueclock" },
      { label: "WebSockets & Redis", href: "/blog/websockets-redis-temps-reel", internalRoute: true },
    ],
  },
  {
    labelKey: "skills.architecture",
    items: "Clean Architecture, DDD, Monorepo (Turborepo)",
    proofs: [
      { label: "QueueClock", href: "#queueclock" },
      { label: "Clean Architecture", href: "/blog/clean-architecture-nodejs", internalRoute: true },
      { label: "DDD", href: "/blog/ddd-modeliser-le-metier", internalRoute: true },
    ],
  },
  {
    labelKey: "skills.devops",
    items: "Docker, GitHub Actions, Jest, Pytest",
    proofs: [
      { label: "Editalis", href: "#editalis" },
      { label: "QueueClock", href: "#queueclock" },
    ],
  },
];

export function Expertise() {
  const t = useT();

  return (
    <section id="skills" data-section-id="skills">
      <Container className="py-section">
        <SectionHead label={t("skills.title")} />
        <dl className="group/list mt-10 md:mt-14">
          {skills.map((row) => (
            <div
              key={row.labelKey}
              className="grid gap-x-8 gap-y-2 border-t border-border py-6 transition-opacity duration-200 last:border-b md:grid-cols-[13rem_minmax(0,1fr)_minmax(0,17rem)] md:items-baseline md:py-7 md:group-hover/list:opacity-50 md:hover:!opacity-100"
            >
              <dt className="label-caps text-primary">{t(row.labelKey)}</dt>
              <dd className="font-display text-xl leading-snug sm:text-2xl">{row.items}</dd>
              <dd className="mt-1 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-muted-foreground md:mt-0 md:justify-end md:text-right">
                {row.proofs.map((proof) =>
                  proof.internalRoute ? (
                    <Link
                      key={proof.href}
                      href={proof.href}
                      className="link-spot transition-colors hover:text-foreground"
                    >
                      {proof.label}
                    </Link>
                  ) : (
                    <a
                      key={proof.href}
                      href={proof.href}
                      className="link-spot transition-colors hover:text-foreground"
                    >
                      {proof.label}
                    </a>
                  )
                )}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
