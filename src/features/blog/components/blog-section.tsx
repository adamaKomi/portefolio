"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Container, SectionHead } from "@/shared/ui";
import { useLanguage } from "@/shared/i18n";
import { formatPostDate, isPostSlug, posts } from "../data/posts";

/** Sommaire éditorial 2 colonnes aligné sur l'axe de 13rem. */
export function Blog() {
  const { t, locale } = useLanguage();
  const router = useRouter();

  // Rétrocompatibilité : redirige les anciens liens `#/blog/<slug>` vers `/blog/<slug>`.
  React.useEffect(() => {
    const match = window.location.hash.match(/^#\/blog\/([\w-]+)$/);
    if (match && isPostSlug(match[1])) {
      router.replace(`/blog/${match[1]}`);
    }
  }, [router]);

  return (
    <section id="blog" data-section-id="blog">
      <Container className="py-section">
        <SectionHead label={t("blog.title")} />
        <ol className="group/list mt-10 md:mt-14">
          {posts.map((post) => (
            <li
              key={post.slug}
              className="border-t border-border transition-opacity duration-200 last:border-b md:group-hover/list:opacity-50 md:hover:!opacity-100"
            >
              <Link
                href={`/blog/${post.slug}`}
                className="group grid gap-x-8 gap-y-2 py-7 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring md:grid-cols-[13rem_minmax(0,1fr)_auto] md:items-baseline md:py-9"
              >
                <span className="flex flex-wrap items-baseline gap-x-2 font-mono text-xs md:flex-col md:gap-y-1">
                  <time dateTime={post.date} className="text-primary">
                    {formatPostDate(post.date, locale)}
                  </time>
                  <span aria-hidden="true" className="text-muted-foreground/50 md:hidden">
                    ·
                  </span>
                  <span className="text-muted-foreground">
                    {t("blog.readingTime", { n: post.readingTime })}
                  </span>
                </span>

                <span className="min-w-0">
                  <span className="flex items-start justify-between gap-4">
                    <span className="font-display text-statement font-medium tracking-[-0.02em] transition-colors group-hover:text-primary">
                      {t(`blog.${post.i18nKey}.title`)}
                    </span>
                    <ArrowUpRight
                      className="mt-1 size-5 shrink-0 text-primary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 md:hidden"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="mt-2.5 block max-w-2xl leading-relaxed text-muted-foreground text-pretty">
                    {t(`blog.${post.i18nKey}.excerpt`)}
                  </span>
                </span>

                <ArrowUpRight
                  className="hidden size-5 shrink-0 text-muted-foreground transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary md:block"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
