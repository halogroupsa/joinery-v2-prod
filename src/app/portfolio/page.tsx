import Link from "next/link";
import { Suspense } from "react";
import { PortfolioGallery } from "@/components/interactive/portfolio-gallery";
import { ProjectImage } from "@/components/projects/project-image";
import { ProjectBreadcrumbSchema } from "@/components/projects/project-layout";
import { projectMetadata } from "@/components/projects/project-metadata";
import styles from "@/components/projects/projects.module.css";
import { PageHero } from "@/components/sections/page-hero";
import { GALLERY_ITEMS } from "@/data/gallery";
import {
  collectionPath,
  collectionProjects,
  COMMUNITY_SLUGS,
  WORKSHOP_COVER,
  IN_HOUSE_PATH,
  PHOTO_GALLERY_ID,
  PORTFOLIO_PATH,
  PROJECT_COLLECTIONS,
  projectPath,
} from "@/data/projects";

const valley = collectionProjects("the-valley")[0];
const emirates = collectionProjects("emirates-living")[0];
const almas = collectionProjects("jumeirah-lakes-towers")[0];
const interiors = collectionProjects("selected-interiors")[1];

const openingPhotos = [
  { project: valley, photo: valley.photos[0] },
  { project: almas, photo: almas.photos[0] },
  { project: emirates, photo: emirates.photos[1] },
  { project: interiors, photo: interiors.photos[0] },
];

export const metadata = projectMetadata(
  "Joinery Projects in Dubai",
  "Explore Halo Joinery case studies by community, see furniture and cabinetry in our Al Quoz workshop, or browse joinery photos by category.",
  PORTFOLIO_PATH,
  valley.photos[0],
);

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        crumb="Portfolio"
        eyebrow="Joinery projects in Dubai"
        title="A working archive of bespoke joinery."
        intro={`${GALLERY_ITEMS.length}+ pieces across eleven disciplines — every one designed, fabricated and installed by our own team in Dubai. Filter by category, tap any piece to view it full-screen.`}
        image={{ folder: "kitchens", base: "kitchen-10", alt: "Bespoke handcrafted kitchen joinery in Dubai" }}
      />
      <ProjectBreadcrumbSchema />

      <nav id="communities" className={styles.collectionNav} aria-labelledby="communities-heading">
        <div className="container-wide">
          <div className={styles.collectionNavTop}>
            <h2 id="communities-heading">Projects by community</h2>
            <a className={styles.textLink} href={`#${PHOTO_GALLERY_ID}`}>Browse the photo gallery</a>
          </div>
          <ul className={styles.collectionLinks}>
            {COMMUNITY_SLUGS.map((slug) => (
              <li key={slug}><Link href={collectionPath(slug)}>{PROJECT_COLLECTIONS[slug].name}</Link></li>
            ))}
            <li><Link href={collectionPath("selected-interiors")}>Selected interiors</Link></li>
            <li><Link href={IN_HOUSE_PATH}>In-house joinery projects</Link></li>
          </ul>
        </div>
      </nav>

      <ul className={styles.openingPhotos} aria-label="Featured case studies">
        {openingPhotos.map(({ project, photo }) => (
          <li key={project.slug}>
            <Link href={projectPath(project)} prefetch={false}>
              <div className={styles.openingImage}>
                <ProjectImage
                  photo={photo}
                  alt=""
                  sizes="(min-width: 1760px) 520px, (min-width: 880px) 32vw, 46vw"
                />
              </div>
              <span className={styles.openingCaption}>
                <span className={styles.eyebrow}>{project.location ?? "Selected interiors"}</span>
                <span className={`${styles.openingTitle} text-xl`}>{project.name}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <section id={PHOTO_GALLERY_ID} className={styles.section} aria-labelledby="photo-gallery-heading">
        <div className={`container-wide ${styles.measure}`}>
          <h2 id="photo-gallery-heading">Explore the joinery by category</h2>
          <p className={`section-lede ${styles.sectionIntro}`}>Browse kitchens, wardrobes, doors, panelling and furniture. Select any photo to see it at a larger size.</p>
          <div className="mt-7">
            <Suspense fallback={<p className="py-8 text-ink-soft">Loading gallery…</p>}>
              <PortfolioGallery />
            </Suspense>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.tinted}`} aria-labelledby="workshop-heading">
        <div className={`container-wide ${styles.measure}`}>
          <div className={styles.lead}>
            <div className={styles.leadImage}>
              <ProjectImage
                photo={WORKSHOP_COVER}
                sizes="(min-width: 1600px) 740px, (min-width: 880px) 51vw, 92vw"
              />
            </div>
            <div className={styles.leadCopy}>
              <p className={styles.eyebrow}>Al Quoz · Dubai</p>
              <h2 id="workshop-heading">Inside the joinery workshop</h2>
              <p className={`section-lede ${styles.sectionIntro}`}>See what the work looks like before it reaches site. Follow a curved panel across the bench, compare table profiles and watch the team check a run of lit shelving.</p>
              <div className={styles.links}><Link href={IN_HOUSE_PATH}>Explore in-house joinery projects</Link></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
