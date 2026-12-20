import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/legal-document";
import { PRIVACY_INTRO, PRIVACY_SECTIONS } from "@/data/legal";
import { SITE } from "@/lib/site";
import { pageTitle, socialMeta } from "@/lib/seo";

const description =
  "How HALO Interiors LLC collects, uses, stores and protects your personal data when you use joinery.ae, our enquiry form and our joinery services in Dubai.";

export const metadata: Metadata = {
  title: pageTitle("Privacy Policy"),
  description,
  alternates: { canonical: `${SITE.url}/privacy-policy` },
  ...socialMeta({ key: "home", path: "/privacy-policy", title: "Privacy Policy | Joinery.ae", description }),
};

export default function PrivacyPolicyPage() {
  return (
    <LegalDocument
      path="/privacy-policy"
      crumb="Privacy Policy"
      title="Privacy Policy"
      heroImage={{ folder: "wall_panels", base: "geometric-designs-wood-panels", alt: "Geometric timber wall panels made in the Joinery.ae workshop" }}
      intro={PRIVACY_INTRO}
      sections={PRIVACY_SECTIONS}
      contactLead="If you have any questions about this Privacy Policy, please contact us:"
    />
  );
}
