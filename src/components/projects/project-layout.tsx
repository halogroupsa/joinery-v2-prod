import type { ReactNode } from "react";
import Link from "next/link";
import { PORTFOLIO_PATH, type JoineryProject, type ProjectPhoto } from "@/data/projects";
import { SITE } from "@/lib/site";
import { PageHeroFrame } from "@/components/sections/page-hero-frame";
import { ProjectImage } from "./project-image";
import styles from "./projects.module.css";

type Crumb = { name: string; href: string };

const ROOT_CRUMBS: Crumb[] = [
  { name: "Home", href: "/" },
  { name: "Portfolio", href: PORTFOLIO_PATH },
];

export function ProjectBreadcrumbSchema({ crumbs = [] }: { crumbs?: Crumb[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [...ROOT_CRUMBS, ...crumbs].map(({ name, href }, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name,
            item: new URL(href, SITE.url).href,
          })),
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function ProjectHero({
  title,
  intro,
  eyebrow,
  cover,
  position,
  crumbs,
  children,
}: {
  title: string;
  intro: string;
  eyebrow: string;
  cover: ProjectPhoto;
  position?: string;
  crumbs: [Crumb, ...Crumb[]];
  children?: ReactNode;
}) {
  const parents = [ROOT_CRUMBS[1], ...crumbs.slice(0, -1)];
  return (
    <>
      <PageHeroFrame
        title={title}
        intro={intro}
        eyebrow={eyebrow}
        crumb={crumbs[crumbs.length - 1].name}
        parentCrumbs={parents.map(({ name, href }) => ({ label: name, href }))}
        background={<ProjectImage photo={cover} position={position} sizes="100vw" alt="" priority />}
      >
        {children}
      </PageHeroFrame>
      <ProjectBreadcrumbSchema crumbs={crumbs} />
    </>
  );
}

export function ProjectLead({
  cover,
  companion,
  caption,
  children,
}: {
  cover: ProjectPhoto;
  companion?: ProjectPhoto;
  caption: string;
  children: ReactNode;
}) {
  const sizes = companion
    ? "(min-width: 1600px) 370px, (min-width: 880px) 25vw, 46vw"
    : "(min-width: 1600px) 740px, (min-width: 880px) 51vw, 92vw";

  return (
    <div className={styles.lead}>
      <figure>
        <div className={companion ? styles.leadPair : cover.width < cover.height ? styles.leadPortrait : styles.leadImage}>
          <ProjectImage photo={cover} sizes={sizes} />
          {companion && <ProjectImage photo={companion} sizes={sizes} />}
        </div>
        <figcaption className={styles.leadCaption}>{caption}</figcaption>
      </figure>
      <div className={styles.leadCopy}>{children}</div>
    </div>
  );
}

export function ProjectFacts({ project }: { project: JoineryProject }) {
  return (
    <dl className={styles.facts}>
      {project.location && <div><dt>Location</dt><dd>{project.location}</dd></div>}
      <div><dt>Joinery shown</dt><dd>{project.scope}</dd></div>
      <div><dt>Photos show</dt><dd>{project.stage}</dd></div>
    </dl>
  );
}

export function ProjectCard({
  href,
  name,
  description,
  photo,
  label,
}: {
  href: string;
  name: string;
  description: string;
  photo: ProjectPhoto;
  label?: string;
}) {
  return (
    <Link className={styles.card} href={href} prefetch={false}>
      <div className={styles.cardImage}>
        <ProjectImage
          photo={photo}
          alt=""
          sizes="(min-width: 1600px) 760px, (min-width: 620px) 46vw, 92vw"
        />
      </div>
      <div className={styles.cardCopy}>
        {label && <p className={styles.eyebrow}>{label}</p>}
        <h3 className="text-xl">{name}</h3>
        <p className="section-lede">{description}</p>
      </div>
    </Link>
  );
}

export function ProjectContact({
  title = "Planning your own joinery project?",
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <section className={styles.contact} aria-labelledby="project-contact-heading">
      <div className={`container-wide ${styles.measure} ${styles.contactGrid}`}>
        <div>
          <h2 id="project-contact-heading">{title}</h2>
          <p className="section-lede">{children}</p>
        </div>
        <Link className="btn-primary" href="/contact">Discuss your project</Link>
      </div>
    </section>
  );
}
