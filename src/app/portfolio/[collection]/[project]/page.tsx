import Link from "next/link";
import { notFound } from "next/navigation";
import {
  collectionPath,
  collectionProjects,
  PORTFOLIO_PATH,
  PROJECT_COLLECTIONS,
  PROJECTS,
  projectPath,
} from "@/data/projects";
import { productHref, SITE } from "@/lib/site";
import { BUSINESS_ID } from "@/lib/seo";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { photoKey, projectPhotoUrl } from "@/components/projects/project-image";
import { ProjectCard, ProjectContact, ProjectFacts, ProjectLead, ProjectHero } from "@/components/projects/project-layout";
import { projectMetadata } from "@/components/projects/project-metadata";
import styles from "@/components/projects/projects.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map(({ collection, slug }) => ({ collection, project: slug }));
}

type Props = { params: Promise<{ collection: string; project: string }> };

async function getProject(params: Props["params"]) {
  const { collection, project } = await params;
  const entry = PROJECTS.find((item) => item.collection === collection && item.slug === project);
  if (!entry) notFound();
  return entry;
}

export async function generateMetadata({ params }: Props) {
  const project = await getProject(params);
  return projectMetadata(project.headline, project.intro, projectPath(project), project.photos[0]);
}

export default async function CaseStudyPage({ params }: Props) {
  const project = await getProject(params);
  const collection = PROJECT_COLLECTIONS[project.collection];
  const [cover, ...rest] = project.photos;
  const companion = cover.width < cover.height
    ? rest.find((image) => !project.notes[photoKey(image)])
    : undefined;
  const noteOrder = new Map(Object.keys(project.notes).map((key, index) => [key, index]));
  const gallery = rest
    .filter((image) => image !== companion)
    .sort((first, second) =>
      (noteOrder.get(photoKey(first)) ?? noteOrder.size) - (noteOrder.get(photoKey(second)) ?? noteOrder.size),
    );
  const neighbours = collectionProjects(project.collection).filter((item) => item !== project);
  const serviceSlugs = new Set(project.services.map(({ slug }) => slug));
  const similarProjects = PROJECTS.filter((item) =>
    item.collection !== project.collection && item.services.some(({ slug }) => serviceSlugs.has(slug)),
  );
  const otherProjects = PROJECTS.filter((item) => item !== project);
  const related = [...new Set([...neighbours, ...similarProjects, ...otherProjects])].slice(0, 2);

  const caseStudySchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${SITE.url}${projectPath(project)}#case-study`,
    name: project.headline,
    description: project.intro,
    url: `${SITE.url}${projectPath(project)}`,
    genre: project.kind,
    about: project.scope,
    inLanguage: "en-AE",
    ...(project.location
      ? { locationCreated: { "@type": "Place", name: `${project.location}, Dubai`, address: { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" } } }
      : {}),
    creator: { "@id": BUSINESS_ID },
    image: `${SITE.url}${projectPhotoUrl(cover)}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudySchema).replace(/</g, "\\u003c") }}
      />
      <article>
        <ProjectHero
          title={project.headline}
          intro={project.intro}
          eyebrow={project.location ? `Case study · ${project.location}` : "Case study"}
          cover={cover}
          position={project.heroPosition}
          crumbs={[
            { name: collection.name, href: collectionPath(project.collection) },
            { name: project.name, href: projectPath(project) },
          ]}
        >
          <div className={styles.heroLinks}>
            <a className={styles.textLink} href="#joinery-details">See the joinery details</a>
            <a className={styles.textLink} href="#planning">Plan a similar project</a>
          </div>
        </ProjectHero>

        <section className={styles.leadSection} aria-labelledby="overview-heading">
          <div className={`container-wide ${styles.measure}`}>
            <ProjectLead cover={cover} companion={companion} caption={project.coverCaption}>
              <p className={styles.eyebrow}>{project.kind}</p>
              <h2 id="overview-heading">{project.story.title}</h2>
              <p className={`section-lede ${styles.sectionIntro}`}>{project.story.text}</p>
              <ProjectFacts project={project} />
            </ProjectLead>
          </div>
        </section>

        <section id="project-photos" className={`${styles.section} ${styles.tinted}`} aria-labelledby="joinery-details">
          <div className={`container-wide ${styles.measure}`}>
            <h2 id="joinery-details">A closer look at the joinery</h2>
            <ProjectGallery
              photos={gallery.map((photo) => ({ photo, note: project.notes[photoKey(photo)] }))}
              label={`Photos of ${project.name}`}
            />
          </div>
        </section>

        <section id="planning" className={styles.section} aria-labelledby="planning-heading">
          <div className={`container-wide ${styles.measure} ${styles.planning}`}>
            <div>
              <h2 id="planning-heading">Planning something similar?</h2>
              <p className={`section-lede ${styles.sectionIntro}`}>{project.planning}</p>
            </div>
            <div className={styles.planningLinks}>
              <h3 className="text-xl">Explore the joinery services</h3>
              <ul className={styles.links}>
                {project.services.map(({ slug, name }) => (
                  <li key={slug}><Link href={productHref(slug)}>{name}</Link></li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </article>

      <section className={`${styles.section} ${styles.related}`} aria-labelledby="more-case-studies-heading">
        <div className={`container-wide ${styles.measure}`}>
          <h2 id="more-case-studies-heading">More case studies</h2>
          <div className={styles.cards}>
            {related.map((item) => (
              <ProjectCard
                key={projectPath(item)}
                href={projectPath(item)}
                name={item.headline}
                label={item.location ?? PROJECT_COLLECTIONS[item.collection].name}
                description={item.intro}
                photo={item.photos[0]}
              />
            ))}
          </div>
          <div className={styles.links}>
            <Link href={collectionPath(project.collection)}>Back to {collection.name}</Link>
            <Link href={`${PORTFOLIO_PATH}#communities`}>Browse the portfolio</Link>
          </div>
        </div>
      </section>
      <ProjectContact title="Talk through your joinery plans">Send us photos or drawings of the space and tell us which details matter most to you.</ProjectContact>
    </>
  );
}
