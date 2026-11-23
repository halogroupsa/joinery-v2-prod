import type { Metadata } from "next";
import type { ProjectPhoto } from "@/data/projects";
import { socialMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { projectPhotoUrl } from "./project-image";

export function projectMetadata(title: string, description: string, path: string, cover: ProjectPhoto): Metadata {
  return {
    title,
    description,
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
