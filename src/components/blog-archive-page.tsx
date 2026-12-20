import { ArticleArchive } from "@/components/article-archive";
import { PageHero } from "@/components/sections/page-hero";
import { blogPosts } from "@/data/blog-posts";
import { archivePath } from "@/lib/archive-pagination";
import { srcsetFor } from "@/lib/images";
import { BUSINESS_ID, breadcrumbSchema, socialMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

const title = "Joinery Guides for Dubai Homes & Offices";
const description = "Practical joinery guides for Dubai: planning fitted wardrobes, kitchen cabinets and panelling, reviewing drawings, and preparing a room for installation.";

export function blogArchiveMetadata(page = 1) {
  const path = archivePath(page);
  const pageTitle = page === 1 ? title : `${title} | Page ${page}`;
  const pageDescription = page === 1 ? description : `Page ${page} of Joinery.ae’s practical guides to fitted wardrobes, kitchen cabinets, panelling and workshop preparation in Dubai.`;
  return {
    title: { absolute: page === 1 ? `${title} · Joinery.ae` : `${title} | Page ${page}` },
    description: pageDescription,
    alternates: { canonical: `${SITE.url}${path}` },
    ...socialMeta({ key: "about", path, title: pageTitle, description: pageDescription }),
  };
}

export function BlogArchivePage({ page = 1 }: { page?: number }) {
  const articles = blogPosts.map((post) => {
    const { folder, base, alt } = post.image;
    const { srcset, fallback } = srcsetFor(folder, base);
    return {
      href: `/blog/${post.slug}`,
      title: post.title,
      description: post.description,
      date: post.publishedAt,
      image: { src: fallback, srcSet: srcset, alt },
    };
  }).sort((left, right) => right.date.localeCompare(left.date));
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${SITE.url}/blog#blog`,
        url: `${SITE.url}${archivePath(page)}`,
        name: title,
        description,
        inLanguage: "en-AE",
        publisher: { "@id": BUSINESS_ID },
        blogPost: articles.map((article) => ({
          "@type": "BlogPosting",
          headline: article.title,
          url: `${SITE.url}${article.href}`,
          datePublished: article.date,
        })),
      },
      breadcrumbSchema([{ name: "Joinery guides", path: "/blog" }]),
    ],
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <PageHero crumb="Blog" eyebrow="From the workshop" title={title} intro={description} />
      <div className="container-wide">
        <ArticleArchive articles={articles} archivePage={page} />
      </div>
    </>
  );
}
