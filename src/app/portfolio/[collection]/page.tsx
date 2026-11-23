import Link from "next/link";
import { notFound } from "next/navigation";
import {
  collectionPath,
  collectionProjects,
  IN_HOUSE_PATH,
  PORTFOLIO_PATH,
  PROJECT_COLLECTIONS,
  projectPath,
  type CollectionSlug,
} from "@/data/projects";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { ProjectContact, ProjectFacts, ProjectLead, ProjectHero } from "@/components/projects/project-layout";
import { projectMetadata } from "@/components/projects/project-metadata";
import styles from "@/components/projects/projects.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(PROJECT_COLLECTIONS).map((collection) => ({ collection }));
}

type Props = { params: Promise<{ collection: string }> };

async function getCollection(params: Props["params"]) {
  const { collection } = await params;
  if (!Object.hasOwn(PROJECT_COLLECTIONS, collection)) notFound();

  const slug = collection as CollectionSlug;
  const entry = PROJECT_COLLECTIONS[slug];
  const projects = collectionProjects(slug);
  const title = slug === "selected-interiors" ? entry.name : `Joinery in ${entry.name}`;
  const featured = projects[slug === "selected-interiors" ? 1 : 0];
  return { ...entry, slug, title, projects, featured, href: collectionPath(slug) };
}

export async function generateMetadata({ params }: Props) {
  const { title, description, href, featured } = await getCollection(params);
  return projectMetadata(title, description, href, featured.photos[0]);
}

export default async function CollectionPage({ params }: Props) {
  const { name, slug, title, description, href, projects, featured } = await getCollection(params);
  return (
    <>
      <ProjectHero
        title={title}
        intro={description}
        eyebrow={slug === "selected-interiors" ? "Residential case studies" : "Projects by community"}
        cover={featured.photos[0]}
        position={featured.heroPosition}
        crumbs={[{ name, href }]}
      />

      <div className={`container-wide ${styles.measure}`} id="case-studies">
        {projects.map((project) => {
          const [cover, detail] = project.photos;
          const companion = cover.width < cover.height ? detail : undefined;
          const link = projectPath(project);
          return (
            <article key={project.slug} className={styles.preview}>
              <ProjectLead cover={cover} companion={companion} caption={project.coverCaption}>
                <p className={styles.eyebrow}>{project.kind}</p>
                <h2>{project.headline}</h2>
                <p className={`section-lede ${styles.sectionIntro}`}>{project.intro}</p>
                <ul className={`${styles.lookFor} section-lede`} aria-label="Details to look for">
                  {Object.values(project.notes).map(({ title }) => <li key={title}>{title}</li>)}
                </ul>
                <div className={styles.links}>
                  <Link href={link} aria-label={`Read the case study for ${project.name}`}>Read the case study</Link>
                  <Link href={`${link}#joinery-details`}>See the joinery details</Link>
                </div>
                <ProjectFacts project={project} />
              </ProjectLead>
              <ProjectGallery
                photos={project.photos.slice(companion ? 2 : 1, companion ? 5 : 4).map((photo) => ({ photo }))}
                label={`Preview photos for ${project.name}`}
                layout="strip"
              />
            </article>
          );
        })}

        <nav className={styles.collectionFooter} aria-label="Explore the portfolio">
          <Link className={styles.textLink} href={`${PORTFOLIO_PATH}#communities`}>Browse the portfolio</Link>
          <Link className={styles.textLink} href={IN_HOUSE_PATH}>Explore the in-house projects</Link>
        </nav>
      </div>

      <ProjectContact>Share photos, a few dimensions or an elevation of the room. We’ll talk through what needs to fit and where the joinery meets the rest of the space.</ProjectContact>
    </>
  );
}
