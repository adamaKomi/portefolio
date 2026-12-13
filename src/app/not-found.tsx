"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useT } from "@/shared/i18n";

export default function NotFound() {
  const t = useT();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-5 px-5 text-center">
      <p className="font-mono text-xs tracking-[0.08em] text-primary">404</p>
      <h1 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
        {t("notFound.title")}
      </h1>
      <p className="max-w-sm text-muted-foreground text-pretty">{t("notFound.message")}</p>
      <Button asChild size="lg" className="mt-3 rounded-none px-8">
        <Link href="/">{t("notFound.backHome")}</Link>
      </Button>
    </main>
  );
}
