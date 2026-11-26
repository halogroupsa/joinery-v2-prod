import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogArchivePage, blogArchiveMetadata } from "@/components/blog-archive-page";
import { archivePages, archivePageFromPath } from "@/lib/archive-pagination";
import { blogPosts } from "@/data/blog-posts";
import { PageHero } from "@/components/sections/page-hero";
import { socialMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { srcsetFor, imageMeta } from "@/lib/images";

export const dynamicParams = false;
export function generateStaticParams() {
  return [
    ...blogPosts.map(({ slug }) => ({ slug: [slug] })),
    ...archivePages(blogPosts.length).map((page) => ({ slug: ["page", String(page)] })),
  ];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const { slug: segments } = await params;
  const archivePage = archivePageFromPath(`/blog/${segments.join("/")}`, blogPosts.length);
  if (archivePage) return blogArchiveMetadata(archivePage);
  if (segments.length !== 1) notFound();
  const [slug] = segments;
  const post = blogPosts.find((entry) => entry.slug === slug);
  if (!post) notFound();
  const path = `/blog/${post.slug}`;
  const { folder, base, alt } = post.image;
  const { fallback } = srcsetFor(folder, base);
  const dimensions = imageMeta(folder, base);
  const image = { url: fallback, width: dimensions?.width ?? 1200, height: dimensions?.height ?? 800, alt, type: "image/webp" };
  const social = socialMeta({ image, path, title: post.title, description: post.description });
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `${SITE.url}${path}` },
    ...social,
    openGraph: { ...social.openGraph, type: "article", publishedTime: post.publishedAt },
  };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug: segments } = await params;
  const archivePage = archivePageFromPath(`/blog/${segments.join("/")}`, blogPosts.length);
  if (archivePage) return <BlogArchivePage page={archivePage} />;
  if (segments.length !== 1) notFound();
  const [slug] = segments;
  const post = blogPosts.find((entry) => entry.slug === slug);
  if (!post) notFound();
  const url = `${SITE.url}/blog/${post.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    mainEntityOfPage: url,
    image: `${SITE.url}${srcsetFor(post.image.folder, post.image.base).fallback}`,
    author: { "@type": "Organization", name: SITE.name, url: `${SITE.url}/about` },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <PageHero
        title={post.title}
        intro={post.description}
        crumb={post.title}
        parentCrumbs={[{ label: "Blog", href: "/blog" }]}
        image={post.image}
      />
      <article className="section bg-paper">
        <div className="container-wide">
          <div className="max-w-[70ch] space-y-9">
            <p className="text-sm text-ink-soft">Joinery.ae · <time dateTime={post.publishedAt}>{new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(post.publishedAt))}</time></p>
            {post.sections.map(({ heading, paragraphs }) => (
              <section key={heading} className="space-y-4">
                <h2 className="text-fluid-2xl">{heading}</h2>
                {paragraphs.map((paragraph) => <p key={paragraph} className="section-lede text-ink-soft">{paragraph}</p>)}
              </section>
            ))}
            <ul className="space-y-2 section-lede text-ink-soft">
              {post.relatedLinks.map(({ href, label }) => (
                <li key={href}>
                  {href.startsWith("/") ? (
                    <Link href={href} className="underline underline-offset-4">{label}</Link>
                  ) : (
                    <a href={href} className="underline underline-offset-4">{label}</a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </>
  );
}
