import Link from "next/link";
import { IN_HOUSE_GALLERIES, IN_HOUSE_PATH, PORTFOLIO_PATH, WORKSHOP_COVER } from "@/data/projects";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { ProjectContact, ProjectLead, ProjectHero } from "@/components/projects/project-layout";
import { projectMetadata } from "@/components/projects/project-metadata";
import styles from "@/components/projects/projects.module.css";

const title = "Inside the Al Quoz workshop";
const intro = "See Halo Joinery’s work while the surfaces, edges and fittings are still within reach. These workshop photos follow cabinet assemblies, curved panels, lighting checks and furniture on the bench.";

export const metadata = projectMetadata(title, intro, IN_HOUSE_PATH, WORKSHOP_COVER);

export default function InHousePage() {
  return (
    <>
      <ProjectHero
        title={title}
        intro={intro}
        eyebrow="In-house joinery"
        cover={WORKSHOP_COVER}
        position="50% 60%"
        crumbs={[{ name: "In-house projects", href: IN_HOUSE_PATH }]}
      >
        <nav className={styles.heroLinks} aria-label="Workshop galleries">
          {IN_HOUSE_GALLERIES.map(({ id, label }) => (
            <a key={id} className={styles.textLink} href={`#${id}`}>{label}</a>
          ))}
        </nav>
      </ProjectHero>

      <section className={`${styles.leadSection} ${styles.workshopOpening}`} aria-labelledby="workshop-floor">
        <div className={`container-wide ${styles.measure}`}>
          <ProjectLead cover={WORKSHOP_COVER} caption="Cabinets in assembly on the Halo Joinery workshop floor.">
            <h2 id="workshop-floor">Joinery at the bench</h2>
            <p className={`section-lede ${styles.sectionIntro}`}>The cabinet carcasses are still open on the benches. At this stage the team can check the fit, reach the inside faces and make adjustments before the pieces go to site.</p>
            <div className={styles.links}>
              <Link href={`${PORTFOLIO_PATH}#communities`}>See installed projects by community</Link>
            </div>
          </ProjectLead>
        </div>
      </section>

      {IN_HOUSE_GALLERIES.map(({ id, title, description, photos, label }) => (
        <section key={id} id={id} className={`${styles.section} ${styles.workshopChapter}`} aria-labelledby={`${id}-heading`}>
          <div className={`container-wide ${styles.measure}`}>
            <div className={styles.chapterHeading}>
              <h2 id={`${id}-heading`}>{title}</h2>
              <p className={`section-lede ${styles.sectionIntro}`}>{description}</p>
            </div>
            <ProjectGallery photos={photos} layout="spread" label={label} />
          </div>
        </section>
      ))}

      <ProjectContact>Bring a sketch, a reference photo or an interior drawing. We can talk through how the piece could be made and fitted to your space.</ProjectContact>
    </>
  );
}
