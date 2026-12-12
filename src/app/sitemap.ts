import type { MetadataRoute } from "next";
import { env } from "@/config/env";
import { posts } from "@/features/blog/data/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = env.websiteUrl;
  const lastModified = new Date();

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...posts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
