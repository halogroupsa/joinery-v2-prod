import Link from "next/link";

export interface PageHeroFrameProps {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  background?: React.ReactNode;
  /** breadcrumb label (current page) */
  crumb?: string;
  parentCrumbs?: { label: string; href: string }[];
  action?: { label: string; href: string };
  children?: React.ReactNode;
  skipEntranceAnimation?: boolean;
}

export function PageHeroFrame({ eyebrow, title, intro, background, crumb, parentCrumbs, action, children, skipEntranceAnimation }: PageHeroFrameProps) {
  return (
    <header
      className="c-page-hero relative overflow-hidden bg-carbon text-paper"
      data-skip-entrance-animation={skipEntranceAnimation || undefined}
    >
      {background && (
        <div className="absolute inset-0 [&>img]:h-full [&>img]:w-full [&>img]:object-cover">
          {background}
          <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/80 to-carbon/55" />
          <div className="absolute inset-0 bg-gradient-to-r from-carbon/70 to-transparent" />
        </div>
      )}

      <div className="container-wide relative z-10 pb-[clamp(2.75rem,4vw,4.5rem)] pt-[calc(var(--header-h)+clamp(2.75rem,6vw,5.5rem))]">
        {/* breadcrumb */}
        <nav className="mb-7 flex flex-wrap items-center gap-x-2 gap-y-1 text-2xs uppercase tracking-[0.24em] text-paper/55" aria-label="Breadcrumb">
          <Link href="/" className="transition-colors hover:text-accent-soft">
            Home
          </Link>
          {parentCrumbs?.map(({ label, href }) => (
            <span key={href} className="inline-flex items-baseline gap-2">
              <span aria-hidden="true" className="text-paper/30">/</span>
              <Link href={href} className="transition-colors hover:text-accent-soft">
                {label}
              </Link>
            </span>
          ))}
          {crumb && (
            <span className="inline-flex items-baseline gap-2">
              <span aria-hidden="true" className="text-paper/30">/</span>
              <span aria-current="page" className="text-accent-soft">{crumb}</span>
            </span>
          )}
        </nav>

        {/* The eyebrow carries each page's target search phrase ("Custom
            wardrobes in Dubai"), so it lives inside the h1 rather than in a
            separate <p>; the display line alone rarely names the service.
            The bare space keeps the two parts from running together as one
            word in the extracted heading text. */}
        <h1 className="text-paper">
          <span className="eyebrow block leading-normal text-accent-soft">{eyebrow}</span>{" "}
          <span className="mt-5 block max-w-[18ch] text-fluid-4xl">{title}</span>
        </h1>
        {intro && (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/75">{intro}</p>
        )}
        {action && (
          <Link href={action.href} className="mt-8 inline-flex items-center justify-center rounded-xs bg-paper px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-ink transition-colors hover:bg-accent-soft">
            {action.label}
          </Link>
        )}
        {children}
      </div>
    </header>
  );
}
