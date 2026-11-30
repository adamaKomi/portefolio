"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { en } from "@/shared/i18n/messages/en";
import { fr } from "@/shared/i18n/messages/fr";
import { detectInitialLocale, type Locale } from "@/shared/i18n/provider";

export default function NotFound() {
  const [locale, setLocale] = React.useState<Locale>("fr");

  React.useEffect(() => {
    const detected = detectInitialLocale();
    setLocale(detected);
    document.documentElement.lang = detected;
  }, []);

  const dict = locale === "en" ? en : fr;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-5 px-5 text-center">
      <p className="text-sm text-muted-foreground">404</p>
      <h1 className="font-display text-4xl tracking-tight md:text-5xl">{dict["notFound.title"]}</h1>
      <p className="max-w-sm text-muted-foreground">{dict["notFound.message"]}</p>
      <Button asChild size="lg" className="mt-3">
        <Link href="/">{dict["notFound.backHome"]}</Link>
      </Button>
    </main>
  );
}
