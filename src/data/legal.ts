import { QUOTATION_TERMS, SITE } from "@/lib/site";
import { HR_EMAIL } from "@/data/jobs";

/**
 * Privacy policy and terms for joinery.ae.
 *
 * The privacy policy is HALO Interiors LLC's policy from halo.ae/privacy-policy,
 * with the website, contact details and the services this site actually uses
 * (GTM + Google Ads, WhatsApp/email enquiries) swapped in. halo.ae publishes no
 * terms page, so the terms are written for this site from its own quotation and
 * warranty wording; have Halo approve them before they go live.
 */

export type LegalBlock =
  | { type: "p"; text: string; link?: { label: string; href: string } }
  | { type: "ul"; items: string[] }
  | { type: "h3"; text: string };

export interface LegalSection {
  id: string;
  heading: string;
  blocks: LegalBlock[];
}

const OPERATOR = SITE.parent.name; // HALO Interiors LLC
export const LEGAL_EFFECTIVE_DATE = "2026-12-27";
export const LEGAL_EFFECTIVE_LABEL = "27 December 2026";

export const PRIVACY_INTRO: string[] = [
  `${OPERATOR} ("us", "we", or "our") operates the ${SITE.url} website (the "Service"), the website of Halo's joinery workshop in Al Quoz, Dubai.`,
  "This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service and the choices you have associated with that data.",
  `We use your data to provide and improve our services. By using our Service, you agree to the collection and use of information in accordance with this policy. Unless otherwise defined in this Privacy Policy, terms used in this Privacy Policy have the same meanings as in our Terms and Conditions. Personal information may be collected through the submission of requests and through the use of other online tools. If you have additional questions regarding the privacy and security of your personal information, please contact us at ${SITE.email}.`,
  `All personal information collected and stored by ${OPERATOR} is used for specific business purposes: to respond to your enquiries and administer your projects, to comply with the relevant laws and regulations of the United Arab Emirates, and to help us better understand your needs in order to design or improve our products and services. Only ${OPERATOR}'s approved personnel may open and process any personal information you provide. We require all third parties with a business need to access this information to adhere to similar and equally stringent privacy policies. Personal information may be supplied to a third party in order to carry out your project; if you request it; where the disclosure is required or allowed by law (for example a subpoena or the investigation of fraudulent activity); or in conjunction with joint marketing agreements we have entered into. We do not provide personal information to other companies for the purpose of independent telemarketing or mail marketing.`,
  `${OPERATOR} takes appropriate steps to ensure data privacy and security, including through various hardware and software methodologies. However, we cannot guarantee the security of any information that is disclosed online.`,
  `${OPERATOR} will treat your personal information as confidential, but we may share it within the Halo group of companies, including halo.ae.`,
];

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: "information-collection",
    heading: "Information collection and use",
    blocks: [
      { type: "p", text: "We collect several different types of information for various purposes to provide and improve our Service to you." },
      { type: "h3", text: "Personal data" },
      { type: "p", text: 'While using our Service, we may ask you to provide us with certain personally identifiable information that can be used to contact or identify you ("Personal Data"). This may include, but is not limited to:' },
      { type: "ul", items: ["Email address", "First name and last name", "Phone number and other contact details", "Project details such as location, dimensions, budget, timing, photos and drawings", "Cookies and Usage Data"] },
      { type: "h3", text: "Usage data" },
      { type: "p", text: 'We may also collect information on how the Service is accessed and used ("Usage Data"). This may include your device\'s Internet Protocol address (IP address), browser type and version, the pages of our Service that you visit, the time and date of your visit, the time spent on those pages, unique device identifiers and other diagnostic data.' },
      { type: "h3", text: "Tracking and cookies data" },
      { type: "p", text: "We use cookies and similar tracking technologies to track activity on our Service and hold certain information. Cookies are files with a small amount of data which may include an anonymous unique identifier. They are sent to your browser from a website and stored on your device. We also use tags and scripts to collect and track information and to improve and analyse our Service." },
      { type: "p", text: "You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. If you do not accept cookies, you may not be able to use some portions of our Service." },
    ],
  },
  {
    id: "enquiries",
    heading: "Enquiries by WhatsApp, email and phone",
    blocks: [
      { type: "p", text: `The enquiry form on this website does not store your details on our servers. It prepares a message that opens in WhatsApp or in your email app, and nothing is sent until you send it there yourself. Messages you send reach us at ${SITE.phone} on WhatsApp or at ${SITE.email}, and we keep them for as long as we need them to quote, deliver and support your project and to meet our legal obligations.` },
      { type: "p", text: "WhatsApp is operated by WhatsApp LLC (Meta), and its own privacy policy applies to messages sent through it." },
    ],
  },
  {
    id: "job-applications",
    heading: "Job applications",
    blocks: [
      { type: "p", text: "When you apply for a job through this website, we collect your name, email address, phone number and CV, the role you applied for and the advertisement that brought you to the page. We use them only to consider you for work with the Halo group of companies." },
      { type: "p", text: `Your application is sent to, and stored in, the customer management system we use, which is run by a third-party Service Provider. Only the people involved in hiring may use it. We keep it for as long as we need it to consider you for current or future roles, and you can ask us to delete it at any time by writing to ${HR_EMAIL}.` },
    ],
  },
  {
    id: "use-of-data",
    heading: "Use of data",
    blocks: [
      { type: "p", text: `${OPERATOR} uses the collected data for various purposes:` },
      { type: "ul", items: ["To provide and maintain the Service.", "To respond to your enquiries, prepare quotations and deliver your project.", "To notify you about changes to our Service.", "To provide customer care and support.", "To provide analysis or valuable information so that we can improve the Service.", "To measure our advertising and monitor the usage of the Service.", "To detect, prevent and address technical issues."] },
    ],
  },
  {
    id: "transfer-of-data",
    heading: "Transfer of data",
    blocks: [
      { type: "p", text: "Your information, including Personal Data, may be transferred to, and maintained on, computers located outside of your state, province, country or other governmental jurisdiction, where the data protection laws may differ from those of your jurisdiction." },
      { type: "p", text: "Your consent to this Privacy Policy followed by your submission of such information represents your agreement to that transfer." },
      { type: "p", text: `${OPERATOR} will take all steps reasonably necessary to ensure that your data is treated securely and in accordance with this Privacy Policy, and no transfer of your Personal Data will take place to an organisation or a country unless there are adequate controls in place, including the security of your data and other personal information.` },
    ],
  },
  {
    id: "disclosure-of-data",
    heading: "Disclosure of data",
    blocks: [
      { type: "h3", text: "Legal requirements" },
      { type: "p", text: `${OPERATOR} may disclose your Personal Data in the good faith belief that such action is necessary to:` },
      { type: "ul", items: ["Comply with a legal obligation.", `Protect and defend the rights or property of ${OPERATOR}.`, "Prevent or investigate possible wrongdoing in connection with the Service.", "Protect the personal safety of users of the Service or the public.", "Protect against legal liability."] },
    ],
  },
  {
    id: "security-of-data",
    heading: "Security of data",
    blocks: [
      { type: "p", text: "The security of your data is important to us, but no method of transmission over the Internet, or method of electronic storage, is 100% secure. While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security." },
    ],
  },
  {
    id: "service-providers",
    heading: "Service providers",
    blocks: [
      { type: "p", text: 'We may employ third-party companies and individuals to facilitate our Service ("Service Providers"), to provide the Service on our behalf, to perform Service-related services or to assist us in analysing how our Service is used. These third parties have access to your Personal Data only to perform these tasks on our behalf and are obligated not to disclose or use it for any other purpose.' },
      { type: "h3", text: "Analytics and advertising" },
      { type: "p", text: "We use Google Tag Manager to load Google's measurement and advertising tags on joinery.ae, such as Google Analytics and Google Ads. These services track and report website traffic and the results of our advertising. Google uses the data collected to track and monitor the use of our Service, this data may be shared with other Google services, and Google may use it to contextualise and personalise the ads of its own advertising network." },
      { type: "p", text: "You can opt out of Google Analytics by installing the Google Analytics opt-out browser add-on, and manage how Google personalises ads in your Google ad settings." },
      { type: "p", text: "For more information on the privacy practices of Google, please visit the Google Privacy & Terms web page:", link: { label: "policies.google.com/privacy", href: "https://policies.google.com/privacy?hl=en" } },
    ],
  },
  {
    id: "links-to-other-sites",
    heading: "Links to other sites",
    blocks: [
      { type: "p", text: "Our Service may contain links to other sites that are not operated by us. If you click on a third-party link, you will be directed to that third party's site. We strongly advise you to review the Privacy Policy of every site you visit." },
      { type: "p", text: "We have no control over and assume no responsibility for the content, privacy policies or practices of any third-party sites or services." },
    ],
  },
  {
    id: "childrens-privacy",
    heading: "Children's privacy",
    blocks: [
      { type: "p", text: 'Our Service does not address anyone under the age of 18 ("Children").' },
      { type: "p", text: "We do not knowingly collect personally identifiable information from anyone under the age of 18. If you are a parent or guardian and you are aware that your child has provided us with Personal Data, please contact us. If we become aware that we have collected Personal Data from children without verification of parental consent, we take steps to remove that information from our servers." },
    ],
  },
  {
    id: "changes",
    heading: "Changes to this privacy policy",
    blocks: [
      { type: "p", text: 'We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "effective date" at the top of this Privacy Policy.' },
      { type: "p", text: "You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page." },
    ],
  },
];

export const TERMS_INTRO: string[] = [
  `These Terms and Conditions apply to your use of ${SITE.url} (the "Website"), the website of Halo's joinery workshop in Al Quoz, Dubai, operated by ${OPERATOR} ("us", "we", or "our").`,
  "By using the Website you accept these terms. If you do not agree with them, please do not use the Website.",
];

export const TERMS_SECTIONS: LegalSection[] = [
  {
    id: "information",
    heading: "Information on this website",
    blocks: [
      { type: "p", text: "The content of the Website is general information about our joinery and services. It is not an offer, and it does not form part of any contract." },
      { type: "p", text: "Photographs show completed projects and are for illustration. Natural materials such as timber and stone vary in grain and colour, and colours on screen differ from physical samples, so please approve finishes from samples before production." },
    ],
  },
  {
    id: "quotations",
    heading: "Quotations and orders",
    blocks: [
      { type: "p", text: QUOTATION_TERMS.consultation },
      { type: "p", text: QUOTATION_TERMS.pricing },
      { type: "p", text: QUOTATION_TERMS.additionalServices },
      { type: "p", text: "Each project is governed by its written quotation and contract, which set out the scope, specification, price, payment stages and programme. Where they differ from anything on the Website, the quotation and contract prevail." },
    ],
  },
  {
    id: "warranty",
    heading: "Warranty",
    blocks: [{ type: "p", text: SITE.warranty.summary }],
  },
  {
    id: "intellectual-property",
    heading: "Intellectual property",
    blocks: [
      { type: "p", text: `The text, photographs, drawings, logos and other content of the Website belong to ${OPERATOR} or its licensors. You may view and share pages for personal, non-commercial use. You may not copy, republish or use the content commercially without our written permission.` },
    ],
  },
  {
    id: "acceptable-use",
    heading: "Acceptable use",
    blocks: [
      { type: "p", text: "You agree not to:" },
      { type: "ul", items: ["Use the Website in a way that breaks any law or regulation.", "Attempt to gain unauthorised access to the Website or the systems behind it.", "Introduce malicious code, or interfere with the Website's operation or security.", "Collect contact details or other content from the Website to send unsolicited messages."] },
    ],
  },
  {
    id: "links",
    heading: "Links to other sites",
    blocks: [
      { type: "p", text: "The Website links to sites we do not operate, such as WhatsApp, Google Maps and social networks. We are not responsible for their content, availability or privacy practices." },
    ],
  },
  {
    id: "liability",
    heading: "Limitation of liability",
    blocks: [
      { type: "p", text: "We aim to keep the Website accurate and available, but we do not guarantee that it is complete, current or free of errors or interruptions. To the extent permitted by law, we are not liable for any loss arising from your use of, or reliance on, the Website. Nothing in these terms limits any liability that cannot be limited under the laws of the United Arab Emirates." },
    ],
  },
  {
    id: "privacy",
    heading: "Privacy",
    blocks: [
      { type: "p", text: "How we collect and use personal data is explained in our", link: { label: "Privacy Policy", href: "/privacy-policy" } },
    ],
  },
  {
    id: "changes",
    heading: "Changes to these terms",
    blocks: [
      { type: "p", text: 'We may update these terms from time to time. The "effective date" at the top of this page shows when they last changed, and the version on this page applies when you use the Website.' },
    ],
  },
  {
    id: "governing-law",
    heading: "Governing law",
    blocks: [
      { type: "p", text: "These terms are governed by the laws of the Emirate of Dubai and the federal laws of the United Arab Emirates, and the courts of Dubai have jurisdiction over any dispute arising from them." },
    ],
  },
];
