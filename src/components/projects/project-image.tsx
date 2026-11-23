import type { ProjectPhoto } from "@/data/projects";

export function photoKey(photo: ProjectPhoto) {
  return photo.path.slice(photo.path.lastIndexOf("/") + 1);
}

export function projectPhotoUrl(photo: ProjectPhoto) {
  return `${photo.path}-${photo.width}.webp`;
}

export function ProjectImage({
  photo,
  sizes,
  priority = false,
  alt = photo.alt,
  position,
}: {
  photo: ProjectPhoto;
  sizes: string;
  priority?: boolean;
  alt?: string;
  position?: string;
}) {
  return (
    // These responsive variants are pre-rendered for the static export.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={projectPhotoUrl(photo)}
      srcSet={photo.sizes.map((size) => `${photo.path}-${size}.webp ${size}w`).join(", ")}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      alt={alt}
      style={position ? { objectPosition: position } : undefined}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : undefined}
    />
  );
}
