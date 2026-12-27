"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { trackJobApplication } from "@/lib/analytics";
import { HR_EMAIL, VAM_FORM_ORIGIN, vamFormUrl } from "@/data/jobs";

const FRAME_ID = "vam-job-form";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

/**
 * The VAM Voice form "HALO Recruitment - Joinery.ae job application", which saves the
 * applicant and CV straight into the CRM. Fields, colours and the thank-you message
 * are edited in VAM Voice; see docs/job-landing-pages.md.
 *
 * VAM Voice's own form_embed.js is left out on purpose: it hides the form until its
 * setup finishes, and on these pages it never did, so visitors saw an empty panel.
 * The two things it is needed for, height and the submit signal, are handled here.
 */
export function VamApplicationForm({ slug, title, portfolioRequired }: { slug: string; title: string; portfolioRequired: boolean }) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [src, setSrc] = useState<string>();
  const [height, setHeight] = useState(760);
  const [sent, setSent] = useState(false);

  // Set in the browser, so the ad's UTM values reach the contact record.
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const extra: Record<string, string> = {};
    for (const key of UTM_KEYS) if (query.get(key)) extra[key] = query.get(key)!;
    setSrc(vamFormUrl(title, extra));
  }, [title]);

  useEffect(() => {
    let reported = false;
    const onMessage = ({ origin, source, data }: MessageEvent) => {
      if (origin !== VAM_FORM_ORIGIN || source !== frameRef.current?.contentWindow) return;
      if (typeof data === "string") {
        // iframe-resizer: "[iFrameSizer]<id>:<height>:<width>:<event>". Height is 0 while loading.
        const [id, value] = data.replace("[iFrameSizer]", "").split(":");
        const next = Math.ceil(Number(value));
        if (data.startsWith("[iFrameSizer]") && id === FRAME_ID && next > 100) setHeight(next);
      } else if (Array.isArray(data) && data[0] === "set-sticky-contacts" && String(data[1]).startsWith("embedded_iframe_") && !reported) {
        // VAM Voice sends this one only after a saved submission. It also carries contact details: don't forward it.
        reported = true;
        trackJobApplication(slug);
        setSent(true);
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [slug]);

  // The thank-you message is much shorter than the form, so bring it into view.
  useEffect(() => {
    if (sent) document.getElementById("apply")?.scrollIntoView({ block: "start" });
  }, [sent]);

  // Starts the resizer inside the form: bodyOffset height, automatic updates.
  const startResizer = () =>
    frameRef.current?.contentWindow?.postMessage(
      `[iFrameSizer]${FRAME_ID}:8:false:false:32:true:true:null:bodyOffset:null:null:0:false:parent:scroll:true`,
      VAM_FORM_ORIGIN,
    );

  return (
    <section aria-labelledby="apply-heading">
      <h2 id="apply-heading" className={cn("text-fluid-2xl leading-tight", sent && "sr-only")}>Apply for this role</h2>
      {portfolioRequired && !sent && (
        <p className="mt-3 text-md leading-relaxed text-ink-soft">This role needs a portfolio. Attach it with your CV.</p>
      )}
      <div className="mt-6">
        {src ? (
          <iframe
            ref={frameRef}
            id={FRAME_ID}
            src={src}
            title={`Application form: ${title}`}
            onLoad={startResizer}
            style={{ height }}
            className="block w-full border-0"
          />
        ) : (
          <div style={{ height }} />
        )}
        <noscript>
          <a href={vamFormUrl(title)} className="btn-primary">Open the application form</a>
        </noscript>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-ink-mute">
        We use your details only to consider you for work with Halo. See our{" "}
        <Link href="/privacy-policy#job-applications" target="_blank" prefetch={false} className="underline underline-offset-4 hover:text-ink">privacy policy</Link>.
      </p>
      <p className="mt-5 border-t border-rule pt-5 text-sm text-ink-soft">
        Prefer email? Send your CV to{" "}
        <a href={`mailto:${HR_EMAIL}?subject=${encodeURIComponent(`Application: ${title}`)}`} className="font-semibold text-ink underline underline-offset-4">{HR_EMAIL}</a>
      </p>
    </section>
  );
}
