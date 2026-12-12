# Adama Komi — Portfolio

Personal portfolio of [Adama Komi](https://adamakomi.com), software engineer (full-stack & mobile).

## Stack

- **Next.js 16** (App Router) & **React 19**
- **TypeScript 5** & **Tailwind CSS 4**
- **Framer Motion** (subtle UI transitions)
- **React Hook Form** + **Zod** (contact form validation) & **Resend** (email delivery)
- **D2** (`--sketch`, ELK layout) for pre-compiled architecture diagrams
- Bilingual **FR / EN** support and **Light / Dark** theming (`next-themes`)

## Structure

```text
src/
├── app/              # App Router pages (/, /blog/[slug], /api/contact, sitemap, OG)
├── components/ui/    # Minimal Radix / form UI primitives
├── config/           # Environment configuration
├── features/         # Feature modules (hero, about, projects, expertise, journey, blog, contact, navbar, footer)
├── lib/              # Utilities
└── shared/           # Shared i18n, hooks, constants, layout primitives
```

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Optional variables for the contact form (`src/app/api/contact/route.ts`) and canonical URLs:

```env
NEXT_PUBLIC_WEBSITE_URL=https://adamakomi.com
RESEND_API_KEY=...
CONTACT_EMAIL_TO=...
CONTACT_EMAIL_FROM=...
```

## Scripts

- `npm run dev` — start local dev server on port 3000
- `npm run build` — production build
- `npm run lint` — run ESLint
