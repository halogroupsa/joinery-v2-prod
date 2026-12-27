import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { preconnect } from "react-dom";
import { VamApplicationForm } from "@/components/careers/vam-application-form";
import { findJob, JOBS, VAM_FORM_ORIGIN } from "@/data/jobs";
import { SITE } from "@/lib/site";
import { pageTitle, socialMeta } from "@/lib/seo";

type Params = { params: Promise<{ role: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => JOBS.map(({ slug }) => ({ role: slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { role } = await params;
  const job = findJob(role);
  if (!job) return {};
  const title = `${job.title} Job at HALO Group, Dubai`;
  return {
    title: pageTitle(title),
    description: job.description,
    alternates: { canonical: `${SITE.url}/${job.slug}` },
    // Ad traffic only. Leave robots.txt open: a crawler has to load the page to see this.
    robots: { index: false, follow: true },
    ...socialMeta({
      path: `/${job.slug}`,
      title: `We're hiring: ${job.title}`,
      description: job.description,
      image: { url: `/careers/${job.slug}-og.jpg`, width: 1200, height: 630, alt: job.imageAlt, type: "image/jpeg" },
    }),
  };
}

export default async function JobPage({ params }: Params) {
  const { role } = await params;
  const job = findJob(role);
  if (!job) notFound();
  const image = `/careers/${job.slug}`;
  preconnect(VAM_FORM_ORIGIN);

  return (
    <div className="c-job-page bg-carbon">
      <div className="mx-auto grid min-h-svh max-w-[90rem] lg:grid-cols-[minmax(0,1.15fr)_minmax(25rem,0.85fr)]">
        <div className="panel-dark">
          <header className="relative isolate flex min-h-[27rem] flex-col justify-between overflow-hidden px-5 pb-8 pt-6 sm:min-h-[32rem] sm:px-10 sm:pt-9 lg:min-h-[36rem] lg:px-14">
            <img
              src={`${image}-1080.webp`}
              srcSet={`${image}-640.webp 640w, ${image}-1080.webp 1080w`}
              sizes="(min-width: 1024px) 58vw, 100vw"
              alt={job.imageAlt}
              fetchPriority="high"
              className="absolute inset-0 -z-20 h-full w-full object-cover"
              style={{ objectPosition: job.imagePosition }}
            />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-carbon via-carbon/50 to-carbon/45" />
            {/* The file has clear space around the mark; the margins line the mark up with the text. */}
            <img src="/joinery-logo.webp" alt="Joinery.ae" width={800} height={320} className="-ml-3 -mt-4 h-20 w-auto self-start brightness-0 invert sm:-ml-3.5 sm:-mt-5 sm:h-24" />
            <div>
              <p className="text-lg font-semibold text-accent-soft">We&apos;re hiring</p>
              <h1 className="mt-3 max-w-[14ch] text-[clamp(2.4rem,1.6rem+3.4vw,4.25rem)] leading-[1.02] text-paper">{job.title}</h1>
              <p className="mt-4 text-lg text-paper/85">A HALO Group company in Dubai</p>
              {job.visaProvided && (
                <p className="mt-4 flex items-center gap-2.5 text-lg font-semibold text-paper">
                  <svg aria-hidden viewBox="0 0 20 20" className="h-5 w-5 shrink-0 text-accent-soft" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m4 10.5 4 4 8-9" />
                  </svg>
                  Employment visa provided
                </p>
              )}
              {job.arrangement && (
                <p className="mt-4 text-md text-paper/85">
                  <strong className="font-semibold text-paper">{job.arrangement.label}.</strong> {job.arrangement.note}
                </p>
              )}
              <a href="#apply" className="btn-primary mt-7 lg:hidden">Apply now</a>
            </div>
          </header>

          <dl className="grid gap-7 px-5 pb-12 pt-8 sm:px-10 lg:px-14 lg:pb-16">
            {job.sections.map((section) => (
              <div key={section.heading} className="grid gap-2 border-t border-paper/15 pt-6 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-8">
                <dt className="text-sm font-semibold text-accent-soft">{section.heading}</dt>
                <dd className="text-md leading-[1.7] text-paper/85">
                  {section.text}
                  {section.items && (
                    <ul className="grid gap-3">
                      {section.items.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div id="apply" className="bg-paper-warm text-ink">
          <div className="relative overflow-hidden px-5 py-10 sm:px-10 lg:sticky lg:top-0 lg:px-12 lg:py-14">
            <VamApplicationForm slug={job.slug} title={job.title} portfolioRequired={job.portfolioRequired} />
          </div>
        </div>
      </div>
    </div>
  );
}
