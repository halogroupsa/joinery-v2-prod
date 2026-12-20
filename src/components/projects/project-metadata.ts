import type { Metadata } from "next";
import type { ProjectPhoto } from "@/data/projects";
import { pageTitle, socialMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { projectPhotoUrl } from "./project-image";

/* Search titles (≤60 characters) and descriptions (120–160) per portfolio URL.
   The on-page headline and intro stay as they are; these only feed <title> and
   the meta description, where the long editorial intros were being cut off. */
const SEO_OVERRIDES: Record<string, { title: string; description: string }> = {
  "/portfolio": { title: "Joinery Projects in Dubai | Case Studies & Workshop", description: "Joinery projects in Dubai: case studies from The Valley, Emirates Hills, The Springs and JLT, plus photos from our Al Quoz joinery factory, by category." },
  "/portfolio/in-house": { title: "Inside Our Al Quoz Joinery Factory", description: "Inside Halo's Al Quoz joinery factory in Dubai: cabinet assembly, curved panels, lighting checks and furniture on the bench before they go to site." },
  "/portfolio/the-valley": { title: "Joinery in The Valley, Dubai", description: "Joinery in The Valley, Dubai: kitchen cabinets, an island, a media wall and entry storage in matching timber tones, made in our Al Quoz joinery factory." },
  "/portfolio/emirates-living": { title: "Joinery in Emirates Hills & The Springs", description: "Villa joinery in Emirates Living, Dubai: illuminated display cabinets in Emirates Hills and a fitted wardrobe and doors installed in The Springs." },
  "/portfolio/jumeirah-lakes-towers": { title: "Joinery in Jumeirah Lakes Towers (JLT)", description: "Commercial joinery in Jumeirah Lakes Towers, Dubai: fluted panelling, a backlit curved feature and gold-toned framing in the Almas Tower reception." },
  "/portfolio/selected-interiors": { title: "Residential Joinery Case Studies, Dubai", description: "Residential joinery case studies in Dubai: a dressing room with lit shelving and glazed cabinets, and a window seat with drawers and fitted wardrobes." },
  "/portfolio/the-valley/kitchen-and-media-wall": { title: "Kitchen & Media Wall Joinery, The Valley", description: "Case study, The Valley, Dubai: kitchen cabinets and an island, a media wall and entry storage in one timber tone, made in our Al Quoz joinery factory." },
  "/portfolio/emirates-living/illuminated-display-cabinets": { title: "Illuminated Display Cabinets, Emirates Hills", description: "Case study, Emirates Hills, Dubai: floor-to-ceiling display cabinets and wraparound lit shelving for a model car collection, tested in our workshop." },
  "/portfolio/emirates-living/wardrobe-and-door-installation": { title: "Fitted Wardrobe & Door Installation, The Springs", description: "Case study, The Springs, Dubai: a fitted wardrobe with wide drawers and new internal doorways, photographed during installation by our joinery team." },
  "/portfolio/jumeirah-lakes-towers/almas-tower-reception-joinery": { title: "Almas Tower Reception Joinery, JLT Dubai", description: "Case study, Almas Tower, JLT: reception joinery with fluted panels, a backlit curved feature and fine illuminated edges, made in our Al Quoz workshop." },
  "/portfolio/selected-interiors/illuminated-dressing-room": { title: "Dressing Room Joinery with Lit Shelving, Dubai", description: "Case study, Dubai: a walk-through dressing room with open hanging bays, wide drawers, black-framed glazed cabinets and warm shelf lighting." },
  "/portfolio/selected-interiors/window-seat-and-fitted-storage": { title: "Window Seat & Fitted Storage Joinery, Dubai", description: "Case study, Dubai: a window seat with drawers below, illuminated shelving and tall fitted wardrobes that use the full wall height, made to measure." },
};

export function projectMetadata(title: string, description: string, path: string, cover: ProjectPhoto): Metadata {
  const seo = SEO_OVERRIDES[path];
  return {
    title: pageTitle(seo?.title ?? title),
    description: seo?.description ?? description,
    alternates: { canonical: `${SITE.url}${path}` },
    ...socialMeta({
      path,
      title: `${title} · ${SITE.name}`,
      description,
      image: {
        url: projectPhotoUrl(cover),
        alt: cover.alt,
        width: cover.width,
        height: cover.height,
        type: "image/webp",
      },
    }),
  };
}
