import type { Metadata } from "next";
import { SITE } from "@/lib/site";

type SocialImage = { url: string; width: number; height: number; alt: string; type: string };

type SocialInput = {
  /** Route path, "" for the homepage. Becomes og:url. */
  path: string;
  title: string;
  description: string;
} & (
  | { key: string; image?: never }
  | { key?: never; image: SocialImage }
);

export const BUSINESS_ID = `${SITE.url}/#business`;

/** The title Google shows: keep the " · Joinery.ae" brand only where the whole title
 *  still fits in ~60 characters, otherwise use the keyword title on its own.
 *  Returned as `absolute` so the root layout's template is not applied twice. */
export function pageTitle(title: string): { absolute: string } {
  const branded = `${title} · ${SITE.name}`;
  return { absolute: branded.length <= 60 ? branded : title };
}

export function breadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE.url}${item.path}`,
    })),
  };
}

/**
 * The one LocalBusiness entity, embedded whole wherever a page needs it.
 *
 * Google only resolves an `@id` reference against nodes on the same page, so
 * service pages carry the full node rather than a bare `{ "@id" }` pointer —
 * and every copy stays identical, which is what lets the entity consolidate.
 * Address, map and parent organisation match the HALO Interiors LLC Google listing
 * (same workshop and phone). Visiting hours stay out until they are confirmed.
 */
export const BUSINESS_SCHEMA = {
  "@type": "HomeAndConstructionBusiness",
  "@id": BUSINESS_ID,
  name: SITE.name,
  alternateName: SITE.alternateName,
  description: SITE.description,
  url: SITE.url,
  logo: `${SITE.url}/joinery-logo.webp`,
  image: `${SITE.url}/og/home.webp`,
  telephone: SITE.phoneE164,
  email: SITE.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.line1,
    postOfficeBoxNumber: "26800",
    addressLocality: "Dubai",
    addressRegion: "Dubai",
    addressCountry: "AE",
  },
  geo: { "@type": "GeoCoordinates", ...SITE.geo },
  hasMap: SITE.google.mapsUrl,
  parentOrganization: {
    "@type": "Organization",
    name: SITE.parent.name,
    url: SITE.parent.url,
    foundingDate: String(SITE.stats.foundedYear),
  },
  knowsAbout: ["Bespoke joinery", "Fitted wardrobes", "Kitchen cabinets", "Wooden doors", "Wall panelling", "Carpentry and furniture repair"],
  areaServed: [
    { "@type": "City", name: "Dubai" },
    { "@type": "Country", name: "United Arab Emirates" },
  ],
  sameAs: Object.values(SITE.social),
};

/**
 * Open Graph + Twitter metadata for one page.
 *
 * Next merges metadata shallowly: a page that sets no `openGraph` inherits the root
 * layout's whole object — og:url and og:title included — so every page must supply
 * its own. The card URL is relative and resolves against `metadataBase`.
 */
export function socialMeta({ key, path, title, description, image: customImage }: SocialInput): Pick<Metadata, "openGraph" | "twitter"> {
  const image = customImage ?? { url: `/og/${key}.webp`, width: 1200, height: 630, alt: title, type: "image/webp" };
  return {
    openGraph: {
      title,
      description,
      url: `${SITE.url}${path}`,
      siteName: SITE.name,
      type: "website",
      locale: "en_AE",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
