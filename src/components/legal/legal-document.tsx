import Link from "next/link";
import { PageHero } from "@/components/sections/page-hero";
import { SITE } from "@/lib/site";
import { BUSINESS_SCHEMA, breadcrumbSchema } from "@/lib/seo";
import { LEGAL_EFFECTIVE_DATE, LEGAL_EFFECTIVE_LABEL, type LegalBlock, type LegalSection } from "@/data/legal";

interface LegalDocumentProps {
  path: string;
  crumb: string;
  title: string;
  heroImage: { folder: string; base: string; alt: string };
  intro: string[];
  sections: LegalSection[];
  contactLead: string;
}

const linkClass = "font-medium text-accent-deep underline underline-offset-4 hover:text-ink";

function Block({ block }: { block: LegalBlock }) {
  if (block.type === "h3") return <h3 className="pt-2 text-fluid-xl leading-tight">{block.text}</h3>;
  if (block.type === "ul") {
    return (
      <ul className="list-disc space-y-2 pl-6 text-md leading-[1.75] text-ink-soft marker:text-accent">
        {block.items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    );
  }
  const { link } = block;
  return (
    <p className="text-md leading-[1.75] text-ink-soft">
      {block.text}
      {link && (
        <>
          {" "}
          {link.href.startsWith("/") ? (
            <Link href={link.href} className={linkClass}>{link.label}</Link>
          ) : (
            <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>{link.label}</a>
          )}
          .
        </>
      )}
    </p>
  );
}

export function LegalDocument({ path, crumb, title, heroImage, intro, sections, contactLead }: LegalDocumentProps) {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE.url}${path}#webpage`,
        url: `${SITE.url}${path}`,
        name: title,
        inLanguage: "en-AE",
        dateModified: LEGAL_EFFECTIVE_DATE,
        publisher: { "@id": BUSINESS_SCHEMA["@id"] },
      },
      breadcrumbSchema([{ name: crumb, path }]),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <PageHero
        crumb={crumb}
        eyebrow="Legal"
        title={title}
        intro={<>Effective date: <time dateTime={LEGAL_EFFECTIVE_DATE}>{LEGAL_EFFECTIVE_LABEL}</time></>}
        image={heroImage}
      />

      <div className="bg-paper">
        <div className="container-page py-10 sm:py-14 lg:py-16">
          <div className="mx-auto max-w-[46rem]">
            <div className="space-y-4 border-b border-rule pb-8 sm:pb-10">
              {intro.map((text) => (
                <p key={text} className="text-md leading-[1.75] text-ink-soft">{text}</p>
              ))}
            </div>

            <div className="mt-8 space-y-8 sm:mt-10 sm:space-y-10">
              {sections.map((section) => (
                <section key={section.id} aria-labelledby={section.id} className="space-y-4 border-b border-rule pb-8 sm:pb-10">
                  <h2 id={section.id} className="text-fluid-2xl leading-tight">{section.heading}</h2>
                  {section.blocks.map((block, i) => <Block key={i} block={block} />)}
                </section>
              ))}

              <section aria-labelledby="contact-us" className="space-y-4 border border-rule border-t-2 border-t-accent bg-paper-warm px-5 py-6 sm:px-7">
                <h2 id="contact-us" className="text-fluid-2xl leading-tight">Contact us</h2>
                <p className="text-md leading-[1.75] text-ink-soft">{contactLead}</p>
                <ul className="space-y-2 text-md leading-[1.75] text-ink-soft">
                  <li>By email: <a href={`mailto:${SITE.email}`} className={linkClass}>{SITE.email}</a></li>
                  <li>By phone: <a href={`tel:${SITE.phoneE164}`} className={linkClass}>{SITE.phone}</a></li>
                  <li>
                    By post: {SITE.parent.name}, {SITE.address.line1}, Dubai, {SITE.address.line2}, {SITE.address.country}
                  </li>
                </ul>
              </section>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
