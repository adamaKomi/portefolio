import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { env } from "@/config/env";
import { getPost, posts } from "@/features/blog/data/posts";
import { BlogPostView } from "@/features/blog/components/blog-post-view";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  const url = `${env.websiteUrl}/blog/${post.slug}`;

  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.tags,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url,
      type: "article",
      publishedTime: post.date,
      authors: ["Adama Komi"],
      tags: post.tags,
      locale: "fr_FR",
      alternateLocale: ["en_US"],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const email = env.contactEmailTo ?? "";
  const url = `${env.websiteUrl}/blog/${post.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    url,
    author: {
      "@type": "Person",
      name: "Adama Komi",
      url: env.websiteUrl,
    },
    keywords: post.tags.join(", "),
  };

  return (
    <>
      <BlogPostView post={post} email={email} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
