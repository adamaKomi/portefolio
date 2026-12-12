import type { Metadata, Viewport } from "next";
import { Fraunces, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/shared/lib/theme-provider";
import { LanguageProvider, messages } from "@/shared/i18n";
import { env } from "@/config/env";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT", "WONK"],
  display: "swap",
});

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const siteUrl = env.websiteUrl;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Adama Komi — Ingénieur logiciel",
    template: "%s — Adama Komi",
  },
  description:
    "Ingénieur logiciel basé à Mohammedia. Je conçois et développe des applications web, mobiles et backend.",
  keywords: [
    "Adama Komi",
    "Software Engineer",
    "Full-Stack Developer",
    "Next.js",
    "Spring Boot",
    "NestJS",
    "FastAPI",
    "React Native",
    "TypeScript",
    "PostgreSQL",
    "Redis",
    "Clean Architecture",
    "DDD",
    "Turborepo",
    "Temps réel",
    "WebSockets",
  ],
  authors: [{ name: "Adama Komi" }],
  creator: "Adama Komi",
  icons: {
    icon: [{ url: "/icon.svg?v=ak", type: "image/svg+xml" }],
    shortcut: "/icon.svg?v=ak",
    apple: "/icon.svg?v=ak",
  },
  openGraph: {
    title: "Adama Komi — Ingénieur logiciel",
    description:
      "Ingénieur logiciel basé à Mohammedia. Applications web, mobiles et backend.",
    url: siteUrl,
    siteName: "Adama Komi",
    locale: "fr_FR",
    alternateLocale: ["en_US"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Adama Komi — Ingénieur logiciel",
    description:
      "Ingénieur logiciel basé à Mohammedia. Applications web, mobiles et backend.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#141d31" },
    { media: "(prefers-color-scheme: light)", color: "#f4efe5" },
  ],
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Adama Komi",
  jobTitle: "Ingénieur logiciel — Full-stack & mobile",
  url: siteUrl,
  knowsAbout: [
    "Software Architecture",
    "Clean Architecture",
    "Domain-Driven Design",
    "Next.js",
    "Spring Boot",
    "NestJS",
    "FastAPI",
    "React Native",
    "TypeScript",
    "PostgreSQL",
    "Redis",
    "WebSockets",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Faculté des Sciences et Techniques de Mohammédia (FSTM)",
    parentOrganization: "Université Hassan II de Casablanca",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${fraunces.variable} ${plexSans.variable} ${plexMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <LanguageProvider messages={messages}>
            {children}
            <Toaster />
            <SonnerToaster position="bottom-right" />
          </LanguageProvider>
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
