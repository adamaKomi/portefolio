"use client";

import type { Locale } from "@/shared/i18n";

interface ProjectArchitectureProps {
  slug: string;
  locale: Locale;
}

const ALT_TEXT: Record<string, Record<Locale, string>> = {
  regodrill: {
    fr: "Diagramme d'architecture D2 de Regodrill et Rego Syntax Support : l'extension VS Code TypeScript appelle le binaire Go regodrill vérifié par SHA-256 pour le mutation testing sur l'AST Rego (10 opérateurs, sélection par couverture, workers parallèles) et la validation des ConstraintTemplate Gatekeeper, produisant des rapports JSON v1 et SARIF 2.1.0.",
    en: "D2 architecture diagram of Regodrill and Rego Syntax Support: the TypeScript VS Code extension runs the SHA-256 verified Go regodrill binary for Rego AST mutation testing (10 operators, coverage-based test selection, parallel workers) and Gatekeeper ConstraintTemplate checking, outputting JSON v1 and SARIF 2.1.0 reports.",
  },
  editalis: {
    fr: "Diagramme d'architecture D2 d'Editalis : React 19 vers FastAPI dans Docker Compose, connecté à PostgreSQL 16 (Alembic), au pipeline asynchrone Redis/Celery avec worker .docx/Pillow et à Qdrant/PubMedBERT.",
    en: "D2 architecture diagram of Editalis: React 19 to FastAPI inside Docker Compose, connected to PostgreSQL 16 (Alembic), Redis/Celery async pipeline with .docx/Pillow worker, and Qdrant/PubMedBERT.",
  },
  queueclock: {
    fr: "Diagramme d'architecture D2 de QueueClock : monorepo Turborepo réunissant l'app Expo et 3 portails React vers NestJS/Prisma, connecté à PostgreSQL (verrous SQL), l'adaptateur Redis Socket.io et BullMQ.",
    en: "D2 architecture diagram of QueueClock: Turborepo monorepo uniting the Expo app and 3 React portals to NestJS/Prisma, backed by PostgreSQL (SQL locks), Socket.io Redis adapter, and BullMQ.",
  },
};

/**
 * Diagrammes d'architecture compilés avec D2 (moteur ELK, style fait main).
 * - Variantes horizontales pour tablette/desktop (md:)
 * - Variantes verticales (direction: down) dédiées aux petits écrans (< md)
 * - Fond transparent on-dark adapté à la surface sombre Projets en clair comme en sombre.
 */
export function ProjectArchitecture({ slug, locale }: ProjectArchitectureProps) {
  const alts = ALT_TEXT[slug];
  if (!alts) return null;

  const alt = alts[locale];
  const desktopSrc = `/diagrams/${slug}-${locale}-on-dark.svg?v=sketch`;
  const mobileSrc = `/diagrams/${slug}-${locale}-on-dark-mobile.svg?v=sketch2`;

  return (
    <div className="mt-5 min-w-0 border-t border-[var(--projects-border)] pt-6 sm:pt-8">
      {/* Mobile (< md) : variante verticale 100 % lisible sans rognage ni scroll horizontal */}
      <div className="mx-auto max-w-[440px] md:hidden">
        <img src={mobileSrc} alt={alt} loading="lazy" className="block h-auto w-full" />
      </div>

      {/* Tablette & desktop (md:) : variante horizontale plein cadre */}
      <div className="hidden md:block">
        <img src={desktopSrc} alt={alt} loading="lazy" className="block h-auto w-full" />
      </div>
    </div>
  );
}
