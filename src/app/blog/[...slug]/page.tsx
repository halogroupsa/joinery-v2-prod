import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogArchivePage, blogArchiveMetadata } from "@/components/blog-archive-page";
import { RichText } from "@/components/rich-text";
import { archivePages, archivePageFromPath } from "@/lib/archive-pagination";
import { blogPosts } from "@/data/blog-posts";
import { socialMeta, pageTitle } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { srcsetFor, imageMeta } from "@/lib/images";

export const dynamicParams = false;
const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" });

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
    title: pageTitle(post.metaTitle),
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
  const { folder, base, alt } = post.image;
  const { srcset, fallback } = srcsetFor(folder, base);
  const dimensions = imageMeta(folder, base);
  const sections = post.sections.map((section, index) => ({
    ...section,
    id: `section-${index + 1}`,
  }));
  const publisher = {
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    logo: { "@type": "ImageObject", url: `${SITE.url}/joinery-logo.webp` },
  };
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      datePublished: post.publishedAt,
      dateModified: post.publishedAt,
      inLanguage: "en-AE",
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      image: {
        "@type": "ImageObject",
        url: `${SITE.url}${fallback}`,
        ...(dimensions ? { width: dimensions.width, height: dimensions.height } : {}),
      },
      author: { "@type": "Person", name: post.author },
      publisher,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
        { "@type": "ListItem", position: 2, name: "Joinery guides", item: `${SITE.url}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <article aria-labelledby="article-title" className="bg-paper">
        <header className="bg-carbon pt-[var(--header-h)] text-paper">
          <div className="container-page pb-9 pt-6 sm:pb-12 sm:pt-8 lg:pb-14">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-paper/70">
              <Link href="/" className="hover:text-paper">Home</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <Link href="/blog" className="hover:text-paper">Joinery guides</Link>
            </nav>

            <div className="mt-7 grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-12 xl:gap-16">
              <div>
                <h1 id="article-title" className="text-fluid-display leading-[1.08] text-paper">
                  {post.title}
                </h1>
                <p className="mt-5 max-w-[54ch] text-lg leading-relaxed text-paper/80">{post.description}</p>
                <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-paper/75">
                  <span className="font-semibold text-paper">By {post.author}</span>
                  <span aria-hidden="true" className="text-accent-soft">·</span>
                  <time dateTime={post.publishedAt}>{dateFormat.format(new Date(post.publishedAt))}</time>
                </p>
              </div>
              <div className="aspect-[4/3] overflow-hidden bg-carbon-deep sm:aspect-[3/2]">
                {/* eslint-disable-next-line @next/next/no-img-element -- The static export serves pre-sized WebP variants. */}
                <img
                  src={fallback}
                  srcSet={srcset}
                  sizes="(min-width: 1440px) 670px, (min-width: 1024px) 47vw, 92vw"
                  width={dimensions?.width}
                  height={dimensions?.height}
                  alt={alt}
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </header>

        <div className="container-page py-10 sm:py-14 lg:py-16">
          <div className="mx-auto grid max-w-[76rem] items-start gap-9 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-14 xl:grid-cols-[minmax(0,1fr)_19rem] xl:gap-20">
            <nav
              aria-label="On this page"
              className="border border-rule border-t-2 border-t-accent bg-paper-warm px-5 py-5 sm:px-6 lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:col-start-2 lg:row-start-1"
            >
              <p className="text-sm font-bold text-ink">On this page</p>
              <ul className="mt-2 divide-y divide-rule">
                {sections.map(({ heading, id }) => (
                  <li key={id}>
                    <a href={`#${id}`} className="flex items-start justify-between gap-3 py-2.5 text-sm font-medium text-ink-soft hover:text-accent-deep">
                      {heading}
                      <ArrowRight size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-accent-deep" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="max-w-[46rem] lg:col-start-1 lg:row-start-1">
              <div className="space-y-8 sm:space-y-10">
                {sections.map((section) => (
                  <section key={section.id} className="space-y-4 border-b border-rule pb-8 sm:pb-10">
                    <h2 id={section.id} tabIndex={-1} className="scroll-mt-6 text-fluid-2xl leading-tight">{section.heading}</h2>
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="text-md leading-[1.75] text-ink-soft"><RichText text={paragraph} /></p>
                    ))}
                    {"table" in section && (
                      <table className="w-full table-fixed border border-rule text-left text-sm leading-relaxed">
                        <caption className="sr-only">{section.table.caption}</caption>
                        <thead className="bg-paper-warm">
                          <tr>
                            <th scope="col" className="w-[36%] p-3 sm:p-4">{section.table.columns[0]}</th>
                            <th scope="col" className="p-3 sm:p-4">{section.table.columns[1]}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-rule">
                          {section.table.rows.map(([item, detail]) => (
                            <tr key={item}>
                              <th scope="row" className="break-words p-3 align-top font-semibold sm:p-4">{item}</th>
                              <td className="break-words p-3 align-top text-ink-soft sm:p-4">{detail}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </section>
                ))}
              </div>

              <section aria-labelledby="related-resources" className="mt-9 sm:mt-10">
                <h2 id="related-resources" className="text-fluid-xl">Related resources</h2>
                <ul className="mt-3 divide-y divide-rule">
                  {post.relatedLinks.map(({ href, label }) => {
                    const linkClass = "flex items-center justify-between gap-3 py-3 text-sm font-semibold text-ink underline decoration-rule-strong underline-offset-4 hover:text-accent-deep";
                    return (
                      <li key={href}>
                        {href.startsWith("/") ? (
                          <Link href={href} className={linkClass}>{label}<ArrowRight size={16} aria-hidden="true" className="shrink-0" /></Link>
                        ) : (
                          <a href={href} className={linkClass}>{label}<ArrowUpRight size={16} aria-hidden="true" className="shrink-0" /></a>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </section>

              <Link href="/blog" className="mt-9 inline-flex min-h-11 items-center gap-2 border border-rule-strong px-4 text-sm font-semibold transition-colors hover:border-accent-deep hover:text-accent-deep">
                <ArrowLeft size={16} aria-hidden="true" />
                Back to all guides
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
