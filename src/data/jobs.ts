/**
 * Job landing pages for the Meta recruitment ads: joinery.ae/<slug>.
 *
 * Copy is taken from the approved ads (ad-designs/), so an applicant reads the same
 * role they tapped on. The pages are noindex and left out of the sitemap and menus.
 * To close a role, delete its entry here and in AD_LANDING_PAGES in
 * scripts/verify-prod-build.mjs.
 */

export interface Job {
  slug: string;
  /** Also the option in VAM Voice's "Recruitment Vacancy" field, so the two must match exactly. */
  title: string;
  /** Working arrangement stated in the ad, when it states one. */
  arrangement?: { label: string; note: string };
  description: string;
  sections: { heading: string; text?: string; items?: string[] }[];
  portfolioRequired: boolean;
  /** Shows "Employment visa provided". Not for the work-from-home role. */
  visaProvided: boolean;
  imageAlt: string;
  /** object-position for the hero crop. */
  imagePosition: string;
}

export const JOBS: Job[] = [
  {
    slug: "interior-design-draughtsman",
    title: "Interior Design Draughtsman",
    description: "HALO Group in Dubai is hiring an Interior Design Draughtsman with 3 to 5 years of experience. Send your CV and portfolio online.",
    sections: [
      { heading: "Experience", text: "Minimum 3 to 5 years of experience in interior design and technical drafting. UAE experience preferred." },
      { heading: "Qualifications", text: "Degree or Diploma in Interior Design, Architecture or a related discipline." },
      { heading: "Key responsibilities", text: "Prepare detailed shop drawings, technical details, layouts, elevations and sections. Coordinate with design and execution teams." },
      { heading: "Required skills", text: "Proficiency in AutoCAD, strong technical detailing, material knowledge, construction methodology and attention to detail." },
      { heading: "Additional information", text: "Experience in luxury residential interiors and bespoke joinery preferred. Portfolio required." },
    ],
    portfolioRequired: true,
    visaProvided: true,
    imageAlt: "Cabinet elevation drawing open on a workstation in Halo's drawing office",
    imagePosition: "35% 70%",
  },
  {
    slug: "joinery-draughtsman",
    title: "Joinery Draughtsman",
    description: "HALO Group in Dubai is hiring a Joinery Draughtsman with 3 to 5 years of joinery drafting experience. Send your CV and portfolio online.",
    sections: [
      { heading: "Experience", text: "Minimum 3-5 years of experience in bespoke joinery and furniture technical drafting. UAE experience preferred." },
      { heading: "Qualifications", text: "Degree or Diploma in Interior Design, Architecture, Engineering or a related discipline." },
      { heading: "Key responsibilities", text: "Prepare detailed joinery shop drawings, construction details and production-ready drawings. Coordinate with design, production and installation teams." },
      { heading: "Required skills", text: "Proficiency in AutoCAD and CAD/CAM software. Strong technical knowledge of joinery construction methods, materials, finishes, hardware, CNC manufacturing and production processes. Excellent attention to detail and accuracy." },
      { heading: "Additional information", text: "Experience in luxury residential joinery, bespoke furniture and factory operations preferred. Technical drawing portfolio required." },
    ],
    portfolioRequired: true,
    visaProvided: true,
    imageAlt: "Two Halo joiners reviewing a drawing on the workshop bench",
    imagePosition: "50% 45%",
  },
  {
    slug: "joinery-production-manager",
    title: "Joinery Production Manager",
    description: "HALO Group in Dubai is hiring a Joinery Production Manager with 10 years in bespoke joinery manufacturing. Send your CV online.",
    sections: [
      { heading: "Experience", text: "Minimum 10 years of experience in bespoke joinery manufacturing, with at least 5 years in a production management role. UAE experience preferred." },
      { heading: "Qualifications", text: "Degree or Diploma in Engineering, Wood Technology, Manufacturing or a related discipline." },
      { heading: "Key responsibilities", text: "Manage end-to-end joinery production and installation, production planning, manpower allocation, resource optimisation, productivity, QA/QC, cost control and timely project delivery." },
      { heading: "Required skills", text: "Strong technical knowledge of joinery construction, materials, finishes, hardware, CNC machinery and CAD/CAM manufacturing processes. Excellent leadership, planning, problem-solving and operational management skills." },
      { heading: "Additional information", text: "Proven experience in luxury residential joinery and bespoke furniture manufacturing. Knowledge of ERP systems, production automation, capacity planning and performance monitoring is highly preferred." },
    ],
    portfolioRequired: false,
    visaProvided: true,
    imageAlt: "Halo joiners bending a wood veneer sheet in the Al Quoz workshop",
    imagePosition: "50% 35%",
  },
  {
    slug: "infurnia-designer",
    title: "Infurnia Designer",
    arrangement: { label: "Work from home", note: "First few months may be in Dubai, training on our standards." },
    description: "HALO Group is hiring an Infurnia Designer to work from home, with the first few months possibly in Dubai for training. Send your CV online.",
    sections: [
      {
        heading: "Required skills",
        items: ["Infurnia and AutoCAD.", "Catalogue and Connector Setup.", "Materials and Hardware Specifications.", "Technical Drawings Accurate to the Millimetre."],
      },
    ],
    portfolioRequired: false,
    visaProvided: false,
    imageAlt: "Walk-in wardrobe with lit glass-front cabinets, made by Halo",
    imagePosition: "50% 60%",
  },
];

export const HR_EMAIL = "hr@halo.ae";

/** The VAM Voice application form, on Halo's own VAM Voice domain. */
export const VAM_FORM_ORIGIN = "https://links.halo.ae";
const VAM_FORM_PATH = "/widget/form/d3J3u6Arf1PpbwkYr07e";

/** The form's Role box is hidden, so the vacancy has to be in the address. */
export const vamFormUrl = (title: string, extra: Record<string, string> = {}) =>
  `${VAM_FORM_ORIGIN}${VAM_FORM_PATH}?${new URLSearchParams({ recruitment_vacancy: title, ...extra })}`;

export const findJob = (slug: string) => JOBS.find((job) => job.slug === slug);
