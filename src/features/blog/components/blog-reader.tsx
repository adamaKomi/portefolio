"use client";

import { ArrowRight, X } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { useLanguage } from "@/shared/i18n";
import { formatPostDate, getNextPost, getPost } from "../data/posts";
import { ContentRenderer } from "./content-renderer";

interface BlogReaderProps {
  slug: string | null;
  onClose: () => void;
  onNavigate: (slug: string) => void;
}

export function BlogReader({ slug, onClose, onNavigate }: BlogReaderProps) {
  const { t, locale } = useLanguage();
  const post = slug ? getPost(slug) : undefined;
  const next = post ? getNextPost(post.slug) : null;

  return (
    <Dialog open={Boolean(post)} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent
        showCloseButton={false}
        className="flex max-h-[92svh] flex-col gap-0 overflow-hidden p-0 sm:max-w-3xl"
      >
        {post && (
          <>
            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-border px-5 py-3.5 sm:px-10">
              <p className="text-xs text-muted-foreground sm:text-sm">
                <time dateTime={post.date}>{formatPostDate(post.date, locale)}</time>
                {" · "}
                {t("blog.readingTime", { n: post.readingTime })}
              </p>
              <DialogClose
                aria-label={t("common.close")}
                className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-xs opacity-75 transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <X className="size-4" />
              </DialogClose>
            </div>

            <article className="min-w-0 flex-1 overflow-y-auto p-6 sm:p-10">
              <DialogTitle className="font-display text-2xl leading-tight font-normal tracking-tight text-balance sm:text-3xl md:text-4xl">
                {t(`blog.${post.i18nKey}.title`)}
              </DialogTitle>
              <DialogDescription className="mt-4 text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
                {t(`blog.${post.i18nKey}.excerpt`)}
              </DialogDescription>

              <div className="mt-8 sm:mt-10">
                <ContentRenderer blocks={post.content[locale]} />
              </div>

              {next && (
                <div className="mt-12 border-t border-border pt-6">
                  <button
                    type="button"
                    onClick={() => onNavigate(next.slug)}
                    className="group inline-flex cursor-pointer items-center gap-1.5 text-left text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {t("blog.next", { title: t(`blog.${next.i18nKey}.title`) })}
                    <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              )}
            </article>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
