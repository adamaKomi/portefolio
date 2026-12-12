"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Container, SectionHead } from "@/shared/ui";
import { useLanguage } from "@/shared/i18n";
import { formatPostDate, isPostSlug, posts } from "../data/posts";

/** Les articles présentés comme une table des matières, avec points de conduite. */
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
        <ol className="mt-10 md:mt-12">
          {posts.map((post) => (
            <li key={post.slug} className="border-b border-border">
              <Link
                href={`/blog/${post.slug}`}
                className="group -mx-4 block w-[calc(100%+2rem)] px-4 py-8 text-left transition-colors hover:bg-foreground/[0.03] sm:-mx-6 sm:w-[calc(100%+3rem)] sm:px-6 md:py-10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                <span className="flex items-baseline gap-4">
                  <span className="min-w-0 font-display text-statement group-hover:italic">
                    {t(`blog.${post.i18nKey}.title`)}
                  </span>
                  <span
                    aria-hidden
                    className="hidden min-w-8 flex-1 border-b-2 border-dotted border-current opacity-30 transition-all group-hover:border-primary group-hover:opacity-75 sm:block"
                  />
                  <span className="hidden shrink-0 font-mono text-xs text-muted-foreground sm:block">
                    {t("blog.readingTime", { n: post.readingTime })}
                  </span>
                </span>
                <span className="mt-3 block max-w-2xl text-muted-foreground text-pretty">
                  <time dateTime={post.date} className="font-mono text-xs text-primary">
                    {formatPostDate(post.date, locale)}
                  </time>
                  <span className="mx-2 sm:hidden">·</span>
                  <span className="font-mono text-xs sm:hidden">
                    {t("blog.readingTime", { n: post.readingTime })}
                  </span>
                  <span className="mt-2 block leading-relaxed">{t(`blog.${post.i18nKey}.excerpt`)}</span>
                </span>
                <span className="mt-4 inline-flex items-center gap-1.5 label-caps text-primary">
                  <span className="underline decoration-primary/45 underline-offset-4 transition-all group-hover:decoration-primary group-hover:decoration-2">
                    {t("blog.read")}
                  </span>
                  <ArrowRight
                    className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
