import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { blogPosts } from "@/data/blog-posts";
import { archivePages, archivePath } from "@/lib/archive-pagination";
import { JOINERY_PAGES } from "@/data/joinery-pages";
import { collectionPath, IN_HOUSE_PATH, PROJECT_COLLECTIONS, PROJECTS, projectPath, type CollectionSlug } from "@/data/projects";
import { MAINTENANCE_HREF } from "@/data/maintenance";
import { LEGAL_EFFECTIVE_DATE } from "@/data/legal";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  // These dates record content revisions, not every rebuild: bump reviewedOn when
  // the site-wide copy, figures or schema change (last: 20 Dec 2026 SEO round).
  // Guides keep their own publish dates.
  const reviewedOn = "2026-12-20";
  return [
    { url: SITE.url, lastModified: reviewedOn, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE.url}${archivePath()}` },
    ...archivePages(blogPosts.length).map((page) => ({ url: `${SITE.url}${archivePath(page)}` })),
    ...blogPosts.map(({ slug, publishedAt }) => ({ url: `${SITE.url}/blog/${slug}`, lastModified: publishedAt })),
    { url: `${SITE.url}/portfolio`, changeFrequency: "weekly", priority: 0.8 },
    ...[
      IN_HOUSE_PATH,
      ...(Object.keys(PROJECT_COLLECTIONS) as CollectionSlug[]).map(collectionPath),
      ...PROJECTS.map(projectPath),
    ].map((path) => ({ url: `${SITE.url}${path}`, lastModified: reviewedOn })),
    { url: `${SITE.url}/about`, lastModified: reviewedOn, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE.url}/contact`, lastModified: reviewedOn, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE.url}/services`, lastModified: reviewedOn, changeFrequency: "monthly", priority: 0.9 },
    {
      url: `${SITE.url}${MAINTENANCE_HREF}`,
      lastModified: reviewedOn,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    { url: `${SITE.url}/privacy-policy`, lastModified: LEGAL_EFFECTIVE_DATE, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE.url}/terms-and-conditions`, lastModified: LEGAL_EFFECTIVE_DATE, changeFrequency: "yearly", priority: 0.2 },
    ...JOINERY_PAGES.map((page) => ({
      url: `${SITE.url}/services/${page.slug}`,
      lastModified: reviewedOn,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
  ];
}
