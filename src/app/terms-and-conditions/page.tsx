import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/legal-document";
import { TERMS_INTRO, TERMS_SECTIONS } from "@/data/legal";
import { SITE } from "@/lib/site";
import { pageTitle, socialMeta } from "@/lib/seo";

const description =
  "The terms for using joinery.ae, Halo's joinery workshop website in Dubai: website information, quotations, warranty, content rights and governing law.";

export const metadata: Metadata = {
  title: pageTitle("Terms and Conditions"),
  description,
  alternates: { canonical: `${SITE.url}/terms-and-conditions` },
  ...socialMeta({ key: "home", path: "/terms-and-conditions", title: "Terms and Conditions | Joinery.ae", description }),
};

export default function TermsPage() {
  return (
    <LegalDocument
      path="/terms-and-conditions"
      crumb="Terms and Conditions"
      title="Terms and Conditions"
      heroImage={{ folder: "doors", base: "door-02", alt: "Bespoke timber door made in the Joinery.ae workshop" }}
      intro={TERMS_INTRO}
      sections={TERMS_SECTIONS}
      contactLead="If you have any questions about these terms, please contact us:"
    />
  );
}
