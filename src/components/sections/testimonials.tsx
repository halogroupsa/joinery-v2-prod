import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/lib/site";

/* Real Google reviews from the HALO Interiors LLC listing (the workshop's Google
   profile), taken from its "joinery work" topic on 20 Dec 2026. Quoted word for
   word; "…" marks where a review was shortened. Months are approximate, read from
   Google's "5 months ago" / "8 months ago" labels. Replace, never rewrite. */
const TESTIMONIALS = [
  {
    quote:
      "They did the joinery work for our villa renovation. Vanities, mirrors, tv units, wardrobes and doors all done to an extremely high standard. … Very quick production, and always willing to go above and beyond to make sure everything was perfect.",
    name: "Craig Fowler",
    detail: "Google review · July 2026",
  },
  {
    quote:
      "I had the opportunity to coordinate with Ansar and the joinery team on a project involving kitchens, wardrobes and cabinetries, and their level of precision was impressive. … Deliveries were on time, and the finishing met high-end project standards.",
    name: "Sam Joseph Thomas E C",
    detail: "Google review · April 2026 · Contractor",
  },
  {
    quote:
      "The joinery work, especially in the wardrobes and kitchen, is of exceptional quality. Everything feels premium and well thought out.",
    name: "Fatima Shekh",
    detail: "Google review · April 2026 · Villa",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="c-testimonials section bg-paper">
      <div className="container-wide">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow reveal">
            {SITE.google.rating} on Google · {SITE.google.reviewCount} reviews
          </p>
          <h2 className="reveal mt-5 text-fluid-3xl text-balance" data-delay="1">
            What clients say about Halo&apos;s joinery
          </h2>
        </div>

        {/* Cards */}
        <ul className="mt-14 grid gap-6 md:grid-cols-3 md:gap-8">
          {TESTIMONIALS.map((t, i) => (
            <li key={t.name} className="reveal" data-delay={String(i + 1)}>
              <figure className="flex h-full flex-col border border-rule bg-paper p-8 transition-colors duration-base hover:bg-paper-warm lg:p-10">
                <blockquote className="section-lede flex-1 italic text-ink-soft">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-8">
                  <div className="font-semibold text-ink">{t.name}</div>
                  <div className="mt-1.5 text-sm text-ink-mute">{t.detail}</div>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-center">
          <a
            href={SITE.google.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-link"
          >
            Read all {SITE.google.reviewCount} reviews of HALO Interiors on Google <ArrowUpRight size={15} aria-hidden />
          </a>
        </p>
      </div>
    </section>
  );
}
