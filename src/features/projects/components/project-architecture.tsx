"use client";

import type { Locale } from "@/shared/i18n";

interface ProjectArchitectureProps {
  slug: string;
  locale: Locale;
}

const META: Record<
  string,
  {
    caption: Record<Locale, string>;
    alt: Record<Locale, string>;
  }
> = {
  editalis: {
    caption: {
      fr: "Fig. 01 — Architecture Docker Compose : API FastAPI, PostgreSQL, file Celery/Redis et recherche vectorielle Qdrant.",
      en: "Fig. 01 — Docker Compose architecture: FastAPI API, PostgreSQL, Celery/Redis queue, and Qdrant vector search.",
    },
    alt: {
      fr: "Diagramme d'architecture D2 d'Editalis : React 19 vers FastAPI dans Docker Compose, connecté à PostgreSQL 16 (Alembic), au pipeline asynchrone Redis/Celery avec worker .docx/Pillow et à Qdrant/PubMedBERT.",
      en: "D2 architecture diagram of Editalis: React 19 to FastAPI inside Docker Compose, connected to PostgreSQL 16 (Alembic), Redis/Celery async pipeline with .docx/Pillow worker, and Qdrant/PubMedBERT.",
    },
  },
  parkour: {
    caption: {
      fr: "Fig. 02 — Suivi GPS temps réel Socket.io avec validation anti-dérive, modules NestJS 11, PostgreSQL et Firebase Push.",
      en: "Fig. 02 — Real-time Socket.io GPS tracking with anti-drift validation, NestJS 11 modules, PostgreSQL, and Firebase Push.",
    },
    alt: {
      fr: "Diagramme d'architecture D2 de Parkour : React Native Expo vers NestJS 11 (passerelle Socket.io anti-dérive et modules tracking/gamification/auth), PostgreSQL via TypeORM et Firebase Admin SDK.",
      en: "D2 architecture diagram of Parkour: React Native Expo to NestJS 11 (anti-drift Socket.io gateway and tracking/gamification/auth modules), PostgreSQL via TypeORM, and Firebase Admin SDK.",
    },
  },
  queueclock: {
    caption: {
      fr: "Fig. 03 — Monorepo Turborepo (mobile + 3 portails React + SDK) autour de NestJS/Prisma, PostgreSQL, Redis pub/sub et BullMQ.",
      en: "Fig. 03 — Turborepo monorepo (mobile + 3 React portals + SDK) around NestJS/Prisma, PostgreSQL, Redis pub/sub, and BullMQ.",
    },
    alt: {
      fr: "Diagramme d'architecture D2 de QueueClock : monorepo Turborepo réunissant l'app Expo et 3 portails React vers NestJS/Prisma, connecté à PostgreSQL (verrous SQL), l'adaptateur Redis Socket.io et BullMQ.",
      en: "D2 architecture diagram of QueueClock: Turborepo monorepo uniting the Expo app and 3 React portals to NestJS/Prisma, backed by PostgreSQL (SQL locks), Socket.io Redis adapter, and BullMQ.",
    },
  },
};

/**
 * Diagrammes d'architecture compilés avec D2 (moteur ELK, style fait main).
 * - Variantes horizontales pour tablette/desktop (md:)
 * - Variantes verticales (direction: down) dédiées aux petits écrans (< md)
 * - Fond transparent on-dark adapté à la surface sombre Projets en clair comme en sombre.
 */
export function ProjectArchitecture({ slug, locale }: ProjectArchitectureProps) {
  const meta = META[slug];
  if (!meta) return null;

  const alt = meta.alt[locale];
  const caption = meta.caption[locale];
  const desktopSrc = `/diagrams/${slug}-${locale}-on-dark.svg?v=sketch`;
  const mobileSrc = `/diagrams/${slug}-${locale}-on-dark-mobile.svg?v=sketch2`;

  return (
    <figure className="mt-5 min-w-0">
      <div className="border-y border-[var(--projects-border)] py-5 sm:py-7">
        {/* Mobile (< md) : variante verticale 100 % lisible sans rognage ni scroll horizontal */}
        <div className="mx-auto max-w-[440px] md:hidden">
          <img src={mobileSrc} alt={alt} loading="lazy" className="block h-auto w-full" />
        </div>

        {/* Tablette & desktop (md:) : variante horizontale plein cadre */}
        <div className="hidden md:block">
          <img src={desktopSrc} alt={alt} loading="lazy" className="block h-auto w-full" />
        </div>
      </div>
      <figcaption className="mt-3 font-mono text-[11px] leading-relaxed opacity-65">{caption}</figcaption>
    </figure>
  );
}
