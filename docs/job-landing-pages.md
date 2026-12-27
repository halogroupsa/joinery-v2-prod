# Job landing pages (Meta ads)

| Role | URL |
|---|---|
| Interior Design Draughtsman | https://joinery.ae/interior-design-draughtsman |
| Joinery Draughtsman | https://joinery.ae/joinery-draughtsman |
| Joinery Production Manager | https://joinery.ae/joinery-production-manager |
| Infurnia Designer | https://joinery.ae/infurnia-designer |

- Copy, titles and slugs: `src/data/jobs.ts`. Photos: `public/careers/` (cropped from `ad-designs/`, which is not in git).
- The pages are `noindex`, out of the sitemap, and not linked from the site. `scripts/verify-prod-build.mjs` checks all of this.
- "Employment visa provided" shows where `visaProvided` is true in `src/data/jobs.ts`: every role except the work-from-home Infurnia Designer.
- They hide the site menu, footer and WhatsApp button, so applicants don't message sales.

## How an application travels

Meta ad → job page → VAM Voice form in the page → contact and CV in VAM Voice → recruitment workflow → pipeline card and email alert

No API token, server code or other mail service is involved. The page passes its role to the form in the address (`recruitment_vacancy`), along with the ad's UTM values.

## In VAM Voice (Halo Interiors sub-account)

**Form: HALO Recruitment - Joinery.ae job application** (`d3J3u6Arf1PpbwkYr07e`). Change its fields, colours (Styles → Advanced → Custom CSS) and thank-you message (Settings) there; no deploy is needed.

- The Role box is hidden with Custom CSS, because its list is shared with the other Halo brands. Don't use the form's own link in an ad: the role would be blank.
- CVs are private. Only people signed in to VAM Voice can open them.

**Workflow: HALO RECRUITMENT – Joinery.ae job pages (website).** Starts when that form is submitted. It adds the recruitment tags, assigns the contact to HR HALO Group, adds a card to HALO GROUP – Recruitment (New Application) and emails the alert. Contacts tagged `decopaint`, `joinery` or `halointeriors` keep their owner and are flagged for review.

**Alerts go to hr@halo.ae** (since 27 Dec 2026). To change that, edit "To Custom Email" in the workflow's two email steps. The alert links to the contact, where HR signs in and downloads the CV from Recruitment CV. The CV field is private, so its merge tag comes out empty in emails.

## Add a role

1. Add its title to **Recruitment Vacancy** in VAM Voice. It must match `title` in `src/data/jobs.ts` exactly.
2. Add the job to `src/data/jobs.ts`, its photos to `public/careers/`, and its slug to `AD_LANDING_PAGES` in `scripts/verify-prod-build.mjs`.

## Tracking (GTM-PZX988T7)

- The page sends `job_application_submitted`, with `job_role`, once VAM Voice has saved the application.
- Still to do in GTM: a Meta Pixel `SubmitApplication` tag on that event, and the pixel's base code on the four pages.
- The event is separate from `generate_lead`, so applicants don't count as Google Ads leads.

## Ad links

```
https://joinery.ae/joinery-draughtsman?utm_source=facebook&utm_medium=paid&utm_campaign={{campaign.name}}&utm_content={{ad.name}}
```
