import type { TranslationKey } from "@/shared/i18n";

/**
 * Projets du portfolio, repris du CV.
 * Les textes sont des clés i18n (src/shared/i18n/messages/).
 */

export interface ProjectWorkItem {
  titleKey: TranslationKey;
  textKey: TranslationKey;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectPreview {
  src: string;
  width: number;
  height: number;
  href: string;
  labelKey: TranslationKey;
  altKey: TranslationKey;
}

export interface Project {
  slug: string;
  name: string;
  period: string;
  contextKey: TranslationKey;
  summaryKey: TranslationKey;
  accessKey: TranslationKey;
  accessCtaKey?: TranslationKey;
  links?: ProjectLink[];
  previews?: ProjectPreview[];
  tech: string[];
  work: ProjectWorkItem[];
}

export const projects: Project[] = [
  {
    slug: "regodrill",
    name: "Regodrill & Rego Syntax Support",
    period: "2026",
    contextKey: "projects.regodrill.context",
    summaryKey: "projects.regodrill.summary",
    accessKey: "projects.regodrill.access",
    links: [
      { label: "GitHub · regodrill", href: "https://github.com/adamaKomi/regodrill" },
      { label: "GitHub · extension", href: "https://github.com/adamaKomi/rego-syntax-support" },
      {
        label: "VS Code Marketplace",
        href: "https://marketplace.visualstudio.com/items?itemName=AdamaKomi.rego-syntax-support",
      },
      {
        label: "Open VSX",
        href: "https://open-vsx.org/extension/AdamaKomi/rego-syntax-support",
      },
    ],
    previews: [
      {
        src: "/projects/regodrill-marketplace.webp",
        width: 1024,
        height: 640,
        href: "https://marketplace.visualstudio.com/items?itemName=AdamaKomi.rego-syntax-support",
        labelKey: "projects.regodrill.preview.marketplace.label",
        altKey: "projects.regodrill.preview.marketplace.alt",
      },
      {
        src: "/projects/regodrill-openvsx.webp",
        width: 1024,
        height: 640,
        href: "https://open-vsx.org/extension/AdamaKomi/rego-syntax-support",
        labelKey: "projects.regodrill.preview.openvsx.label",
        altKey: "projects.regodrill.preview.openvsx.alt",
      },
    ],
    tech: ["Go", "Open Policy Agent (Rego)", "TypeScript", "VS Code API", "SARIF", "GoReleaser"],
    work: [
      { titleKey: "projects.regodrill.work.0.title", textKey: "projects.regodrill.work.0.text" },
      { titleKey: "projects.regodrill.work.1.title", textKey: "projects.regodrill.work.1.text" },
      { titleKey: "projects.regodrill.work.2.title", textKey: "projects.regodrill.work.2.text" },
      { titleKey: "projects.regodrill.work.3.title", textKey: "projects.regodrill.work.3.text" },
    ],
  },
  {
    slug: "editalis",
    name: "Editalis",
    period: "2026",
    contextKey: "projects.editalis.context",
    summaryKey: "projects.editalis.summary",
    accessKey: "projects.editalis.access",
    accessCtaKey: "projects.editalis.accessCta",
    tech: ["FastAPI", "PostgreSQL", "Celery", "Redis", "Qdrant", "React", "TypeScript"],
    work: [
      { titleKey: "projects.editalis.work.0.title", textKey: "projects.editalis.work.0.text" },
      { titleKey: "projects.editalis.work.1.title", textKey: "projects.editalis.work.1.text" },
      { titleKey: "projects.editalis.work.2.title", textKey: "projects.editalis.work.2.text" },
      { titleKey: "projects.editalis.work.3.title", textKey: "projects.editalis.work.3.text" },
    ],
  },
  {
    slug: "queueclock",
    name: "QueueClock",
    period: "2024 – 2025",
    contextKey: "projects.queueclock.context",
    summaryKey: "projects.queueclock.summary",
    accessKey: "projects.queueclock.access",
    accessCtaKey: "projects.queueclock.accessCta",
    tech: ["NestJS", "Prisma", "PostgreSQL", "Socket.io", "BullMQ", "React Native"],
    work: [
      { titleKey: "projects.queueclock.work.0.title", textKey: "projects.queueclock.work.0.text" },
      { titleKey: "projects.queueclock.work.1.title", textKey: "projects.queueclock.work.1.text" },
      { titleKey: "projects.queueclock.work.2.title", textKey: "projects.queueclock.work.2.text" },
      { titleKey: "projects.queueclock.work.3.title", textKey: "projects.queueclock.work.3.text" },
    ],
  },
];

export function isProjectSlug(slug: string): boolean {
  return projects.some((p) => p.slug === slug);
}
