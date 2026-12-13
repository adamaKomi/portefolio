"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container, SkipLink } from "@/shared/ui";
import { useLanguage } from "@/shared/i18n";
import { profile } from "@/shared/constants/profile";
import { LanguageToggle } from "@/features/navbar/components/language-toggle";
import { ThemeToggle } from "@/features/navbar/components/theme-toggle";
import { Footer } from "@/features/footer";
import { formatPostDate, getNextPost, type BlogPost } from "../data/posts";
import { ContentRenderer } from "./content-renderer";

interface BlogPostViewProps {
  post: BlogPost;
  email: string;
}

/** Page de lecture complète d'un article, dans la continuité éditoriale du portfolio. */
export function BlogPostView({ post, email }: BlogPostViewProps) {
  const { t, locale } = useLanguage();
  const next = getNextPost(post.slug);

  const title = t(`blog.${post.i18nKey}.title`);
  const excerpt = t(`blog.${post.i18nKey}.excerpt`);

  React.useEffect(() => {
    document.title = `${title} — ${profile.name}`;
  }, [title]);

  return (
    <div id="hero" className="min-h-screen">
      <SkipLink />
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-xs">
        <Container className="flex h-14 items-center justify-between gap-4">
          <Link
            href="/#blog"
            className="group inline-flex items-center gap-2 label-caps opacity-80 transition-opacity hover:opacity-100"
          >
            <ArrowLeft
              className="size-3.5 shrink-0 text-primary transition-transform group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span>{t("blog.backToArticles")}</span>
          </Link>

          <div className="flex items-center gap-0.5">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </Container>
      </header>

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <Container className="py-14 sm:py-20">
          <article className="mx-auto max-w-3xl min-w-0">
            <p className="font-mono text-xs text-primary">
              <time dateTime={post.date}>{formatPostDate(post.date, locale)}</time>
              <span className="mx-2 text-muted-foreground">·</span>
              <span className="text-muted-foreground">
                {t("blog.readingTime", { n: post.readingTime })}
              </span>
            </p>

            <h1 className="mt-4 font-display text-[clamp(2rem,1.4rem+2.5vw,3.25rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-balance">
              {title}
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-muted-foreground text-pretty sm:text-xl">
              {excerpt}
            </p>

            <div className="mt-10 border-t border-border pt-10">
              <ContentRenderer blocks={post.content[locale]} />
            </div>

            {next && (
              <nav
                aria-label={t("blog.title")}
                className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t-2 border-foreground pt-8"
              >
                <Link
                  href="/#blog"
                  className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
                  {t("blog.backToArticles")}
                </Link>

                <Link
                  href={`/blog/${next.slug}`}
                  className="group inline-flex items-center gap-2 text-right text-sm font-medium text-foreground transition-colors hover:text-primary"
                >
                  <span className="link-spot">
                    {t("blog.next", { title: t(`blog.${next.i18nKey}.title`) })}
                  </span>
                  <ArrowRight
                    className="size-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </nav>
            )}
          </article>
        </Container>
      </main>

      <Footer email={email} />
    </div>
  );
}
