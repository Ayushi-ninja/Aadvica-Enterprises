import type { MetadataRoute } from "next";
import { SERVICE_CATEGORIES } from "@/data/services";
import { BLOG_POSTS } from "@/data/blogs";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/services`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/projects`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = SERVICE_CATEGORIES.map((cat) => ({
    url: `${baseUrl}/services/${cat.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const serviceRoutes: MetadataRoute.Sitemap = SERVICE_CATEGORIES.flatMap((cat) =>
    cat.items.map((item) => ({
      url: `${baseUrl}/services/${cat.slug}/${item.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }))
  );

  // Only include non-placeholder blog posts in the sitemap
  const publishedBlogs = BLOG_POSTS.filter((post) => !post.isPlaceholder);
  const blogIndexRoute: MetadataRoute.Sitemap =
    publishedBlogs.length > 0
      ? [{ url: `${baseUrl}/blogs`, lastModified: now, changeFrequency: "weekly", priority: 0.7 }]
      : [];

  const blogRoutes: MetadataRoute.Sitemap = publishedBlogs.map((post) => ({
    url: `${baseUrl}/blogs/${post.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...serviceRoutes,
    ...blogIndexRoute,
    ...blogRoutes,
  ];
}
