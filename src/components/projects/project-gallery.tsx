"use client";

import { useRef, useState, type MouseEvent } from "react";
import { X } from "lucide-react";
import type { PhotoNote, ProjectPhoto } from "@/data/projects";
import { ProjectImage, projectPhotoUrl } from "./project-image";
import styles from "./projects.module.css";

type GalleryEntry = {
  photo: ProjectPhoto;
  caption?: string;
  note?: PhotoNote;
  position?: string;
};

const STANDARD_SIZES = "(min-width: 1600px) 500px, (min-width: 900px) 31vw, (min-width: 620px) 46vw, 92vw";
const SMALL_SIZES = "(min-width: 1600px) 340px, (min-width: 900px) 24vw, 46vw";
const FEATURE_SIZES = "(min-width: 1600px) 830px, (min-width: 900px) 51vw, 92vw";
const CONTACT_SHEET_SIZES = "(min-width: 1600px) 500px, (min-width: 900px) 31vw, 46vw";

export function ProjectGallery({
  photos,
  label,
  layout = "grid",
}: {
  photos: GalleryEntry[];
  label: string;
  layout?: "grid" | "strip" | "spread";
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const active = photos[activeIndex];
  const entries = photos.map((entry, index) => ({ ...entry, index }));
  const annotated = entries.filter((entry) => entry.note);
  const primary = layout === "spread" ? entries.slice(0, 5) : annotated.length ? annotated : entries;
  const supplementary = entries.filter((entry) => !primary.includes(entry));
  const galleryClass = [
    styles.gallery,
    layout === "strip" && styles.galleryStrip,
    annotated.length > 0 && styles.galleryNotes,
  ].filter(Boolean).join(" ");

  function showPhoto(event: MouseEvent<HTMLAnchorElement>, index: number) {
    if (!dialog.current || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setActiveIndex(index);
    dialog.current.showModal();
  }

  function movePhoto(offset: number) {
    setActiveIndex((index) => (index + offset + photos.length) % photos.length);
  }

  function renderTiles(items: typeof entries, className: string, sizes: string, leadSizes?: string) {
    return (
      <ul className={className}>
        {items.map(({ photo, caption, note, position, index }, tile) => (
          <li key={photo.path} className={photo.width > photo.height ? styles.galleryWide : undefined}>
            <figure>
              <a
                className={styles.galleryImage}
                href={projectPhotoUrl(photo)}
                aria-label={`Enlarge photo. ${caption ?? photo.alt}`}
                aria-haspopup="dialog"
                onClick={(event) => showPhoto(event, index)}
              >
                <ProjectImage photo={photo} position={position} sizes={tile === 0 && leadSizes ? leadSizes : sizes} />
              </a>
              <figcaption>
                {note ? (
                  <>
                    <h3 className="text-xl">{note.title}</h3>
                    <p className="section-lede">{note.text}</p>
                  </>
                ) : caption ?? photo.alt}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <>
      {layout === "spread"
        ? renderTiles(primary, styles.gallerySpread, SMALL_SIZES, FEATURE_SIZES)
        : renderTiles(primary, galleryClass, STANDARD_SIZES)}
      {supplementary.length > 0 && (
        <div className={styles.gallerySupplement}>
          {layout === "grid" && <h3 className="text-xl">More project photos</h3>}
          {renderTiles(supplementary, styles.galleryContactSheet, CONTACT_SHEET_SIZES)}
        </div>
      )}
      <dialog
        ref={dialog}
        className={styles.lightbox}
        aria-label={label}
        data-lenis-prevent
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            movePhoto(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        {active && (
          <div className={styles.lightboxInner}>
            <button
              className={styles.close}
              type="button"
              autoFocus
              aria-label="Close photo"
              onClick={() => dialog.current?.close()}
            >
              <X size={22} aria-hidden />
            </button>
            <figure key={active.photo.path}>
              <ProjectImage photo={active.photo} sizes="(min-width: 1280px) 1100px, 90vw" />
              <figcaption aria-live="polite">{active.caption ?? active.photo.alt}</figcaption>
            </figure>
            <div className={styles.lightboxControls}>
              <button type="button" onClick={() => movePhoto(-1)}>Previous</button>
              <span>{activeIndex + 1} / {photos.length}</span>
              <button type="button" onClick={() => movePhoto(1)}>Next</button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
