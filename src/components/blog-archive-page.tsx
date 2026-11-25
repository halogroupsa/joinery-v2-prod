import { ArticleArchive } from "@/components/article-archive";
import { PageHero } from "@/components/sections/page-hero";
import { blogPosts } from "@/data/blog-posts";
import { archivePath } from "@/lib/archive-pagination";
import { srcsetFor } from "@/lib/images";
import { socialMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

const title = "Joinery Guides";
const description = "Practical guides for planning bespoke joinery, reviewing drawings and preparing for installation in Dubai.";

export function blogArchiveMetadata(page = 1) {
  const path = archivePath(page);
  const pageTitle = page === 1 ? title : `${title} | Page ${page}`;
  const pageDescription = page === 1 ? description : `Page ${page} of Joinery.ae’s practical guides to fitted furniture and workshop preparation in Dubai.`;
  return {
    title: pageTitle,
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
  return (
    <>
      <PageHero crumb="Blog" eyebrow="From the workshop" title={title} intro={description} />
      <div className="container-wide">
        <ArticleArchive articles={articles} archivePage={page} />
      </div>
    </>
  );
}
