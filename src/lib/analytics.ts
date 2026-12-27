import { CANONICAL_URL, SITE } from "@/lib/site";

/**
 * Google Tag Manager + Google Ads (gtag.js) configuration.
 *
 * The GTM container is hard-coded (it is public, not a secret) and only loads
 * when the page is served from joinery.ae, checked at runtime, so the same
 * build on staging, preview or localhost never sends data. The Ads ID comes
 * from the build environment and is validated so a typo can't inject markup
 * into every page; it only loads in builds that target the production origin.
 */
const readId = (value: string | undefined, pattern: RegExp) => {
  const id = value?.trim();
  return id && pattern.test(id) ? id : undefined;
};

export const isProductionBuild = SITE.url === CANONICAL_URL;

export const GTM_ID = "GTM-PZX988T7";

/** The only hostnames GTM is allowed to fire on. */
export const GTM_HOSTNAMES = ["joinery.ae", "www.joinery.ae"];

const isGtmHost = () => GTM_HOSTNAMES.includes(window.location.hostname);

export const GOOGLE_ADS_ID = isProductionBuild
  ? readId(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID, /^AW-\d+$/)
  : undefined;

/** Optional: the conversion label of the Ads "lead" conversion action. */
const GOOGLE_ADS_LEAD_LABEL = readId(
  process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL,
  /^[A-Za-z0-9_-]+$/,
);

type DataLayerEvent = { event: string } & Record<string, unknown>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Push a custom event for GTM triggers. No-op on the server and off joinery.ae. */
export function pushDataLayer(payload: DataLayerEvent) {
  if (typeof window === "undefined" || !isGtmHost()) return;
  (window.dataLayer ??= []).push(payload);
}

function gtag(...args: unknown[]) {
  if (!GOOGLE_ADS_ID || typeof window === "undefined") return;
  window.gtag?.(...args);
}

/** SPA navigations don't reload the page, so report them explicitly. */
export function trackPageView(path: string) {
  const page = {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  };
  pushDataLayer({ event: "virtual_page_view", ...page });
  gtag("event", "page_view", { send_to: GOOGLE_ADS_ID, ...page });
}

export type LeadMethod = "whatsapp" | "phone" | "email" | "whatsapp_form";

/**
 * A visitor opened a contact route; this does not confirm a sent or received
 * message. Retains the existing `generate_lead` event for
 * GTM; also reported straight to Google Ads when a conversion label is set.
 * Configure the Ads conversion in one place only, or leads count twice.
 */
export function trackLead(method: LeadMethod, detail: Record<string, unknown> = {}) {
  pushDataLayer({ event: "generate_lead", lead_method: method, ...detail });
  if (GOOGLE_ADS_LEAD_LABEL) {
    gtag("event", "conversion", {
      send_to: `${GOOGLE_ADS_ID}/${GOOGLE_ADS_LEAD_LABEL}`,
      lead_method: method,
    });
  }
}

/**
 * A job application reached the CRM. Kept apart from `generate_lead` so applicants
 * never count as sales leads in Google Ads. The Meta Pixel's SubmitApplication event
 * is fired from GTM on this event. The role is the only detail sent.
 */
export function trackJobApplication(role: string) {
  pushDataLayer({ event: "job_application_submitted", job_role: role });
}

/** Classify a contact link, or return null if it isn't one. Only the sales inbox is
 *  a lead: hr@halo.ae on the job pages is not. */
export function leadMethodForHref(href: string): LeadMethod | null {
  if (href.startsWith("tel:")) return "phone";
  if (href.startsWith(`mailto:${SITE.email}`)) return "email";
  if (href.startsWith(SITE.whatsappUrl)) return "whatsapp";
  return null;
}
