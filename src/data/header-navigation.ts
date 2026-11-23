import type { NavigationMenuConfig, NavigationMenuId } from "@/components/layout/navigation-menu";
import { JOINERY_PAGES } from "@/data/joinery-pages";
import {
  collectionPath,
  collectionProjects,
  COMMUNITY_SLUGS,
  IN_HOUSE_PATH,
  PHOTO_GALLERY_ID,
  PORTFOLIO_PATH,
  PROJECT_COLLECTIONS,
  projectPath,
  WORKSHOP_COVER,
  type CollectionSlug,
} from "@/data/projects";
import { PRODUCTS, productHref } from "@/lib/site";

const serviceGroups = [
  { label: "For the home", slugs: ["kitchens", "wardrobes", "doors", "tv-units", "bar-counters-vanities", "residential-furniture"] },
  { label: "Architecture & workplace", slugs: ["wall-panels", "wood-ceilings", "feature-walls", "reception-desks", "office-furniture", "maintenance-repair"] },
];

const portfolioDescriptions: Record<CollectionSlug, string> = {
  "the-valley": "Kitchen, media wall and entry joinery",
  "emirates-living": "Display cabinetry and villa installation",
  "jumeirah-lakes-towers": "Backlit reception joinery at Almas Tower",
  "selected-interiors": "Dressing rooms, seating and fitted storage",
};

const caseStudyDescriptions: Record<CollectionSlug, string> = {
  "the-valley": "Light cabinetry and a timber-toned media recess connect the living spaces.",
  "emirates-living": "Backlit display bays give a model car collection its own room.",
  "jumeirah-lakes-towers": "A warm backlit curve interrupts the dark fluting in the reception.",
  "selected-interiors": "A window recess becomes a seat between two illuminated shelf columns.",
};

const collectionLinks = [...COMMUNITY_SLUGS, "selected-interiors" as const].map((slug) => {
  const featured = collectionProjects(slug)[slug === "selected-interiors" ? 1 : 0];
  return {
    href: collectionPath(slug),
    label: PROJECT_COLLECTIONS[slug].name,
    description: portfolioDescriptions[slug],
    image: featured.photos[0],
    preview: {
      href: projectPath(featured),
      title: featured.name,
      description: caseStudyDescriptions[slug],
      label: "Case study",
      action: "Read the case study",
    },
  };
});

const galleryHref = `${PORTFOLIO_PATH}#${PHOTO_GALLERY_ID}`;

export const HEADER_MENUS: Record<NavigationMenuId, NavigationMenuConfig> = {
  services: {
    id: "services",
    href: "/services",
    label: "Services",
    items: [
      ...JOINERY_PAGES.map((page) => ({
        href: productHref(page.slug),
        label: page.name,
        description: PRODUCTS.find((product) => product.slug === page.slug)?.short ?? page.name,
        image: page.image,
      })),
      {
        href: productHref("maintenance-repair"),
        label: "Repair & maintenance",
        description: "Repairs, refinishing & care",
        image: { folder: "portraits", base: "j11", alt: "Joiners adjusting fitted cabinetry" },
      },
    ],
    groups: serviceGroups.map(({ label, slugs }) => ({ label, links: slugs.map(productHref) })),
    masthead: ["Bespoke joinery", "Made in Al Quoz, Dubai"],
    numbered: true,
    overviewLabel: "View all services",
  },
  portfolio: {
    id: "portfolio",
    href: PORTFOLIO_PATH,
    label: "Portfolio",
    items: [
      ...collectionLinks,
      {
        href: IN_HOUSE_PATH,
        label: "In-house projects",
        description: "Workshop assembly, finishing and furniture",
        image: WORKSHOP_COVER,
        preview: {
          href: IN_HOUSE_PATH,
          title: "Inside the Al Quoz workshop",
          description: "See the team shape panels, fit cabinetry and test lighting at the bench.",
          label: "Workshop",
          action: "Explore the workshop",
        },
      },
      {
        href: galleryHref,
        label: "Photo gallery",
        description: "Browse photos by joinery category",
        image: collectionProjects("the-valley")[0].photos[1],
        preview: {
          href: galleryHref,
          title: "Joinery by category",
          description: "Explore kitchens, wardrobes, doors, panelling and furniture.",
          label: "Photo gallery",
          action: "Browse photos",
        },
      },
    ],
    groups: [
      { label: "By community", links: COMMUNITY_SLUGS.map(collectionPath) },
      { label: "More ways to browse", links: [collectionPath("selected-interiors"), IN_HOUSE_PATH, galleryHref] },
    ],
    overviewLabel: "View full portfolio",
  },
};
